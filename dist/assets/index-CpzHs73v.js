(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=e(r);fetch(r.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ba="174",Zs=0,io=1,Qs=2,ss=1,Ks=2,ei=3,gi=0,Se=1,We=2,ri=0,Ki=1,Ji=2,no=3,ro=4,Js=5,Ci=100,tl=101,el=102,il=103,nl=104,rl=200,al=201,ol=202,sl=203,Zr=204,Qr=205,ll=206,cl=207,dl=208,fl=209,hl=210,ul=211,pl=212,ml=213,xl=214,Kr=0,Jr=1,ta=2,nn=3,ea=4,ia=5,na=6,ra=7,ls=0,$l=1,gl=2,$i=0,_l=1,bl=2,yl=3,cs=4,vl=5,Sl=6,Tl=7,ds=300,rn=301,an=302,aa=303,oa=304,hr=306,sa=1e3,Di=1001,la=1002,Ve=1003,El=1004,Cn=1005,Ye=1006,$r=1007,Li=1008,li=1009,fs=1010,hs=1011,bn=1012,Fa=1013,Ni=1014,ii=1015,ai=1016,Oa=1017,za=1018,on=1020,us=35902,ps=1021,ms=1022,Oe=1023,xs=1024,$s=1025,tn=1026,sn=1027,gs=1028,Va=1029,_s=1030,Ha=1031,Ga=1033,ir=33776,nr=33777,rr=33778,ar=33779,ca=35840,da=35841,fa=35842,ha=35843,ua=36196,pa=37492,ma=37496,xa=37808,$a=37809,ga=37810,_a=37811,ba=37812,ya=37813,va=37814,Sa=37815,Ta=37816,Ea=37817,Ma=37818,wa=37819,Aa=37820,Ra=37821,or=36492,Ca=36494,Pa=36495,bs=36283,Da=36284,La=36285,Na=36286,Ml=3200,wl=3201,Al=0,Rl=1,xi="",De="srgb",ln="srgb-linear",lr="linear",te="srgb",ki=7680,ao=519,Cl=512,Pl=513,Dl=514,ys=515,Ll=516,Nl=517,Il=518,kl=519,oo=35044,so="300 es",ni=2e3,cr=2001;class fn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gr=Math.PI/180,Ia=180/Math.PI;function yn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[i&255]+xe[i>>8&255]+xe[i>>16&255]+xe[i>>24&255]).toLowerCase()}function Vt(n,t,e){return Math.max(t,Math.min(e,n))}function Ul(n,t){return(n%t+t)%t}function _r(n,t,e){return(1-e)*n+e*t}function pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*r+t.x,this.y=a*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,i,r,a,o,s,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,o,s,l,c)}set(t,e,i,r,a,o,s,l,c){const f=this.elements;return f[0]=t,f[1]=r,f[2]=s,f[3]=e,f[4]=a,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,o=i[0],s=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],m=i[5],g=i[8],b=r[0],p=r[3],d=r[6],M=r[1],T=r[4],v=r[7],L=r[2],C=r[5],w=r[8];return a[0]=o*b+s*M+l*L,a[3]=o*p+s*T+l*C,a[6]=o*d+s*v+l*w,a[1]=c*b+f*M+h*L,a[4]=c*p+f*T+h*C,a[7]=c*d+f*v+h*w,a[2]=u*b+m*M+g*L,a[5]=u*p+m*T+g*C,a[8]=u*d+m*v+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],o=t[4],s=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*s*c-i*a*f+i*s*l+r*a*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],o=t[4],s=t[5],l=t[6],c=t[7],f=t[8],h=f*o-s*c,u=s*l-f*a,m=c*a-o*l,g=e*h+i*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return t[0]=h*b,t[1]=(r*c-f*i)*b,t[2]=(s*i-r*o)*b,t[3]=u*b,t[4]=(f*e-r*l)*b,t[5]=(r*a-s*e)*b,t[6]=m*b,t[7]=(i*l-c*e)*b,t[8]=(o*e-i*a)*b,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,o,s){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*s)+o+t,-r*c,r*l,-r*(-c*o+l*s)+s+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new kt;function vs(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bl(){const n=dr("canvas");return n.style.display="block",n}const lo={};function wi(n){n in lo||(lo[n]=!0,console.warn(n))}function Fl(n,t,e){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Ol(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zl(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const co=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fo=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vl(){const n={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===te&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===te&&(r.r=en(r.r),r.g=en(r.g),r.b=en(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?lr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ln]:{primaries:t,whitePoint:i,transfer:lr,toXYZ:co,fromXYZ:fo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:te,toXYZ:co,fromXYZ:fo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),n}const jt=Vl();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function en(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ui;class Hl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=dr("canvas")),Ui.width=t.width,Ui.height=t.height;const i=Ui.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ui}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=oi(a[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gl=0;class qa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,s=r.length;o<s;o++)r[o].isDataTexture?a.push(yr(r[o].image)):a.push(yr(r[o]))}else a=yr(r);i.url=a}return e||(t.images[this.uuid]=i),i}}function yr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ql=0;class Te extends fn{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,i=Di,r=Di,a=Ye,o=Li,s=Oe,l=li,c=Te.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=yn(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ds)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=ds;Te.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,r=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*a,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*a,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*a,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],m=l[5],g=l[9],b=l[2],p=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,v=(m+1)/2,L=(d+1)/2,C=(f+u)/4,w=(h+b)/4,N=(g+p)/4;return T>v&&T>L?T<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(T),r=C/i,a=w/i):v>L?v<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),i=C/r,a=N/r):L<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),i=w/a,r=N/a),this.set(i,r,a,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-b)/M,this.z=(u-f)/M,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xl extends fn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Te(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let s=0;s<o;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new qa(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class He extends Xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ss extends Te{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wl extends Te{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,o,s){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const u=a[o+0],m=a[o+1],g=a[o+2],b=a[o+3];if(s===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(s===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=b;return}if(h!==b||l!==u||c!==m||f!==g){let p=1-s;const d=l*u+c*m+f*g+h*b,M=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){const L=Math.sqrt(T),C=Math.atan2(L,d*M);p=Math.sin(p*C)/L,s=Math.sin(s*C)/L}const v=s*M;if(l=l*p+u*v,c=c*p+m*v,f=f*p+g*v,h=h*p+b*v,p===1-s){const L=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=L,c*=L,f*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,o){const s=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=a[o],u=a[o+1],m=a[o+2],g=a[o+3];return t[e]=s*g+f*h+l*m-c*u,t[e+1]=l*g+f*u+c*h-s*m,t[e+2]=c*g+f*m+s*u-l*h,t[e+3]=f*g-s*h-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,a=t._z,o=t._order,s=Math.cos,l=Math.sin,c=s(i/2),f=s(r/2),h=s(a/2),u=l(i/2),m=l(r/2),g=l(a/2);switch(o){case"XYZ":this._x=u*f*h+c*m*g,this._y=c*m*h-u*f*g,this._z=c*f*g+u*m*h,this._w=c*f*h-u*m*g;break;case"YXZ":this._x=u*f*h+c*m*g,this._y=c*m*h-u*f*g,this._z=c*f*g-u*m*h,this._w=c*f*h+u*m*g;break;case"ZXY":this._x=u*f*h-c*m*g,this._y=c*m*h+u*f*g,this._z=c*f*g+u*m*h,this._w=c*f*h-u*m*g;break;case"ZYX":this._x=u*f*h-c*m*g,this._y=c*m*h+u*f*g,this._z=c*f*g-u*m*h,this._w=c*f*h+u*m*g;break;case"YZX":this._x=u*f*h+c*m*g,this._y=c*m*h+u*f*g,this._z=c*f*g-u*m*h,this._w=c*f*h-u*m*g;break;case"XZY":this._x=u*f*h-c*m*g,this._y=c*m*h-u*f*g,this._z=c*f*g+u*m*h,this._w=c*f*h+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],a=e[8],o=e[1],s=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+s+h;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-l)*m,this._y=(a-c)*m,this._z=(o-r)*m}else if(i>s&&i>h){const m=2*Math.sqrt(1+i-s-h);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(a+c)/m}else if(s>h){const m=2*Math.sqrt(1+s-i-h);this._w=(a-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-s);this._w=(o-r)/m,this._x=(a+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,a=t._z,o=t._w,s=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*s+r*c-a*l,this._y=r*f+o*l+a*s-i*c,this._z=a*f+o*c+i*l-r*s,this._w=o*f-i*s-r*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,a=this._z,o=this._w;let s=o*t._w+i*t._x+r*t._y+a*t._z;if(s<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,s=-s):this.copy(t),s>=1)return this._w=o,this._x=i,this._y=r,this._z=a,this;const l=1-s*s;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,s),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ho.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ho.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=t.elements,o=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*o,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*o,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,a=t.x,o=t.y,s=t.z,l=t.w,c=2*(o*r-s*i),f=2*(s*e-a*r),h=2*(a*i-o*e);return this.x=e+l*c+o*h-s*f,this.y=i+l*f+s*c-a*h,this.z=r+l*h+a*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,a=t.z,o=e.x,s=e.y,l=e.z;return this.x=r*l-a*s,this.y=a*o-i*l,this.z=i*s-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new F,ho=new vn;class Sn{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,s=a.count;o<s;o++)t.isMesh===!0?t.getVertexPosition(o,ke):ke.fromBufferAttribute(a,o),ke.applyMatrix4(t.matrixWorld),this.expandByPoint(ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pn.copy(i.boundingBox)),Pn.applyMatrix4(t.matrixWorld),this.union(Pn)}const r=t.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ke),ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mn),Dn.subVectors(this.max,mn),Bi.subVectors(t.a,mn),Fi.subVectors(t.b,mn),Oi.subVectors(t.c,mn),di.subVectors(Fi,Bi),fi.subVectors(Oi,Fi),yi.subVectors(Bi,Oi);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-yi.z,yi.y,di.z,0,-di.x,fi.z,0,-fi.x,yi.z,0,-yi.x,-di.y,di.x,0,-fi.y,fi.x,0,-yi.y,yi.x,0];return!Sr(e,Bi,Fi,Oi,Dn)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,Bi,Fi,Oi,Dn))?!1:(Ln.crossVectors(di,fi),e=[Ln.x,Ln.y,Ln.z],Sr(e,Bi,Fi,Oi,Dn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ze),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ze=[new F,new F,new F,new F,new F,new F,new F,new F],ke=new F,Pn=new Sn,Bi=new F,Fi=new F,Oi=new F,di=new F,fi=new F,yi=new F,mn=new F,Dn=new F,Ln=new F,vi=new F;function Sr(n,t,e,i,r){for(let a=0,o=n.length-3;a<=o;a+=3){vi.fromArray(n,a);const s=r.x*Math.abs(vi.x)+r.y*Math.abs(vi.y)+r.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),f=i.dot(vi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>s)return!1}return!0}const Yl=new Sn,xn=new F,Tr=new F;class ur{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yl.setFromPoints(t).getCenter(i);let r=0;for(let a=0,o=t.length;a<o;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xn.subVectors(t,this.center);const e=xn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(xn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xn.copy(t.center).add(Tr)),this.expandByPoint(xn.copy(t.center).sub(Tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qe=new F,Er=new F,Nn=new F,hi=new F,Mr=new F,In=new F,wr=new F;class Ts{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qe.copy(this.origin).addScaledVector(this.direction,e),Qe.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Er.copy(t).add(e).multiplyScalar(.5),Nn.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Er);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Nn),s=hi.dot(this.direction),l=-hi.dot(Nn),c=hi.lengthSq(),f=Math.abs(1-o*o);let h,u,m,g;if(f>0)if(h=o*l-s,u=o*s-l,g=a*f,h>=0)if(u>=-g)if(u<=g){const b=1/f;h*=b,u*=b,m=h*(h+o*u+2*s)+u*(o*h+u+2*l)+c}else u=a,h=Math.max(0,-(o*u+s)),m=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(o*u+s)),m=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*a+s)),u=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(h=Math.max(0,-(o*a+s)),u=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+u*(u+2*l)+c);else u=o>0?-a:a,h=Math.max(0,-(o*u+s)),m=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Er).addScaledVector(Nn,u),m}intersectSphere(t,e){Qe.subVectors(t.center,this.origin);const i=Qe.dot(this.direction),r=Qe.dot(Qe)-i*i,a=t.radius*t.radius;if(r>a)return null;const o=Math.sqrt(a-r),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,e):this.at(s,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,o,s,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||a>r||((a>i||isNaN(i))&&(i=a),(o<r||isNaN(r))&&(r=o),h>=0?(s=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(s=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Qe)!==null}intersectTriangle(t,e,i,r,a){Mr.subVectors(e,t),In.subVectors(i,t),wr.crossVectors(Mr,In);let o=this.direction.dot(wr),s;if(o>0){if(r)return null;s=1}else if(o<0)s=-1,o=-o;else return null;hi.subVectors(this.origin,t);const l=s*this.direction.dot(In.crossVectors(hi,In));if(l<0)return null;const c=s*this.direction.dot(Mr.cross(hi));if(c<0||l+c>o)return null;const f=-s*hi.dot(wr);return f<0?null:this.at(f/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,r,a,o,s,l,c,f,h,u,m,g,b,p){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,o,s,l,c,f,h,u,m,g,b,p)}set(t,e,i,r,a,o,s,l,c,f,h,u,m,g,b,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=a,d[5]=o,d[9]=s,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=m,d[7]=g,d[11]=b,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/zi.setFromMatrixColumn(t,0).length(),a=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,a=t.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=o*f,m=o*h,g=s*f,b=s*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=u-b*c,e[9]=-s*l,e[2]=b-u*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*f,m=l*h,g=c*f,b=c*h;e[0]=u+b*s,e[4]=g*s-m,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-s,e[2]=m*s-g,e[6]=b+u*s,e[10]=o*l}else if(t.order==="ZXY"){const u=l*f,m=l*h,g=c*f,b=c*h;e[0]=u-b*s,e[4]=-o*h,e[8]=g+m*s,e[1]=m+g*s,e[5]=o*f,e[9]=b-u*s,e[2]=-o*c,e[6]=s,e[10]=o*l}else if(t.order==="ZYX"){const u=o*f,m=o*h,g=s*f,b=s*h;e[0]=l*f,e[4]=g*c-m,e[8]=u*c+b,e[1]=l*h,e[5]=b*c+u,e[9]=m*c-g,e[2]=-c,e[6]=s*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,m=o*c,g=s*l,b=s*c;e[0]=l*f,e[4]=b-u*h,e[8]=g*h+m,e[1]=h,e[5]=o*f,e[9]=-s*f,e[2]=-c*f,e[6]=m*h+g,e[10]=u-b*h}else if(t.order==="XZY"){const u=o*l,m=o*c,g=s*l,b=s*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+b,e[5]=o*f,e[9]=m*h-g,e[2]=g*h-m,e[6]=s*f,e[10]=b*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jl,t,Zl)}lookAt(t,e,i){const r=this.elements;return we.subVectors(t,e),we.lengthSq()===0&&(we.z=1),we.normalize(),ui.crossVectors(i,we),ui.lengthSq()===0&&(Math.abs(i.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),ui.crossVectors(i,we)),ui.normalize(),kn.crossVectors(we,ui),r[0]=ui.x,r[4]=kn.x,r[8]=we.x,r[1]=ui.y,r[5]=kn.y,r[9]=we.y,r[2]=ui.z,r[6]=kn.z,r[10]=we.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,o=i[0],s=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],m=i[13],g=i[2],b=i[6],p=i[10],d=i[14],M=i[3],T=i[7],v=i[11],L=i[15],C=r[0],w=r[4],N=r[8],y=r[12],_=r[1],A=r[5],q=r[9],V=r[13],Y=r[2],Q=r[6],X=r[10],J=r[14],z=r[3],st=r[7],U=r[11],tt=r[15];return a[0]=o*C+s*_+l*Y+c*z,a[4]=o*w+s*A+l*Q+c*st,a[8]=o*N+s*q+l*X+c*U,a[12]=o*y+s*V+l*J+c*tt,a[1]=f*C+h*_+u*Y+m*z,a[5]=f*w+h*A+u*Q+m*st,a[9]=f*N+h*q+u*X+m*U,a[13]=f*y+h*V+u*J+m*tt,a[2]=g*C+b*_+p*Y+d*z,a[6]=g*w+b*A+p*Q+d*st,a[10]=g*N+b*q+p*X+d*U,a[14]=g*y+b*V+p*J+d*tt,a[3]=M*C+T*_+v*Y+L*z,a[7]=M*w+T*A+v*Q+L*st,a[11]=M*N+T*q+v*X+L*U,a[15]=M*y+T*V+v*J+L*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],o=t[1],s=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],m=t[14],g=t[3],b=t[7],p=t[11],d=t[15];return g*(+a*l*h-r*c*h-a*s*u+i*c*u+r*s*m-i*l*m)+b*(+e*l*m-e*c*u+a*o*u-r*o*m+r*c*f-a*l*f)+p*(+e*c*h-e*s*m-a*o*h+i*o*m+a*s*f-i*c*f)+d*(-r*s*f-e*l*h+e*s*u+r*o*h-i*o*u+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],o=t[4],s=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],m=t[11],g=t[12],b=t[13],p=t[14],d=t[15],M=h*p*c-b*u*c+b*l*m-s*p*m-h*l*d+s*u*d,T=g*u*c-f*p*c-g*l*m+o*p*m+f*l*d-o*u*d,v=f*b*c-g*h*c+g*s*m-o*b*m-f*s*d+o*h*d,L=g*h*l-f*b*l-g*s*u+o*b*u+f*s*p-o*h*p,C=e*M+i*T+r*v+a*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/C;return t[0]=M*w,t[1]=(b*u*a-h*p*a-b*r*m+i*p*m+h*r*d-i*u*d)*w,t[2]=(s*p*a-b*l*a+b*r*c-i*p*c-s*r*d+i*l*d)*w,t[3]=(h*l*a-s*u*a-h*r*c+i*u*c+s*r*m-i*l*m)*w,t[4]=T*w,t[5]=(f*p*a-g*u*a+g*r*m-e*p*m-f*r*d+e*u*d)*w,t[6]=(g*l*a-o*p*a-g*r*c+e*p*c+o*r*d-e*l*d)*w,t[7]=(o*u*a-f*l*a+f*r*c-e*u*c-o*r*m+e*l*m)*w,t[8]=v*w,t[9]=(g*h*a-f*b*a-g*i*m+e*b*m+f*i*d-e*h*d)*w,t[10]=(o*b*a-g*s*a+g*i*c-e*b*c-o*i*d+e*s*d)*w,t[11]=(f*s*a-o*h*a-f*i*c+e*h*c+o*i*m-e*s*m)*w,t[12]=L*w,t[13]=(f*b*r-g*h*r+g*i*u-e*b*u-f*i*p+e*h*p)*w,t[14]=(g*s*r-o*b*r-g*i*l+e*b*l+o*i*p-e*s*p)*w,t[15]=(o*h*r-f*s*r+f*i*l-e*h*l-o*i*u+e*s*u)*w,this}scale(t){const e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),a=1-i,o=t.x,s=t.y,l=t.z,c=a*o,f=a*s;return this.set(c*o+i,c*s-r*l,c*l+r*s,0,c*s+r*l,f*s+i,f*l-r*o,0,c*l-r*s,f*l+r*o,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,o){return this.set(1,i,a,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,a=e._x,o=e._y,s=e._z,l=e._w,c=a+a,f=o+o,h=s+s,u=a*c,m=a*f,g=a*h,b=o*f,p=o*h,d=s*h,M=l*c,T=l*f,v=l*h,L=i.x,C=i.y,w=i.z;return r[0]=(1-(b+d))*L,r[1]=(m+v)*L,r[2]=(g-T)*L,r[3]=0,r[4]=(m-v)*C,r[5]=(1-(u+d))*C,r[6]=(p+M)*C,r[7]=0,r[8]=(g+T)*w,r[9]=(p-M)*w,r[10]=(1-(u+b))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let a=zi.set(r[0],r[1],r[2]).length();const o=zi.set(r[4],r[5],r[6]).length(),s=zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],Ue.copy(this);const c=1/a,f=1/o,h=1/s;return Ue.elements[0]*=c,Ue.elements[1]*=c,Ue.elements[2]*=c,Ue.elements[4]*=f,Ue.elements[5]*=f,Ue.elements[6]*=f,Ue.elements[8]*=h,Ue.elements[9]*=h,Ue.elements[10]*=h,e.setFromRotationMatrix(Ue),i.x=a,i.y=o,i.z=s,this}makePerspective(t,e,i,r,a,o,s=ni){const l=this.elements,c=2*a/(e-t),f=2*a/(i-r),h=(e+t)/(e-t),u=(i+r)/(i-r);let m,g;if(s===ni)m=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(s===cr)m=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,a,o,s=ni){const l=this.elements,c=1/(e-t),f=1/(i-r),h=1/(o-a),u=(e+t)*c,m=(i+r)*f;let g,b;if(s===ni)g=(o+a)*h,b=-2*h;else if(s===cr)g=a*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const zi=new F,Ue=new oe,jl=new F(0,0,0),Zl=new F(1,1,1),ui=new F,kn=new F,we=new F,uo=new oe,po=new vn;class ci{constructor(t=0,e=0,i=0,r=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,a=r[0],o=r[4],s=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(s,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(s,m));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return po.setFromEuler(this),this.setFromQuaternion(po,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Es{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ql=0;const mo=new F,Vi=new vn,Ke=new oe,Un=new F,$n=new F,Kl=new F,Jl=new vn,xo=new F(1,0,0),$o=new F(0,1,0),go=new F(0,0,1),_o={type:"added"},tc={type:"removed"},Hi={type:"childadded",child:null},Ar={type:"childremoved",child:null};class Ee extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new F,e=new ci,i=new vn,r=new F(1,1,1);function a(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oe},normalMatrix:{value:new kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(xo,t)}rotateY(t){return this.rotateOnAxis($o,t)}rotateZ(t){return this.rotateOnAxis(go,t)}translateOnAxis(t,e){return mo.copy(t).applyQuaternion(this.quaternion),this.position.add(mo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xo,t)}translateY(t){return this.translateOnAxis($o,t)}translateZ(t){return this.translateOnAxis(go,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ke.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Un.copy(t):Un.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ke.lookAt($n,Un,this.up):Ke.lookAt(Un,$n,this.up),this.quaternion.setFromRotationMatrix(Ke),r&&(Ke.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(Ke),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_o),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tc),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ke),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_o),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,t,Kl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,Jl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(a(t.materials,this.material[l]));r.material=s}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];r.animations.push(a(t.animations,l))}}if(e){const s=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(s){const l=[];for(const c in s){const f=s[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ee.DEFAULT_UP=new F(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Be=new F,Je=new F,Rr=new F,ti=new F,Gi=new F,qi=new F,bo=new F,Cr=new F,Pr=new F,Dr=new F,Lr=new ae,Nr=new ae,Ir=new ae;class Fe{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Be.subVectors(t,e),r.cross(Be);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){Be.subVectors(r,e),Je.subVectors(i,e),Rr.subVectors(t,e);const o=Be.dot(Be),s=Be.dot(Je),l=Be.dot(Rr),c=Je.dot(Je),f=Je.dot(Rr),h=o*c-s*s;if(h===0)return a.set(0,0,0),null;const u=1/h,m=(c*l-s*f)*u,g=(o*f-s*l)*u;return a.set(1-m-g,g,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,r,a,o,s,l){return this.getBarycoord(t,e,i,r,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(s,ti.z),l)}static getInterpolatedAttribute(t,e,i,r,a,o){return Lr.setScalar(0),Nr.setScalar(0),Ir.setScalar(0),Lr.fromBufferAttribute(t,e),Nr.fromBufferAttribute(t,i),Ir.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Lr,a.x),o.addScaledVector(Nr,a.y),o.addScaledVector(Ir,a.z),o}static isFrontFacing(t,e,i,r){return Be.subVectors(i,e),Je.subVectors(t,e),Be.cross(Je).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),Je.subVectors(this.a,this.b),Be.cross(Je).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return Fe.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return Fe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,a=this.c;let o,s;Gi.subVectors(r,i),qi.subVectors(a,i),Cr.subVectors(t,i);const l=Gi.dot(Cr),c=qi.dot(Cr);if(l<=0&&c<=0)return e.copy(i);Pr.subVectors(t,r);const f=Gi.dot(Pr),h=qi.dot(Pr);if(f>=0&&h<=f)return e.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(Gi,o);Dr.subVectors(t,a);const m=Gi.dot(Dr),g=qi.dot(Dr);if(g>=0&&m<=g)return e.copy(a);const b=m*c-l*g;if(b<=0&&c>=0&&g<=0)return s=c/(c-g),e.copy(i).addScaledVector(qi,s);const p=f*g-m*h;if(p<=0&&h-f>=0&&m-g>=0)return bo.subVectors(a,r),s=(h-f)/(h-f+(m-g)),e.copy(r).addScaledVector(bo,s);const d=1/(p+b+u);return o=b*d,s=u*d,e.copy(i).addScaledVector(Gi,o).addScaledVector(qi,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ms={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function kr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=jt.workingColorSpace){if(t=Ul(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,o=2*i-a;this.r=kr(o,a,t+1/3),this.g=kr(o,a,t),this.b=kr(o,a,t-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(t,e=De){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=r[1],s=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const i=Ms[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return jt.fromWorkingColorSpace($e.copy(this),t),Math.round(Vt($e.r*255,0,255))*65536+Math.round(Vt($e.g*255,0,255))*256+Math.round(Vt($e.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace($e.copy(this),e);const i=$e.r,r=$e.g,a=$e.b,o=Math.max(i,r,a),s=Math.min(i,r,a);let l,c;const f=(s+o)/2;if(s===o)l=0,c=0;else{const h=o-s;switch(c=f<=.5?h/(o+s):h/(2-o-s),o){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=De){jt.fromWorkingColorSpace($e.copy(this),t);const e=$e.r,i=$e.g,r=$e.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Bn);const i=_r(pi.h,Bn.h,e),r=_r(pi.s,Bn.s,e),a=_r(pi.l,Bn.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Gt;Gt.NAMES=Ms;let ec=0;class Tn extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Ki,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zr,this.blendDst=Qr,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zr&&(i.blendSrc=this.blendSrc),this.blendDst!==Qr&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const o=[];for(const s in a){const l=a[s];delete l.metadata,o.push(l)}return o}if(e){const a=r(t.textures),o=r(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xa extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=ls,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const le=new F,Fn=new Ot;let ic=0;class pe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ic++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oo,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix3(t),this.setXY(e,Fn.x,Fn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),r=ve(r,this.array),a=ve(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oo&&(t.usage=this.usage),t}}class ws extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class As extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class si extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let nc=0;const Pe=new oe,Ur=new Ee,Xi=new F,Ae=new Sn,gn=new Sn,he=new F;class Ge extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vs(t)?As:ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new kt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,e,i){return Pe.makeTranslation(t,e,i),this.applyMatrix4(Pe),this}scale(t,e,i){return Pe.makeScale(t,e,i),this.applyMatrix4(Pe),this}lookAt(t){return Ur.lookAt(t),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new si(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];Ae.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Ae.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Ae.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Ae.min),this.boundingBox.expandByPoint(Ae.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(Ae.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const s=e[a];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(he.addVectors(Ae.min,gn.min),Ae.expandByPoint(he),he.addVectors(Ae.max,gn.max),Ae.expandByPoint(he)):(Ae.expandByPoint(gn.min),Ae.expandByPoint(gn.max))}Ae.getCenter(i);let r=0;for(let a=0,o=t.count;a<o;a++)he.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(he));if(e)for(let a=0,o=e.length;a<o;a++){const s=e[a],l=this.morphTargetsRelative;for(let c=0,f=s.count;c<f;c++)he.fromBufferAttribute(s,c),l&&(Xi.fromBufferAttribute(t,c),he.add(Xi)),r=Math.max(r,i.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),s=[],l=[];for(let N=0;N<i.count;N++)s[N]=new F,l[N]=new F;const c=new F,f=new F,h=new F,u=new Ot,m=new Ot,g=new Ot,b=new F,p=new F;function d(N,y,_){c.fromBufferAttribute(i,N),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,_),u.fromBufferAttribute(a,N),m.fromBufferAttribute(a,y),g.fromBufferAttribute(a,_),f.sub(c),h.sub(c),m.sub(u),g.sub(u);const A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(b.copy(f).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(A),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(A),s[N].add(b),s[y].add(b),s[_].add(b),l[N].add(p),l[y].add(p),l[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,y=M.length;N<y;++N){const _=M[N],A=_.start,q=_.count;for(let V=A,Y=A+q;V<Y;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const T=new F,v=new F,L=new F,C=new F;function w(N){L.fromBufferAttribute(r,N),C.copy(L);const y=s[N];T.copy(y),T.sub(L.multiplyScalar(L.dot(y))).normalize(),v.crossVectors(C,y);const A=v.dot(l[N])<0?-1:1;o.setXYZW(N,T.x,T.y,T.z,A)}for(let N=0,y=M.length;N<y;++N){const _=M[N],A=_.start,q=_.count;for(let V=A,Y=A+q;V<Y;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new F,a=new F,o=new F,s=new F,l=new F,c=new F,f=new F,h=new F;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),b=t.getX(u+1),p=t.getX(u+2);r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,b),o.fromBufferAttribute(e,p),f.subVectors(o,a),h.subVectors(r,a),f.cross(h),s.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,p),s.add(f),l.add(f),c.add(f),i.setXYZ(g,s.x,s.y,s.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,a),h.subVectors(r,a),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(s,l){const c=s.array,f=s.itemSize,h=s.normalized,u=new c.constructor(l.length*f);let m=0,g=0;for(let b=0,p=l.length;b<p;b++){s.isInterleavedBufferAttribute?m=l[b]*s.data.stride+s.offset:m=l[b]*f;for(let d=0;d<f;d++)u[g++]=c[m++]}return new pe(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,r=this.attributes;for(const s in r){const l=r[s],c=t(l,i);e.setAttribute(s,c)}const a=this.morphAttributes;for(const s in a){const l=[],c=a[s];for(let f=0,h=c.length;f<h;f++){const u=c[f],m=t(u,i);l.push(m)}e.morphAttributes[s]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const c=o[s];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const m=c[h];f.push(m.toJSON(t.data))}f.length>0&&(r[l]=f,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(t.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(e))}const a=t.morphAttributes;for(const c in a){const f=[],h=a[c];for(let u=0,m=h.length;u<m;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yo=new oe,Si=new Ts,On=new ur,vo=new F,zn=new F,Vn=new F,Hn=new F,Br=new F,Gn=new F,So=new F,qn=new F;class ze extends Ee{constructor(t=new Ge,e=new Xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){const s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const s=this.morphTargetInfluences;if(a&&s){Gn.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=s[l],h=a[l];f!==0&&(Br.fromBufferAttribute(h,t),o?Gn.addScaledVector(Br,f):Gn.addScaledVector(Br.sub(e),f))}e.add(Gn)}return e}raycast(t,e){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),On.copy(i.boundingSphere),On.applyMatrix4(a),Si.copy(t.ray).recast(t.near),!(On.containsPoint(Si.origin)===!1&&(Si.intersectSphere(On,vo)===null||Si.origin.distanceToSquared(vo)>(t.far-t.near)**2))&&(yo.copy(a).invert(),Si.copy(t.ray).applyMatrix4(yo),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let r;const a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,h=a.attributes.normal,u=a.groups,m=a.drawRange;if(s!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){const p=u[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),T=Math.min(s.count,Math.min(p.start+p.count,m.start+m.count));for(let v=M,L=T;v<L;v+=3){const C=s.getX(v),w=s.getX(v+1),N=s.getX(v+2);r=Xn(this,d,t,i,c,f,h,C,w,N),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),b=Math.min(s.count,m.start+m.count);for(let p=g,d=b;p<d;p+=3){const M=s.getX(p),T=s.getX(p+1),v=s.getX(p+2);r=Xn(this,o,t,i,c,f,h,M,T,v),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){const p=u[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=M,L=T;v<L;v+=3){const C=v,w=v+1,N=v+2;r=Xn(this,d,t,i,c,f,h,C,w,N),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let p=g,d=b;p<d;p+=3){const M=p,T=p+1,v=p+2;r=Xn(this,o,t,i,c,f,h,M,T,v),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function rc(n,t,e,i,r,a,o,s){let l;if(t.side===Se?l=i.intersectTriangle(o,a,r,!0,s):l=i.intersectTriangle(r,a,o,t.side===gi,s),l===null)return null;qn.copy(s),qn.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(qn);return c<e.near||c>e.far?null:{distance:c,point:qn.clone(),object:n}}function Xn(n,t,e,i,r,a,o,s,l,c){n.getVertexPosition(s,zn),n.getVertexPosition(l,Vn),n.getVertexPosition(c,Hn);const f=rc(n,t,e,i,zn,Vn,Hn,So);if(f){const h=new F;Fe.getBarycoord(So,zn,Vn,Hn,h),r&&(f.uv=Fe.getInterpolatedAttribute(r,s,l,c,h,new Ot)),a&&(f.uv1=Fe.getInterpolatedAttribute(a,s,l,c,h,new Ot)),o&&(f.normal=Fe.getInterpolatedAttribute(o,s,l,c,h,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a:s,b:l,c,normal:new F,materialIndex:0};Fe.getNormal(zn,Vn,Hn,u.normal),f.face=u,f.barycoord=h}return f}class En extends Ge{constructor(t=1,e=1,i=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:o};const s=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,m=0;g("z","y","x",-1,-1,i,e,t,o,a,0),g("z","y","x",1,-1,i,e,-t,o,a,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,a,4),g("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new si(c,3)),this.setAttribute("normal",new si(f,3)),this.setAttribute("uv",new si(h,2));function g(b,p,d,M,T,v,L,C,w,N,y){const _=v/w,A=L/N,q=v/2,V=L/2,Y=C/2,Q=w+1,X=N+1;let J=0,z=0;const st=new F;for(let U=0;U<X;U++){const tt=U*A-V;for(let nt=0;nt<Q;nt++){const ot=nt*_-q;st[b]=ot*M,st[p]=tt*T,st[d]=Y,c.push(st.x,st.y,st.z),st[b]=0,st[p]=0,st[d]=C>0?1:-1,f.push(st.x,st.y,st.z),h.push(nt/w),h.push(1-U/N),J+=1}}for(let U=0;U<N;U++)for(let tt=0;tt<w;tt++){const nt=u+tt+Q*U,ot=u+tt+Q*(U+1),I=u+(tt+1)+Q*(U+1),H=u+(tt+1)+Q*U;l.push(nt,ot,H),l.push(ot,I,H),z+=6}s.addGroup(m,z,y),m+=z,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cn(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function be(n){const t={};for(let e=0;e<n.length;e++){const i=cn(n[e]);for(const r in i)t[r]=i[r]}return t}function ac(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rs(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const fr={clone:cn,merge:be};var oc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ge extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oc,this.fragmentShader=sc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cn(t.uniforms),this.uniformsGroups=ac(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Cs extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new F,To=new Ot,Eo=new Ot;class Le extends Cs{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,To,Eo),e.subVectors(Eo,To)}setViewOffset(t,e,i,r,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,Yi=1;class lc extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Le(Wi,Yi,t,e);r.layers=this.layers,this.add(r);const a=new Le(Wi,Yi,t,e);a.layers=this.layers,this.add(a);const o=new Le(Wi,Yi,t,e);o.layers=this.layers,this.add(o);const s=new Le(Wi,Yi,t,e);s.layers=this.layers,this.add(s);const l=new Le(Wi,Yi,t,e);l.layers=this.layers,this.add(l);const c=new Le(Wi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,a,o,s,l]=e;for(const c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,s,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,s),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,r),t.render(e,f),t.setRenderTarget(h,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ps extends Te{constructor(t,e,i,r,a,o,s,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:rn,super(t,e,i,r,a,o,s,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cc extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ps(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new En(5,5,5),a=new ge({name:"CubemapFromEquirect",uniforms:cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Se,blending:ri});a.uniforms.tEquirect.value=e;const o=new ze(r,a),s=e.minFilter;return e.minFilter===Li&&(e.minFilter=Ye),new lc(1,10,this).update(t,o),e.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(a)}}class Wn extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dc={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,o=null;const s=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const b of t.hand.values()){const p=e.getJointPose(b,i),d=this._getHandJoint(c,b);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(dc)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Wa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Wa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fc extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Or=new F,hc=new F,uc=new kt;class Ai{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Or.subVectors(i,e).cross(hc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Or),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||uc.getNormalMatrix(t),r=this.coplanarPoint(Or).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new ur,Yn=new F;class Ds{constructor(t=new Ai,e=new Ai,i=new Ai,r=new Ai,a=new Ai,o=new Ai){this.planes=[t,e,i,r,a,o]}set(t,e,i,r,a,o){const s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni){const i=this.planes,r=t.elements,a=r[0],o=r[1],s=r[2],l=r[3],c=r[4],f=r[5],h=r[6],u=r[7],m=r[8],g=r[9],b=r[10],p=r[11],d=r[12],M=r[13],T=r[14],v=r[15];if(i[0].setComponents(l-a,u-c,p-m,v-d).normalize(),i[1].setComponents(l+a,u+c,p+m,v+d).normalize(),i[2].setComponents(l+o,u+f,p+g,v+M).normalize(),i[3].setComponents(l-o,u-f,p-g,v-M).normalize(),i[4].setComponents(l-s,u-h,p-b,v-T).normalize(),e===ni)i[5].setComponents(l+s,u+h,p+b,v+T).normalize();else if(e===cr)i[5].setComponents(s,h,b,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Yn.x=r.normal.x>0?t.max.x:t.min.x,Yn.y=r.normal.y>0?t.max.y:t.min.y,Yn.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Yn)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ls extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mo=new oe,ka=new Ts,jn=new ur,Zn=new F;class wo extends Ee{constructor(t=new Ge,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jn.copy(i.boundingSphere),jn.applyMatrix4(r),jn.radius+=a,t.ray.intersectsSphere(jn)===!1)return;Mo.copy(r).invert(),ka.copy(t.ray).applyMatrix4(Mo);const s=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=u,b=m;g<b;g++){const p=c.getX(g);Zn.fromBufferAttribute(h,p),Ao(Zn,p,l,r,t,e,this)}}else{const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=u,b=m;g<b;g++)Zn.fromBufferAttribute(h,g),Ao(Zn,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){const s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}}function Ao(n,t,e,i,r,a,o){const s=ka.distanceSqToPoint(n);if(s<e){const l=new F;ka.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ns extends Te{constructor(t,e,i,r,a,o,s,l,c,f=tn){if(f!==tn&&f!==sn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===tn&&(i=Ni),i===void 0&&f===sn&&(i=on),super(null,r,a,o,s,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=s!==void 0?s:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn extends Ge{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const a=t/2,o=e/2,s=Math.floor(i),l=Math.floor(r),c=s+1,f=l+1,h=t/s,u=e/l,m=[],g=[],b=[],p=[];for(let d=0;d<f;d++){const M=d*u-o;for(let T=0;T<c;T++){const v=T*h-a;g.push(v,-M,0),b.push(0,0,1),p.push(T/s),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<s;M++){const T=M+c*d,v=M+c*(d+1),L=M+1+c*(d+1),C=M+1+c*d;m.push(T,v,C),m.push(v,L,C)}this.setIndex(m),this.setAttribute("position",new si(g,3)),this.setAttribute("normal",new si(b,3)),this.setAttribute("uv",new si(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class pc extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ml,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mc extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Is extends Cs{constructor(t=-1,e=1,i=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-t,o=i+t,s=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,s-=f*this.view.offsetY,l=s-f*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xc extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class ks{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ro(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ro();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ro(){return performance.now()}function Co(n,t,e,i){const r=$c(i);switch(e){case ps:return n*t;case xs:return n*t;case $s:return n*t*2;case gs:return n*t/r.components*r.byteLength;case Va:return n*t/r.components*r.byteLength;case _s:return n*t*2/r.components*r.byteLength;case Ha:return n*t*2/r.components*r.byteLength;case ms:return n*t*3/r.components*r.byteLength;case Oe:return n*t*4/r.components*r.byteLength;case Ga:return n*t*4/r.components*r.byteLength;case ir:case nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case da:case ha:return Math.max(n,16)*Math.max(t,8)/4;case ca:case fa:return Math.max(n,8)*Math.max(t,8)/2;case ua:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case or:case Ca:case Pa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bs:case Da:return Math.ceil(n/4)*Math.ceil(t/4)*8;case La:case Na:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $c(n){switch(n){case li:case fs:return{byteLength:1,components:1};case bn:case hs:case ai:return{byteLength:2,components:1};case Oa:case za:return{byteLength:2,components:4};case Ni:case Fa:case ii:return{byteLength:4,components:1};case us:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Us(){let n=null,t=!1,e=null,i=null;function r(a,o){e(a,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function gc(n){const t=new WeakMap;function e(s,l){const c=s.array,f=s.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),s.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:h}}function i(s,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,s),h.length===0)n.bufferSubData(c,0,f);else{h.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<h.length;m++){const g=h[u],b=h[m];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,h[u]=b)}h.length=u+1;for(let m=0,g=h.length;m<g;m++){const b=h[m];n.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=t.get(s);l&&(n.deleteBuffer(l.buffer),t.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const f=t.get(s);(!f||f.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=t.get(s);if(c===void 0)t.set(s,e(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:r,remove:a,update:o}}var _c=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bc=`#ifdef USE_ALPHAHASH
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
#endif`,vc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tc=`#ifdef USE_ALPHATEST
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
#endif`,Mc=`#ifdef USE_AOMAP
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
} // validated`,Dc=`#ifdef USE_IRIDESCENCE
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
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zc=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_GRADIENTMAP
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
}`,sd=`#ifdef USE_LIGHTMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,$d=`struct PhysicalMaterial {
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
}`,gd=`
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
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
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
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
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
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
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tf=`uniform samplerCube tCube;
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Df=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Nf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,Uf=`#define MATCAP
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
}`,Bf=`#define MATCAP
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
}`,Ff=`#define NORMAL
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
}`,qf=`#define TOON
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
}`,Xf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,jf=`#include <common>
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
}`,Zf=`uniform vec3 color;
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
}`,Qf=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:_c,alphahash_pars_fragment:bc,alphamap_fragment:yc,alphamap_pars_fragment:vc,alphatest_fragment:Sc,alphatest_pars_fragment:Tc,aomap_fragment:Ec,aomap_pars_fragment:Mc,batching_pars_vertex:wc,batching_vertex:Ac,begin_vertex:Rc,beginnormal_vertex:Cc,bsdfs:Pc,iridescence_fragment:Dc,bumpmap_pars_fragment:Lc,clipping_planes_fragment:Nc,clipping_planes_pars_fragment:Ic,clipping_planes_pars_vertex:kc,clipping_planes_vertex:Uc,color_fragment:Bc,color_pars_fragment:Fc,color_pars_vertex:Oc,color_vertex:zc,common:Vc,cube_uv_reflection_fragment:Hc,defaultnormal_vertex:Gc,displacementmap_pars_vertex:qc,displacementmap_vertex:Xc,emissivemap_fragment:Wc,emissivemap_pars_fragment:Yc,colorspace_fragment:jc,colorspace_pars_fragment:Zc,envmap_fragment:Qc,envmap_common_pars_fragment:Kc,envmap_pars_fragment:Jc,envmap_pars_vertex:td,envmap_physical_pars_fragment:fd,envmap_vertex:ed,fog_vertex:id,fog_pars_vertex:nd,fog_fragment:rd,fog_pars_fragment:ad,gradientmap_pars_fragment:od,lightmap_pars_fragment:sd,lights_lambert_fragment:ld,lights_lambert_pars_fragment:cd,lights_pars_begin:dd,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:pd,lights_phong_pars_fragment:md,lights_physical_fragment:xd,lights_physical_pars_fragment:$d,lights_fragment_begin:gd,lights_fragment_maps:_d,lights_fragment_end:bd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:Td,map_fragment:Ed,map_pars_fragment:Md,map_particle_fragment:wd,map_particle_pars_fragment:Ad,metalnessmap_fragment:Rd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Pd,morphcolor_vertex:Dd,morphnormal_vertex:Ld,morphtarget_pars_vertex:Nd,morphtarget_vertex:Id,normal_fragment_begin:kd,normal_fragment_maps:Ud,normal_pars_fragment:Bd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:zd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:qd,opaque_fragment:Xd,packing:Wd,premultiplied_alpha_fragment:Yd,project_vertex:jd,dithering_fragment:Zd,dithering_pars_fragment:Qd,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:ef,shadowmap_vertex:nf,shadowmask_pars_fragment:rf,skinbase_vertex:af,skinning_pars_vertex:of,skinning_vertex:sf,skinnormal_vertex:lf,specularmap_fragment:cf,specularmap_pars_fragment:df,tonemapping_fragment:ff,tonemapping_pars_fragment:hf,transmission_fragment:uf,transmission_pars_fragment:pf,uv_pars_fragment:mf,uv_pars_vertex:xf,uv_vertex:$f,worldpos_vertex:gf,background_vert:_f,background_frag:bf,backgroundCube_vert:yf,backgroundCube_frag:vf,cube_vert:Sf,cube_frag:Tf,depth_vert:Ef,depth_frag:Mf,distanceRGBA_vert:wf,distanceRGBA_frag:Af,equirect_vert:Rf,equirect_frag:Cf,linedashed_vert:Pf,linedashed_frag:Df,meshbasic_vert:Lf,meshbasic_frag:Nf,meshlambert_vert:If,meshlambert_frag:kf,meshmatcap_vert:Uf,meshmatcap_frag:Bf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:zf,meshphong_frag:Vf,meshphysical_vert:Hf,meshphysical_frag:Gf,meshtoon_vert:qf,meshtoon_frag:Xf,points_vert:Wf,points_frag:Yf,shadow_vert:jf,shadow_frag:Zf,sprite_vert:Qf,sprite_frag:Kf},lt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Xe={basic:{uniforms:be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:be([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:be([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:be([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:be([lt.points,lt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:be([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:be([lt.common,lt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:be([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:be([lt.sprite,lt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:be([lt.common,lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:be([lt.lights,lt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Xe.physical={uniforms:be([Xe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Qn={r:0,b:0,g:0},Ei=new ci,Jf=new oe;function th(n,t,e,i,r,a,o){const s=new Gt(0);let l=a===!0?0:1,c,f,h=null,u=0,m=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?e:t).get(v)),v}function b(T){let v=!1;const L=g(T);L===null?d(s,l):L&&L.isColor&&(d(L,1),v=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(T,v){const L=g(v);L&&(L.isCubeTexture||L.mapping===hr)?(f===void 0&&(f=new ze(new En(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:cn(Xe.backgroundCube.uniforms),vertexShader:Xe.backgroundCube.vertexShader,fragmentShader:Xe.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,w,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ei.copy(v.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(Ei)),f.material.toneMapped=jt.getTransfer(L.colorSpace)!==te,(h!==L||u!==L.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,h=L,u=L.version,m=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new ze(new Mn(2,2),new ge({name:"BackgroundMaterial",uniforms:cn(Xe.background.uniforms),vertexShader:Xe.background.vertexShader,fragmentShader:Xe.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(L.colorSpace)!==te,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||u!==L.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=L,u=L.version,m=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,v){T.getRGB(Qn,Rs(n)),i.buffers.color.setClear(Qn.r,Qn.g,Qn.b,v,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,v=1){s.set(T),l=v,d(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(s,l)},render:b,addToRenderList:p,dispose:M}}function eh(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let a=r,o=!1;function s(_,A,q,V,Y){let Q=!1;const X=h(V,q,A);a!==X&&(a=X,c(a.object)),Q=m(_,V,q,Y),Q&&g(_,V,q,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(_,A,q,V),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function f(_){return n.deleteVertexArray(_)}function h(_,A,q){const V=q.wireframe===!0;let Y=i[_.id];Y===void 0&&(Y={},i[_.id]=Y);let Q=Y[A.id];Q===void 0&&(Q={},Y[A.id]=Q);let X=Q[V];return X===void 0&&(X=u(l()),Q[V]=X),X}function u(_){const A=[],q=[],V=[];for(let Y=0;Y<e;Y++)A[Y]=0,q[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:q,attributeDivisors:V,object:_,attributes:{},index:null}}function m(_,A,q,V){const Y=a.attributes,Q=A.attributes;let X=0;const J=q.getAttributes();for(const z in J)if(J[z].location>=0){const U=Y[z];let tt=Q[z];if(tt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor)),U===void 0||U.attribute!==tt||tt&&U.data!==tt.data)return!0;X++}return a.attributesNum!==X||a.index!==V}function g(_,A,q,V){const Y={},Q=A.attributes;let X=0;const J=q.getAttributes();for(const z in J)if(J[z].location>=0){let U=Q[z];U===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(U=_.instanceColor));const tt={};tt.attribute=U,U&&U.data&&(tt.data=U.data),Y[z]=tt,X++}a.attributes=Y,a.attributesNum=X,a.index=V}function b(){const _=a.newAttributes;for(let A=0,q=_.length;A<q;A++)_[A]=0}function p(_){d(_,0)}function d(_,A){const q=a.newAttributes,V=a.enabledAttributes,Y=a.attributeDivisors;q[_]=1,V[_]===0&&(n.enableVertexAttribArray(_),V[_]=1),Y[_]!==A&&(n.vertexAttribDivisor(_,A),Y[_]=A)}function M(){const _=a.newAttributes,A=a.enabledAttributes;for(let q=0,V=A.length;q<V;q++)A[q]!==_[q]&&(n.disableVertexAttribArray(q),A[q]=0)}function T(_,A,q,V,Y,Q,X){X===!0?n.vertexAttribIPointer(_,A,q,Y,Q):n.vertexAttribPointer(_,A,q,V,Y,Q)}function v(_,A,q,V){b();const Y=V.attributes,Q=q.getAttributes(),X=A.defaultAttributeValues;for(const J in Q){const z=Q[J];if(z.location>=0){let st=Y[J];if(st===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){const U=st.normalized,tt=st.itemSize,nt=t.get(st);if(nt===void 0)continue;const ot=nt.buffer,I=nt.type,H=nt.bytesPerElement,et=I===n.INT||I===n.UNSIGNED_INT||st.gpuType===Fa;if(st.isInterleavedBufferAttribute){const K=st.data,ct=K.stride,xt=st.offset;if(K.isInstancedInterleavedBuffer){for(let mt=0;mt<z.locationSize;mt++)d(z.location+mt,K.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<z.locationSize;mt++)p(z.location+mt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let mt=0;mt<z.locationSize;mt++)T(z.location+mt,tt/z.locationSize,I,U,ct*H,(xt+tt/z.locationSize*mt)*H,et)}else{if(st.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)d(z.location+K,st.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let K=0;K<z.locationSize;K++)p(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let K=0;K<z.locationSize;K++)T(z.location+K,tt/z.locationSize,I,U,tt*H,tt/z.locationSize*K*H,et)}}else if(X!==void 0){const U=X[J];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(z.location,U);break;case 3:n.vertexAttrib3fv(z.location,U);break;case 4:n.vertexAttrib4fv(z.location,U);break;default:n.vertexAttrib1fv(z.location,U)}}}}M()}function L(){N();for(const _ in i){const A=i[_];for(const q in A){const V=A[q];for(const Y in V)f(V[Y].object),delete V[Y];delete A[q]}delete i[_]}}function C(_){if(i[_.id]===void 0)return;const A=i[_.id];for(const q in A){const V=A[q];for(const Y in V)f(V[Y].object),delete V[Y];delete A[q]}delete i[_.id]}function w(_){for(const A in i){const q=i[A];if(q[_.id]===void 0)continue;const V=q[_.id];for(const Y in V)f(V[Y].object),delete V[Y];delete q[_.id]}}function N(){y(),o=!0,a!==r&&(a=r,c(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:N,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:p,disableUnusedAttributes:M}}function ih(n,t,e){let i;function r(c){i=c}function a(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function s(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=f[g];e.update(m,i,1)}function l(c,f,h,u){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],f[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let g=0;for(let b=0;b<h;b++)g+=f[b]*u[b];e.update(g,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function nh(n,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Oe&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){const N=w===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==li&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ii&&!N)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:L,maxSamples:C}}function rh(n){const t=this;let e=null,i=0,r=!1,a=!1;const o=new Ai,s=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const m=h.length!==0||u||i!==0||r;return r=u,i=h.length,m},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,m){const g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||a&&!p)a?f(null):c();else{const M=a?0:i,T=M*4;let v=d.clippingState||null;l.value=v,v=f(g,u,T,m);for(let L=0;L!==T;++L)v[L]=e[L];d.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,m,g){const b=h!==null?h.length:0;let p=null;if(b!==0){if(p=l.value,g!==!0||p===null){const d=m+b*4,M=u.matrixWorldInverse;s.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,v=m;T!==b;++T,v+=4)o.copy(h[T]).applyMatrix4(M,s),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}function ah(n){let t=new WeakMap;function e(o,s){return s===aa?o.mapping=rn:s===oa&&(o.mapping=an),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===aa||s===oa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new cc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const s=o.target;s.removeEventListener("dispose",r);const l=t.get(s);l!==void 0&&(t.delete(s),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Qi=4,Po=[.125,.215,.35,.446,.526,.582],Pi=20,zr=new Is,Do=new Gt;let Vr=null,Hr=0,Gr=0,qr=!1;const Ri=(1+Math.sqrt(5))/2,ji=1/Ri,Lo=[new F(-Ri,ji,0),new F(Ri,ji,0),new F(-ji,0,Ri),new F(ji,0,Ri),new F(0,Ri,-ji),new F(0,Ri,ji),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],oh=new F;class No{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,a={}){const{size:o=256,position:s=oh}=a;Vr=this._renderer.getRenderTarget(),Hr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,s),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ko(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Hr,Gr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Kn(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rn||t.mapping===an?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Hr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ai,format:Oe,colorSpace:ln,depthBuffer:!1},r=Io(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Io(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sh(a)),this._blurMaterial=lh(a,t,e)}return r}_compileMaterial(t){const e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,zr)}_sceneToCubeUV(t,e,i,r,a){const l=new Le(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(Do),h.toneMapping=$i,h.autoClear=!1;const g=new Xa({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),b=new ze(new En,g);let p=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,p=!0):(g.color.copy(Do),p=!0);for(let M=0;M<6;M++){const T=M%3;T===0?(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[M],a.y,a.z)):T===1?(l.up.set(0,0,c[M]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[M],a.z)):(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[M]));const v=this._cubeSize;Kn(r,T*v,M>2?v:0,v,v),h.setRenderTarget(r),p&&h.render(b,l),h.render(t,l)}b.geometry.dispose(),b.material.dispose(),h.toneMapping=m,h.autoClear=u,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===rn||t.mapping===an;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ko());const a=r?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=t;const l=this._cubeSize;Kn(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,zr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Lo[(r-a-1)%Lo.length];this._blur(t,a-1,a,o,s)}e.autoClear=i}_blur(t,e,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",a),this._halfBlur(o,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,o,s){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ze(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Pi-1),b=a/g,p=isFinite(a)?1+Math.floor(f*b):Pi;p>Pi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);const d=[];let M=0;for(let w=0;w<Pi;++w){const N=w/b,y=Math.exp(-N*N/2);d.push(y),w===0?M+=y:w<p&&(M+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=o==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:T}=this;u.dTheta.value=g,u.mipInt.value=T-i;const v=this._sizeLods[r],L=3*v*(r>T-Qi?r-T+Qi:0),C=4*(this._cubeSize-v);Kn(e,L,C,3*v,2*v),l.setRenderTarget(e),l.render(h,zr)}}function sh(n){const t=[],e=[],i=[];let r=n;const a=n-Qi+1+Po.length;for(let o=0;o<a;o++){const s=Math.pow(2,r);e.push(s);let l=1/s;o>n-Qi?l=Po[o-n+Qi-1]:o===0&&(l=0),i.push(l);const c=1/(s-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,g=6,b=3,p=2,d=1,M=new Float32Array(b*g*m),T=new Float32Array(p*g*m),v=new Float32Array(d*g*m);for(let C=0;C<m;C++){const w=C%3*2/3-1,N=C>2?0:-1,y=[w,N,0,w+2/3,N,0,w+2/3,N+1,0,w,N,0,w+2/3,N+1,0,w,N+1,0];M.set(y,b*g*C),T.set(u,p*g*C);const _=[C,C,C,C,C,C];v.set(_,d*g*C)}const L=new Ge;L.setAttribute("position",new pe(M,b)),L.setAttribute("uv",new pe(T,p)),L.setAttribute("faceIndex",new pe(v,d)),t.push(L),r>Qi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Io(n,t,e){const i=new He(n,t,e);return i.texture.mapping=hr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kn(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function lh(n,t,e){const i=new Float32Array(Pi),r=new F(0,1,0);return new ge({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ko(){return new ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Uo(){return new ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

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
	`}function ch(n){let t=new WeakMap,e=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===aa||l===oa,f=l===rn||l===an;if(c||f){let h=t.get(s);const u=h!==void 0?h.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return e===null&&(e=new No(n)),h=c?e.fromEquirectangular(s,h):e.fromCubemap(s,h),h.texture.pmremVersion=s.pmremVersion,t.set(s,h),h.texture;if(h!==void 0)return h.texture;{const m=s.image;return c&&m&&m.height>0||f&&m&&r(m)?(e===null&&(e=new No(n)),h=c?e.fromEquirectangular(s):e.fromCubemap(s),h.texture.pmremVersion=s.pmremVersion,t.set(s,h),s.addEventListener("dispose",a),h.texture):null}}}return s}function r(s){let l=0;const c=6;for(let f=0;f<c;f++)s[f]!==void 0&&l++;return l===c}function a(s){const l=s.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function dh(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&wi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fh(n,t,e,i){const r={},a=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];const m=a.get(u);m&&(t.remove(m),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function s(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const m in u)t.update(u[m],n.ARRAY_BUFFER)}function c(h){const u=[],m=h.index,g=h.attributes.position;let b=0;if(m!==null){const M=m.array;b=m.version;for(let T=0,v=M.length;T<v;T+=3){const L=M[T+0],C=M[T+1],w=M[T+2];u.push(L,C,C,w,w,L)}}else if(g!==void 0){const M=g.array;b=g.version;for(let T=0,v=M.length/3-1;T<v;T+=3){const L=T+0,C=T+1,w=T+2;u.push(L,C,C,w,w,L)}}else return;const p=new(vs(u)?As:ws)(u,1);p.version=b;const d=a.get(h);d&&t.remove(d),a.set(h,p)}function f(h){const u=a.get(h);if(u){const m=h.index;m!==null&&u.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:s,update:l,getWireframeAttribute:f}}function hh(n,t,e){let i;function r(u){i=u}let a,o;function s(u){a=u.type,o=u.bytesPerElement}function l(u,m){n.drawElements(i,m,a,u*o),e.update(m,i,1)}function c(u,m,g){g!==0&&(n.drawElementsInstanced(i,m,a,u*o,g),e.update(m,i,g))}function f(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,u,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function h(u,m,g,b){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/o,m[d],b[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,a,u,0,b,0,g);let d=0;for(let M=0;M<g;M++)d+=m[M]*b[M];e.update(d,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function uh(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=s*(a/3);break;case n.LINES:e.lines+=s*(a/2);break;case n.LINE_STRIP:e.lines+=s*(a-1);break;case n.LINE_LOOP:e.lines+=s*a;break;case n.POINTS:e.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function ph(n,t,e){const i=new WeakMap,r=new ae;function a(o,s,l){const c=o.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(s);if(u===void 0||u.count!==h){let _=function(){N.dispose(),i.delete(s),s.removeEventListener("dispose",_)};var m=_;u!==void 0&&u.texture.dispose();const g=s.morphAttributes.position!==void 0,b=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],M=s.morphAttributes.normal||[],T=s.morphAttributes.color||[];let v=0;g===!0&&(v=1),b===!0&&(v=2),p===!0&&(v=3);let L=s.attributes.position.count*v,C=1;L>t.maxTextureSize&&(C=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const w=new Float32Array(L*C*4*h),N=new Ss(w,L,C,h);N.type=ii,N.needsUpdate=!0;const y=v*4;for(let A=0;A<h;A++){const q=d[A],V=M[A],Y=T[A],Q=L*C*4*A;for(let X=0;X<q.count;X++){const J=X*y;g===!0&&(r.fromBufferAttribute(q,X),w[Q+J+0]=r.x,w[Q+J+1]=r.y,w[Q+J+2]=r.z,w[Q+J+3]=0),b===!0&&(r.fromBufferAttribute(V,X),w[Q+J+4]=r.x,w[Q+J+5]=r.y,w[Q+J+6]=r.z,w[Q+J+7]=0),p===!0&&(r.fromBufferAttribute(Y,X),w[Q+J+8]=r.x,w[Q+J+9]=r.y,w[Q+J+10]=r.z,w[Q+J+11]=Y.itemSize===4?r.w:1)}}u={count:h,texture:N,size:new Ot(L,C)},i.set(s,u),s.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const b=s.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",b),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function mh(n,t,e,i){let r=new WeakMap;function a(l){const c=i.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function o(){r=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}const Bs=new Te,Bo=new Ns(1,1),Fs=new Ss,Os=new Wl,zs=new Ps,Fo=[],Oo=[],zo=new Float32Array(16),Vo=new Float32Array(9),Ho=new Float32Array(4);function hn(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let a=Fo[r];if(a===void 0&&(a=new Float32Array(r),Fo[r]=a),t!==0){i.toArray(a,0);for(let o=1,s=0;o!==t;++o)s+=e,n[o].toArray(a,s)}return a}function de(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pr(n,t){let e=Oo[t];e===void 0&&(e=new Int32Array(t),Oo[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xh(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $h(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2fv(this.addr,t),fe(e,t)}}function gh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;n.uniform3fv(this.addr,t),fe(e,t)}}function _h(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4fv(this.addr,t),fe(e,t)}}function bh(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Ho.set(i),n.uniformMatrix2fv(this.addr,!1,Ho),fe(e,i)}}function yh(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Vo.set(i),n.uniformMatrix3fv(this.addr,!1,Vo),fe(e,i)}}function vh(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;zo.set(i),n.uniformMatrix4fv(this.addr,!1,zo),fe(e,i)}}function Sh(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Th(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2iv(this.addr,t),fe(e,t)}}function Eh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3iv(this.addr,t),fe(e,t)}}function Mh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4iv(this.addr,t),fe(e,t)}}function wh(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ah(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2uiv(this.addr,t),fe(e,t)}}function Rh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3uiv(this.addr,t),fe(e,t)}}function Ch(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4uiv(this.addr,t),fe(e,t)}}function Ph(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Bo.compareFunction=ys,a=Bo):a=Bs,e.setTexture2D(t||a,r)}function Dh(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Os,r)}function Lh(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||zs,r)}function Nh(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Fs,r)}function Ih(n){switch(n){case 5126:return xh;case 35664:return $h;case 35665:return gh;case 35666:return _h;case 35674:return bh;case 35675:return yh;case 35676:return vh;case 5124:case 35670:return Sh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return Mh;case 5125:return wh;case 36294:return Ah;case 36295:return Rh;case 36296:return Ch;case 35678:case 36198:case 36298:case 36306:case 35682:return Ph;case 35679:case 36299:case 36307:return Dh;case 35680:case 36300:case 36308:case 36293:return Lh;case 36289:case 36303:case 36311:case 36292:return Nh}}function kh(n,t){n.uniform1fv(this.addr,t)}function Uh(n,t){const e=hn(t,this.size,2);n.uniform2fv(this.addr,e)}function Bh(n,t){const e=hn(t,this.size,3);n.uniform3fv(this.addr,e)}function Fh(n,t){const e=hn(t,this.size,4);n.uniform4fv(this.addr,e)}function Oh(n,t){const e=hn(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zh(n,t){const e=hn(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vh(n,t){const e=hn(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hh(n,t){n.uniform1iv(this.addr,t)}function Gh(n,t){n.uniform2iv(this.addr,t)}function qh(n,t){n.uniform3iv(this.addr,t)}function Xh(n,t){n.uniform4iv(this.addr,t)}function Wh(n,t){n.uniform1uiv(this.addr,t)}function Yh(n,t){n.uniform2uiv(this.addr,t)}function jh(n,t){n.uniform3uiv(this.addr,t)}function Zh(n,t){n.uniform4uiv(this.addr,t)}function Qh(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Bs,a[o])}function Kh(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Os,a[o])}function Jh(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||zs,a[o])}function tu(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Fs,a[o])}function eu(n){switch(n){case 5126:return kh;case 35664:return Uh;case 35665:return Bh;case 35666:return Fh;case 35674:return Oh;case 35675:return zh;case 35676:return Vh;case 5124:case 35670:return Hh;case 35667:case 35671:return Gh;case 35668:case 35672:return qh;case 35669:case 35673:return Xh;case 5125:return Wh;case 36294:return Yh;case 36295:return jh;case 36296:return Zh;case 35678:case 36198:case 36298:case 36306:case 35682:return Qh;case 35679:case 36299:case 36307:return Kh;case 35680:case 36300:case 36308:case 36293:return Jh;case 36289:case 36303:case 36311:case 36292:return tu}}class iu{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ih(e.type)}}class nu{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eu(e.type)}}class ru{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(t,e[s.id],i)}}}const Xr=/(\w+)(\])?(\[|\.)?/g;function Go(n,t){n.seq.push(t),n.map[t.id]=t}function au(n,t,e){const i=n.name,r=i.length;for(Xr.lastIndex=0;;){const a=Xr.exec(i),o=Xr.lastIndex;let s=a[1];const l=a[2]==="]",c=a[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===r){Go(e,c===void 0?new iu(s,n,t):new nu(s,n,t));break}else{let h=e.map[s];h===void 0&&(h=new ru(s),Go(e,h)),e=h}}}class sr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);au(a,o,this)}}setValue(t,e,i,r){const a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,o=e.length;a!==o;++a){const s=e[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,a=t.length;r!==a;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function qo(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ou=37297;let su=0;function lu(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===t?">":" "} ${s}: ${e[o]}`)}return i.join(`
`)}const Xo=new kt;function cu(n){jt._getMatrix(Xo,jt.workingColorSpace,n);const t=`mat3( ${Xo.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case lr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wo(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lu(n.getShaderSource(t),o)}else return r}function du(n,t){const e=cu(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fu(n,t){let e;switch(t){case _l:e="Linear";break;case bl:e="Reinhard";break;case yl:e="Cineon";break;case cs:e="ACESFilmic";break;case Sl:e="AgX";break;case Tl:e="Neutral";break;case vl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jn=new F;function hu(){jt.getLuminanceCoefficients(Jn);const n=Jn.x.toFixed(4),t=Jn.y.toFixed(4),e=Jn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uu(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_n).join(`
`)}function pu(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mu(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(t,r),o=a.name;let s=1;a.type===n.FLOAT_MAT2&&(s=2),a.type===n.FLOAT_MAT3&&(s=3),a.type===n.FLOAT_MAT4&&(s=4),e[o]={type:a.type,location:n.getAttribLocation(t,o),locationSize:s}}return e}function _n(n){return n!==""}function Yo(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jo(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(n){return n.replace(xu,gu)}const $u=new Map;function gu(n,t){let e=Bt[t];if(e===void 0){const i=$u.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}const _u=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zo(n){return n.replace(_u,bu)}function bu(n,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Qo(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function yu(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ss?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ks?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function vu(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rn:case an:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Su(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case an:t="ENVMAP_MODE_REFRACTION";break}return t}function Tu(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ls:t="ENVMAP_BLENDING_MULTIPLY";break;case $l:t="ENVMAP_BLENDING_MIX";break;case gl:t="ENVMAP_BLENDING_ADD";break}return t}function Eu(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Mu(n,t,e,i){const r=n.getContext(),a=e.defines;let o=e.vertexShader,s=e.fragmentShader;const l=yu(e),c=vu(e),f=Su(e),h=Tu(e),u=Eu(e),m=uu(e),g=pu(a),b=r.createProgram();let p,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_n).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_n).join(`
`),d.length>0&&(d+=`
`)):(p=[Qo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_n).join(`
`),d=[Qo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Bt.tonemapping_pars_fragment:"",e.toneMapping!==$i?fu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,du("linearToOutputTexel",e.outputColorSpace),hu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_n).join(`
`)),o=Ua(o),o=Yo(o,e),o=jo(o,e),s=Ua(s),s=Yo(s,e),s=jo(s,e),o=Zo(o),s=Zo(s),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===so?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===so?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=M+p+o,v=M+d+s,L=qo(r,r.VERTEX_SHADER,T),C=qo(r,r.FRAGMENT_SHADER,v);r.attachShader(b,L),r.attachShader(b,C),e.index0AttributeName!==void 0?r.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function w(A){if(n.debug.checkShaderErrors){const q=r.getProgramInfoLog(b).trim(),V=r.getShaderInfoLog(L).trim(),Y=r.getShaderInfoLog(C).trim();let Q=!0,X=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,L,C);else{const J=Wo(r,L,"vertex"),z=Wo(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+q+`
`+J+`
`+z)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||Y==="")&&(X=!1);X&&(A.diagnostics={runnable:Q,programLog:q,vertexShader:{log:V,prefix:p},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(L),r.deleteShader(C),N=new sr(r,b),y=mu(r,b)}let N;this.getUniforms=function(){return N===void 0&&w(this),N};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(b,ou)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=su++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=C,this}let wu=0;class Au{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ru(t),e.set(t,i)),i}}class Ru{constructor(t){this.id=wu++,this.code=t,this.usedTimes=0}}function Cu(n,t,e,i,r,a,o){const s=new Es,l=new Au,c=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,_,A,q,V){const Y=q.fog,Q=V.geometry,X=y.isMeshStandardMaterial?q.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),z=J&&J.mapping===hr?J.image.height:null,st=g[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const U=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,tt=U!==void 0?U.length:0;let nt=0;Q.morphAttributes.position!==void 0&&(nt=1),Q.morphAttributes.normal!==void 0&&(nt=2),Q.morphAttributes.color!==void 0&&(nt=3);let ot,I,H,et;if(st){const Kt=Xe[st];ot=Kt.vertexShader,I=Kt.fragmentShader}else ot=y.vertexShader,I=y.fragmentShader,l.update(y),H=l.getVertexShaderID(y),et=l.getFragmentShaderID(y);const K=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),xt=V.isInstancedMesh===!0,mt=V.isBatchedMesh===!0,Ft=!!y.map,zt=!!y.matcap,wt=!!J,E=!!y.aoMap,Jt=!!y.lightMap,Rt=!!y.bumpMap,Nt=!!y.normalMap,vt=!!y.displacementMap,Wt=!!y.emissiveMap,St=!!y.metalnessMap,S=!!y.roughnessMap,x=y.anisotropy>0,k=y.clearcoat>0,j=y.dispersion>0,it=y.iridescence>0,W=y.sheen>0,Tt=y.transmission>0,ht=x&&!!y.anisotropyMap,gt=k&&!!y.clearcoatMap,qt=k&&!!y.clearcoatNormalMap,at=k&&!!y.clearcoatRoughnessMap,_t=it&&!!y.iridescenceMap,At=it&&!!y.iridescenceThicknessMap,Ct=W&&!!y.sheenColorMap,bt=W&&!!y.sheenRoughnessMap,Ht=!!y.specularMap,Ut=!!y.specularColorMap,ee=!!y.specularIntensityMap,R=Tt&&!!y.transmissionMap,dt=Tt&&!!y.thicknessMap,G=!!y.gradientMap,Z=!!y.alphaMap,pt=y.alphaTest>0,ut=!!y.alphaHash,It=!!y.extensions;let ne=$i;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ne=n.toneMapping);const me={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:ot,fragmentShader:I,defines:y.defines,customVertexShaderID:H,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:mt,batchingColor:mt&&V._colorsTexture!==null,instancing:xt,instancingColor:xt&&V.instanceColor!==null,instancingMorph:xt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ln,alphaToCoverage:!!y.alphaToCoverage,map:Ft,matcap:zt,envMap:wt,envMapMode:wt&&J.mapping,envMapCubeUVHeight:z,aoMap:E,lightMap:Jt,bumpMap:Rt,normalMap:Nt,displacementMap:u&&vt,emissiveMap:Wt,normalMapObjectSpace:Nt&&y.normalMapType===Rl,normalMapTangentSpace:Nt&&y.normalMapType===Al,metalnessMap:St,roughnessMap:S,anisotropy:x,anisotropyMap:ht,clearcoat:k,clearcoatMap:gt,clearcoatNormalMap:qt,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:_t,iridescenceThicknessMap:At,sheen:W,sheenColorMap:Ct,sheenRoughnessMap:bt,specularMap:Ht,specularColorMap:Ut,specularIntensityMap:ee,transmission:Tt,transmissionMap:R,thicknessMap:dt,gradientMap:G,opaque:y.transparent===!1&&y.blending===Ki&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:pt,alphaHash:ut,combine:y.combine,mapUv:Ft&&b(y.map.channel),aoMapUv:E&&b(y.aoMap.channel),lightMapUv:Jt&&b(y.lightMap.channel),bumpMapUv:Rt&&b(y.bumpMap.channel),normalMapUv:Nt&&b(y.normalMap.channel),displacementMapUv:vt&&b(y.displacementMap.channel),emissiveMapUv:Wt&&b(y.emissiveMap.channel),metalnessMapUv:St&&b(y.metalnessMap.channel),roughnessMapUv:S&&b(y.roughnessMap.channel),anisotropyMapUv:ht&&b(y.anisotropyMap.channel),clearcoatMapUv:gt&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:qt&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:At&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&b(y.sheenRoughnessMap.channel),specularMapUv:Ht&&b(y.specularMap.channel),specularColorMapUv:Ut&&b(y.specularColorMap.channel),specularIntensityMapUv:ee&&b(y.specularIntensityMap.channel),transmissionMapUv:R&&b(y.transmissionMap.channel),thicknessMapUv:dt&&b(y.thicknessMap.channel),alphaMapUv:Z&&b(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Nt||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Ft||Z),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:nt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ft&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===te,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===We,flipSided:y.side===Se,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function d(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)_.push(A),_.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(_,y),T(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function M(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function T(y,_){s.disableAll(),_.supportsVertexTextures&&s.enable(0),_.instancing&&s.enable(1),_.instancingColor&&s.enable(2),_.instancingMorph&&s.enable(3),_.matcap&&s.enable(4),_.envMap&&s.enable(5),_.normalMapObjectSpace&&s.enable(6),_.normalMapTangentSpace&&s.enable(7),_.clearcoat&&s.enable(8),_.iridescence&&s.enable(9),_.alphaTest&&s.enable(10),_.vertexColors&&s.enable(11),_.vertexAlphas&&s.enable(12),_.vertexUv1s&&s.enable(13),_.vertexUv2s&&s.enable(14),_.vertexUv3s&&s.enable(15),_.vertexTangents&&s.enable(16),_.anisotropy&&s.enable(17),_.alphaHash&&s.enable(18),_.batching&&s.enable(19),_.dispersion&&s.enable(20),_.batchingColor&&s.enable(21),y.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reverseDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),y.push(s.mask)}function v(y){const _=g[y.type];let A;if(_){const q=Xe[_];A=fr.clone(q.uniforms)}else A=y.uniforms;return A}function L(y,_){let A;for(let q=0,V=f.length;q<V;q++){const Y=f[q];if(Y.cacheKey===_){A=Y,++A.usedTimes;break}}return A===void 0&&(A=new Mu(n,_,y,a),f.push(A)),A}function C(y){if(--y.usedTimes===0){const _=f.indexOf(y);f[_]=f[f.length-1],f.pop(),y.destroy()}}function w(y){l.remove(y)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:L,releaseProgram:C,releaseShaderCache:w,programs:f,dispose:N}}function Pu(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let s=n.get(o);return s===void 0&&(s={},n.set(o,s)),s}function i(o){n.delete(o)}function r(o,s,l){n.get(o)[s]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function Du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ko(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jo(){const n=[];let t=0;const e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function o(h,u,m,g,b,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:u,material:m,groupOrder:g,renderOrder:h.renderOrder,z:b,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=b,d.group=p),t++,d}function s(h,u,m,g,b,p){const d=o(h,u,m,g,b,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function l(h,u,m,g,b,p){const d=o(h,u,m,g,b,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function c(h,u){e.length>1&&e.sort(h||Du),i.length>1&&i.sort(u||Ko),r.length>1&&r.sort(u||Ko)}function f(){for(let h=t,u=n.length;h<u;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:s,unshift:l,finish:f,sort:c}}function Lu(){let n=new WeakMap;function t(i,r){const a=n.get(i);let o;return a===void 0?(o=new Jo,n.set(i,[o])):r>=a.length?(o=new Jo,a.push(o)):o=a[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nu(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Gt};break;case"SpotLight":e={position:new F,direction:new F,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Iu(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ku=0;function Uu(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Bu(n){const t=new Nu,e=Iu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,a=new oe,o=new oe;function s(c){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,g=0,b=0,p=0,d=0,M=0,T=0,v=0,L=0,C=0,w=0;c.sort(Uu);for(let y=0,_=c.length;y<_;y++){const A=c[y],q=A.color,V=A.intensity,Y=A.distance,Q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=q.r*V,h+=q.g*V,u+=q.b*V;else if(A.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(A.sh.coefficients[X],V);w++}else if(A.isDirectionalLight){const X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,z=e.get(A);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=A.shadow.matrix,M++}i.directional[m]=X,m++}else if(A.isSpotLight){const X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(q).multiplyScalar(V),X.distance=Y,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,i.spot[b]=X;const J=A.shadow;if(A.map&&(i.spotLightMap[L]=A.map,L++,J.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[b]=J.matrix,A.castShadow){const z=e.get(A);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.spotShadow[b]=z,i.spotShadowMap[b]=Q,v++}b++}else if(A.isRectAreaLight){const X=t.get(A);X.color.copy(q).multiplyScalar(V),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=X,p++}else if(A.isPointLight){const X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){const J=A.shadow,z=e.get(A);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=A.shadow.matrix,T++}i.point[g]=X,g++}else if(A.isHemisphereLight){const X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(V),X.groundColor.copy(A.groundColor).multiplyScalar(V),i.hemi[d]=X,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const N=i.hash;(N.directionalLength!==m||N.pointLength!==g||N.spotLength!==b||N.rectAreaLength!==p||N.hemiLength!==d||N.numDirectionalShadows!==M||N.numPointShadows!==T||N.numSpotShadows!==v||N.numSpotMaps!==L||N.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=v+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=w,N.directionalLength=m,N.pointLength=g,N.spotLength=b,N.rectAreaLength=p,N.hemiLength=d,N.numDirectionalShadows=M,N.numPointShadows=T,N.numSpotShadows=v,N.numSpotMaps=L,N.numLightProbes=w,i.version=ku++)}function l(c,f){let h=0,u=0,m=0,g=0,b=0;const p=f.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const T=c[d];if(T.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),h++}else if(T.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),o.identity(),a.copy(T.matrixWorld),a.premultiply(p),o.extractRotation(a),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),u++}else if(T.isHemisphereLight){const v=i.hemi[b];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(p),b++}}}return{setup:s,setupView:l,state:i}}function ts(n){const t=new Bu(n),e=[],i=[];function r(f){c.camera=f,e.length=0,i.length=0}function a(f){e.push(f)}function o(f){i.push(f)}function s(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:a,pushShadow:o}}function Fu(n){let t=new WeakMap;function e(r,a=0){const o=t.get(r);let s;return o===void 0?(s=new ts(n),t.set(r,[s])):a>=o.length?(s=new ts(n),o.push(s)):s=o[a],s}function i(){t=new WeakMap}return{get:e,dispose:i}}const Ou=`void main() {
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
}`;function Vu(n,t,e){let i=new Ds;const r=new Ot,a=new Ot,o=new ae,s=new pc({depthPacking:wl}),l=new mc,c={},f=e.maxTextureSize,h={[gi]:Se,[Se]:gi,[We]:We},u=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Ou,fragmentShader:zu}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ge;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ze(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let d=this.type;this.render=function(C,w,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const y=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ri),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const V=d!==ei&&this.type===ei,Y=d===ei&&this.type!==ei;for(let Q=0,X=C.length;Q<X;Q++){const J=C[Q],z=J.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const st=z.getFrameExtents();if(r.multiply(st),a.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(a.x=Math.floor(f/st.x),r.x=a.x*st.x,z.mapSize.x=a.x),r.y>f&&(a.y=Math.floor(f/st.y),r.y=a.y*st.y,z.mapSize.y=a.y)),z.map===null||V===!0||Y===!0){const tt=this.type!==ei?{minFilter:Ve,magFilter:Ve}:{};z.map!==null&&z.map.dispose(),z.map=new He(r.x,r.y,tt),z.map.texture.name=J.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const U=z.getViewportCount();for(let tt=0;tt<U;tt++){const nt=z.getViewport(tt);o.set(a.x*nt.x,a.y*nt.y,a.x*nt.z,a.y*nt.w),q.viewport(o),z.updateMatrices(J,tt),i=z.getFrustum(),v(w,N,z.camera,J,this.type)}z.isPointLightShadow!==!0&&this.type===ei&&M(z,N),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,_,A)};function M(C,w){const N=t.update(b);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new He(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(w,null,N,u,b,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(w,null,N,m,b,null)}function T(C,w,N,y){let _=null;const A=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)_=A;else if(_=N.isPointLight===!0?l:s,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const q=_.uuid,V=w.uuid;let Y=c[q];Y===void 0&&(Y={},c[q]=Y);let Q=Y[V];Q===void 0&&(Q=_.clone(),Y[V]=Q,w.addEventListener("dispose",L)),_=Q}if(_.visible=w.visible,_.wireframe=w.wireframe,y===ei?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:h[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,N.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const q=n.properties.get(_);q.light=N}return _}function v(C,w,N,y,_){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===ei)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);const V=t.update(C),Y=C.material;if(Array.isArray(Y)){const Q=V.groups;for(let X=0,J=Q.length;X<J;X++){const z=Q[X],st=Y[z.materialIndex];if(st&&st.visible){const U=T(C,st,y,_);C.onBeforeShadow(n,C,w,N,V,U,z),n.renderBufferDirect(N,null,V,U,C,z),C.onAfterShadow(n,C,w,N,V,U,z)}}}else if(Y.visible){const Q=T(C,Y,y,_);C.onBeforeShadow(n,C,w,N,V,Q,null),n.renderBufferDirect(N,null,V,Q,C,null),C.onAfterShadow(n,C,w,N,V,Q,null)}}const q=C.children;for(let V=0,Y=q.length;V<Y;V++)v(q[V],w,N,y,_)}function L(C){C.target.removeEventListener("dispose",L);for(const N in c){const y=c[N],_=C.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const Hu={[Kr]:Jr,[ta]:na,[ea]:ra,[nn]:ia,[Jr]:Kr,[na]:ta,[ra]:ea,[ia]:nn};function Gu(n,t){function e(){let R=!1;const dt=new ae;let G=null;const Z=new ae(0,0,0,0);return{setMask:function(pt){G!==pt&&!R&&(n.colorMask(pt,pt,pt,pt),G=pt)},setLocked:function(pt){R=pt},setClear:function(pt,ut,It,ne,me){me===!0&&(pt*=ne,ut*=ne,It*=ne),dt.set(pt,ut,It,ne),Z.equals(dt)===!1&&(n.clearColor(pt,ut,It,ne),Z.copy(dt))},reset:function(){R=!1,G=null,Z.set(-1,0,0,0)}}}function i(){let R=!1,dt=!1,G=null,Z=null,pt=null;return{setReversed:function(ut){if(dt!==ut){const It=t.get("EXT_clip_control");dt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const ne=pt;pt=null,this.setClear(ne)}dt=ut},getReversed:function(){return dt},setTest:function(ut){ut?K(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(ut){G!==ut&&!R&&(n.depthMask(ut),G=ut)},setFunc:function(ut){if(dt&&(ut=Hu[ut]),Z!==ut){switch(ut){case Kr:n.depthFunc(n.NEVER);break;case Jr:n.depthFunc(n.ALWAYS);break;case ta:n.depthFunc(n.LESS);break;case nn:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case ia:n.depthFunc(n.GEQUAL);break;case na:n.depthFunc(n.GREATER);break;case ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ut}},setLocked:function(ut){R=ut},setClear:function(ut){pt!==ut&&(dt&&(ut=1-ut),n.clearDepth(ut),pt=ut)},reset:function(){R=!1,G=null,Z=null,pt=null,dt=!1}}}function r(){let R=!1,dt=null,G=null,Z=null,pt=null,ut=null,It=null,ne=null,me=null;return{setTest:function(Kt){R||(Kt?K(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(Kt){dt!==Kt&&!R&&(n.stencilMask(Kt),dt=Kt)},setFunc:function(Kt,Ne,je){(G!==Kt||Z!==Ne||pt!==je)&&(n.stencilFunc(Kt,Ne,je),G=Kt,Z=Ne,pt=je)},setOp:function(Kt,Ne,je){(ut!==Kt||It!==Ne||ne!==je)&&(n.stencilOp(Kt,Ne,je),ut=Kt,It=Ne,ne=je)},setLocked:function(Kt){R=Kt},setClear:function(Kt){me!==Kt&&(n.clearStencil(Kt),me=Kt)},reset:function(){R=!1,dt=null,G=null,Z=null,pt=null,ut=null,It=null,ne=null,me=null}}}const a=new e,o=new i,s=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,m=[],g=null,b=!1,p=null,d=null,M=null,T=null,v=null,L=null,C=null,w=new Gt(0,0,0),N=0,y=!1,_=null,A=null,q=null,V=null,Y=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=J>=2);let st=null,U={};const tt=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),ot=new ae().fromArray(tt),I=new ae().fromArray(nt);function H(R,dt,G,Z){const pt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(R,ut),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<G;It++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(dt+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ut}const et={};et[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),K(n.DEPTH_TEST),o.setFunc(nn),Rt(!1),Nt(io),K(n.CULL_FACE),E(ri);function K(R){f[R]!==!0&&(n.enable(R),f[R]=!0)}function ct(R){f[R]!==!1&&(n.disable(R),f[R]=!1)}function xt(R,dt){return h[R]!==dt?(n.bindFramebuffer(R,dt),h[R]=dt,R===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=dt),R===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function mt(R,dt){let G=m,Z=!1;if(R){G=u.get(dt),G===void 0&&(G=[],u.set(dt,G));const pt=R.textures;if(G.length!==pt.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,It=pt.length;ut<It;ut++)G[ut]=n.COLOR_ATTACHMENT0+ut;G.length=pt.length,Z=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,Z=!0);Z&&n.drawBuffers(G)}function Ft(R){return g!==R?(n.useProgram(R),g=R,!0):!1}const zt={[Ci]:n.FUNC_ADD,[tl]:n.FUNC_SUBTRACT,[el]:n.FUNC_REVERSE_SUBTRACT};zt[il]=n.MIN,zt[nl]=n.MAX;const wt={[rl]:n.ZERO,[al]:n.ONE,[ol]:n.SRC_COLOR,[Zr]:n.SRC_ALPHA,[hl]:n.SRC_ALPHA_SATURATE,[dl]:n.DST_COLOR,[ll]:n.DST_ALPHA,[sl]:n.ONE_MINUS_SRC_COLOR,[Qr]:n.ONE_MINUS_SRC_ALPHA,[fl]:n.ONE_MINUS_DST_COLOR,[cl]:n.ONE_MINUS_DST_ALPHA,[ul]:n.CONSTANT_COLOR,[pl]:n.ONE_MINUS_CONSTANT_COLOR,[ml]:n.CONSTANT_ALPHA,[xl]:n.ONE_MINUS_CONSTANT_ALPHA};function E(R,dt,G,Z,pt,ut,It,ne,me,Kt){if(R===ri){b===!0&&(ct(n.BLEND),b=!1);return}if(b===!1&&(K(n.BLEND),b=!0),R!==Js){if(R!==p||Kt!==y){if((d!==Ci||v!==Ci)&&(n.blendEquation(n.FUNC_ADD),d=Ci,v=Ci),Kt)switch(R){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.ONE,n.ONE);break;case no:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ro:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case no:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ro:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,T=null,L=null,C=null,w.set(0,0,0),N=0,p=R,y=Kt}return}pt=pt||dt,ut=ut||G,It=It||Z,(dt!==d||pt!==v)&&(n.blendEquationSeparate(zt[dt],zt[pt]),d=dt,v=pt),(G!==M||Z!==T||ut!==L||It!==C)&&(n.blendFuncSeparate(wt[G],wt[Z],wt[ut],wt[It]),M=G,T=Z,L=ut,C=It),(ne.equals(w)===!1||me!==N)&&(n.blendColor(ne.r,ne.g,ne.b,me),w.copy(ne),N=me),p=R,y=!1}function Jt(R,dt){R.side===We?ct(n.CULL_FACE):K(n.CULL_FACE);let G=R.side===Se;dt&&(G=!G),Rt(G),R.blending===Ki&&R.transparent===!1?E(ri):E(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),a.setMask(R.colorWrite);const Z=R.stencilWrite;s.setTest(Z),Z&&(s.setMask(R.stencilWriteMask),s.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),s.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Wt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(R){_!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),_=R)}function Nt(R){R!==Zs?(K(n.CULL_FACE),R!==A&&(R===io?n.cullFace(n.BACK):R===Qs?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),A=R}function vt(R){R!==q&&(X&&n.lineWidth(R),q=R)}function Wt(R,dt,G){R?(K(n.POLYGON_OFFSET_FILL),(V!==dt||Y!==G)&&(n.polygonOffset(dt,G),V=dt,Y=G)):ct(n.POLYGON_OFFSET_FILL)}function St(R){R?K(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function S(R){R===void 0&&(R=n.TEXTURE0+Q-1),st!==R&&(n.activeTexture(R),st=R)}function x(R,dt,G){G===void 0&&(st===null?G=n.TEXTURE0+Q-1:G=st);let Z=U[G];Z===void 0&&(Z={type:void 0,texture:void 0},U[G]=Z),(Z.type!==R||Z.texture!==dt)&&(st!==G&&(n.activeTexture(G),st=G),n.bindTexture(R,dt||et[R]),Z.type=R,Z.texture=dt)}function k(){const R=U[st];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function j(){try{n.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{n.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function gt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function qt(){try{n.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{n.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _t(){try{n.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function At(){try{n.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(R){ot.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),ot.copy(R))}function bt(R){I.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),I.copy(R))}function Ht(R,dt){let G=c.get(dt);G===void 0&&(G=new WeakMap,c.set(dt,G));let Z=G.get(R);Z===void 0&&(Z=n.getUniformBlockIndex(dt,R.name),G.set(R,Z))}function Ut(R,dt){const Z=c.get(dt).get(R);l.get(dt)!==Z&&(n.uniformBlockBinding(dt,Z,R.__bindingPointIndex),l.set(dt,Z))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},st=null,U={},h={},u=new WeakMap,m=[],g=null,b=!1,p=null,d=null,M=null,T=null,v=null,L=null,C=null,w=new Gt(0,0,0),N=0,y=!1,_=null,A=null,q=null,V=null,Y=null,ot.set(0,0,n.canvas.width,n.canvas.height),I.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:K,disable:ct,bindFramebuffer:xt,drawBuffers:mt,useProgram:Ft,setBlending:E,setMaterial:Jt,setFlipSided:Rt,setCullFace:Nt,setLineWidth:vt,setPolygonOffset:Wt,setScissorTest:St,activeTexture:S,bindTexture:x,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:_t,texImage3D:At,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:qt,texStorage3D:at,texSubImage2D:W,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Ct,viewport:bt,reset:ee}}function qu(n,t,e,i,r,a,o){const s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,f=new WeakMap;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return m?new OffscreenCanvas(S,x):dr("canvas")}function b(S,x,k){let j=1;const it=St(S);if((it.width>k||it.height>k)&&(j=k/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const W=Math.floor(j*it.width),Tt=Math.floor(j*it.height);h===void 0&&(h=g(W,Tt));const ht=x?g(W,Tt):h;return ht.width=W,ht.height=Tt,ht.getContext("2d").drawImage(S,0,0,W,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+W+"x"+Tt+")."),ht}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),S;return S}function p(S){return S.generateMipmaps}function d(S){n.generateMipmap(S)}function M(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(S,x,k,j,it=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let W=x;if(x===n.RED&&(k===n.FLOAT&&(W=n.R32F),k===n.HALF_FLOAT&&(W=n.R16F),k===n.UNSIGNED_BYTE&&(W=n.R8)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.R8UI),k===n.UNSIGNED_SHORT&&(W=n.R16UI),k===n.UNSIGNED_INT&&(W=n.R32UI),k===n.BYTE&&(W=n.R8I),k===n.SHORT&&(W=n.R16I),k===n.INT&&(W=n.R32I)),x===n.RG&&(k===n.FLOAT&&(W=n.RG32F),k===n.HALF_FLOAT&&(W=n.RG16F),k===n.UNSIGNED_BYTE&&(W=n.RG8)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RG8UI),k===n.UNSIGNED_SHORT&&(W=n.RG16UI),k===n.UNSIGNED_INT&&(W=n.RG32UI),k===n.BYTE&&(W=n.RG8I),k===n.SHORT&&(W=n.RG16I),k===n.INT&&(W=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RGB8UI),k===n.UNSIGNED_SHORT&&(W=n.RGB16UI),k===n.UNSIGNED_INT&&(W=n.RGB32UI),k===n.BYTE&&(W=n.RGB8I),k===n.SHORT&&(W=n.RGB16I),k===n.INT&&(W=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),k===n.UNSIGNED_INT&&(W=n.RGBA32UI),k===n.BYTE&&(W=n.RGBA8I),k===n.SHORT&&(W=n.RGBA16I),k===n.INT&&(W=n.RGBA32I)),x===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),x===n.RGBA){const Tt=it?lr:jt.getTransfer(j);k===n.FLOAT&&(W=n.RGBA32F),k===n.HALF_FLOAT&&(W=n.RGBA16F),k===n.UNSIGNED_BYTE&&(W=Tt===te?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(S,x){let k;return S?x===null||x===Ni||x===on?k=n.DEPTH24_STENCIL8:x===ii?k=n.DEPTH32F_STENCIL8:x===bn&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ni||x===on?k=n.DEPTH_COMPONENT24:x===ii?k=n.DEPTH_COMPONENT32F:x===bn&&(k=n.DEPTH_COMPONENT16),k}function L(S,x){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ve&&S.minFilter!==Ye?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function C(S){const x=S.target;x.removeEventListener("dispose",C),N(x),x.isVideoTexture&&f.delete(x)}function w(S){const x=S.target;x.removeEventListener("dispose",w),_(x)}function N(S){const x=i.get(S);if(x.__webglInit===void 0)return;const k=S.source,j=u.get(k);if(j){const it=j[x.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(S),Object.keys(j).length===0&&u.delete(k)}i.remove(S)}function y(S){const x=i.get(S);n.deleteTexture(x.__webglTexture);const k=S.source,j=u.get(k);delete j[x.__cacheKey],o.memory.textures--}function _(S){const x=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let it=0;it<x.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(x.__webglFramebuffer[j][it]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=S.textures;for(let j=0,it=k.length;j<it;j++){const W=i.get(k[j]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),o.memory.textures--),i.remove(k[j])}i.remove(S)}let A=0;function q(){A=0}function V(){const S=A;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),A+=1,S}function Y(S){const x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function Q(S,x){const k=i.get(S);if(S.isVideoTexture&&vt(S),S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){const j=S.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(k,S,x);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function X(S,x){const k=i.get(S);if(S.version>0&&k.__version!==S.version){I(k,S,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function J(S,x){const k=i.get(S);if(S.version>0&&k.__version!==S.version){I(k,S,x);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function z(S,x){const k=i.get(S);if(S.version>0&&k.__version!==S.version){H(k,S,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}const st={[sa]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},U={[Ve]:n.NEAREST,[El]:n.NEAREST_MIPMAP_NEAREST,[Cn]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[$r]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},tt={[Cl]:n.NEVER,[kl]:n.ALWAYS,[Pl]:n.LESS,[ys]:n.LEQUAL,[Dl]:n.EQUAL,[Il]:n.GEQUAL,[Ll]:n.GREATER,[Nl]:n.NOTEQUAL};function nt(S,x){if(x.type===ii&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ye||x.magFilter===$r||x.magFilter===Cn||x.magFilter===Li||x.minFilter===Ye||x.minFilter===$r||x.minFilter===Cn||x.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,st[x.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,st[x.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,st[x.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,U[x.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,U[x.minFilter]),x.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,tt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ve||x.minFilter!==Cn&&x.minFilter!==Li||x.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ot(S,x){let k=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",C));const j=x.source;let it=u.get(j);it===void 0&&(it={},u.set(j,it));const W=Y(x);if(W!==S.__cacheKey){it[W]===void 0&&(it[W]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[W].usedTimes++;const Tt=it[S.__cacheKey];Tt!==void 0&&(it[S.__cacheKey].usedTimes--,Tt.usedTimes===0&&y(x)),S.__cacheKey=W,S.__webglTexture=it[W].texture}return k}function I(S,x,k){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const it=ot(S,x),W=x.source;e.bindTexture(j,S.__webglTexture,n.TEXTURE0+k);const Tt=i.get(W);if(W.version!==Tt.__version||it===!0){e.activeTexture(n.TEXTURE0+k);const ht=jt.getPrimaries(jt.workingColorSpace),gt=x.colorSpace===xi?null:jt.getPrimaries(x.colorSpace),qt=x.colorSpace===xi||ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let at=b(x.image,!1,r.maxTextureSize);at=Wt(x,at);const _t=a.convert(x.format,x.colorSpace),At=a.convert(x.type);let Ct=T(x.internalFormat,_t,At,x.colorSpace,x.isVideoTexture);nt(j,x);let bt;const Ht=x.mipmaps,Ut=x.isVideoTexture!==!0,ee=Tt.__version===void 0||it===!0,R=W.dataReady,dt=L(x,at);if(x.isDepthTexture)Ct=v(x.format===sn,x.type),ee&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,Ct,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ct,at.width,at.height,0,_t,At,null));else if(x.isDataTexture)if(Ht.length>0){Ut&&ee&&e.texStorage2D(n.TEXTURE_2D,dt,Ct,Ht[0].width,Ht[0].height);for(let G=0,Z=Ht.length;G<Z;G++)bt=Ht[G],Ut?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,bt.width,bt.height,_t,At,bt.data):e.texImage2D(n.TEXTURE_2D,G,Ct,bt.width,bt.height,0,_t,At,bt.data);x.generateMipmaps=!1}else Ut?(ee&&e.texStorage2D(n.TEXTURE_2D,dt,Ct,at.width,at.height),R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,_t,At,at.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,at.width,at.height,0,_t,At,at.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ut&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Ct,Ht[0].width,Ht[0].height,at.depth);for(let G=0,Z=Ht.length;G<Z;G++)if(bt=Ht[G],x.format!==Oe)if(_t!==null)if(Ut){if(R)if(x.layerUpdates.size>0){const pt=Co(bt.width,bt.height,x.format,x.type);for(const ut of x.layerUpdates){const It=bt.data.subarray(ut*pt/bt.data.BYTES_PER_ELEMENT,(ut+1)*pt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,ut,bt.width,bt.height,1,_t,It)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,bt.width,bt.height,at.depth,_t,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Ct,bt.width,bt.height,at.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?R&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,bt.width,bt.height,at.depth,_t,At,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,G,Ct,bt.width,bt.height,at.depth,0,_t,At,bt.data)}else{Ut&&ee&&e.texStorage2D(n.TEXTURE_2D,dt,Ct,Ht[0].width,Ht[0].height);for(let G=0,Z=Ht.length;G<Z;G++)bt=Ht[G],x.format!==Oe?_t!==null?Ut?R&&e.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,bt.width,bt.height,_t,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,G,Ct,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,bt.width,bt.height,_t,At,bt.data):e.texImage2D(n.TEXTURE_2D,G,Ct,bt.width,bt.height,0,_t,At,bt.data)}else if(x.isDataArrayTexture)if(Ut){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Ct,at.width,at.height,at.depth),R)if(x.layerUpdates.size>0){const G=Co(at.width,at.height,x.format,x.type);for(const Z of x.layerUpdates){const pt=at.data.subarray(Z*G/at.data.BYTES_PER_ELEMENT,(Z+1)*G/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,at.width,at.height,1,_t,At,pt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,At,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,at.width,at.height,at.depth,0,_t,At,at.data);else if(x.isData3DTexture)Ut?(ee&&e.texStorage3D(n.TEXTURE_3D,dt,Ct,at.width,at.height,at.depth),R&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,At,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,at.width,at.height,at.depth,0,_t,At,at.data);else if(x.isFramebufferTexture){if(ee)if(Ut)e.texStorage2D(n.TEXTURE_2D,dt,Ct,at.width,at.height);else{let G=at.width,Z=at.height;for(let pt=0;pt<dt;pt++)e.texImage2D(n.TEXTURE_2D,pt,Ct,G,Z,0,_t,At,null),G>>=1,Z>>=1}}else if(Ht.length>0){if(Ut&&ee){const G=St(Ht[0]);e.texStorage2D(n.TEXTURE_2D,dt,Ct,G.width,G.height)}for(let G=0,Z=Ht.length;G<Z;G++)bt=Ht[G],Ut?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,_t,At,bt):e.texImage2D(n.TEXTURE_2D,G,Ct,_t,At,bt);x.generateMipmaps=!1}else if(Ut){if(ee){const G=St(at);e.texStorage2D(n.TEXTURE_2D,dt,Ct,G.width,G.height)}R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,At,at)}else e.texImage2D(n.TEXTURE_2D,0,Ct,_t,At,at);p(x)&&d(j),Tt.__version=W.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function H(S,x,k){if(x.image.length!==6)return;const j=ot(S,x),it=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+k);const W=i.get(it);if(it.version!==W.__version||j===!0){e.activeTexture(n.TEXTURE0+k);const Tt=jt.getPrimaries(jt.workingColorSpace),ht=x.colorSpace===xi?null:jt.getPrimaries(x.colorSpace),gt=x.colorSpace===xi||Tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const qt=x.isCompressedTexture||x.image[0].isCompressedTexture,at=x.image[0]&&x.image[0].isDataTexture,_t=[];for(let Z=0;Z<6;Z++)!qt&&!at?_t[Z]=b(x.image[Z],!0,r.maxCubemapSize):_t[Z]=at?x.image[Z].image:x.image[Z],_t[Z]=Wt(x,_t[Z]);const At=_t[0],Ct=a.convert(x.format,x.colorSpace),bt=a.convert(x.type),Ht=T(x.internalFormat,Ct,bt,x.colorSpace),Ut=x.isVideoTexture!==!0,ee=W.__version===void 0||j===!0,R=it.dataReady;let dt=L(x,At);nt(n.TEXTURE_CUBE_MAP,x);let G;if(qt){Ut&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Ht,At.width,At.height);for(let Z=0;Z<6;Z++){G=_t[Z].mipmaps;for(let pt=0;pt<G.length;pt++){const ut=G[pt];x.format!==Oe?Ct!==null?Ut?R&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,0,0,ut.width,ut.height,Ct,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,Ht,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,0,0,ut.width,ut.height,Ct,bt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,Ht,ut.width,ut.height,0,Ct,bt,ut.data)}}}else{if(G=x.mipmaps,Ut&&ee){G.length>0&&dt++;const Z=St(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Ht,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(at){Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_t[Z].width,_t[Z].height,Ct,bt,_t[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,_t[Z].width,_t[Z].height,0,Ct,bt,_t[Z].data);for(let pt=0;pt<G.length;pt++){const It=G[pt].image[Z].image;Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,0,0,It.width,It.height,Ct,bt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,Ht,It.width,It.height,0,Ct,bt,It.data)}}else{Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ct,bt,_t[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,Ct,bt,_t[Z]);for(let pt=0;pt<G.length;pt++){const ut=G[pt];Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,0,0,Ct,bt,ut.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,Ht,Ct,bt,ut.image[Z])}}}p(x)&&d(n.TEXTURE_CUBE_MAP),W.__version=it.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function et(S,x,k,j,it,W){const Tt=a.convert(k.format,k.colorSpace),ht=a.convert(k.type),gt=T(k.internalFormat,Tt,ht,k.colorSpace),qt=i.get(x),at=i.get(k);if(at.__renderTarget=x,!qt.__hasExternalTextures){const _t=Math.max(1,x.width>>W),At=Math.max(1,x.height>>W);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,W,gt,_t,At,x.depth,0,Tt,ht,null):e.texImage2D(it,W,gt,_t,At,0,Tt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),Nt(x)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,at.__webglTexture,0,Rt(x)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,at.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(S,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,S),x.depthBuffer){const j=x.depthTexture,it=j&&j.isDepthTexture?j.type:null,W=v(x.stencilBuffer,it),Tt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Rt(x);Nt(x)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,W,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,W,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,W,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,S)}else{const j=x.textures;for(let it=0;it<j.length;it++){const W=j[it],Tt=a.convert(W.format,W.colorSpace),ht=a.convert(W.type),gt=T(W.internalFormat,Tt,ht,W.colorSpace),qt=Rt(x);k&&Nt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,gt,x.width,x.height):Nt(x)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,gt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,gt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);const it=j.__webglTexture,W=Rt(x);if(x.depthTexture.format===tn)Nt(x)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(x.depthTexture.format===sn)Nt(x)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function xt(S){const x=i.get(S),k=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){const j=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const it=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),x.__depthDisposeCallback=it}x.__boundDepthTexture=j}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ct(x.__webglFramebuffer,S)}else if(k){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),K(x.__webglDepthbuffer[j],S,!1);else{const it=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,W)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),K(x.__webglDepthbuffer,S,!1);else{const j=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(S,x,k){const j=i.get(S);x!==void 0&&et(j.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&xt(S)}function Ft(S){const x=S.texture,k=i.get(S),j=i.get(x);S.addEventListener("dispose",w);const it=S.textures,W=S.isWebGLCubeRenderTarget===!0,Tt=it.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,o.memory.textures++),W){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let gt=0;gt<x.mipmaps.length;gt++)k.__webglFramebuffer[ht][gt]=n.createFramebuffer()}else k.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<x.mipmaps.length;ht++)k.__webglFramebuffer[ht]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ht=0,gt=it.length;ht<gt;ht++){const qt=i.get(it[ht]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&Nt(S)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){const gt=it[ht];k.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);const qt=a.convert(gt.format,gt.colorSpace),at=a.convert(gt.type),_t=T(gt.internalFormat,qt,at,gt.colorSpace,S.isXRRenderTarget===!0),At=Rt(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,_t,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),K(k.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),nt(n.TEXTURE_CUBE_MAP,x);for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)et(k.__webglFramebuffer[ht][gt],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else et(k.__webglFramebuffer[ht],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(x)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,gt=it.length;ht<gt;ht++){const qt=it[ht],at=i.get(qt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),nt(n.TEXTURE_2D,qt),et(k.__webglFramebuffer,S,qt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),p(qt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ht=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),nt(ht,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)et(k.__webglFramebuffer[gt],S,x,n.COLOR_ATTACHMENT0,ht,gt);else et(k.__webglFramebuffer,S,x,n.COLOR_ATTACHMENT0,ht,0);p(x)&&d(ht),e.unbindTexture()}S.depthBuffer&&xt(S)}function zt(S){const x=S.textures;for(let k=0,j=x.length;k<j;k++){const it=x[k];if(p(it)){const W=M(S),Tt=i.get(it).__webglTexture;e.bindTexture(W,Tt),d(W),e.unbindTexture()}}}const wt=[],E=[];function Jt(S){if(S.samples>0){if(Nt(S)===!1){const x=S.textures,k=S.width,j=S.height;let it=n.COLOR_BUFFER_BIT;const W=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(S),ht=x.length>1;if(ht)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);const qt=i.get(x[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,it,n.NEAREST),l===!0&&(wt.length=0,E.length=0,wt.push(n.COLOR_ATTACHMENT0+gt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(wt.push(W),E.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,E)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);const qt=i.get(x[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const x=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Rt(S){return Math.min(r.maxSamples,S.samples)}function Nt(S){const x=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(S){const x=o.render.frame;f.get(S)!==x&&(f.set(S,x),S.update())}function Wt(S,x){const k=S.colorSpace,j=S.format,it=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||k!==ln&&k!==xi&&(jt.getTransfer(k)===te?(j!==Oe||it!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function St(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=mt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Nt}function Xu(n,t){function e(i,r=xi){let a;const o=jt.getTransfer(r);if(i===li)return n.UNSIGNED_BYTE;if(i===Oa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===us)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fs)return n.BYTE;if(i===hs)return n.SHORT;if(i===bn)return n.UNSIGNED_SHORT;if(i===Fa)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===ps)return n.ALPHA;if(i===ms)return n.RGB;if(i===Oe)return n.RGBA;if(i===xs)return n.LUMINANCE;if(i===$s)return n.LUMINANCE_ALPHA;if(i===tn)return n.DEPTH_COMPONENT;if(i===sn)return n.DEPTH_STENCIL;if(i===gs)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===ir||i===nr||i===rr||i===ar)if(o===te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ir)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ir)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ca||i===da||i===fa||i===ha)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ca)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===da)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ha)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ua||i===pa||i===ma)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ua||i===pa)return o===te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ma)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xa||i===$a||i===ga||i===_a||i===ba||i===ya||i===va||i===Sa||i===Ta||i===Ea||i===Ma||i===wa||i===Aa||i===Ra)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===xa)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ga)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_a)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ya)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===va)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sa)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ta)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ea)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ma)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wa)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Aa)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return o===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===or||i===Ca||i===Pa)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===or)return o===te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ca)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pa)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bs||i===Da||i===La||i===Na)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===or)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Da)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===La)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Na)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===on?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Wu=`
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

}`;class ju{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new Te,a=t.properties.get(r);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ge({vertexShader:Wu,fragmentShader:Yu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zu extends fn{constructor(t,e){super();const i=this;let r=null,a=1,o=null,s="local-floor",l=1,c=null,f=null,h=null,u=null,m=null,g=null;const b=new ju,p=e.getContextAttributes();let d=null,M=null;const T=[],v=[],L=new Ot;let C=null;const w=new Le;w.viewport=new ae;const N=new Le;N.viewport=new ae;const y=[w,N],_=new xc;let A=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let H=T[I];return H===void 0&&(H=new Fr,T[I]=H),H.getTargetRaySpace()},this.getControllerGrip=function(I){let H=T[I];return H===void 0&&(H=new Fr,T[I]=H),H.getGripSpace()},this.getHand=function(I){let H=T[I];return H===void 0&&(H=new Fr,T[I]=H),H.getHandSpace()};function V(I){const H=v.indexOf(I.inputSource);if(H===-1)return;const et=T[H];et!==void 0&&(et.update(I.inputSource,I.frame,c||o),et.dispatchEvent({type:I.type,data:I.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",Q);for(let I=0;I<T.length;I++){const H=v[I];H!==null&&(v[I]=null,T[I].disconnect(H))}A=null,q=null,b.reset(),t.setRenderTarget(d),m=null,u=null,h=null,r=null,M=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){a=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,K=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?sn:tn,K=p.stencil?on:Ni);const xt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};h=new XRWebGLBinding(r,e),u=h.createProjectionLayer(xt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new He(u.textureWidth,u.textureHeight,{format:Oe,type:li,depthTexture:new Ns(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,e,et),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new He(m.framebufferWidth,m.framebufferHeight,{format:Oe,type:li,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(s),ot.setContext(r),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(I){for(let H=0;H<I.removed.length;H++){const et=I.removed[H],K=v.indexOf(et);K>=0&&(v[K]=null,T[K].disconnect(et))}for(let H=0;H<I.added.length;H++){const et=I.added[H];let K=v.indexOf(et);if(K===-1){for(let xt=0;xt<T.length;xt++)if(xt>=v.length){v.push(et),K=xt;break}else if(v[xt]===null){v[xt]=et,K=xt;break}if(K===-1)break}const ct=T[K];ct&&ct.connect(et)}}const X=new F,J=new F;function z(I,H,et){X.setFromMatrixPosition(H.matrixWorld),J.setFromMatrixPosition(et.matrixWorld);const K=X.distanceTo(J),ct=H.projectionMatrix.elements,xt=et.projectionMatrix.elements,mt=ct[14]/(ct[10]-1),Ft=ct[14]/(ct[10]+1),zt=(ct[9]+1)/ct[5],wt=(ct[9]-1)/ct[5],E=(ct[8]-1)/ct[0],Jt=(xt[8]+1)/xt[0],Rt=mt*E,Nt=mt*Jt,vt=K/(-E+Jt),Wt=vt*-E;if(H.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Wt),I.translateZ(vt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),ct[10]===-1)I.projectionMatrix.copy(H.projectionMatrix),I.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const St=mt+vt,S=Ft+vt,x=Rt-Wt,k=Nt+(K-Wt),j=zt*Ft/S*St,it=wt*Ft/S*St;I.projectionMatrix.makePerspective(x,k,j,it,St,S),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function st(I,H){H===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(H.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let H=I.near,et=I.far;b.texture!==null&&(b.depthNear>0&&(H=b.depthNear),b.depthFar>0&&(et=b.depthFar)),_.near=N.near=w.near=H,_.far=N.far=w.far=et,(A!==_.near||q!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,q=_.far),w.layers.mask=I.layers.mask|2,N.layers.mask=I.layers.mask|4,_.layers.mask=w.layers.mask|N.layers.mask;const K=I.parent,ct=_.cameras;st(_,K);for(let xt=0;xt<ct.length;xt++)st(ct[xt],K);ct.length===2?z(_,w,N):_.projectionMatrix.copy(w.projectionMatrix),U(I,_,K)};function U(I,H,et){et===null?I.matrix.copy(H.matrixWorld):(I.matrix.copy(et.matrixWorld),I.matrix.invert(),I.matrix.multiply(H.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(H.projectionMatrix),I.projectionMatrixInverse.copy(H.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Ia*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let tt=null;function nt(I,H){if(f=H.getViewerPose(c||o),g=H,f!==null){const et=f.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let K=!1;et.length!==_.cameras.length&&(_.cameras.length=0,K=!0);for(let mt=0;mt<et.length;mt++){const Ft=et[mt];let zt=null;if(m!==null)zt=m.getViewport(Ft);else{const E=h.getViewSubImage(u,Ft);zt=E.viewport,mt===0&&(t.setRenderTargetTextures(M,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(M))}let wt=y[mt];wt===void 0&&(wt=new Le,wt.layers.enable(mt),wt.viewport=new ae,y[mt]=wt),wt.matrix.fromArray(Ft.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Ft.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(zt.x,zt.y,zt.width,zt.height),mt===0&&(_.matrix.copy(wt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),K===!0&&_.cameras.push(wt)}const ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const mt=h.getDepthInformation(et[0]);mt&&mt.isValid&&mt.texture&&b.init(t,mt,r.renderState)}}for(let et=0;et<T.length;et++){const K=v[et],ct=T[et];K!==null&&ct!==void 0&&ct.update(K,H,c||o)}tt&&tt(I,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const ot=new Us;ot.setAnimationLoop(nt),this.setAnimationLoop=function(I){tt=I},this.dispose=function(){}}}const Mi=new ci,Qu=new oe;function Ku(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Rs(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,M,T,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(p,d):d.isMeshToonMaterial?(a(p,d),h(p,d)):d.isMeshPhongMaterial?(a(p,d),f(p,d)):d.isMeshStandardMaterial?(a(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(a(p,d),g(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),b(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&s(p,d)):d.isPointsMaterial?l(p,d,M,T):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Se&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Se&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=t.get(d),T=M.envMap,v=M.envMapRotation;T&&(p.envMap.value=T,Mi.copy(v),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),p.envMapRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(Mi)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function s(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=T*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function f(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Se&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function b(p,d){const M=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ju(n,t,e,i){let r={},a={},o=[];const s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){const v=T.program;i.uniformBlockBinding(M,v)}function c(M,T){let v=r[M.id];v===void 0&&(g(M),v=f(M),r[M.id]=v,M.addEventListener("dispose",p));const L=T.program;i.updateUBOMapping(M,L);const C=t.render.frame;a[M.id]!==C&&(u(M),a[M.id]=C)}function f(M){const T=h();M.__bindingPointIndex=T;const v=n.createBuffer(),L=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,v),v}function h(){for(let M=0;M<s;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const T=r[M.id],v=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let C=0,w=v.length;C<w;C++){const N=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,_=N.length;y<_;y++){const A=N[y];if(m(A,C,y,L)===!0){const q=A.__offset,V=Array.isArray(A.value)?A.value:[A.value];let Y=0;for(let Q=0;Q<V.length;Q++){const X=V[Q],J=b(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,q+Y,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,T,v,L){const C=M.value,w=T+"_"+v;if(L[w]===void 0)return typeof C=="number"||typeof C=="boolean"?L[w]=C:L[w]=C.clone(),!0;{const N=L[w];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return L[w]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(M){const T=M.uniforms;let v=0;const L=16;for(let w=0,N=T.length;w<N;w++){const y=Array.isArray(T[w])?T[w]:[T[w]];for(let _=0,A=y.length;_<A;_++){const q=y[_],V=Array.isArray(q.value)?q.value:[q.value];for(let Y=0,Q=V.length;Y<Q;Y++){const X=V[Y],J=b(X),z=v%L,st=z%J.boundary,U=z+st;v+=st,U!==0&&L-U<J.storage&&(v+=L-U),q.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=J.storage}}}const C=v%L;return C>0&&(v+=L-C),M.__size=v,M.__cache={},this}function b(M){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function p(M){const T=M.target;T.removeEventListener("dispose",p);const v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function d(){for(const M in r)n.deleteBuffer(r[M]);o=[],r={},a={}}return{bind:l,update:c,dispose:d}}class tp{constructor(t={}){const{canvas:e=Bl(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),b=new Int32Array(4);let p=null,d=null;const M=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=$i,this.toneMappingExposure=1;const v=this;let L=!1,C=0,w=0,N=null,y=-1,_=null;const A=new ae,q=new ae;let V=null;const Y=new Gt(0);let Q=0,X=e.width,J=e.height,z=1,st=null,U=null;const tt=new ae(0,0,X,J),nt=new ae(0,0,X,J);let ot=!1;const I=new Ds;let H=!1,et=!1;this.transmissionResolutionScale=1;const K=new oe,ct=new oe,xt=new F,mt=new ae,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function wt(){return N===null?z:1}let E=i;function Jt($,P){return e.getContext($,P)}try{const $={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),E===null){const P="webgl2";if(E=Jt(P,$),E===null)throw Jt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch($){throw console.error("THREE.WebGLRenderer: "+$.message),$}let Rt,Nt,vt,Wt,St,S,x,k,j,it,W,Tt,ht,gt,qt,at,_t,At,Ct,bt,Ht,Ut,ee,R;function dt(){Rt=new dh(E),Rt.init(),Ut=new Xu(E,Rt),Nt=new nh(E,Rt,t,Ut),vt=new Gu(E,Rt),Nt.reverseDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),Wt=new uh(E),St=new Pu,S=new qu(E,Rt,vt,St,Nt,Ut,Wt),x=new ah(v),k=new ch(v),j=new gc(E),ee=new eh(E,j),it=new fh(E,j,Wt,ee),W=new mh(E,it,j,Wt),Ct=new ph(E,Nt,S),at=new rh(St),Tt=new Cu(v,x,k,Rt,Nt,ee,at),ht=new Ku(v,St),gt=new Lu,qt=new Fu(Rt),At=new th(v,x,k,vt,W,m,l),_t=new Vu(v,W,Nt),R=new Ju(E,Wt,Nt,vt),bt=new ih(E,Rt,Wt),Ht=new hh(E,Rt,Wt),Wt.programs=Tt.programs,v.capabilities=Nt,v.extensions=Rt,v.properties=St,v.renderLists=gt,v.shadowMap=_t,v.state=vt,v.info=Wt}dt();const G=new Zu(v,E);this.xr=G,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const $=Rt.get("WEBGL_lose_context");$&&$.loseContext()},this.forceContextRestore=function(){const $=Rt.get("WEBGL_lose_context");$&&$.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function($){$!==void 0&&(z=$,this.setSize(X,J,!1))},this.getSize=function($){return $.set(X,J)},this.setSize=function($,P,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=$,J=P,e.width=Math.floor($*z),e.height=Math.floor(P*z),B===!0&&(e.style.width=$+"px",e.style.height=P+"px"),this.setViewport(0,0,$,P)},this.getDrawingBufferSize=function($){return $.set(X*z,J*z).floor()},this.setDrawingBufferSize=function($,P,B){X=$,J=P,z=B,e.width=Math.floor($*B),e.height=Math.floor(P*B),this.setViewport(0,0,$,P)},this.getCurrentViewport=function($){return $.copy(A)},this.getViewport=function($){return $.copy(tt)},this.setViewport=function($,P,B,O){$.isVector4?tt.set($.x,$.y,$.z,$.w):tt.set($,P,B,O),vt.viewport(A.copy(tt).multiplyScalar(z).round())},this.getScissor=function($){return $.copy(nt)},this.setScissor=function($,P,B,O){$.isVector4?nt.set($.x,$.y,$.z,$.w):nt.set($,P,B,O),vt.scissor(q.copy(nt).multiplyScalar(z).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function($){vt.setScissorTest(ot=$)},this.setOpaqueSort=function($){st=$},this.setTransparentSort=function($){U=$},this.getClearColor=function($){return $.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function($=!0,P=!0,B=!0){let O=0;if($){let D=!1;if(N!==null){const rt=N.texture.format;D=rt===Ga||rt===Ha||rt===Va}if(D){const rt=N.texture.type,ft=rt===li||rt===Ni||rt===bn||rt===on||rt===Oa||rt===za,$t=At.getClearColor(),yt=At.getClearAlpha(),Pt=$t.r,Lt=$t.g,Et=$t.b;ft?(g[0]=Pt,g[1]=Lt,g[2]=Et,g[3]=yt,E.clearBufferuiv(E.COLOR,0,g)):(b[0]=Pt,b[1]=Lt,b[2]=Et,b[3]=yt,E.clearBufferiv(E.COLOR,0,b))}else O|=E.COLOR_BUFFER_BIT}P&&(O|=E.DEPTH_BUFFER_BIT),B&&(O|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),At.dispose(),gt.dispose(),qt.dispose(),St.dispose(),x.dispose(),k.dispose(),W.dispose(),ee.dispose(),R.dispose(),Tt.dispose(),G.dispose(),G.removeEventListener("sessionstart",ja),G.removeEventListener("sessionend",Za),_i.stop()};function Z($){$.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const $=Wt.autoReset,P=_t.enabled,B=_t.autoUpdate,O=_t.needsUpdate,D=_t.type;dt(),Wt.autoReset=$,_t.enabled=P,_t.autoUpdate=B,_t.needsUpdate=O,_t.type=D}function ut($){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",$.statusMessage)}function It($){const P=$.target;P.removeEventListener("dispose",It),ne(P)}function ne($){me($),St.remove($)}function me($){const P=St.get($).programs;P!==void 0&&(P.forEach(function(B){Tt.releaseProgram(B)}),$.isShaderMaterial&&Tt.releaseShaderCache($))}this.renderBufferDirect=function($,P,B,O,D,rt){P===null&&(P=Ft);const ft=D.isMesh&&D.matrixWorld.determinant()<0,$t=Gs($,P,B,O,D);vt.setMaterial(O,ft);let yt=B.index,Pt=1;if(O.wireframe===!0){if(yt=it.getWireframeAttribute(B),yt===void 0)return;Pt=2}const Lt=B.drawRange,Et=B.attributes.position;let Xt=Lt.start*Pt,Zt=(Lt.start+Lt.count)*Pt;rt!==null&&(Xt=Math.max(Xt,rt.start*Pt),Zt=Math.min(Zt,(rt.start+rt.count)*Pt)),yt!==null?(Xt=Math.max(Xt,0),Zt=Math.min(Zt,yt.count)):Et!=null&&(Xt=Math.max(Xt,0),Zt=Math.min(Zt,Et.count));const se=Zt-Xt;if(se<0||se===1/0)return;ee.setup(D,O,$t,B,yt);let re,Yt=bt;if(yt!==null&&(re=j.get(yt),Yt=Ht,Yt.setIndex(re)),D.isMesh)O.wireframe===!0?(vt.setLineWidth(O.wireframeLinewidth*wt()),Yt.setMode(E.LINES)):Yt.setMode(E.TRIANGLES);else if(D.isLine){let Mt=O.linewidth;Mt===void 0&&(Mt=1),vt.setLineWidth(Mt*wt()),D.isLineSegments?Yt.setMode(E.LINES):D.isLineLoop?Yt.setMode(E.LINE_LOOP):Yt.setMode(E.LINE_STRIP)}else D.isPoints?Yt.setMode(E.POINTS):D.isSprite&&Yt.setMode(E.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Yt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Mt=D._multiDrawStarts,ue=D._multiDrawCounts,Qt=D._multiDrawCount,Ie=yt?j.get(yt).bytesPerElement:1,Ii=St.get(O).currentProgram.getUniforms();for(let Me=0;Me<Qt;Me++)Ii.setValue(E,"_gl_DrawID",Me),Yt.render(Mt[Me]/Ie,ue[Me])}else if(D.isInstancedMesh)Yt.renderInstances(Xt,se,D.count);else if(B.isInstancedBufferGeometry){const Mt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ue=Math.min(B.instanceCount,Mt);Yt.renderInstances(Xt,se,ue)}else Yt.render(Xt,se)};function Kt($,P,B){$.transparent===!0&&$.side===We&&$.forceSinglePass===!1?($.side=Se,$.needsUpdate=!0,Rn($,P,B),$.side=gi,$.needsUpdate=!0,Rn($,P,B),$.side=We):Rn($,P,B)}this.compile=function($,P,B=null){B===null&&(B=$),d=qt.get(B),d.init(P),T.push(d),B.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),$!==B&&$.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();const O=new Set;return $.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const rt=D.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){const $t=rt[ft];Kt($t,B,D),O.add($t)}else Kt(rt,B,D),O.add(rt)}),d=T.pop(),O},this.compileAsync=function($,P,B=null){const O=this.compile($,P,B);return new Promise(D=>{function rt(){if(O.forEach(function(ft){St.get(ft).currentProgram.isReady()&&O.delete(ft)}),O.size===0){D($);return}setTimeout(rt,10)}Rt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ne=null;function je($){Ne&&Ne($)}function ja(){_i.stop()}function Za(){_i.start()}const _i=new Us;_i.setAnimationLoop(je),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function($){Ne=$,G.setAnimationLoop($),$===null?_i.stop():_i.start()},G.addEventListener("sessionstart",ja),G.addEventListener("sessionend",Za),this.render=function($,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if($.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(P),P=G.getCamera()),$.isScene===!0&&$.onBeforeRender(v,$,P,N),d=qt.get($,T.length),d.init(P),T.push(d),ct.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),I.setFromProjectionMatrix(ct),et=this.localClippingEnabled,H=at.init(this.clippingPlanes,et),p=gt.get($,M.length),p.init(),M.push(p),G.enabled===!0&&G.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&mr(rt,P,-1/0,v.sortObjects)}mr($,P,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(st,U),zt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,zt&&At.addToRenderList(p,$),this.info.render.frame++,H===!0&&at.beginShadows();const B=d.state.shadowsArray;_t.render(B,$,P),H===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=p.opaque,D=p.transmissive;if(d.setupLights(),P.isArrayCamera){const rt=P.cameras;if(D.length>0)for(let ft=0,$t=rt.length;ft<$t;ft++){const yt=rt[ft];Ka(O,D,$,yt)}zt&&At.render($);for(let ft=0,$t=rt.length;ft<$t;ft++){const yt=rt[ft];Qa(p,$,yt,yt.viewport)}}else D.length>0&&Ka(O,D,$,P),zt&&At.render($),Qa(p,$,P);N!==null&&w===0&&(S.updateMultisampleRenderTarget(N),S.updateRenderTargetMipmap(N)),$.isScene===!0&&$.onAfterRender(v,$,P),ee.resetDefaultState(),y=-1,_=null,T.pop(),T.length>0?(d=T[T.length-1],H===!0&&at.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function mr($,P,B,O){if($.visible===!1)return;if($.layers.test(P.layers)){if($.isGroup)B=$.renderOrder;else if($.isLOD)$.autoUpdate===!0&&$.update(P);else if($.isLight)d.pushLight($),$.castShadow&&d.pushShadow($);else if($.isSprite){if(!$.frustumCulled||I.intersectsSprite($)){O&&mt.setFromMatrixPosition($.matrixWorld).applyMatrix4(ct);const ft=W.update($),$t=$.material;$t.visible&&p.push($,ft,$t,B,mt.z,null)}}else if(($.isMesh||$.isLine||$.isPoints)&&(!$.frustumCulled||I.intersectsObject($))){const ft=W.update($),$t=$.material;if(O&&($.boundingSphere!==void 0?($.boundingSphere===null&&$.computeBoundingSphere(),mt.copy($.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),mt.copy(ft.boundingSphere.center)),mt.applyMatrix4($.matrixWorld).applyMatrix4(ct)),Array.isArray($t)){const yt=ft.groups;for(let Pt=0,Lt=yt.length;Pt<Lt;Pt++){const Et=yt[Pt],Xt=$t[Et.materialIndex];Xt&&Xt.visible&&p.push($,ft,Xt,B,mt.z,Et)}}else $t.visible&&p.push($,ft,$t,B,mt.z,null)}}const rt=$.children;for(let ft=0,$t=rt.length;ft<$t;ft++)mr(rt[ft],P,B,O)}function Qa($,P,B,O){const D=$.opaque,rt=$.transmissive,ft=$.transparent;d.setupLightsView(B),H===!0&&at.setGlobalState(v.clippingPlanes,B),O&&vt.viewport(A.copy(O)),D.length>0&&An(D,P,B),rt.length>0&&An(rt,P,B),ft.length>0&&An(ft,P,B),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ka($,P,B,O){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[O.id]===void 0&&(d.state.transmissionRenderTarget[O.id]=new He(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?ai:li,minFilter:Li,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const rt=d.state.transmissionRenderTarget[O.id],ft=O.viewport||A;rt.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);const $t=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(Y),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),zt&&At.render(B);const yt=v.toneMapping;v.toneMapping=$i;const Pt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),d.setupLightsView(O),H===!0&&at.setGlobalState(v.clippingPlanes,O),An($,B,O),S.updateMultisampleRenderTarget(rt),S.updateRenderTargetMipmap(rt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Et=0,Xt=P.length;Et<Xt;Et++){const Zt=P[Et],se=Zt.object,re=Zt.geometry,Yt=Zt.material,Mt=Zt.group;if(Yt.side===We&&se.layers.test(O.layers)){const ue=Yt.side;Yt.side=Se,Yt.needsUpdate=!0,Ja(se,B,O,re,Yt,Mt),Yt.side=ue,Yt.needsUpdate=!0,Lt=!0}}Lt===!0&&(S.updateMultisampleRenderTarget(rt),S.updateRenderTargetMipmap(rt))}v.setRenderTarget($t),v.setClearColor(Y,Q),Pt!==void 0&&(O.viewport=Pt),v.toneMapping=yt}function An($,P,B){const O=P.isScene===!0?P.overrideMaterial:null;for(let D=0,rt=$.length;D<rt;D++){const ft=$[D],$t=ft.object,yt=ft.geometry,Pt=O===null?ft.material:O,Lt=ft.group;$t.layers.test(B.layers)&&Ja($t,P,B,yt,Pt,Lt)}}function Ja($,P,B,O,D,rt){$.onBeforeRender(v,P,B,O,D,rt),$.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,$.matrixWorld),$.normalMatrix.getNormalMatrix($.modelViewMatrix),D.onBeforeRender(v,P,B,O,$,rt),D.transparent===!0&&D.side===We&&D.forceSinglePass===!1?(D.side=Se,D.needsUpdate=!0,v.renderBufferDirect(B,P,O,D,$,rt),D.side=gi,D.needsUpdate=!0,v.renderBufferDirect(B,P,O,D,$,rt),D.side=We):v.renderBufferDirect(B,P,O,D,$,rt),$.onAfterRender(v,P,B,O,D,rt)}function Rn($,P,B){P.isScene!==!0&&(P=Ft);const O=St.get($),D=d.state.lights,rt=d.state.shadowsArray,ft=D.state.version,$t=Tt.getParameters($,D.state,rt,P,B),yt=Tt.getProgramCacheKey($t);let Pt=O.programs;O.environment=$.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=($.isMeshStandardMaterial?k:x).get($.envMap||O.environment),O.envMapRotation=O.environment!==null&&$.envMap===null?P.environmentRotation:$.envMapRotation,Pt===void 0&&($.addEventListener("dispose",It),Pt=new Map,O.programs=Pt);let Lt=Pt.get(yt);if(Lt!==void 0){if(O.currentProgram===Lt&&O.lightsStateVersion===ft)return eo($,$t),Lt}else $t.uniforms=Tt.getUniforms($),$.onBeforeCompile($t,v),Lt=Tt.acquireProgram($t,yt),Pt.set(yt,Lt),O.uniforms=$t.uniforms;const Et=O.uniforms;return(!$.isShaderMaterial&&!$.isRawShaderMaterial||$.clipping===!0)&&(Et.clippingPlanes=at.uniform),eo($,$t),O.needsLights=Xs($),O.lightsStateVersion=ft,O.needsLights&&(Et.ambientLightColor.value=D.state.ambient,Et.lightProbe.value=D.state.probe,Et.directionalLights.value=D.state.directional,Et.directionalLightShadows.value=D.state.directionalShadow,Et.spotLights.value=D.state.spot,Et.spotLightShadows.value=D.state.spotShadow,Et.rectAreaLights.value=D.state.rectArea,Et.ltc_1.value=D.state.rectAreaLTC1,Et.ltc_2.value=D.state.rectAreaLTC2,Et.pointLights.value=D.state.point,Et.pointLightShadows.value=D.state.pointShadow,Et.hemisphereLights.value=D.state.hemi,Et.directionalShadowMap.value=D.state.directionalShadowMap,Et.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Et.spotShadowMap.value=D.state.spotShadowMap,Et.spotLightMatrix.value=D.state.spotLightMatrix,Et.spotLightMap.value=D.state.spotLightMap,Et.pointShadowMap.value=D.state.pointShadowMap,Et.pointShadowMatrix.value=D.state.pointShadowMatrix),O.currentProgram=Lt,O.uniformsList=null,Lt}function to($){if($.uniformsList===null){const P=$.currentProgram.getUniforms();$.uniformsList=sr.seqWithValue(P.seq,$.uniforms)}return $.uniformsList}function eo($,P){const B=St.get($);B.outputColorSpace=P.outputColorSpace,B.batching=P.batching,B.batchingColor=P.batchingColor,B.instancing=P.instancing,B.instancingColor=P.instancingColor,B.instancingMorph=P.instancingMorph,B.skinning=P.skinning,B.morphTargets=P.morphTargets,B.morphNormals=P.morphNormals,B.morphColors=P.morphColors,B.morphTargetsCount=P.morphTargetsCount,B.numClippingPlanes=P.numClippingPlanes,B.numIntersection=P.numClipIntersection,B.vertexAlphas=P.vertexAlphas,B.vertexTangents=P.vertexTangents,B.toneMapping=P.toneMapping}function Gs($,P,B,O,D){P.isScene!==!0&&(P=Ft),S.resetTextureUnits();const rt=P.fog,ft=O.isMeshStandardMaterial?P.environment:null,$t=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ln,yt=(O.isMeshStandardMaterial?k:x).get(O.envMap||ft),Pt=O.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Lt=!!B.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Et=!!B.morphAttributes.position,Xt=!!B.morphAttributes.normal,Zt=!!B.morphAttributes.color;let se=$i;O.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(se=v.toneMapping);const re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Yt=re!==void 0?re.length:0,Mt=St.get(O),ue=d.state.lights;if(H===!0&&(et===!0||$!==_)){const _e=$===_&&O.id===y;at.setState(O,$,_e)}let Qt=!1;O.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==ue.state.version||Mt.outputColorSpace!==$t||D.isBatchedMesh&&Mt.batching===!1||!D.isBatchedMesh&&Mt.batching===!0||D.isBatchedMesh&&Mt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Mt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Mt.instancing===!1||!D.isInstancedMesh&&Mt.instancing===!0||D.isSkinnedMesh&&Mt.skinning===!1||!D.isSkinnedMesh&&Mt.skinning===!0||D.isInstancedMesh&&Mt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Mt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Mt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Mt.instancingMorph===!1&&D.morphTexture!==null||Mt.envMap!==yt||O.fog===!0&&Mt.fog!==rt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==at.numPlanes||Mt.numIntersection!==at.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Lt||Mt.morphTargets!==Et||Mt.morphNormals!==Xt||Mt.morphColors!==Zt||Mt.toneMapping!==se||Mt.morphTargetsCount!==Yt)&&(Qt=!0):(Qt=!0,Mt.__version=O.version);let Ie=Mt.currentProgram;Qt===!0&&(Ie=Rn(O,P,D));let Ii=!1,Me=!1,un=!1;const ie=Ie.getUniforms(),Re=Mt.uniforms;if(vt.useProgram(Ie.program)&&(Ii=!0,Me=!0,un=!0),O.id!==y&&(y=O.id,Me=!0),Ii||_!==$){vt.buffers.depth.getReversed()?(K.copy($.projectionMatrix),Ol(K),zl(K),ie.setValue(E,"projectionMatrix",K)):ie.setValue(E,"projectionMatrix",$.projectionMatrix),ie.setValue(E,"viewMatrix",$.matrixWorldInverse);const ye=ie.map.cameraPosition;ye!==void 0&&ye.setValue(E,xt.setFromMatrixPosition($.matrixWorld)),Nt.logarithmicDepthBuffer&&ie.setValue(E,"logDepthBufFC",2/(Math.log($.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ie.setValue(E,"isOrthographic",$.isOrthographicCamera===!0),_!==$&&(_=$,Me=!0,un=!0)}if(D.isSkinnedMesh){ie.setOptional(E,D,"bindMatrix"),ie.setOptional(E,D,"bindMatrixInverse");const _e=D.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ie.setValue(E,"boneTexture",_e.boneTexture,S))}D.isBatchedMesh&&(ie.setOptional(E,D,"batchingTexture"),ie.setValue(E,"batchingTexture",D._matricesTexture,S),ie.setOptional(E,D,"batchingIdTexture"),ie.setValue(E,"batchingIdTexture",D._indirectTexture,S),ie.setOptional(E,D,"batchingColorTexture"),D._colorsTexture!==null&&ie.setValue(E,"batchingColorTexture",D._colorsTexture,S));const Ce=B.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&Ct.update(D,B,Ie),(Me||Mt.receiveShadow!==D.receiveShadow)&&(Mt.receiveShadow=D.receiveShadow,ie.setValue(E,"receiveShadow",D.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Re.envMap.value=yt,Re.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(Re.envMapIntensity.value=P.environmentIntensity),Me&&(ie.setValue(E,"toneMappingExposure",v.toneMappingExposure),Mt.needsLights&&qs(Re,un),rt&&O.fog===!0&&ht.refreshFogUniforms(Re,rt),ht.refreshMaterialUniforms(Re,O,z,J,d.state.transmissionRenderTarget[$.id]),sr.upload(E,to(Mt),Re,S)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(sr.upload(E,to(Mt),Re,S),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ie.setValue(E,"center",D.center),ie.setValue(E,"modelViewMatrix",D.modelViewMatrix),ie.setValue(E,"normalMatrix",D.normalMatrix),ie.setValue(E,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const _e=O.uniformsGroups;for(let ye=0,xr=_e.length;ye<xr;ye++){const bi=_e[ye];R.update(bi,Ie),R.bind(bi,Ie)}}return Ie}function qs($,P){$.ambientLightColor.needsUpdate=P,$.lightProbe.needsUpdate=P,$.directionalLights.needsUpdate=P,$.directionalLightShadows.needsUpdate=P,$.pointLights.needsUpdate=P,$.pointLightShadows.needsUpdate=P,$.spotLights.needsUpdate=P,$.spotLightShadows.needsUpdate=P,$.rectAreaLights.needsUpdate=P,$.hemisphereLights.needsUpdate=P}function Xs($){return $.isMeshLambertMaterial||$.isMeshToonMaterial||$.isMeshPhongMaterial||$.isMeshStandardMaterial||$.isShadowMaterial||$.isShaderMaterial&&$.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function($,P,B){St.get($.texture).__webglTexture=P,St.get($.depthTexture).__webglTexture=B;const O=St.get($);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=B===void 0,O.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function($,P){const B=St.get($);B.__webglFramebuffer=P,B.__useDefaultFramebuffer=P===void 0};const Ws=E.createFramebuffer();this.setRenderTarget=function($,P=0,B=0){N=$,C=P,w=B;let O=!0,D=null,rt=!1,ft=!1;if($){const yt=St.get($);if(yt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(E.FRAMEBUFFER,null),O=!1;else if(yt.__webglFramebuffer===void 0)S.setupRenderTarget($);else if(yt.__hasExternalTextures)S.rebindTextures($,St.get($.texture).__webglTexture,St.get($.depthTexture).__webglTexture);else if($.depthBuffer){const Et=$.depthTexture;if(yt.__boundDepthTexture!==Et){if(Et!==null&&St.has(Et)&&($.width!==Et.image.width||$.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer($)}}const Pt=$.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ft=!0);const Lt=St.get($).__webglFramebuffer;$.isWebGLCubeRenderTarget?(Array.isArray(Lt[P])?D=Lt[P][B]:D=Lt[P],rt=!0):$.samples>0&&S.useMultisampledRTT($)===!1?D=St.get($).__webglMultisampledFramebuffer:Array.isArray(Lt)?D=Lt[B]:D=Lt,A.copy($.viewport),q.copy($.scissor),V=$.scissorTest}else A.copy(tt).multiplyScalar(z).floor(),q.copy(nt).multiplyScalar(z).floor(),V=ot;if(B!==0&&(D=Ws),vt.bindFramebuffer(E.FRAMEBUFFER,D)&&O&&vt.drawBuffers($,D),vt.viewport(A),vt.scissor(q),vt.setScissorTest(V),rt){const yt=St.get($.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,yt.__webglTexture,B)}else if(ft){const yt=St.get($.texture),Pt=P;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,yt.__webglTexture,B,Pt)}else if($!==null&&B!==0){const yt=St.get($.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,yt.__webglTexture,B)}y=-1},this.readRenderTargetPixels=function($,P,B,O,D,rt,ft){if(!($&&$.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=St.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&ft!==void 0&&($t=$t[ft]),$t){vt.bindFramebuffer(E.FRAMEBUFFER,$t);try{const yt=$.texture,Pt=yt.format,Lt=yt.type;if(!Nt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=$.width-O&&B>=0&&B<=$.height-D&&E.readPixels(P,B,O,D,Ut.convert(Pt),Ut.convert(Lt),rt)}finally{const yt=N!==null?St.get(N).__webglFramebuffer:null;vt.bindFramebuffer(E.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function($,P,B,O,D,rt,ft){if(!($&&$.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=St.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&ft!==void 0&&($t=$t[ft]),$t){const yt=$.texture,Pt=yt.format,Lt=yt.type;if(!Nt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=$.width-O&&B>=0&&B<=$.height-D){vt.bindFramebuffer(E.FRAMEBUFFER,$t);const Et=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.bufferData(E.PIXEL_PACK_BUFFER,rt.byteLength,E.STREAM_READ),E.readPixels(P,B,O,D,Ut.convert(Pt),Ut.convert(Lt),0);const Xt=N!==null?St.get(N).__webglFramebuffer:null;vt.bindFramebuffer(E.FRAMEBUFFER,Xt);const Zt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Fl(E,Zt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,rt),E.deleteBuffer(Et),E.deleteSync(Zt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function($,P=null,B=0){$.isTexture!==!0&&(wi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,$=arguments[1]);const O=Math.pow(2,-B),D=Math.floor($.image.width*O),rt=Math.floor($.image.height*O),ft=P!==null?P.x:0,$t=P!==null?P.y:0;S.setTexture2D($,0),E.copyTexSubImage2D(E.TEXTURE_2D,B,0,0,ft,$t,D,rt),vt.unbindTexture()};const Ys=E.createFramebuffer(),js=E.createFramebuffer();this.copyTextureToTexture=function($,P,B=null,O=null,D=0,rt=null){$.isTexture!==!0&&(wi("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,$=arguments[1],P=arguments[2],rt=arguments[3]||0,B=null),rt===null&&(D!==0?(wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=D,D=0):rt=0);let ft,$t,yt,Pt,Lt,Et,Xt,Zt,se;const re=$.isCompressedTexture?$.mipmaps[rt]:$.image;if(B!==null)ft=B.max.x-B.min.x,$t=B.max.y-B.min.y,yt=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,Lt=B.min.y,Et=B.isBox3?B.min.z:0;else{const Ce=Math.pow(2,-D);ft=Math.floor(re.width*Ce),$t=Math.floor(re.height*Ce),$.isDataArrayTexture?yt=re.depth:$.isData3DTexture?yt=Math.floor(re.depth*Ce):yt=1,Pt=0,Lt=0,Et=0}O!==null?(Xt=O.x,Zt=O.y,se=O.z):(Xt=0,Zt=0,se=0);const Yt=Ut.convert(P.format),Mt=Ut.convert(P.type);let ue;P.isData3DTexture?(S.setTexture3D(P,0),ue=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(S.setTexture2DArray(P,0),ue=E.TEXTURE_2D_ARRAY):(S.setTexture2D(P,0),ue=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);const Qt=E.getParameter(E.UNPACK_ROW_LENGTH),Ie=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ii=E.getParameter(E.UNPACK_SKIP_PIXELS),Me=E.getParameter(E.UNPACK_SKIP_ROWS),un=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,re.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,re.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Lt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Et);const ie=$.isDataArrayTexture||$.isData3DTexture,Re=P.isDataArrayTexture||P.isData3DTexture;if($.isDepthTexture){const Ce=St.get($),_e=St.get(P),ye=St.get(Ce.__renderTarget),xr=St.get(_e.__renderTarget);vt.bindFramebuffer(E.READ_FRAMEBUFFER,ye.__webglFramebuffer),vt.bindFramebuffer(E.DRAW_FRAMEBUFFER,xr.__webglFramebuffer);for(let bi=0;bi<yt;bi++)ie&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,St.get($).__webglTexture,D,Et+bi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,St.get(P).__webglTexture,rt,se+bi)),E.blitFramebuffer(Pt,Lt,ft,$t,Xt,Zt,ft,$t,E.DEPTH_BUFFER_BIT,E.NEAREST);vt.bindFramebuffer(E.READ_FRAMEBUFFER,null),vt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(D!==0||$.isRenderTargetTexture||St.has($)){const Ce=St.get($),_e=St.get(P);vt.bindFramebuffer(E.READ_FRAMEBUFFER,Ys),vt.bindFramebuffer(E.DRAW_FRAMEBUFFER,js);for(let ye=0;ye<yt;ye++)ie?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ce.__webglTexture,D,Et+ye):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,D),Re?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_e.__webglTexture,rt,se+ye):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_e.__webglTexture,rt),D!==0?E.blitFramebuffer(Pt,Lt,ft,$t,Xt,Zt,ft,$t,E.COLOR_BUFFER_BIT,E.NEAREST):Re?E.copyTexSubImage3D(ue,rt,Xt,Zt,se+ye,Pt,Lt,ft,$t):E.copyTexSubImage2D(ue,rt,Xt,Zt,Pt,Lt,ft,$t);vt.bindFramebuffer(E.READ_FRAMEBUFFER,null),vt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Re?$.isDataTexture||$.isData3DTexture?E.texSubImage3D(ue,rt,Xt,Zt,se,ft,$t,yt,Yt,Mt,re.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(ue,rt,Xt,Zt,se,ft,$t,yt,Yt,re.data):E.texSubImage3D(ue,rt,Xt,Zt,se,ft,$t,yt,Yt,Mt,re):$.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,rt,Xt,Zt,ft,$t,Yt,Mt,re.data):$.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,rt,Xt,Zt,re.width,re.height,Yt,re.data):E.texSubImage2D(E.TEXTURE_2D,rt,Xt,Zt,ft,$t,Yt,Mt,re);E.pixelStorei(E.UNPACK_ROW_LENGTH,Qt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ie),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ii),E.pixelStorei(E.UNPACK_SKIP_ROWS,Me),E.pixelStorei(E.UNPACK_SKIP_IMAGES,un),rt===0&&P.generateMipmaps&&E.generateMipmap(ue),vt.unbindTexture()},this.copyTextureToTexture3D=function($,P,B=null,O=null,D=0){return $.isTexture!==!0&&(wi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,O=arguments[1]||null,$=arguments[2],P=arguments[3],D=arguments[4]||0),wi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture($,P,B,O,D)},this.initRenderTarget=function($){St.get($).__webglFramebuffer===void 0&&S.setupRenderTarget($)},this.initTexture=function($){$.isCubeTexture?S.setTextureCube($,0):$.isData3DTexture?S.setTexture3D($,0):$.isDataArrayTexture||$.isCompressedArrayTexture?S.setTexture2DArray($,0):S.setTexture2D($,0),vt.unbindTexture()},this.resetState=function(){C=0,w=0,N=null,vt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const Vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class wn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ep=new Is(-1,1,1,-1,0,1);class ip extends Ge{constructor(){super(),this.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new si([0,2,0,0,2,0],2))}}const np=new ip;class Hs{constructor(t){this._mesh=new ze(np,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ep)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class rp extends wn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ge?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fr.clone(t.uniforms),this.material=new ge({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Hs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class es extends wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const r=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,s;this.inverse?(o=0,s=1):(o=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}}class ap extends wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class op{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Ot);this._width=i.width,this._height=i.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rp(Vs),this.copyPass.material.blending=ri,this.clock=new ks}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let r=0,a=this.passes.length;r<a;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const s=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}es!==void 0&&(o instanceof es?i=!0:o instanceof ap&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sp extends wn{constructor(t,e,i=null,r=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,i){const r=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const lp={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class dn extends wn{constructor(t,e,i,r){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new Gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new He(a,o,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new He(a,o,{type:ai});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const m=new He(a,o,{type:ai});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),o=Math.round(o/2)}const s=lp;this.highPassUniforms=fr.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ge({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const f=Vs;this.copyUniforms=fr.clone(f.uniforms),this.blendMaterial=new ge({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Gt,this.oldClearAlpha=1,this.basic=new Xa,this.fsQuad=new Hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ot(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[l].uniforms.direction.value=dn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=dn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ge({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ge({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}dn.BlurDirectionX=new Ot(1,0);dn.BlurDirectionY=new Ot(0,1);function Dt(n,t){return n+Math.random()*(t-n)}function ce(n,t,e){const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)}function Wr(n){return .54*Math.sin(n*Math.PI*1.28-.1)-.44*Math.pow(n,1.55)+.16}function is(n){const t=Math.pow(ce(0,.22,n),.36),e=Math.pow(ce(0,.24,n),.42),i=Math.pow(1-ce(.24,1,n),1.24),r=1-.56*ce(.66,1,n),a=(.28+2.15*t*i)*r,o=.78+.22*ce(.05,.24,n),s=1+.15*Math.sin(ce(.16,.62,n)*Math.PI),l=.36*ce(.72,1,n)+.14*(1-ce(0,.2,n)),c=(.22+1.54*e*Math.pow(1-ce(.28,1,n),1.16))*o*s+l*.55,f=1+.32*Math.sin(ce(.04,.48,n)*Math.PI),h=(.2+1.72*Math.pow(ce(0,.22,n),.46)*Math.pow(1-ce(.28,.98,n),1.44))*f+l*.45;return{halfWidth:a,topHeight:c,bottomHeight:h}}function cp(n,t,e){const i=Math.hypot(n,t,e)||1;return[n/i,t/i,e/i]}function dp(n=28e3){const t=new Float32Array(n*3),e=new Float32Array(n*3),i=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*4),s=new Float32Array(n*3),l=Math.floor(n*.72),c=Math.floor(n*.14),f=Math.PI*(3-Math.sqrt(5));for(let U=0;U<n;U++){const tt=U*3;let nt,ot,I;if(U<l){const H=1-2*(U+.5)/l,et=Math.sqrt(Math.max(0,1-H*H)),K=f*U,ct=5.3+Dt(-.11,.11);nt=ct*et*Math.cos(K),ot=ct*H,I=ct*et*Math.sin(K)}else if(U<l+c){const H=U%3,et=Math.random()*Math.PI*2,K=Dt(5.65,6.85),ct=Dt(-.12,.12),xt=K*Math.cos(et),mt=ct,Ft=K*Math.sin(et),zt=H===0?.18:H===1?.62:-.54,wt=H===0?-.12:H===1?.44:.48,E=Math.cos(zt),Jt=Math.sin(zt),Rt=mt*E-Ft*Jt,Nt=mt*Jt+Ft*E,vt=Math.cos(wt),Wt=Math.sin(wt);nt=xt*vt-Rt*Wt,ot=xt*Wt+Rt*vt,I=Nt}else{const H=Math.random()*Math.PI*2,et=Math.acos(2*Math.random()-1),K=3.7*Math.pow(Math.random(),.72);nt=K*Math.sin(et)*Math.cos(H),ot=K*Math.cos(et),I=K*Math.sin(et)*Math.sin(H)}s[tt]=nt,s[tt+1]=ot,s[tt+2]=I}const h=new Uint32Array(n);for(let U=0;U<n;U++)h[U]=U;for(let U=n-1;U>0;U--){const tt=Math.floor(Math.random()*(U+1)),nt=h[U];h[U]=h[tt],h[tt]=nt}const u=Math.floor(n*.55),m=Math.floor(n*.17),g=Math.floor(n*.135),b=Math.floor(n*.025),p=n-u-m-g-b;let d=0;const M=(U,tt,nt,ot,I,H,et,K,ct=1)=>{if(d>=n)return;const xt=d*3,mt=d*4;r[xt]=U,r[xt+1]=tt,r[xt+2]=nt;const[Ft,zt,wt]=cp(ot,I,H);a[xt]=Ft,a[xt+1]=zt,a[xt+2]=wt;const E=Math.random()*Math.PI*2,Jt=Math.acos(2*Math.random()-1),Rt=Dt(16,48);t[xt]=Rt*Math.sin(Jt)*Math.cos(E),t[xt+1]=Rt*Math.cos(Jt)*.72,t[xt+2]=Rt*Math.sin(Jt)*Math.sin(E);const Nt=h[d]*3;e[xt]=s[Nt],e[xt+1]=s[Nt+1],e[xt+2]=s[Nt+2];const vt=Math.random()*Math.PI*2,Wt=Math.acos(2*Math.random()-1),St=Dt(10.5,25)*(K>.8?1.3:1);i[xt]=Math.sin(Wt)*Math.cos(vt)*St,i[xt+1]=Math.cos(Wt)*St,i[xt+2]=Math.sin(Wt)*Math.sin(vt)*St,o[mt]=ct*Dt(.7,1.35),o[mt+1]=Math.random()*Math.PI*2,o[mt+2]=et,o[mt+3]=K,d++},T=19,v=(U,tt,nt)=>{const ot=(.5-U)*T,I=Wr(U),{halfWidth:H,topHeight:et,bottomHeight:K}=is(U),ct=Math.cos(tt),xt=Math.sin(tt),mt=xt>=0?et:K;let Ft=I+xt*mt*nt;const zt=ct*H*nt;U<.14&&xt>0&&(Ft-=(.14-U)*.75*xt);const wt=xt/Math.max(mt,.15),E=ct/Math.max(H,.15),Jt=U<.2?(.2-U)*1.6:-(U-.35)*.35;return{x:ot,y:Ft,z:zt,nx:Jt,ny:wt,nz:E}},L=560,C=80,w=2600,N=2800,y=u-L-C-w-N;for(let U=0;U<L;U++){const tt=Dt(.008,.245),nt=U%2===0?1:-1,ot=-.09*Math.sin(ce(.008,.24,tt)*Math.PI*1.3)+.04,I=nt>0?ot+Dt(-.016,.016):Math.PI-ot+Dt(-.016,.016),H=v(tt,I,1.005);M(H.x,H.y,H.z,H.nx,H.ny,H.nz,Dt(1.02,1.32),.5,1.1)}for(let U=0;U<C;U++){const tt=U%2===0?1:-1,nt=.22+Dt(-.014,.014),ot=tt>0?.12+Dt(-.025,.025):Math.PI-.12+Dt(-.025,.025),I=v(nt,ot,1.02);M(I.x,I.y,I.z,I.nx,I.ny,I.nz,Dt(1.15,1.38),.5,1.14)}const _=18;for(let U=0;U<w;U++){const nt=U%_/(_-1)*2-1,ot=Dt(.03,.5),I=.9-.22*ce(.32,.5,ot),H=-Math.PI*.5+nt*I+Dt(-.008,.008),et=v(ot,H,1.004),K=ce(.03,.08,ot)*(1-ce(.42,.5,ot)),ct=Dt(.84,1.15)*(.65+.35*K);M(et.x,et.y,et.z,et.nx,et.ny,et.nz,ct,.5,.96)}const A=22;for(let U=0;U<N;U++){const tt=U%A,nt=Math.pow(Math.random(),.88),I=tt/A*Math.PI*2+Dt(-.012,.012),H=v(nt,I,1.003),et=Math.sin(I)>.7?1.12:.94;M(H.x,H.y,H.z,H.nx,H.ny,H.nz,Dt(.76,1.06)*et,.5,.92)}for(let U=0;U<y;U++){const tt=Math.pow(Math.random(),.88),nt=Math.random()*Math.PI*2,ot=Math.random()<.1,I=ot?Math.pow(Math.random(),.55)*.9:Dt(.97,1.01),H=v(tt,nt,I),et=Math.sin(nt);let K=ot?Dt(.26,.42):Dt(.55,.92);!ot&&Math.abs(et)>.9&&(K=Math.max(K,Dt(.88,1.14))),M(H.x,H.y,H.z,H.nx,H.ny,H.nz,K,0,ot?.85:1)}const q=Math.floor(m/2),V={1:null,[-1]:null};for(const U of[-1,1]){const tt=(nt,ot)=>{const et=U*1.48,K=5.45,ct=1+.42*(1-ce(0,.18,nt)),xt=-nt*2.85-Math.pow(nt,2)*1.55,mt=-nt*1.12-Math.sin(nt*Math.PI)*.62,Ft=U*(nt*K),zt=(1.22*(1-Math.pow(nt,1.35))+.08*(1-Math.pow(nt,2.5)))*ct*ce(0,.06,nt+.04),wt=ot>.62?Math.sin(nt*Math.PI*9)*.085*(1-nt*.5):0,E=3.5+xt+ot*zt*.62+wt,Jt=et+Ft+U*ot*zt*.1,Rt=(1-ot*ot)*.2*(1-nt*.78),Nt=Dt(-Rt,Rt),vt=-.82+mt+Nt+ot*.08;return{x:E,y:vt,z:Jt,yOffset:Nt}};V[U]=tt(1,0);for(let nt=0;nt<q;nt++){const ot=nt<q*.22,I=Math.pow(Math.random(),.85),H=ot?Math.random()<.72?Dt(.8,1):Dt(-1,-.82):Dt(-1,1),{x:et,y:K,z:ct,yOffset:xt}=tt(I,H),mt=xt>=0?1:-1,Ft=ot||I>.88?Dt(1.04,1.32):Dt(.66,.96);M(et,K,ct,-.12,mt*.95,U*.25,Ft,.5,ot?1.06:.92)}}const Y=(U,tt,nt)=>{const I=Wr(.99),H=4.35,et=-8.95-Math.pow(U,1.18)*2.55+Math.sin(U*Math.PI)*.28,K=(1-ce(0,.16,U))*.66,xt=(2.05*Math.sin(Math.pow(U,.72)*Math.PI)+.14*(1-Math.pow(U,2)))*(1-K),mt=et-xt,Ft=et+tt*(mt-et),zt=nt*(.05+U*H),wt=Math.pow(U,1.8)*.42-tt*.14,E=Math.sin(tt*Math.PI)*.16*(1-U*.8),Jt=Dt(-E,E),Rt=I+wt+Jt;return{x:Ft,y:Rt,z:zt,yOffset:Jt}};for(let U=0;U<g;U++){const tt=U%2===0?1:-1,nt=U<g*.26,ot=Math.pow(Math.random(),.78);let I=Math.random();nt&&(Math.random()<.65?I=Math.random()<.55?Dt(0,.08):Dt(.92,1):I=(Math.floor(Math.random()*6)+1)/7+Dt(-.015,.015));const{x:H,y:et,z:K,yOffset:ct}=Y(ot,I,tt),xt=ct>=0?1:-1,mt=I<.1||I>.9||ot>.86?Dt(1.04,1.3):Dt(.72,1);M(H,et,K,-.1,xt*.96,tt*.2,mt,.5,nt?1.04:.92)}for(let U=0;U<b;U++){const tt=Math.pow(Math.random(),.85),nt=Math.random(),ot=.67,I=(.5-ot)*T,{topHeight:H}=is(ot),et=Wr(ot)+H*.9,K=1.05,ct=Math.pow(tt,1.48)*1.25,xt=1+.55*(1-ce(0,.22,tt)),mt=1.42*(1-tt*.86)*xt,Ft=I-ct-nt*mt+.45*(1-tt),zt=et+tt*K,wt=.13*(1-tt*.78)*Math.sin(nt*Math.PI),E=Dt(-wt,wt),Jt=nt<.14||tt>.82?Dt(1.05,1.28):Dt(.82,1.08);M(Ft,zt,E,.05,.25,E>=0?1:-1,Jt,.5,.95)}const Q=Math.floor(p*.28),X=p-Q,J=Y(1,.5,1),z=Y(1,.5,-1),st=[V[1],V[-1],J,z];for(let U=0;U<Q;U++){const tt=st[U%st.length],nt=Math.random(),ot=nt*5.2+U%2*Math.PI,I=.06+nt*.55,H=tt.x-nt*7.2,et=tt.y+Math.sin(ot)*I+nt*.25,K=tt.z+Math.cos(ot)*I,ct=Dt(.36,.68)*(1-nt*.58);M(H,et,K,0,1,0,ct,1,Dt(.55,.9))}for(let U=0;U<X;U++){const tt=Dt(-20,17),nt=Dt(-10.5,10.5),ot=Dt(-15,15),H=Math.hypot(tt*.42,nt,ot)<5.2?1.85:1;M(tt,nt*H,ot*H,0,1,0,Dt(.28,.72),1,Dt(.5,1.05))}return{count:d,scatterPos:t,spherePos:e,explodeDir:i,whalePos:r,whaleNormal:a,randomData:o}}const fp=`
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
`,qe=n=>Math.max(0,Math.min(1,n)),ns=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Yr=n=>1-Math.pow(1-n,3),mp=n=>n===0?0:Math.pow(2,10*n-10);class xp{constructor(t,e={}){this.canvas=t,this.callbacks=e,this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.clock=new ks,this.elapsed=0,this.timelineTime=0,this.sphereSpinAccum=0,this.currentPhase="scatter",this.introCompleted=!1,this.pointer={x:0,y:0},this.targetPointer={x:0,y:0},this.isDragging=!1,this.dragStart={x:0,y:0},this.orbitOffset={yaw:0,pitch:0},this.targetOrbitOffset={yaw:0,pitch:0},this.dragVelocity={yaw:0,pitch:0},this.autoOrbitYaw=0,this.scrollProgress=0,this._initRenderer(),this._initScene(),this._initParticles(),this._initBackgroundStars(),this._initShockwave(),this._initPostProcessing(),this._bindEvents(),this.rafId=null,this._animate=this._animate.bind(this),this.start()}_initRenderer(){this.renderer=new tp({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setClearColor(132366,1),this.renderer.toneMapping=cs,this.renderer.toneMappingExposure=1.02}_initScene(){this.scene=new fc,this.scene.fog=new Wa(132366,.0095),this.camera=new Le(46,this.width/this.height,.1,220),this.camera.position.set(0,.5,29),this.camera.lookAt(0,0,0)}_initParticles(){const t=dp(28e3),e=new Ge;e.setAttribute("position",new pe(t.scatterPos,3)),e.setAttribute("aSpherePos",new pe(t.spherePos,3)),e.setAttribute("aExplodeDir",new pe(t.explodeDir,3)),e.setAttribute("aWhalePos",new pe(t.whalePos,3)),e.setAttribute("aNormal",new pe(t.whaleNormal,3)),e.setAttribute("aRandom",new pe(t.randomData,4)),this.uniforms={uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uGather:{value:0},uSphereSpin:{value:0},uSwell:{value:0},uCollapse:{value:0},uPostExplode:{value:0},uWhaleMorph:{value:0},uSwim:{value:0},uFlash:{value:0}};const i=new ge({uniforms:this.uniforms,vertexShader:fp,fragmentShader:hp,transparent:!0,depthWrite:!1,blending:Ji});this.whalePoints=new wo(e,i),this.whalePoints.rotation.set(.05,-.18,.07),this.scene.add(this.whalePoints)}_initBackgroundStars(){this.starLayers=[];const t=[{count:950,minR:48,maxR:120,color:9684477,size:.18,opacity:.28},{count:320,minR:52,maxR:115,color:16317180,size:.3,opacity:.42}];for(const e of t){const i=new Float32Array(e.count*3);for(let s=0;s<e.count;s++){const l=e.minR+Math.random()*(e.maxR-e.minR),c=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1);i[s*3]=l*Math.sin(f)*Math.cos(c),i[s*3+1]=l*Math.cos(f),i[s*3+2]=l*Math.sin(f)*Math.sin(c)}const r=new Ge;r.setAttribute("position",new pe(i,3));const a=new Ls({color:e.color,size:e.size,transparent:!0,opacity:e.opacity,blending:Ji,depthWrite:!1}),o=new wo(r,a);this.scene.add(o),this.starLayers.push(o)}}_initShockwave(){const t=new Mn(38,38);this.shockwaveUniforms={uProgress:{value:1}};const e=new ge({uniforms:this.shockwaveUniforms,vertexShader:up,fragmentShader:pp,transparent:!0,depthWrite:!1,blending:Ji,side:We});this.shockwaveMesh=new ze(t,e),this.shockwaveMesh.visible=!1,this.scene.add(this.shockwaveMesh)}_initPostProcessing(){this.composer=new op(this.renderer);const t=new sp(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new dn(new Ot(this.width,this.height),.54,.62,.26),this.composer.addPass(this.bloomPass)}_bindEvents(){this._onResize=()=>{this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.uniforms.uPixelRatio.value=this.pixelRatio},this._onPointerMove=t=>{if(this.targetPointer.x=t.clientX/this.width*2-1,this.targetPointer.y=-(t.clientY/this.height*2-1),this.isDragging){const e=t.clientX-this.dragStart.x,i=t.clientY-this.dragStart.y;this.dragStart.x=t.clientX,this.dragStart.y=t.clientY;const r=-e*.0052,a=i*.0042;this.targetOrbitOffset.yaw+=r,this.targetOrbitOffset.pitch=Math.max(-.65,Math.min(.65,this.targetOrbitOffset.pitch+a)),this.dragVelocity.yaw=r*24,this.dragVelocity.pitch=a*24}},this._onPointerDown=t=>{t.target.closest("button, a, input, .interactive-ui")||(this.isDragging=!0,this.dragStart.x=t.clientX,this.dragStart.y=t.clientY,this.dragVelocity.yaw=0,this.dragVelocity.pitch=0)},this._onPointerUp=()=>{this.isDragging=!1},this._onScroll=()=>{const t=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);this.scrollProgress=qe(window.scrollY/t)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("scroll",this._onScroll,{passive:!0})}skipToWhale(){var t,e,i,r;this.timelineTime=3.5,this.uniforms.uGather.value=1,this.uniforms.uSwell.value=0,this.uniforms.uCollapse.value=1,this.uniforms.uPostExplode.value=1,this.uniforms.uWhaleMorph.value=1,this.uniforms.uSwim.value=1,this.uniforms.uFlash.value=0,this.shockwaveMesh.visible=!1,this._setPhase("whale"),(e=(t=this.callbacks).onProgress)==null||e.call(t,1),this.introCompleted||(this.introCompleted=!0,(r=(i=this.callbacks).onIntroComplete)==null||r.call(i))}_setPhase(t){var e,i;this.currentPhase!==t&&(this.currentPhase=t,(i=(e=this.callbacks).onPhaseChange)==null||i.call(e,t))}_updateTimeline(t){var q,V,Y,Q,X,J;this.timelineTime+=t;const e=this.timelineTime,i=.04,r=1.12,a=1.2,o=1.5,s=1.5,l=2.85,c=qe((e-i)/(r-i)),f=ns(c);this.uniforms.uGather.value=f;let h=1+f*3.1;if(e>=a&&e<s){const z=qe((e-a)/(o-a));h+=z*9.8}else e>=s&&(h*=Math.max(0,1-(e-s)*3.5));this.sphereSpinAccum+=t*h,this.uniforms.uSphereSpin.value=this.sphereSpinAccum;let u=0;if(e>=r-.12&&e<a+.06){const z=qe((e-(r-.12))/.18);u=Math.sin(z*Math.PI)}this.uniforms.uSwell.value=u;const m=qe((e-a)/(o-a)),g=mp(m);this.uniforms.uCollapse.value=g;const b=e>=s?1:0;if(this.uniforms.uPostExplode.value=b,e>=s&&e<s+.72){this.shockwaveMesh.visible=!0;const z=qe((e-s)/.72);this.shockwaveUniforms.uProgress.value=Yr(z),this.shockwaveMesh.lookAt(this.camera.position)}else this.shockwaveMesh.visible=!1;const p=qe((e-s)/(l-s)),d=ns(p);this.uniforms.uWhaleMorph.value=d;const M=qe((e-(l-.45))/.85);this.uniforms.uSwim.value=Yr(M);let T=0;if(e>=a&&e<s+.48)if(e<s)T=Math.pow(m,2.5)*1.15;else{const z=qe((e-s)/.48);T=(1-Yr(z))*1.3}if(this.uniforms.uFlash.value=T,this.bloomPass.strength=.54+T*.92,this.introCompleted||(V=(q=this.callbacks).onProgress)==null||V.call(q,qe(e/l)),e<i?this._setPhase("scatter"):e<a?this._setPhase("sphere"):e<s?this._setPhase("collapse"):e<l?this._setPhase("explode"):(this._setPhase("whale"),this.introCompleted||(this.introCompleted=!0,(Q=(Y=this.callbacks).onProgress)==null||Q.call(Y,1),(J=(X=this.callbacks).onIntroComplete)==null||J.call(X))),this.pointer.x+=(this.targetPointer.x-this.pointer.x)*.045,this.pointer.y+=(this.targetPointer.y-this.pointer.y)*.045,!this.isDragging){this.targetOrbitOffset.yaw+=this.dragVelocity.yaw*t,this.targetOrbitOffset.pitch=Math.max(-.65,Math.min(.65,this.targetOrbitOffset.pitch+this.dragVelocity.pitch*t));const z=Math.exp(-t*4.5);if(this.dragVelocity.yaw*=z,this.dragVelocity.pitch*=z,d>.01){const st=Math.min(1,Math.hypot(this.dragVelocity.yaw,this.dragVelocity.pitch));this.autoOrbitYaw+=t*.2*d*(1-st*.65)}}this.orbitOffset.yaw+=(this.targetOrbitOffset.yaw-this.orbitOffset.yaw)*.08,this.orbitOffset.pitch+=(this.targetOrbitOffset.pitch-this.orbitOffset.pitch)*.08;const v=d,L=29.5-f*4.5-g*2.8+b*(1-v)*2.5+v*4.2+this.scrollProgress*4.5,C=v*.45+this.autoOrbitYaw+this.orbitOffset.yaw+this.pointer.x*.14,w=.04+v*.14+this.orbitOffset.pitch-this.pointer.y*.08-this.scrollProgress*.22,N=Math.sin(C)*Math.cos(w)*L,y=Math.sin(w)*L+this.scrollProgress*2.2,_=Math.cos(C)*Math.cos(w)*L;this.camera.position.set(N,y,_);const A=-v*1.55-this.scrollProgress*1.5;this.camera.lookAt(0,A,0)}_animate(){this.rafId=requestAnimationFrame(this._animate);const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t,this.uniforms.uTime.value=this.elapsed,this._updateTimeline(t),this.starLayers&&(this.starLayers[0].rotation.y+=t*.012,this.starLayers[1].rotation.y+=t*.018,this.starLayers[1].rotation.x+=t*.005),this.composer.render()}start(){this.rafId||(this.clock.start(),this._animate())}dispose(){this.rafId&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("scroll",this._onScroll),this.renderer.dispose()}}const $p={notice:"授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09/#11）に加え、**2025年度・2024年度の期末テスト過去問（生野先生）**を完全統合しました。2年連続の出題構成・0点/減点トラップ対策・全問途中式つき解説・直前12問セルフチェックで満点を狙える構成です。",examFocusTocLabel:"◎ 過去問×ノート 6大必出",examFocusKicker:"EXAM PRIORITY — 2024 & 2025 PAST EXAMS × NOTE ◎",examFocusHeading:"◎ 期末試験 6大必出テーマ（過去問2年分×ノート◎）",essayTocLabel:"◎ 論述・導出ドリル（全4題）",essayKicker:"LOGICAL EXPLANATION & DERIVATION DRILL",essayHeading:"◎ 論述・導出セルフチェック（単極誘導・スイッチ・波動方程式・同軸回路L）",maxwellTocLabel:"◎ マクスウェルの方程式",maxwellKicker:"◎ NOTE P.16 & 2024/2025 Q1 — MAXWELL’S EQUATIONS",maxwellHeading:"◎ マクスウェルの方程式（積分形 ⇔ 微分形）",maxwellMatterNote:"**過去問・採点ルール上の超重要点**：大問1(1)ではガウスの法則の積分形を「**体積積分 $\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**」で書くこと、大問1(3)では電流密度の記号にノート表記の $\\boldsymbol{i}$ ではなく **問題指定の $\\boldsymbol{j}$** を使うことが指定されています。<br/>**テキスト P.180 表12.2（$\\boldsymbol{D},\\boldsymbol{H}$ による表現）**：$\\nabla\\cdot\\boldsymbol{D}=\\rho$（$(1)^\\prime$）、$\\nabla\\cdot\\boldsymbol{B}=0$（$(2)^\\prime$）、$\\nabla\\times\\boldsymbol{E}+\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}=\\boldsymbol{0}$（$(3)^\\prime$）、$\\nabla\\times\\boldsymbol{H}-\\dfrac{\\partial\\boldsymbol{D}}{\\partial t}=\\boldsymbol{j}$（$(4)^\\prime$）。アインシュタインの**特殊相対性理論のもとでも完全に成り立つ**基礎方程式です（テキスト P.182）。",unitsTocLabel:"単元別ノート＆テキスト解説",unitsKicker:"LECTURE NOTES P.1 – P.18 & TEXTBOOK CH.9, 10, 12",unitsHeading:"単元別・授業ノート＆テキスト詳細解説",exercisesTocLabel:"過去問2年分＆演習全解答",exercisesHeading:"過去問（2025・2024）＆ 配布・テキスト演習 完全解答",quizTocLabel:"直前チェック4択（12問）",examHighlights:[{tag:"必出 1（2024・2025 大問1 / ノート P.16）",title:"マクスウェル方程式4式（体積積分・$\\boldsymbol{j}$表記厳守）",targetAnchor:"#maxwell-table",summary:"2年連続で大問1の(1)〜(4)にそのまま出題。ガウス電場は体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$、アンペール・マクスウェルは問題文指定の電流密度 $\\boldsymbol{j}$ を使い、ベクトルと内積・外積を厳密に書き分ける。",keyFormula:"$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{j} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}, \\quad \\int_S \\boldsymbol{E}\\cdot\\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$"},{tag:"必出 2（2024・2025 大問1(5) / ノート P.17 新◎）",title:"真空中の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）と光速 $2.998\\times 10^8\\,\\text{m/s}$",targetAnchor:"#drill-em-wave-derivation",summary:"「途中式が重要・波動方程式のみは0点」と明記される最頻出問題。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A})=\\operatorname{grad}(\\operatorname{div}\\boldsymbol{A})-\\nabla^2\\boldsymbol{A}$ から $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を導き、有効数字4桁の光速 $v = 2.998\\times 10^8\\,\\text{m/s}$ を求める。",keyFormula:"$$\\nabla^2 \\boldsymbol{E} = \\varepsilon_0 \\mu_0 \\frac{\\partial^2 \\boldsymbol{E}}{\\partial t^2}, \\quad v = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = 2.998\\times 10^8\\,\\text{m/s}$$"},{tag:"必出 3（2024・2025 大問3【2年連続】）",title:"同軸往復回路（$a,b,c$）の自己インダクタンス $L$",targetAnchor:"#drill-coaxial-inductance",summary:"差がつく最頻出計算。2024は磁気エネルギー法（4領域、単位長さ）、2025は異種透磁率 $\\mu_1,\\mu_0,\\mu_2$・部分鎖交磁束法（内円柱 $r^2/a^2$、外円筒 $(c^2-r^2)/(c^2-b^2)$）で $\\Phi_1,\\Phi_2,\\Phi_3$ と $L$ を導出。",keyFormula:"$$L = \\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$$"},{tag:"必出 4（2024・2025 大問4 / ノート P.15 ◎）",title:"交流コンデンサの変位電流・磁場 $B(r)$ と太陽光・レーザ計算",targetAnchor:"#past-2025",summary:"$V(t)=V_0\\sin\\omega t$ 印加コンデンサの変位電流と $r \\lt R$ の $B(r)$ は2年連続で同型出題。さらに太陽光放射強度・集光レーザ光（直径 $\\to$ 半径の半減ミスに注意）・銅/石英の変位電流比を SI 単位付きで正確に算出する。",keyFormula:"$$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t, \\quad \\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$$"},{tag:"必出 5（2025 大問2(2) / ノート P.3 ◎）",title:"単極誘導（$\\phi_{em}=\\frac{1}{2}B\\omega a^2$）とスイッチ回路論述",targetAnchor:"#essay-drills",summary:"回転する半径 $a$ の導体円板に生じる起電力計算（2025大問2(2)・9.4問4）と、「なぜ $-d\\Phi/dt$ を使えずローレンツ力 $\\boldsymbol{F}=q(\\boldsymbol{E}+\\boldsymbol{v}\\times\\boldsymbol{B})$ で解くか」を論述する問題。",keyFormula:"$$\\phi_{em} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2, \\quad \\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v}\\times\\boldsymbol{B})$$"},{tag:"必出 6（2024 大問2 / 2025 大問2(1)・3(1)）",title:"ビオ・サバールの法則（軸上・双極子近似）とコイルのトルク",targetAnchor:"#past-2024",summary:"円形コイルが軸上点 P に作る磁場 $B = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}$（2025大問3(1)）や $xz$ 平面遠方点の成分導出（2024大問2）、正三角形コイルの各辺の力と $y$ 軸まわりモーメント $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（2025大問2(1)）。",keyFormula:"$$B_{\\text{axis}} = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}, \\quad N_{\\triangle} = \\frac{\\sqrt{3}}{4}Ia^2 B$$"}],examStrategy:{tocLabel:"過去問分析＆減点回避",kicker:"PAST EXAM STRATEGY — 2024 & 2025 SCORING GUARD",heading:"過去問2年分（2025・2024）分析 ＆ 0点・減点回避5大ルール",rules:[{badge:"0点回避 ①",severity:"danger",title:"誤解を招くベクトル表記 → 0点",detail:"2025大問1で赤枠警告「誤解を招くベクトル表記→0点」。$\\boldsymbol{E},\\boldsymbol{B},\\boldsymbol{j},d\\boldsymbol{l},\\boldsymbol{n}$ には必ず上矢印 $\\vec{E}$ や太字を用い、内積 $\\cdot$ と外積 $\\times$ を省略せず明確に区別して書く。"},{badge:"採点仕様 ②",severity:"warn",title:"積分形は「体積積分」＆ 電流密度 $\\boldsymbol{j}$ 指定",detail:"ガウス電場の積分形は必ず **$\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**（$q/\\varepsilon_0$ で止めない）。アンペール・マクスウェルは問題文指定の **$\\boldsymbol{j}$** を使い、積分形も $\\mu_0\\int_S (\\boldsymbol{j} + \\varepsilon_0\\partial\\boldsymbol{E}/\\partial t)\\cdot\\boldsymbol{n}\\,dS$ と書く。"},{badge:"0点回避 ③",severity:"danger",title:"波動方程式のみ記述 → 0点（途中式必須）",detail:"2025大問1(5)で「波動方程式のみ書いている場合は0点」、全大問で「途中式を書くこと（無い場合は減点）」。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{A}) - \\nabla^2\\boldsymbol{A}$ と $\\operatorname{div}\\boldsymbol{E}=0,\\operatorname{div}\\boldsymbol{B}=0$ の適用過程を $\\boldsymbol{E},\\boldsymbol{B}$ 両方で書く。"},{badge:"暗記必須 ④",severity:"warn",title:"定数 $\\varepsilon_0, \\mu_0$ と光速 4桁 $2.998\\times 10^8\\,\\text{m/s}$",detail:"2025年度では大問1(5)から $\\varepsilon_0, \\mu_0$ の数値が省略された。**$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$**、**$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$**、有効数字4桁の **$v = 2.998\\times 10^8\\,\\text{m/s}$** を確実に暗記する。"},{badge:"減点回避 ⑤",severity:"warn",title:"「※単位が無いと減点」＆ 直径/実効値の罠",detail:"数値解には必ず `[V/m]`, `[T]`, `[m/s]`, `[H/m]` 等の単位を明記。特に直径 $200\\,\\mu\\text{m}$ や $10\\,\\mu\\text{m}$ は断面積計算で**半径 $d/2$** に直す点と、太陽光の**実効値/最大振幅**の両関係を意識する。"}],trendTable:{headers:["大問","2024年度（2024/12/23 生野）","2025年度（2025/12/22 生野）","高得点を取るための対策ポイント"],rows:[["**大問 1**","マクスウェル4式（積分・微分、$\\boldsymbol{j}$ 指定、体積積分）＋ 真空の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）＋ 光速4桁（$\\varepsilon_0,\\mu_0$ 記載あり）","マクスウェル4式（同左・ベクトル表記厳守注意）＋ 真空の波動方程式（途中式なし0点、**$\\varepsilon_0,\\mu_0$ 省略で4桁暗記必須**）","**2年連続100%同型出題の確実な得点源**。表記・体積積分・$\\boldsymbol{j}$・途中式・$2.998\\times 10^8\\,\\text{m/s}$ を完璧に再現できるようにする"],["**大問 2**","微小円形コイルが $xz$ 平面上の点 P に作る磁場のビオ・サバール導出（$(1)\\sim(6)$ 座標・$d\\boldsymbol{s}\\times\\boldsymbol{R}$・近似展開 $B_x, B_z$）","(1) 一様磁場中の正三角形コイルの各辺の力と $y$ 軸まわり力のモーメント $N$ ／ (2) 回転導体円板（単極誘導）の起電力 $\\phi_{em}$","ビオ・サバールの外積計算と多項近似 $(1+x)^n\\approx 1+nx$、さらに $d\\boldsymbol{F}=Id\\boldsymbol{l}\\times\\boldsymbol{B}$ による力のモーメントと単極誘導 $\\frac{1}{2}B\\omega a^2$ を押さえる"],["**大問 3**","同軸往復回路（$a,b,c$・一様 $\\mu_0$）の磁気エネルギー法：4領域の $B(r), U_m$ と単位長さあたり自己インダクタンス $L$","(1) 円形コイル1の軸上点 P の磁束密度 $B$（ビオ・サバール） ／ (2) 同軸往復回路（$\\mu_1,\\mu_0,\\mu_2$）の部分鎖交磁束 $\\Phi_1,\\Phi_2,\\Phi_3$ と長さ $l$ あたり $L$","**最大の勝負所**。内円柱 $0 \\lt r \\lt a$ の鎖交比 $(r/a)^2 \\to \\mu_1 l/(8\\pi)$ と外円筒 $b \\lt r \\lt c$ の鎖交比 $(c^2-r^2)/(c^2-b^2)$ の両積分を暗算レベルで導出可能にする"],["**大問 4**","(1)(2) 銅・石英の変位電流比（1桁）／ (3) 交流円形コンデンサ ／ (4) 太陽光 $20\\,\\text{kcal/min/m}^2$（2桁）／ (5) $10\\,\\mu\\text{m}$ 光ビーム $E, B$（2桁）","(1) 交流円形コンデンサ ／ (2) 地表太陽光 $1000\\,\\text{W/m}^2$ の $E, B$ ／ (3) 太陽光励起レーザ（面積 $5\\,\\text{m}^2, 18\\%, 200\\,\\mu\\text{m}$）の $E, B$","交流コンデンサの $B(r)$ と $\\overline{S}=\\varepsilon_0 c E_{\\text{rms}}^2=\\frac{1}{2}\\varepsilon_0 c E_0^2$・$B=E/c$ はテキスト 12.7＋応用。直径の半径換算と**SI単位の明記**で満点"]]}},essayDrills:[{id:"switch-circuit",badge:"◎ 論述対策 ②（ノート P.3 右）",title:"② スイッチ付き回路：なぜ誘導電流が発生しないのか？",situation:"左端に電圧計 $V$、下辺に時間変化しない一様静磁場 $\\boldsymbol{B}$（紙面手前向き $\\odot$）の「磁場印加ゾーン」がある。スイッチ $S_1 \\to S_2 \\to S_3 \\to S_4 \\to S_5$ を順に切り替え（$S_1$ 開・$S_2$ 閉 → $S_2$ 開・$S_3$ 閉 → …）ていくと、閉回路の面積と囲む磁束 $\\Phi$ が増えているように見えるが、誘導電流（起電力）は発生しない。",svg:`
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
          `,hint:"$|\\boldsymbol{R}|^{-3} = (r^2 + a^2 - 2ax\\cos\\theta)^{-3/2} \\approx r^{-3}\\left(1 - \\dfrac{2ax\\cos\\theta}{r^2}\\right)^{-3/2} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$ に展開し、$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta = 0$、$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta = \\pi$ を使う。",solution:"(1) $Q = \\mathbf{(a\\cos\\theta,\\; a\\sin\\theta,\\; 0)}$<br/>(2) $Q$ を $\\theta$ で微分して $d\\boldsymbol{s} = \\mathbf{(-a\\sin\\theta,\\; a\\cos\\theta,\\; 0)\\,d\\theta}$<br/>(3) $\\boldsymbol{R} = P - Q = (x-a\\cos\\theta,\\; -a\\sin\\theta,\\; z)$ より $|\\boldsymbol{R}| = \\sqrt{(x-a\\cos\\theta)^2 + a^2\\sin^2\\theta + z^2} = \\mathbf{\\sqrt{x^2 + z^2 + a^2 - 2ax\\cos\\theta}}$<br/>(4) 外積を計算すると $d\\boldsymbol{s}\\times\\boldsymbol{R} = \\mathbf{(a z\\cos\\theta,\\; a z\\sin\\theta,\\; a^2 - a x\\cos\\theta)\\,d\\theta}$<br/>(5) $r^2=x^2+z^2$ とおくと $\\dfrac{1}{|\\boldsymbol{R}|^3} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$。ビオ・サバール式へ代入すると $$B_x = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} a z\\cos\\theta\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I}{4\\pi r^3}\\cdot\\frac{3a^2 x z}{r^2}\\pi = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\frac{3xz}{r^2}}$$ よって $\\square = \\mathbf{\\dfrac{3xz}{r^2}}$。<br/>(6) 同様に $z$ 成分を積分すると $$B_z = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} (a^2 - ax\\cos\\theta)\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I a^2}{4\\pi r^3}\\left(2\\pi - \\frac{3\\pi x^2}{r^2}\\right) = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\left(2 - \\frac{3x^2}{r^2}\\right)}$$ よって $\\square = \\mathbf{2 - \\dfrac{3x^2}{r^2}}$（$=\\dfrac{3z^2}{r^2}-1 = \\dfrac{2z^2-x^2}{r^2}$ も同値で正解）。"},{no:"2024 大問3",badge:"磁気エネルギー法：同軸往復回路（一様透磁率 μ₀）",question:"半径 $a$ の円柱状導体を内径 $b$・外径 $c$ の円筒状導体の内部に同軸挿入し、電流 $I$ の往復回路とした（導体透磁率 $\\mu_0$）。単位長さあたりの自己インダクタンス $L$ を磁気エネルギー $U = \\iiint_V \\frac{1}{2\\mu_0}B^2 dV$ から求めるため、(1) $a>r>0$、(2) $b>r>a$、(3) $c>r>b$ の各領域の $B(r)$ と単位長さあたりの磁気エネルギー $U_m$、(4) $r>c$ の $B(r), I(r)$、(5) 自己インダクタンス $L$ を求めよ。",hint:"円環体積素 $dV = 2\\pi r \\cdot 1 \\cdot dr$ を各領域で積分し、全エネルギー $U_{\\text{all}} = U_1 + U_2 + U_3 = \\frac{1}{2}LI^2$ から $L$ を出す。",solution:"(1) **$0 \\lt r \\lt a$**：$B(r)=\\dfrac{\\mu_0 I r}{2\\pi a^2}$、$$U_1 = \\int_0^a \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I r}{2\\pi a^2}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{16\\pi}\\,[\\text{J/m}]}$$<br/>(2) **$a \\lt r \\lt b$**：$B(r)=\\dfrac{\\mu_0 I}{2\\pi r}$、$$U_2 = \\int_a^b \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I}{2\\pi r}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\ln\\frac{b}{a}\\,[\\text{J/m}]}$$<br/>(3) **$b \\lt r \\lt c$**：$B(r)=\\dfrac{\\mu_0 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$、$$U_3 = \\int_b^c \\frac{\\mu_0 I^2(c^2-r^2)^2}{4\\pi r(c^2-b^2)^2}\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{J/m}]}$$<br/>(4) **$r>c$**：往路 $+I$ と復路 $-I$ が打ち消し合うため **$I(r) = 0\\,[\\text{A}],\\; B(r) = 0\\,[\\text{T}]$**。<br/>(5) $U_{\\text{all}} = U_1+U_2+U_3 = \\dfrac{1}{2}LI^2$ より、単位長さあたりの自己インダクタンスは $$L = \\frac{2U_{\\text{all}}}{I^2} = \\mathbf{\\frac{\\mu_0}{2\\pi}\\left[\\frac{1}{4} + \\ln\\frac{b}{a} + \\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{H/m}]}$$"},{no:"2024 大問4",badge:"※単位が無いと減点・変位電流比/コンデンサ/太陽光/光ビーム",question:"(1)(2) 銅（$\\sigma_{\\text{Cu}}=6\\times 10^7\\,\\text{S/m}$）および石英（$\\sigma_{\\text{SiO}_2}=10^{-15}\\,\\text{S/m}$）に振動数 $50\\,\\text{Hz}$ の振動電場を印加したときの変位電流と伝導電流の比を有効数字1桁で求めよ。<br/>(3) 半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t)=V_0\\sin\\omega t$ をかけたときの変位電流 $I$ と $r \\lt R$ の $B(r)$。<br/>(4) 地表太陽光毎分 $20\\,\\text{kcal/m}^2$ の電場（有効数字2桁）。<br/>(5) 毎秒 $1.0\\,\\text{J}$・直径 $10\\,\\mu\\text{m}$ 光ビームの電場・磁場（有効数字2桁）。",hint:"(1)(2) $\\omega = 2\\pi\\times 50 = 100\\pi\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega / \\sigma$ を有効数字1桁へ四捨五入。(4)(5) テキスト 12.7 問4・問5と同数値！**単位の書き忘れ厳禁**。",solution:"(1) 銅：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{Cu}}} = \\dfrac{8.854\\times 10^{-12}\\times 100\\pi}{6\\times 10^7} \\approx 4.64\\times 10^{-17} \\to \\mathbf{5\\times 10^{-17}}$（無次元・比）。<br/>(2) 石英：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{SiO}_2}} = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.78\\times 10^6 \\to \\mathbf{3\\times 10^6}$（無次元・比）。<br/>(3) $I(t) = \\mathbf{\\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t\\,[\\text{A}]}$、$B(r,t) = \\mathbf{\\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\,[\\text{T}]}$。<br/>(4) $\\overline{S} = \\dfrac{20\\times 10^3\\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$、$\\varepsilon_0 c = 8.854\\times 10^{-12}\\times 2.998\\times 10^8 \\approx 2.654\\times 10^{-3}\\,\\text{S}$ より実効値 $E_{\\text{rms}} \\approx \\mathbf{7.2\\times 10^2\\,\\text{V/m}}$（$\\varepsilon_0=8.8\\times 10^{-12}$ 使用なら $7.3\\times 10^2\\,\\text{V/m}$）、最大振幅 $E_0 \\approx \\mathbf{1.0\\times 10^3\\,\\text{V/m}}$。<br/>(5) 半径 $5.0\\,\\mu\\text{m} = 5.0\\times 10^{-6}\\,\\text{m}$ より $A=\\pi(5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$、$\\overline{S} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。実効値 $E_{\\text{rms}} \\approx \\mathbf{2.2\\times 10^6\\,\\text{V/m}},\\; B_{\\text{rms}} \\approx \\mathbf{7.3\\times 10^{-3}\\,\\text{T}}$（最大振幅 $E_0 \\approx \\mathbf{3.1\\times 10^6\\,\\text{V/m}},\\; B_0 \\approx \\mathbf{1.0\\times 10^{-2}\\,\\text{T}}$）。"}]},{set:"#09 演習問題（電磁誘導：配布プリント 全6問）",items:[{no:"問1",question:"巻数 $N$ のコイルに $\\Phi = \\Phi_0 \\sin \\omega t$ の変化磁束が鎖交するとき、コイル内に生ずる起電力を求めよ。",hint:"ファラデーの電磁誘導の法則 $\\phi_{em} = -N \\dfrac{d\\Phi}{dt}$ をそのまま時間微分する。",solution:"$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -N\\frac{d}{dt}(\\Phi_0 \\sin\\omega t) = -N\\Phi_0 \\omega \\cos\\omega t$$"},{no:"問2",question:"一辺の長さ $l$、巻数 $N$ の正方形コイルがあり、その相隣る2辺を $x, y$ 軸とする。磁束密度 $B = a\\sin\\pi x \\cdot \\sin\\pi y \\cdot \\sin(2\\pi f t)$ の変化磁界が面に垂直な方向にあるとき、コイルに生ずる起電力を求めよ。",hint:"まず正方形領域 $0 \\le x \\le l, 0 \\le y \\le l$ で二重積分して磁束 $\\Phi(t)$ を求め、その後 $-N\\dfrac{d\\Phi}{dt}$ を計算する（ノート P.2 参照）。",solution:"$$\\Phi(t) = \\int_0^l \\int_0^l a\\sin(\\pi x)\\sin(\\pi y)\\sin(2\\pi ft)\\,dx\\,dy = a\\left[\\frac{1-\\cos(\\pi l)}{\\pi}\\right]^2 \\sin(2\\pi ft)$$ $$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -\\frac{2Naf}{\\pi}(1 - \\cos\\pi l)^2 \\cos(2\\pi ft)$$"},{no:"問3",question:"2辺 $a, b$、巻数 $N$ の長方形コイルを、一様磁界 $H$（磁束密度 $B = \\mu_0 H$）の中で、磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させるとき、コイルに発生する起電力を求めよ。",hint:"時刻 $t$ でコイル法線と磁界のなす角を $\\theta = \\omega t$ とする。ノート P.3 の指示どおり $B$ で表すことも確認。",solution:"面積 $S = ab$ より鎖交磁束は $\\Phi(t) = B ab \\cos\\omega t = \\mu_0 H ab \\cos\\omega t$。$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = N B a b \\omega \\sin\\omega t = N\\mu_0 H a b \\omega \\sin\\omega t$$"},{no:"問4",question:"半径 $a$、長さ $l$、巻数 $N_1$ のソレノイドに電流 $I$ を流し、その中心で半径 $b$、巻数 $N_2$ の小コイルを角速度 $\\omega$ で回転させるとき、小コイルに発生する起電力を求めよ。",hint:"ソレノイド内部の磁束密度は $B = \\mu_0 \\dfrac{N_1}{l} I$。小コイルの面積は $\\pi b^2$。",solution:"小コイルを貫く磁束は $\\Phi(t) = B(\\pi b^2)\\cos\\omega t = \\dfrac{\\mu_0 \\pi b^2 N_1 I}{l}\\cos\\omega t$。$$\\phi_{em} = -N_2\\frac{d\\Phi}{dt} = \\frac{\\mu_0 \\pi b^2 N_1 N_2 I \\omega}{l}\\sin\\omega t$$"},{no:"問5",question:"面積 $S$、巻数 $N$、抵抗 $R$ の長方形コイルを、磁束密度 $B$ の一様な磁界中で磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させる。(1) 磁界に垂直な位置から半回転する間に移動する電気量、(2) その間の電流の平均値、(3) 起電力の最大値を生ずる角度と最大値を求めよ。",hint:"移動電気量は $Q = \\int i\\,dt = \\dfrac{N|\\Delta\\Phi|}{R}$。半回転で磁束は $+BS \\to -BS$ と $2BS$ 変化する。",solution:"(1) $\\Phi$ が $BS$ から $-BS$ へ変化するので $Q = \\dfrac{N(BS - (-BS))}{R} = \\dfrac{2NBS}{R}$。<br/>(2) 半回転の時間は $t = \\dfrac{\\pi}{\\omega}$ なので、平均電流 $\\bar{I} = \\dfrac{Q}{\\pi/\\omega} = \\dfrac{2NBS\\omega}{\\pi R}$。<br/>(3) $\\phi_{em} = NBS\\omega\\sin\\theta$ より、最大値を生ずる角度は $\\theta = \\dfrac{\\pi}{2}$ (90°)（または $\\dfrac{3\\pi}{2}$：コイル面が磁界と平行のとき）、最大値は $\\phi_{em,\\max} = NBS\\omega$。"},{no:"問6",question:"長さ $l$、断面積 $S$、総巻数 $N$ のソレノイドに流れていた電流 $I_0$ を断つと、そのあとどれだけの電気量が移動するか。ただし回路の全抵抗を $R$ とする。",hint:"初期磁束 $\\Phi_0 = \\mu_0 \\dfrac{N}{l}I_0 S$ が $0$ になるまでの磁束変化を使う（$Q = \\dfrac{LI_0}{R}$ と同じ）。",solution:"$$Q = \\int_0^\\infty \\frac{N}{R}\\left(-\\frac{d\\Phi}{dt}\\right)dt = \\frac{N\\Phi_0}{R} = \\frac{\\mu_0 N^2 S I_0}{R l}$$"}]},{set:"#11 演習問題（インダクタンス・磁気エネルギー・減衰振動：配布プリント 全7問）",items:[{no:"問1",question:"巻数 100 のコイルに電流 200 mA 流したとき、$5 \\times 10^{-3}\\,\\text{Wb}$ の磁束が生じた。自己インダクタンスを求めよ。",hint:"$L = \\dfrac{N\\Phi}{I}$ に単位を SI（A, Wb）に揃えて代入。",solution:"$$L = \\frac{100 \\times 5 \\times 10^{-3}}{0.2} = 2.5\\,\\text{H}$$"},{no:"問2",question:"あるコイルに 1 ms の間に一様な割合で 500 mA 変化する電流を流したところ、50 V の誘導起電力が発生した。コイルの自己インダクタンスを求めよ。",hint:"$|V| = L\\left|\\dfrac{\\Delta I}{\\Delta t}\\right|$ を $L$ について解く。",solution:"$$L = \\frac{50}{0.5 / (1 \\times 10^{-3})} = \\frac{50}{500} = 0.1\\,\\text{H}\\;(100\\,\\text{mH})$$"},{no:"問3",question:"2つのコイル A, B がある。コイル A に 5 A の電流を流したとき、巻数 150 のコイル B と鎖交する磁束が $8 \\times 10^{-3}\\,\\text{Wb}$ だった。相互インダクタンスを求めよ。",hint:"$M = \\dfrac{N_B \\Phi_{BA}}{I_A}$ を計算する。",solution:"$$M = \\frac{150 \\times 8 \\times 10^{-3}}{5} = 0.24\\,\\text{H}\\;(240\\,\\text{mH})$$"},{no:"問4",question:"2本の半径 $a\\,(\\text{m})$ の無限長直線状導線を間隔 $d\\,(\\text{m})$ で平行に配置したときの相互インダクタンスを求めよ。平行導線には往復電流が流れ、$a \\ll d$ とする。",hint:"片方の無限長導線が距離 $r$ につくる磁束密度 $B = \\dfrac{\\mu_0 I}{2\\pi r}$ を $r = a$ から $d$ まで積分し、単位長さあたりの鎖交磁束を求める。",solution:"導線1の電流 $I$ により2導線間（単位長さあたり）を貫く磁束は $\\Phi = \\int_a^d \\dfrac{\\mu_0 I}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{d}{a}$。よって単位長さあたりの相互インダクタンスは $$M' = \\frac{\\Phi}{I} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{d}{a}\\,[\\text{H/m}]$$（※往復2本の外部自己インダクタンス合計を考える場合はその2倍の $\\dfrac{\\mu_0}{\\pi}\\ln\\dfrac{d}{a}$ となる点も区別しておこう。）"},{no:"問5",question:"自己インダクタンス 1 H に 10 A の電流が流れているとき、インダクタンスに蓄えられるエネルギーはいくらか。",hint:"$U_m = \\dfrac{1}{2}LI^2$ に代入。",solution:"$$U_m = \\frac{1}{2} \\times 1 \\times 10^2 = 50\\,\\text{J}$$"},{no:"問6",question:"長さ 20 cm、断面積 $3\\,\\text{cm}^2$、比透磁率 3000 の環状フェライトコアに 1200 回のコイルを巻き、500 mA の電流を流したとき、フェライトコアに蓄えられるエネルギーを求めよ。",hint:"透磁率 $\\mu = \\mu_0 \\mu_r$ を使って $L = \\dfrac{\\mu N^2 S}{l}$ を求め、$U_m = \\dfrac{1}{2}LI^2$ を計算する。単位換算（$\\text{cm}^2 \\to 10^{-4}\\,\\text{m}^2$）に注意！",solution:"$l=0.2\\,\\text{m}$、$S=3\\times 10^{-4}\\,\\text{m}^2$、$\\mu = 4\\pi\\times 10^{-7}\\times 3000 \\approx 3.77\\times 10^{-3}\\,\\text{H/m}$。$$L = \\frac{\\mu N^2 S}{l} = \\frac{3.77\\times 10^{-3} \\times 1200^2 \\times 3\\times 10^{-4}}{0.2} \\approx 8.14\\,\\text{H}$$ $$U_m = \\frac{1}{2} L I^2 = \\frac{1}{2} \\times 8.14 \\times 0.5^2 \\approx 1.02\\,\\text{J}$$"},{no:"問7",question:"LCR直列回路がある。$L = 12\\,\\text{mH}$、$C = 1.6\\,\\mu\\text{F}$、$R = 1.5\\,\\Omega$ であり、初期状態でコンデンサに電荷 $Q$ が溜まっている。回路の電荷振動の振幅が初期値の 50% になるまでの時間を示しなさい。",hint:"ノート P.13 の減衰振動の式 $q = Q\\exp\\!\\left(-\\dfrac{R}{2L}t\\right)\\cos(\\omega' t + \\phi)$ の振幅部分に着目する（$C$ の値は減衰時間には現れない）。",solution:"振幅の減衰項が $0.5$ になる条件より $$\\exp\\!\\left(-\\frac{R}{2L}t\\right) = \\frac{1}{2} \\implies \\frac{R}{2L}t = \\ln 2$$ $$t = \\frac{2L}{R}\\ln 2 = \\frac{2 \\times 12\\times 10^{-3}}{1.5} \\times 0.6931 \\approx 1.11 \\times 10^{-2}\\,\\text{s}\\;(11.1\\,\\text{ms})$$"}]},{set:"テキスト第9章・第10章 章末演習問題（9.4節・10.4節 代表問題）",items:[{no:"9.4 問1",question:"検流計（上から侵入する磁束が増えると $+$ に振れるとする）につないだコイルの上から、永久磁石棒の N 極を下向きにして次の(1)〜(4)のように動かすとき、検流計はどのように振れるか。(1) 途中まで差し込んで止める、(2) 上から落下させてコイルを通過させる、(3) 途中で止めて左右に動かす、(4) N極とS極を逆にして(2)のように落下させる。",hint:"レンツの法則「コイルを貫く磁束の変化を妨げる向きに電流が流れる」と、速度（時間変化率 $|d\\Phi/dt|$）の大小に着目する。",solution:"(1) N極を差し込むと下向き磁束が増加し、妨げる向きに起電力が生じてまず $+$ に振れ、**静止すると $\\Delta\\Phi/\\Delta t = 0$ より $0$ に戻る**。<br/>(2) 落下進入時は $+$ に振れ、中心通過時に一瞬 $0$、抜ける際は下向き磁束が減少するため逆向き（$-$）に振れる。重力加速で通過時の方が速く、面積 $\\int i\\,dt = \\Delta\\Phi/R$ は等しいため、**後半の $-$ の方がピークが高く短い時間幅で振れる**。<br/>(3) 途中で止めて左右に揺らすと、軸対称からずれてコイルを貫く磁束がわずかに減・増するため、微小に振れる（完全に一様な軸方向のみ動く場合は振れない）。<br/>(4) 磁極を反転させると磁束変化の符号がすべて逆転するため、(2) とは逆に **最初に $-$、抜ける際に高く短い $+$** に振れる。"},{no:"9.4 問3",question:"一辺の長さ $l$ の正方形コイルを磁束密度 $B$ の一様磁場中で、磁場に垂直な軸のまわりに角速度 $\\omega$ で回転させる（法線 $\\boldsymbol{n}$ と $\\boldsymbol{B}$ の角 $\\theta=\\omega t$）。(1) 磁束 $\\Phi$、(2) 起電力 $\\phi_{em}$、(3) 抵抗 $R$ をつないだときの電流 $I$ と単位時間あたりジュール熱 $J$、(4) 力のモーメント $N$、(5) $0\\to\\theta$ まで回転させる仕事 $W$、(6) 仕事率 $dW/dt$ が $J$ に等しいことを確かめよ。",hint:"トルク $N = I S B \\sin\\theta$ とし、外力が逆らってなす仕事は $W = \\int_0^\\theta N\\,d\\theta'$。時間微分の連鎖律 $\\frac{dW}{dt} = N\\frac{d\\theta}{dt} = N\\omega$ を使う。",solution:"(1) $\\Phi = B l^2 \\cos\\theta = B l^2 \\cos\\omega t$。<br/>(2) $\\phi_{em} = -\\dfrac{d\\Phi}{dt} = B l^2 \\omega \\sin\\omega t$。<br/>(3) $I = \\dfrac{B l^2 \\omega}{R}\\sin\\omega t$、単位時間あたりジュール熱（消費電力）$J = I^2 R = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t$。<br/>(4) $N = I (l^2) B \\sin\\theta = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta$。<br/>(5) 等角速度 $\\omega$ で回転させるとき $W = \\int_0^\\theta \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta'\\,d\\theta' = \\dfrac{B^2 l^4 \\omega}{R}\\left(\\dfrac{\\theta}{2} - \\dfrac{\\sin 2\\theta}{4}\\right)$。<br/>(6) 仕事率 $\\dfrac{dW}{dt} = N\\dfrac{d\\theta}{dt} = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2(\\omega t)\\cdot\\omega = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t = J$ となり完全に一致！"},{no:"9.4 問4",question:"一様な磁場 $B$ に平行な中心軸のまわりに角速度 $\\omega$ で回転する導体円板（半径 $a$）がある。中心軸と円周との間に発生する起電力 $\\phi_{em}$ を求めよ。",hint:"単極誘導の計算問題。中心から半径 $r$ の位置の微小線素 $dr$ の速度は $v = \\omega r$。",solution:"半径方向に沿って自由電子にローレンツ力が働くため、中心から外周まで線積分すると $$\\phi_{em} = \\int_0^a (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{r} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2$$"},{no:"9.4 問5",question:"磁束密度 $B$ の水平方向磁場中で長さ $l$ の導線の先におもりをつけ、$B$ に垂直な平面内で単振動させる。(1) 角速度 $d\\theta/dt$ のとき支点から距離 $r$ の微小部分 $dr$ に生じる起電力の大きさ $d\\phi_{em}$、(2) 導線全体の起電力 $\\phi_{em}$、(3) 抵抗 $R$ を直列接続し振れ角が $0$ から $\\alpha$ まで振れる間に流れる電荷量 $Q$ を求めよ。",hint:"半径 $r$ の位置の速さは $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$。$Q = \\int \\dfrac{\\phi_{em}}{R}dt = \\dfrac{1}{R}\\int_0^\\alpha \\dfrac{1}{2}B l^2 d\\theta$ として角度積分に帰着できる。",solution:"(1) $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$ と $\\boldsymbol{v}\\perp\\boldsymbol{B}$ より $d\\phi_{em} = B v\\,dr = B r \\left|\\dfrac{d\\theta}{dt}\\right| dr$。<br/>(2) $0$ から $l$ まで積分して $\\phi_{em} = \\int_0^l B r \\left|\\dfrac{d\\theta}{dt}\\right| dr = \\dfrac{1}{2} B l^2 \\left|\\dfrac{d\\theta}{dt}\\right|$。<br/>(3) $Q = \\int_0^t \\dfrac{\\phi_{em}}{R}dt = \\dfrac{B l^2}{2R}\\int_0^\\alpha d\\theta = \\dfrac{B l^2 \\alpha}{2R}$（または掃過扇形面積 $\\Delta S = \\frac{1}{2}l^2\\alpha$ より $Q = \\dfrac{B\\Delta S}{R}$）。"},{no:"9.4 問6",question:"半径 $a$、抵抗 $R$ の円形コイルの中心軸上で、中心 $O$ から距離 $x$ の点 $P$ に仮想的な点磁荷 $q_m$ があり、距離 $r$ の場所に生じる磁束密度が $\\boldsymbol{B}(\\boldsymbol{r}) = \\dfrac{q_m\\boldsymbol{r}}{4\\pi r^3}$ であるとする。(1) コイルを貫く磁束 $\\Phi$、(2) 点磁荷が点 $P$ から点 $O$ まで移動するときコイルに流れる全電荷量 $Q$ を求めよ。",hint:"コイル面上の中心からの動径を $s$（$0 \\le s \\le a$）とし、$B_x = \\dfrac{q_m x}{4\\pi(x^2+s^2)^{3/2}}$ を円環素 $2\\pi s\\,ds$ で積分する。",solution:"(1) $r = \\sqrt{x^2+s^2}$、$\\cos\\theta = \\dfrac{x}{\\sqrt{x^2+s^2}}$ より $$\\Phi(x) = \\int_0^a \\frac{q_m x}{4\\pi (x^2+s^2)^{3/2}} \\cdot 2\\pi s\\,ds = \\frac{q_m x}{2}\\left[-\\frac{1}{\\sqrt{x^2+s^2}}\\right]_0^a = \\frac{q_m}{2}\\left(1 - \\frac{x}{\\sqrt{x^2+a^2}}\\right)$$<br/>(2) $x \\to 0^+$ で $\\Phi(0^+) = \\dfrac{q_m}{2}$ となるため、変化量 $\\Delta\\Phi = \\Phi(0^+) - \\Phi(x) = \\dfrac{q_m x}{2\\sqrt{x^2+a^2}}$。よって全電荷量は $$Q = \\frac{\\Delta\\Phi}{R} = \\frac{q_m x}{2R\\sqrt{x^2+a^2}}$$"},{no:"10.4 問2",question:"電流 $I$ が流れる無限長直線針金と一辺 $a$（抵抗値 $R$）の正方形回路が同じ平面上に最短距離 $d$ だけ離れて並んでいる。(1) 針金から $x$ 離れた点の磁場 $B(x)$、(2) 正方形回路を貫く磁束 $\\Phi$、(3) 相互インダクタンス $M$、(4) 直線電流が時間変化するとき正方形回路に流れる電流を求めよ。",hint:"アンペールの法則より $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。これを $x = d$ から $d+a$ まで面積素 $a\\,dx$ で積分する。",solution:"(1) $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。<br/>(2) $\\Phi = \\int_d^{d+a} \\dfrac{\\mu_0 I}{2\\pi x}\\,a\\,dx = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(\\dfrac{d+a}{d}\\right) = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(3) $M = \\dfrac{\\Phi}{I} = \\dfrac{\\mu_0 a}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(4) 起電力 $\\phi_{em} = -M\\dfrac{dI}{dt}$ より、誘導電流の大きさは $|i| = \\dfrac{M}{R}\\left|\\dfrac{dI}{dt}\\right| = \\dfrac{\\mu_0 a}{2\\pi R}\\ln\\left(1 + \\dfrac{a}{d}\\right)\\left|\\dfrac{dI}{dt}\\right|$。"},{no:"10.4 問3 & 問5",question:"[問3] 半径 $a$ と $b$（$a \\lt b$）の同軸円筒導体に互いに逆向きの電流 $I$ を流すとき、長さ $l$ あたりの自己インダクタンス $L$ を求めよ。<br/>[問5] 2つのコイルの自己インダクタンス $L_1, L_2$ と相互インダクタンス $M$ の間に $L_1 L_2 \\ge M^2$ が成り立つことを示し、等号が成り立つ条件を述べよ。",hint:"問3は $a \\le r \\le b$ の間の磁束を積分する。問5は2つのコイルの全磁気エネルギー $U_m = \\frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \\frac{1}{2}L_2 I_2^2 \\ge 0$ の平方完成（または判別式）を用いる。",solution:"[問3] 同軸間（$a \\le r \\le b$）の磁束密度はアンペールの法則より $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$（外側 $r>b$ では往復電流が打ち消し合い $B=0$）。よって長さ $l$ の断面を通る磁束は $\\Phi = \\int_a^b \\dfrac{\\mu_0 I}{2\\pi r} l\\,dr = \\dfrac{\\mu_0 l I}{2\\pi}\\ln\\dfrac{b}{a} \\implies L = \\dfrac{\\mu_0 l}{2\\pi}\\ln\\dfrac{b}{a}$。<br/>[問5] 任意の電流 $I_1, I_2$ に対して磁気エネルギーは負になり得ないため $U_m = \\dfrac{1}{2}L_1\\left(I_1 + \\dfrac{M}{L_1}I_2\\right)^2 + \\dfrac{1}{2}\\left(L_2 - \\dfrac{M^2}{L_1}\\right)I_2^2 \\ge 0$。これが常に成り立つ条件から $L_2 - \\dfrac{M^2}{L_1} \\ge 0 \\implies L_1 L_2 \\ge M^2$ が示される。**等号は「漏れ磁束がまったくなく、一方の磁束がすべて他方と鎖交する（完全結合・結合係数 $k=1$）とき」に成り立つ**。"}]},{set:"テキスト第12章 章末演習問題（12.7節 全6問：変位電流・電磁波・ポインティング）",items:[{no:"12.7 問1",question:"銅の電気伝導度を $\\sigma = 6\\times 10^7\\,\\Omega^{-1}\\text{m}^{-1}$、ガラスの電気伝導度を $\\sigma = 10^{-15}\\,\\Omega^{-1}\\text{m}^{-1}$ とする。振動数 $\\nu = 50\\,\\text{s}^{-1}$ の振動電場をかけたとき、変位電流と伝導電流の比を銅・ガラスそれぞれについて求めよ。",hint:"テキスト P.180 (12.16)式 $\\left|\\dfrac{i_d}{i}\\right| = \\varepsilon_0\\omega\\rho = \\dfrac{\\varepsilon_0\\omega}{\\sigma}$ を用いる（$\\omega = 2\\pi\\nu$、$\\varepsilon_0 \\approx 8.854\\times 10^{-12}\\,\\text{F/m}$）。",solution:"角振動数 $\\omega = 2\\pi\\nu = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx (8.854\\times 10^{-12})\\times 314.2 \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$。<br/>・**銅**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 4.6\\times 10^{-17}$（伝導電流が圧倒的）。<br/>・**ガラス**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.8\\times 10^6$（絶縁体では変位電流が圧倒的）。"},{no:"12.7 問2",question:"半径 $R$ の円形導体板を間隔 $d$ で向かい合わせたコンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。コンデンサ極板間の変位電流 $I_d$ と中心から $r\\,(\\lt R)$ の距離での磁場の強さ $B(r)$（および $H(r)$）を求めよ。",hint:"極板間の一様電場は $E(t) = \\dfrac{V(t)}{d}$。変位電流密度 $i_d = \\varepsilon_0 \\dfrac{dE}{dt}$ から全変位電流 $I_d = \\pi R^2 i_d$ と $r \\lt R$ のアンペール・マクスウェルの法則を適用。",solution:"電場 $E(t) = \\dfrac{V_0}{d}\\sin\\omega t$ より変位電流密度は $i_d(t) = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。よって極板間の全変位電流は $$I_d(t) = \\pi R^2 i_d(t) = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$$ 半径 $r \\lt R$ の円周では $2\\pi r B(r,t) = \\mu_0 (\\pi r^2 i_d)$ より $$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t \\qquad \\left(H(r,t) = \\frac{B}{\\mu_0} = \\frac{\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\right)$$"},{no:"12.7 問3",question:"右に進む電磁波の図に対し、電場 $\\boldsymbol{E}$ の向きが同じで「左に進む電磁波」の磁場 $\\boldsymbol{B}$ の向きはどのようになるか。その理由とともに述べよ。",hint:"電磁波の進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きに一致する（またはテキスト P.185 (12.57)式 $B_y = \\frac{1}{v}f(z-vt) - \\frac{1}{v}g(z+vt)$ における後退波の負号）。",solution:"**右に進む電磁波とはすべて逆向き**（$\\boldsymbol{E}$ が上向きの領域では紙面奥側ではなく**紙面手前向き**、$\\boldsymbol{E}$ が下向きの領域では**紙面奥向き**）になる。<br/>**理由**：電磁波のエネルギー進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向き（$\\boldsymbol{E}$ から $\\boldsymbol{B}$ へ右ねじを回して進む向き）に一致するため、$\\boldsymbol{E}$ の向きを変えずに進行方向 $\\boldsymbol{S}$ を左向きへ反転させるには $\\boldsymbol{B}$ の向きを反転させる必要がある（波動方程式の解 $(12.57)$ 式の後退波 $g(z+vt)$ の負号にも対応）。"},{no:"12.7 問4",question:"地球は太陽から $1\\,\\text{m}^2$ 当たり毎分 $20\\,\\text{kcal}$ の放射熱を受けている。このとき地上での太陽光の電場の強さを求めよ。ただし光速 $c = 3.0\\times 10^8\\,\\text{m/s}$、真空中の誘電率 $\\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$ とする（$1\\,\\text{cal} \\approx 4.18\\,\\text{J}$）。",hint:"毎分 $20\\,\\text{kcal/m}^2$ を SI単位 $[\\text{W/m}^2] = [\\text{J}/(\\text{s}\\cdot\\text{m}^2)]$ に換算し、平面波のポインティング・ベクトル平均 $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$ を用いる。",solution:"エネルギー流束密度（時間平均ポインティング・ベクトル）は $$\\overline{S} = \\frac{20 \\times 10^3 \\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$$ テキスト (12.81)式 $S = \\varepsilon_0 c E^2$ より $\\varepsilon_0 c = 8.8\\times 10^{-12}\\times 3.0\\times 10^8 = 2.64\\times 10^{-3}\\,\\text{S}$。よって<br/>・**実効値** $E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} = \\sqrt{\\dfrac{1.395\\times 10^3}{2.64\\times 10^{-3}}} \\approx 7.3\\times 10^2\\,\\text{V/m}$<br/>・**最大振幅** $E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 1.0\\times 10^3\\,\\text{V/m}$"},{no:"12.7 問5",question:"毎秒 $1.0$ ジュールのエネルギーを出す光源から直径 $0.010\\,\\text{mm}$ の細い光のビームが出ている。この光の電場・磁場の強さ $E, B$ を有効数字2桁で求めよ（$c = 3.0\\times 10^8\\,\\text{m/s},\\; \\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$）。",hint:"半径 $r = 5.0\\times 10^{-6}\\,\\text{m}$ の断面積 $A = \\pi r^2$ で $1.0\\,\\text{W}$ を割って $\\overline{S}$ を求め、$E$ と $B = E/c$ を計算する。",solution:"断面積 $A = \\pi (5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$ より $\\overline{S} = \\dfrac{1.0}{7.854\\times 10^{-11}} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。$\\varepsilon_0 c = 2.64\\times 10^{-3}$ を用いて：<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} \\approx 2.2\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx 7.3\\times 10^{-3}\\,\\text{T}$<br/>・**最大振幅**：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 3.1\\times 10^6\\,\\text{V/m}$、$B_0 = \\dfrac{E_0}{c} \\approx 1.0\\times 10^{-2}\\,\\text{T}$"},{no:"12.7 問6",question:"一様な電場 $E$ と一様な電流密度 $i$ が流れている半径 $R$ の導線内のエネルギーの流れを考える。(1) 中心から $r\\,(\\lt R)$ の場所での磁場 $B(r)$、(2) その点でのポインティング・ベクトルの向きと大きさ、(3) 半径 $r$・単位長さの円筒表面から単位時間に入り込むエネルギーの総量 $W(r)$、(4) (3)の結果を $r$ で微分し、それが薄肉円筒表面で消費されるジュール熱であることを確かめよ。",hint:"導線の軸方向に $\\boldsymbol{E},\\,\\boldsymbol{i}$ をとると、右ねじの法則で周方向に $\\boldsymbol{B}$ が生じ、$\\boldsymbol{S} = (\\boldsymbol{E}\\times\\boldsymbol{B})/\\mu_0$ は円筒外側から中心軸へ向かう。",solution:"(1) 半径 $r$ 内を流れる電流は $\\pi r^2 i$ なので、アンペールの法則 $2\\pi r B(r) = \\mu_0 \\pi r^2 i \\implies B(r) = \\dfrac{1}{2}\\mu_0 i r$。<br/>(2) $\\boldsymbol{E}$ は軸方向、$\\boldsymbol{B}$ は周方向で直交するため、$\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の**向きは導線の側面から中心軸へ向かう半径方向内向き**、大きさは $S(r) = \\dfrac{E B(r)}{\\mu_0} = \\dfrac{1}{2} E i r$。<br/>(3) 半径 $r$・単位長さの円筒側面面積は $2\\pi r \\cdot 1$ であり $\\boldsymbol{S}$ は面に垂直に流入するので、流入エネルギー総量は $W(r) = 2\\pi r S(r) = \\pi r^2 E i$。<br/>(4) $W(r)$ を $r$ で微分すると $\\dfrac{dW}{dr} = 2\\pi r E i$。半径 $r$〜$r+dr$・単位長さの薄い円筒殻の体積は $dV = 2\\pi r\\,dr$ であり、そこで単位時間あたりに消費されるジュール熱 $(\\boldsymbol{E}\\cdot\\boldsymbol{i})dV = 2\\pi r E i\\,dr$ の単位半径幅あたりと完全に一致する。"}]}],quiz:{kicker:"PRE-EXAM 4-CHOICE CHECK — AVOID ZERO & DEDUCTION TRAPS",heading:"本番直前・失点防止 4択セルフチェック（過去問×ノート 全12問）",lead:"2024・2025年度過去問で「0点」や「減点」に直結した引っかかりポイントと、頻出計算の公式チェック12問です。試験直前の最終確認として全問正解を目指しましょう。",items:[{id:"em-q01",no:"Q01",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"2024/2025 大問1",tag:"採点仕様",question:"生野先生の過去問大問1(1)〜(4)でマクスウェル方程式4式を解答する際の条件として**正しいもの**はどれか。",options:["ガウスの法則（電場）の積分形は「電荷 $q$ の体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$」、マクスウェル・アンペールの法則の電流密度は「$\\boldsymbol{j}$」を用いて記述する。","ガウスの法則（電場）の積分形は $\\frac{q}{\\varepsilon_0}$ のみで簡潔に書き、電流密度には「$\\boldsymbol{i}$」を用いるよう指定されている。","内積（$\\cdot$）と外積（$\\times$）を書き分ける必要はなく、スカラーとベクトルの記号を統一して矢印なしで書けばよい。","ファラデーの法則の微分形は静磁場と同じ $\\nabla\\times\\boldsymbol{E} = \\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$（正符号）として記述する。"],answer:0,explanation:"2024・2025年とも大問1(1)で「積分形の電荷は体積積分を用いて記述すること」、(3)で「電流密度 $\\boldsymbol{j}$」が指定され、さらに2025年では「**誤解を招くベクトル表記 → 0点**」と明記されています。ファラデーの法則は負号 $-\\partial\\boldsymbol{B}/\\partial t$ が不可欠です。"},{id:"em-q02",no:"Q02",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"ノート P.17 ◎",tag:"0点回避",question:"2025年度 大問1(5)（ノート P.17 新規◎）の真空中波動方程式の導出について、**正しい記述**はどれか。",options:["最終結果 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$ と $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ を暗記して書いておけば途中式なしでも満点となる。","$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ に真空中の $\\operatorname{div}\\boldsymbol{E}=0$ と $\\operatorname{rot}\\boldsymbol{B} = \\varepsilon_0\\mu_0\\partial_t\\boldsymbol{E}$ を代入して途中式を示す必要があり、波動方程式のみでは 0点となる。","真空中でも電荷密度 $\\rho \\neq 0$ の項を残したまま $\\nabla(\\rho/\\varepsilon_0)$ を含む形で波動方程式を導くのが正解である。","電場 $\\boldsymbol{E}$ の波動方程式だけを導出しておけば、磁場 $\\boldsymbol{B}$ については導出も式記述も不要である。"],answer:1,explanation:"2025年度大問1(5)には「【注意】**途中式が重要．波動方程式のみ書いている場合は0点**」と明記されています。真空中（$\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$）の4式からベクトル恒等式を使って $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を丁寧に導く必要があります。"},{id:"em-q03",no:"Q03",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"2024/2025 大問1(5)",tag:"定数暗記",question:"真空中の誘電率 $\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、透磁率 $\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$ から求まる波動速度 $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$（有効数字4桁）として**正しいもの**はどれか。",options:["$2.990 \\times 10^8\\,\\text{m/s}$","$3.000 \\times 10^8\\,\\text{m/s}$","$2.998 \\times 10^8\\,\\text{m/s}$","$2.996 \\times 10^8\\,\\text{m/s}$"],answer:2,explanation:"$8.854\\times 10^{-12}\\times 1.257\\times 10^{-6} \\approx 1.1129478\\times 10^{-17}$ の平方根の逆数は $2.9975\\dots \\times 10^8$ となり、有効数字4桁に丸めると **$2.998 \\times 10^8\\,\\text{m/s}$** です（精密値 $2.9979\\times 10^8$ を4桁に丸めても同じ $2.998\\times 10^8\\,\\text{m/s}$）。2025年度では定数が与えられなかったため定数ごと暗記しておきましょう。"},{id:"em-q04",no:"Q04",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"テキスト 12.3–12.6",tag:"概念区別",question:"マクスウェル方程式（$(\\boldsymbol{D},\\boldsymbol{H})$ 表現含む）と真空中の電磁波の性質に関する記述として**誤っているもの**はどれか。",options:["$\\boldsymbol{D}=\\varepsilon_0\\boldsymbol{E},\\; \\boldsymbol{H}=\\boldsymbol{B}/\\mu_0$ を用いると $(4)^\\prime$ 式は $\\nabla\\times\\boldsymbol{H} - \\dfrac{\\partial\\boldsymbol{D}}{\\partial t} = \\boldsymbol{j}$ と表せる。","真空中の平面電磁波では $\\nabla\\cdot\\boldsymbol{E}=0$ より $\\boldsymbol{k}\\cdot\\boldsymbol{E}_0 = 0$ が従い、電場・磁場・進行方向が互いに直交する横波となる。","正弦平面波 $E_x = E_0\\sin(kz-\\omega t),\\; B_y = \\frac{E_0}{c}\\sin(kz-\\omega t)$ では $E_0 = c B_0$ が成り立つ。","マクスウェル方程式はニュートンの運動方程式と同じく非相対論的近似式であり、特殊相対性理論のもとでは成り立たない。"],answer:3,explanation:"テキスト P.182 に明記されている通り、ニュートン力学が低速近似であったのに対し、**マクスウェル方程式は特殊相対性理論のもとでも完全に正しい基礎方程式**です（アインシュタインはマクスウェル方程式を洞察して特殊相対性理論を導いた）。"},{id:"em-q05",no:"Q05",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2024/2025 大問3",tag:"超頻出計算",question:"半径 $a$・透磁率 $\\mu_1$・長さ $l$ の一様電流 $I$ が流れる円柱状内部導体（$0 \\lt r \\lt a$）において、電流の鎖交割合 $r^2/a^2$ を考慮した**内部鎖交磁束 $\\Phi_1$** として**正しいもの**はどれか。",options:["$\\Phi_1 = \\dfrac{\\mu_1 I l}{8\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{4\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{2\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{16\\pi}$"],answer:0,explanation:"内部磁束密度 $B_1(r) = \\frac{\\mu_1 I r}{2\\pi a^2}$ に、鎖交する内側電流の割合 $r^2/a^2$ を掛けて積分すると $\\Phi_1 = \\int_0^a \\frac{r^2}{a^2} \\frac{\\mu_1 I r}{2\\pi a^2} l\\,dr = \\frac{\\mu_1 I l}{8\\pi}$ です（割合を掛け忘れると $\\frac{\\mu_1 I l}{4\\pi}$ になってしまいます。なお $\\frac{\\mu_1 I^2 l}{16\\pi}$ は磁気エネルギー $U_1$ で $U_1=\\frac{1}{2}L_1 I^2$ から同じく $L_1=\\frac{\\mu_1 l}{8\\pi}$ となります）。"},{id:"em-q06",no:"Q06",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2024/2025 大問3",tag:"同軸回路",question:"同軸往復回路（内半径 $a$ に $+I$、外円筒 $b \\lt r \\lt c$ に均一な戻り電流 $-I$）において、外円筒導体内部（$b \\lt r \\lt c$）の半径 $r$ の円周が囲む正味電流 $I(r)$、および最外部（$r > c$）の磁束密度 $B(r)$ の組み合わせとして**正しいもの**はどれか。",options:["$b \\lt r \\lt c$: $I(r) = I\\dfrac{r^2-b^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$","$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = 0$","$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$","$b \\lt r \\lt c$: $I(r) = I$、$r>c$: $B(r) = 0$"],answer:1,explanation:"$b \\lt r \\lt c$ では中心の $+I$ から外円筒の内側部分 $-I\\frac{r^2-b^2}{c^2-b^2}$ を差し引くため正味電流は $I(r) = I\\frac{c^2-r^2}{c^2-b^2}$ となります（$r=b$ で $I$、$r=c$ で $0$ になる検算が有効）。$r>c$ では往路と復路が完全相殺し $B(r)=0$ です。"},{id:"em-q07",no:"Q07",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2025 大問2(1)",tag:"トルク計算",question:"2025年度 大問2(1) のように、一辺 $a$ の正三角形コイル（底辺が $x$ 軸、反時計回り電流 $I$）に一様磁場 $\\boldsymbol{B}=(B,0,0)$ を加えたとき、各辺の力の状況と $y$ 軸まわりの力のモーメント $N$ の組み合わせとして**正しいもの**はどれか。",options:["3辺すべてに大きさ $IaB$ の力が働き、$N = \\dfrac{\\sqrt{3}}{2} I a^2 B$","底辺 BC の力は最大値 $IaB$ となり、他の2辺の力はゼロで $N = \\dfrac{1}{2} I a^2 B$","底辺 BC の力は $\\mathbf{0}$、辺 CA と AB には大きさ $\\dfrac{\\sqrt{3}}{2}IaB$ の逆向き（$\\mp z$ 向き）の力が働き、$N = \\dfrac{\\sqrt{3}}{4} I a^2 B$","底辺 BC の力は $\\mathbf{0}$、辺 CA と AB の力は同じ向き（$+z$ 向き）に揃うため $N = 0$"],answer:2,explanation:"電流と磁場 $\\boldsymbol{B}=(B,0,0)$ が平行な底辺 BC は $\\boldsymbol{F}_{BC}=\\boldsymbol{0}$。斜辺 CA・AB は高さ成分 $\\pm\\frac{\\sqrt{3}}{2}a$ が寄与して $\\boldsymbol{F}_{CA}=(0,0,-\\frac{\\sqrt{3}}{2}IaB)$、$\\boldsymbol{F}_{AB}=(0,0,+\\frac{\\sqrt{3}}{2}IaB)$ となり、作用点 $|x|=a/4$ との積の和で $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（$=I S B$）になります。"},{id:"em-q08",no:"Q08",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2025 大問2(2) / P.3 ◎",tag:"単極誘導・論述",question:"単極誘導（一様磁場 $B$ に平行な中心軸まわりに角速度 $\\omega$ で回転する半径 $a$ の導体円板）およびスイッチ付き回路に関する記述として**正しいもの**はどれか。",options:["導体円板の半径 $a$ と外周間に発生する起電力は $\\phi_{em} = B\\omega a^2$ である。","スイッチ付き回路では閉回路の見かけの面積が増えるため、$-d\\Phi/dt \\neq 0$ により必ず誘導電流が発生する。","単極誘導円板の中心と外周を導線で結んで**回路ごと一体で回転**させると、外部導線のローレンツ力と相殺せず起電力は2倍になる。","単極誘導は $\\phi_{em}=\\int_0^a \\omega r B\\,dr = \\dfrac{1}{2}B\\omega a^2$ とローレンツ力で求められ、スイッチ付き回路は $\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ かつ導線速度 $\\boldsymbol{v}=\\boldsymbol{0}$ のため誘導電流は流れない。"],answer:3,explanation:"回転導体円板の起電力は $\\int_0^a \\omega r B\\,dr = \\frac{1}{2}B\\omega a^2$（2025大問2(2)）。外部回路ごと一体回転させると一周線積分が $0$ で打ち消し合います。またスイッチ付き回路は $\\partial_t\\boldsymbol{B}=\\boldsymbol{0}$ かつ導線自体が静止（$\\boldsymbol{v}=\\boldsymbol{0}$）のため $\\boldsymbol{F}=\\boldsymbol{0}$ で誘導電流は発生しません。"},{id:"em-q09",no:"Q09",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2024/2025 大問4",tag:"コンデンサ磁場",question:"半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけたとき、極板間の全変位電流 $I_d(t)$ と中心軸から距離 $r\\,(\\lt R)$ の磁束密度 $B(r,t)$ として**正しいもの**はどれか。",options:["$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2 V_0}{d}\\sin\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 R^2}{2 d r}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2\\pi d}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r^2}{2d}\\sin\\omega t$"],answer:0,explanation:"$E=\\frac{V_0}{d}\\sin\\omega t$ より $i_d = \\varepsilon_0\\frac{dE}{dt} = \\frac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。全面積 $\\pi R^2$ を掛けて $I_d = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$。また $r \\lt R$ では $2\\pi r B = \\mu_0(\\pi r^2 i_d)$ より $\\pi$ が約分されて $B(r,t) = \\frac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$ となります（2024・2025 大問4 で2年連続出題）。"},{id:"em-q10",no:"Q10",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2024 大問4(1)(2)",tag:"単位・オーダー",question:"周波数 $50\\,\\text{Hz}$ の交流電場を加えたとき、銅（$\\sigma = 6\\times 10^7\\,\\text{S/m}$）と石英ガラス（$\\sigma = 10^{-15}\\,\\text{S/m}$）における「変位電流と伝導電流の比 $|i_d / i|$」（有効数字1桁）の組み合わせとして**正しいもの**はどれか。",options:["銅：$5\\times 10^{-17}$、石英：$3\\times 10^{-6}$","銅：$5\\times 10^{-17}$、石英：$3\\times 10^6$","銅：$5\\times 10^{16}$、石英：$3\\times 10^{-6}$","銅：$2\\times 10^7$、石英：$3\\times 10^{-15}$"],answer:1,explanation:"$\\left|\\frac{i_d}{i}\\right| = \\frac{\\varepsilon_0\\omega}{\\sigma}$ に $\\omega = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$ を代入すると、銅では $\\frac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 5\\times 10^{-17}$、絶縁体の石英では $\\frac{2.78\\times 10^{-9}}{10^{-15}} \\approx 3\\times 10^6$ となります。"},{id:"em-q11",no:"Q11",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2025 大問4(2)(3)",tag:"レーザ集光計算",question:"面積 $5\\,\\text{m}^2$ で太陽光（$1000\\,\\text{W/m}^2$）を集光し、変換効率 $18\\%$ の単一波長レーザ光（直径 $200\\,\\mu\\text{m}$ の平行ビーム）を得たとき（2025 大問4(3)）、このビームの放射強度 $\\overline{S}$ と電場・磁場の強さ（実効値）の計算手順として**正しいもの**はどれか。",options:["$\\overline{S} = 1000\\times 0.18 = 180\\,\\text{W/m}^2$ だけを用いて $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)}$ を計算する。","レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径**としてそのまま $200\\times 10^{-6}\\,\\text{m}$ を代入し $A = 4\\pi\\times 10^{-8}\\,\\text{m}^2$ とする。","レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径** $r_b = 1.0\\times 10^{-4}\\,\\text{m}$ より断面積 $A = \\pi\\times 10^{-8}\\,\\text{m}^2$ として $\\overline{S} = P/A \\approx 2.865\\times 10^{10}\\,\\text{W/m}^2$ から $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)} \\approx 3.28\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = E_{\\text{rms}}/c \\approx 1.09\\times 10^{-2}\\,\\text{T}$ を得る。","磁束密度は $B = c E$（光速を掛ける）で求め、単位は書かなくても減点されない。"],answer:2,explanation:"よくある致命的ミスは「直径 $200\\,\\mu\\text{m}$ をそのまま半径 $r$ にして断面積が4倍になる」「$B = c E$ と掛けてしまう（正しくは $B = E/c$）」「単位を書き忘れる（過去問に『単位が無いと減点します』と明記）」の3つです。正しくは $P=900\\,\\text{W}$、$r_b=1.0\\times 10^{-4}\\,\\text{m}$ です。"},{id:"em-q12",no:"Q12",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"テキスト 12.5–12.7",tag:"電磁波・偏光",question:"テキスト第12章（ポインティングベクトル・偏光板・球面波/平面波）に関する記述として**誤っているもの**はどれか。",options:["ジュール熱が発生しない空間領域では、エネルギー保存則 $\\dfrac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$（連続の方程式 $\\dfrac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\boldsymbol{S} = 0$）が成り立つ。","右に進む電磁波と同じ向きに電場 $\\boldsymbol{E}$ を保ったまま「左に進む電磁波」を作るには、$\\boldsymbol{S}=\\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きが逆になるよう磁場 $\\boldsymbol{B}$ の向きをすべて反転させる必要がある。","直線偏光の透過強度 $U_e = U_0\\cos^2\\theta$ より、偏りのない自然光を偏光板に通すと、エネルギー（光の強度）は $U_0 / 2$ と半分になる。","電流 $I$ が流れる円柱導線の内部では、ポインティング・ベクトル $\\boldsymbol{S}$ は導線の中心軸から外側へ向かって放射状に**流出**している。"],answer:3,explanation:"テキスト 12.7 問6 の通り、一様電場 $\\boldsymbol{E}$ が軸方向・磁場 $\\boldsymbol{B}$ が周方向である円柱導線では、$\\boldsymbol{S} = \\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ は導線の側面から中心軸へ向かって**半径方向内向き（流入）**になり、内部でジュール熱として消費されます（ノート P.18 と対比して整理しておきましょう）。"}]}},gp={notice:"講義資料全13回（担当：常盤和靖 先生／教科書：裳華房『統計力学』岡部豊 著）・**レポート1 公式解答例（全5題）**・**過去問（2019年度・試験60分・関数電卓持込可）**を完全統合した試験対策ページです。頻出の証明・導出ドリル4題、全7章の詳細解説、過去問＆レポート完全解答、理解度チェック4択問題（全20問）を収録しています。",examFocusTocLabel:"◎ 試験必出 6大テーマ",examFocusKicker:"EXAM PRIORITY — 13 LECTURES × PAST EXAM × REPORT 1",examFocusHeading:"◎ 期末試験 6大必出テーマ（過去問×レポート×全13回）",essayTocLabel:"◎ 証明・導出ドリル（全4題）",essayKicker:"PROOF & DERIVATION DRILL",essayHeading:"◎ 証明・導出セルフチェック（熱力学関係式・分配関数・固体比熱・フェルミ気体）",unitsTocLabel:"単元別・全13回講義解説",unitsKicker:"LECTURE NOTES #01 – #13 (TEXTBOOK CH.1 – CH.6)",unitsHeading:"単元別・授業レジュメ詳細解説（第1回〜第13回）",quizTocLabel:"4択問題演習（全20問）",exercisesTocLabel:"過去問＆レポート1全解答",exercisesHeading:"過去問（2019）＆ レポート1（全5題）完全解答と解説",examHighlights:[{tag:"必出 1（第1〜2回 / 過去問 大問2 / レポート問1）",title:"熱力学ポテンシャル（$U, H, F, G$）とマクスウェルの関係式",targetAnchor:"#drill-thermo-relations",summary:"4つのポテンシャルの全微分とマクスウェル4式から、内部エネルギーの体積依存性 $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$ や $C_p - C_V$ を証明する最頻出テーマ。",keyFormula:"$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p, \\quad C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$$"},{tag:"必出 2（第4〜6回 / 過去問 大問1(1)(2)）",title:"等確率の原理・エルゴード仮説・ボルツマンの関係式",targetAnchor:"#unit-principles",summary:"孤立系の位相空間（$\\mu$ 空間・$\\Gamma$ 空間）、等確率の原理と長時間平均＝位相平均（エルゴード仮説）、熱力学的重率 $W(E)$、スターリングの公式によるエントロピー導出を確実に押さえる。",keyFormula:"$$S = k_B \\ln W(E), \\quad \\ln N! \\approx N(\\ln N - 1) \\quad (N \\gg 1)$$"},{tag:"必出 3（第7〜8回 / 過去問 大問3 / レポート問2・5）",title:"3つの統計集団（小正準・正準 $Z$・大正準 $Z_G$）",targetAnchor:"#drill-canonical-z",summary:"カノニカル分布の分配関数 $Z$ から $\\langle E \\rangle, F, p, S, C_V$ を一気に導く手順（過去問大問3・レポート問2・5）と、大正準集団の大分配関数 $Z_G$・グランドポテンシャル $\\Omega$ の関係式。",keyFormula:"$$\\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}, \\quad F = -k_B T \\ln Z, \\quad p = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$$"},{tag:"必出 4（第9〜10回 / 過去問 大問1(3) / レポート問3）",title:"2原子分子・固体比熱（デバイの $T^3$ 則）・格子欠陥・吸着",targetAnchor:"#drill-solid-heat",summary:"アインシュタインモデル（高温 $3R$・低温指数減衰）とデバイモデル（低温で $C_V \\propto T^3$）の対比、フレンケル欠陥濃度、ラングミューアの等温吸着式を押さえる。",keyFormula:"$$C_V^{\\text{Debye}} \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3 \\quad (T \\ll \\Theta_D)$$"},{tag:"必出 5（第11〜12回 / 過去問 大問1(4)(5)）",title:"ボース統計・フェルミ統計とパウリの排他原理",targetAnchor:"#unit-bose-fermi",summary:"同種粒子の不可区別性から導かれる対称波動関数（ボース粒子）・反対称波動関数（フェルミ粒子・スレーター行列式）・パウリの排他原理、小正準＆大正準による両分布の導出を整理。",keyFormula:"$$\\langle n_j \\rangle = \\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} \\mp 1} \\quad (-\\text{：ボース},\\; +\\text{：フェルミ})$$"},{tag:"必出 6（第12〜13回 / 関数電卓計算対応）",title:"量子補正（$\\lambda_T$）と理想フェルミ気体の低温電子比熱",targetAnchor:"#drill-fermi-gas",summary:"熱的ド・ブロイ波長 $\\lambda_T$ による量子補正の符号（ボース引力・フェルミ斥力）、フェルミ波数 $k_F$・フェルミ温度 $T_F$（金属 K の数値計算）、ゾンマーフェルト展開からの低温比熱 $C_V = \\gamma T$。",keyFormula:"$$C_V = \\gamma T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T, \\quad \\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$$"}],examStrategy:{tocLabel:"過去問・出題傾向＆攻略",kicker:"PAST EXAM & REPORT ANALYSIS — SCORING STRATEGY",heading:"過去問（2019）＆ レポート1 出題分析と高得点4大ルール",rules:[{badge:"試験形式 ①",severity:"danger",title:"試験60分・関数電卓持込可（試験約7割＋レポート約3割）",detail:"2019年度過去問では「試験時間60分・筆記用具と関数電卓のみ持込可」。講義13回目の**金属カリウム（K）の $k_F, v_F, \\mu_0, T_F, \\gamma$ 数値計算**のような問題も電卓計算で出題されうるため、物理定数（$k_B, h, \\hbar, m_e$）の使い方と指数計算を練習しておく。"},{badge:"確実得点 ②",severity:"warn",title:"大問1（用語・基本式）は一問一答で満点を狙う",detail:"エルゴード仮説、ボルツマンの関係式 $S = k_B \\ln W(E)$、デバイの低温比熱（$T^3$ 依存性）、ボース粒子／フェルミ粒子、パウリの排他原理など、**定番の定義・用語は正確に漢字・数式で再現**できるようにする。"},{badge:"減点回避 ③",severity:"danger",title:"偏微分の固定変数（添字）を省略せずに必ず明記する",detail:"熱力学・統計力学の証明では $\\left(\\frac{\\partial U}{\\partial V}\\right)_T$・$\\left(\\frac{\\partial p}{\\partial T}\\right)_V$・$\\left(\\frac{\\partial V}{\\partial T}\\right)_p$・$\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$ のように**何を一定にして偏微分しているか**が採点の要になる。"},{badge:"導出パターン ④",severity:"warn",title:"$Z, Z_G$ から熱力学量への一本道を丸ごと覚える",detail:"「$Z = \\sum e^{-\\beta E_j}$ → $\\ln Z$ → $\\langle E \\rangle = -\\partial_\\beta \\ln Z$ → $F = -k_B T\\ln Z$ → $p = -(\\partial F/\\partial V)_{N,T} = k_B T(\\partial \\ln Z/\\partial V)_{N,T}$、$S = -(\\partial F/\\partial T)_V$」および大正準の $\\Omega = -k_B T\\ln Z_G$ の流れは過去問・レポート両方の王道パターン。"}],trendTable:{headers:["区分・出題元","出題された内容・テーマ","関連講義回","本番で得点するポイント"],rows:[["**過去問 大問1**","用語・基本式5問（エルゴード仮説、$S=k_B\\ln W(E)$、デバイ $T^3$ 則、ボース/フェルミ粒子、パウリの原理）","第4〜6回・第9回・第11回","定義文からキーワードを即答。$\\log$ と $\\ln$ は自然対数であることを明記"],["**過去問 大問2 / レポート問1**","$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$ の証明、実在気体（ファンデルワールス近似）と理想気体への適用、$C_p - C_V$ 証明","第1〜2回","$dU=TdS-pdV$ とマクスウェル $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ の2ステップを確実に再現"],["**過去問 大問3 / レポート問2・5**","カノニカル分配関数 $Z$ から $\\langle E \\rangle, p$ の導出、プランク振動子・古典理想気体の位相空間分配関数（$1/N!$ の理由・$U, C_V, pV=Nk_B T$）","第5〜7回","$\\beta = 1/(k_B T)$ による連鎖律 $\\frac{\\partial}{\\partial T} = -k_B\\beta^2\\frac{\\partial}{\\partial \\beta}$ とガウス積分・スターリングの公式を正確に使う"],["**レポート問3・4 / 応用**","アインシュタインモデルのエントロピー $S$ 証明、1次元ゴム鎖（$W, S, f$, ばね定数 $k_B T/(Na^2)$）、2原子分子回転比熱、格子欠陥、ラングミューア吸着","第6回・第9〜10回","ゴムは $U$ が $x$ に依らず $f=-T(\\partial S/\\partial x)_T$（エントロピー弾性）。デバイ関数の微分・高温/低温極限も確認"],["**第11〜13回（発展重点）**","ボース/フェルミ分布（小正準・大正準）、量子補正（$\\lambda_T$）、理想フェルミ気体（$k_F, v_F, \\mu_0, T_F$、金属 K の数値計算）、低温電子比熱 $C_V = \\gamma T$","第11〜13回","過去問範囲より後の講義分。**金属 K の電卓計算・$C_V = \\gamma T$ の定性的理由（$k_B T/\\mu_0$ 倍）・量子補正の符号**が最有力"]]}},essayDrills:[{id:"thermo-relations",badge:"◎ 証明対策 ①（過去問 大問2 / レポート問1 / 第2回）",title:"① 熱力学関係式 $(\\partial U/\\partial V)_T = T(\\partial p/\\partial T)_V - p$ と $C_p - C_V$ の証明",situation:"熱力学の基本関係式 $dU = TdS - pdV$ およびマクスウェルの関係式から、内部エネルギーの体積依存性の式、1 mol の実在気体・理想気体への適用、さらに定圧・定積比熱の差 $C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$ までを一貫して証明する。",svg:`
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
      `,logicSteps:[{step:"ステップ 1：状態密度 D(ε) と絶対零度の μ₀, E₀",detail:"スピン縮退度 $g=2$ の3次元自由電子の状態密度は $D(\\varepsilon) = 2\\pi g V\\left(\\frac{2m}{h^2}\\right)^{3/2}\\sqrt{\\varepsilon} = A\\varepsilon^{1/2}$。$T=0$ では $0 \\le \\varepsilon \\le \\mu_0$ が完全に埋まるので、$N = \\int_0^{\\mu_0} D(\\varepsilon)d\\varepsilon = \\frac{2}{3}A\\mu_0^{3/2}$、$E_0 = \\int_0^{\\mu_0} \\varepsilon D(\\varepsilon)d\\varepsilon = \\frac{2}{5}A\\mu_0^{5/2}$。これより **$D(\\mu_0) = \\frac{3N}{2\\mu_0}$** および **$E_0 = \\frac{3}{5}N\\mu_0$** を得る。"},{step:"ステップ 2：ゾンマーフェルト展開で全エネルギー E(T) を求める",detail:"$T \\ll T_F$ の展開式 $\\int_0^\\infty g(\\varepsilon)f(\\varepsilon)d\\varepsilon \\approx \\int_0^\\mu g(\\varepsilon)d\\varepsilon + \\frac{\\pi^2}{6}(k_B T)^2 g'(\\mu)$ を $g=D$ と $g=\\varepsilon D$ にそれぞれ適用する。粒子数保存より $(\\mu - \\mu_0)D(\\mu_0) + \\frac{\\pi^2}{6}(k_B T)^2 D'(\\mu_0) = 0$。これを $E$ の式へ代入すると $D'(\\mu_0)$ の項が相殺し、**$E = E_0 + \\frac{\\pi^2}{6}(k_B T)^2 D(\\mu_0)$** が得られる。"},{step:"ステップ 3：温度微分から C_V = γT と定性的な物理解釈",detail:"$E$ を $T$ で微分すると **$C_V = \\frac{\\pi^2 k_B^2 D(\\mu_0)}{3}T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T = \\gamma T$**。また $\\gamma = \\frac{g k_B^2 m k_F V}{6\\hbar^2}$。**定性的な理由**：パウリの原理のため、$\\mu_0$ より深い電子は熱励起できず、フェルミ面付近の $k_B T$ 幅にある電子（全粒子の $\\frac{k_B T}{\\mu_0}$ 程度）だけが $k_B T$ のエネルギーを得るため、$\\Delta E \\propto T^2 \\implies C_V \\propto T$ となる（**フェルミ縮退**）。"}],modelAnswer:"3次元自由電子の状態密度は $D(\\varepsilon) = A\\sqrt{\\varepsilon}$ で、$T=0$ において $D(\\mu_0) = \\frac{3N}{2\\mu_0}$、$E_0 = \\frac{3}{5}N\\mu_0$ が成り立つ。$T \\ll T_F$ でゾンマーフェルト展開を $N$ と $E$ に適用して $\\mu - \\mu_0$ の項を消去すると $E = E_0 + \\frac{\\pi^2}{6}(k_B T)^2 D(\\mu_0)$ となる。これを $T$ で微分すれば $C_V = \\frac{\\pi^2 k_B^2 D(\\mu_0)}{3}T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T = \\gamma T$ と絶対温度に比例する。なお化学ポテンシャルは $\\mu \\approx \\mu_0\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]$ とわずかに減少する。"}],units:[{id:"unit-thermo",chapter:"CHAPTER 01 · 第1回〜第2回（教科書 第1章）",category:"explanation",defaultOpen:!0,title:"熱力学の復習・ポテンシャル・マクスウェルの関係式・相転移",summary:"状態量（示量性/示強性）、理想気体の分子運動論、熱力学第1・第2法則、4つの熱力学ポテンシャル（U, H, F, G）、マクスウェルの関係式、化学ポテンシャル、相転移を整理。",blocks:[{heading:"1. 状態量・分子運動論・熱力学第1法則（第1回）",body:"物質の性質を巨視的変数で記述するのが**熱力学**、原子・分子（$1\\text{ mol} = N_A = 6.02\\times 10^{23}$ 個）の微視的運動から統計的に導くのが**統計力学**である。<br/>・**示量性変数**（物質量に比例）：$V, U, S, H, N$ ／ **示強性変数**（量に依存しない）：$T, p, \\mu$。<br/>・**ギブスの相律**：自由度 $f = c - P + 2$（$c$: 成分数, $P$: 相の数）。水の三重点（0.01℃, 611 Pa）は $f = 1 - 3 + 2 = 0$。<br/>・**ベルヌーイの式と等分配**：分子衝突による圧力から $pV = \\frac{1}{3}Nm\\overline{v^2} = \\frac{2}{3}E$。理想気体 $pV = nRT = Nk_B T$（$k_B = \\frac{R}{N_A} = 1.381\\times 10^{-23}\\text{ J/K}$）と比較して $\\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$、熱速度 $v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3RT}{M}}$（酸素は室温で約 $480\\text{ m/s}$）。<br/>・**完全微分と第1法則**：状態量の微小変化は完全微分（$\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}$ で経路非依存）。仕事・熱量は状態量でないため不完全微分 $d'W, d'Q$ と書く。$dU = d'Q - pdV$。",formula:"$$C_p - C_V = nR\\;\\text{（マイヤーの関係式）}, \\quad pV^\\gamma = \\text{const.},\\; TV^{\\gamma-1} = \\text{const.}\\;\\left(\\gamma = \\frac{C_p}{C_V}\\right)$$"},{heading:"2. カルノーサイクル・エントロピー・熱力学第2法則（第1回）",body:"可逆なカルノーサイクルでは等温過程の熱量比が $\\frac{Q_2}{Q_1} = -\\frac{T_2}{T_1}$ となり、**クラウジウスの式** $\\oint \\frac{d'Q}{T} = 0$ が成り立つ。これは不完全微分 $d'Q$ に積分因子 $\\frac{1}{T}$ を掛けると状態量**エントロピー $S$**（$dS = \\frac{d'Q}{T}$）になることを意味する。<br/>不可逆過程を含めると**クラウジウスの不等式** $\\oint \\frac{d'Q}{T} \\le 0$（微小変化 $d'Q \\le TdS$）となり、孤立・断熱系（$d'Q = 0$）では **$dS \\ge 0$（エントロピー増大の法則）** が導かれる。",formula:"$$dU = TdS - pdV, \\quad C_V = T\\left(\\frac{\\partial S}{\\partial T}\\right)_V, \\quad C_p = T\\left(\\frac{\\partial S}{\\partial T}\\right)_p$$"},{heading:"3. 4つの熱力学ポテンシャルとマクスウェルの関係式（第2回）",body:"ルジャンドル変換により、実験で制御しやすい独立変数に応じた4つのポテンシャルを定義する。いずれも完全微分であるため、2階偏微分の順序交換から**マクスウェルの関係式4式**が導かれる。また**ギブス-ヘルムホルツの式** $U = F - T\\left(\\frac{\\partial F}{\\partial T}\\right)_V = -T^2\\left(\\frac{\\partial(F/T)}{\\partial T}\\right)_V$ はカノニカル分布の接続に直結する超重要式である。",table:{headers:["ポテンシャル","定義・自然な変数","全微分（粒子数一定）","マクスウェルの関係式"],rows:[["内部エネルギー $U$","$U(S, V)$","$dU = TdS - pdV$","$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial p}{\\partial S}\\right)_V$"],["エンタルピー $H$","$H = U + pV,\\; H(S, p)$","$dH = TdS + Vdp$","$\\left(\\frac{\\partial T}{\\partial p}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_p$"],["ヘルムホルツ $F$","$F = U - TS,\\; F(T, V)$","$dF = -SdT - pdV$","$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$"],["ギブス $G$","$G = U - TS + pV,\\; G(T, p)$","$dG = -SdT + Vdp$","$\\left(\\frac{\\partial S}{\\partial p}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_p$"]]}},{heading:"4. 化学ポテンシャル・変化の方向・相転移（第2回）",body:"粒子数 $N_i$ が変化する開放系では $dU = TdS - pdV + \\sum_i \\mu_i dN_i$ と拡張される。**化学ポテンシャル** $\\mu_i = \\left(\\frac{\\partial U}{\\partial N_i}\\right)_{S,V} = -T\\left(\\frac{\\partial S}{\\partial N_i}\\right)_{U,V} = \\left(\\frac{\\partial H}{\\partial N_i}\\right)_{S,p} = \\left(\\frac{\\partial F}{\\partial N_i}\\right)_{T,V} = \\left(\\frac{\\partial G}{\\partial N_i}\\right)_{T,p}$。<br/>・**オイラーの同次関係式**：$G(T,p,N_1,\\dots) = \\sum_i N_i \\mu_i$。<br/>・**変化の進む方向**：孤立系で $dS \\gt 0$、**等温・定積で $dF \\lt 0$**（$F$ 極小）、**等温・定圧で $dG \\lt 0$**（$G$ 極小）。<br/>・**相転移**：相転移点では $G$ の傾き $-S = \\left(\\frac{\\partial G}{\\partial T}\\right)_p$ や $V = \\left(\\frac{\\partial G}{\\partial p}\\right)_T$ が不連続に変化する（潜熱 $\\Delta Q = T\\Delta S$）。"}]},{id:"unit-maxwell-dist",chapter:"CHAPTER 02 · 第2回後半〜第3回（教科書 §2.1）",category:"explanation",title:"マクスウェル-ボルツマン速度・エネルギー分布とエネルギーゆらぎ",summary:"速度分布関数、ガウス積分、ガンマ関数を用いたエネルギー分布への変換、エネルギー等分配則の再確認、1粒子エネルギーの分散と比熱の関係を整理。",blocks:[{heading:"1. 速度分布関数とガウス積分（第2回後半）",body:"理想気体の速度空間 $(v_x, v_y, v_z)$ における粒子数密度は、規格化条件 $\\iiint f\\,dv_x dv_y dv_z = N$ とガウス積分 $\\int_{-\\infty}^{\\infty} e^{-ax^2}dx = \\sqrt{\\frac{\\pi}{a}}$ より定まる。また $a$ 微分で $\\int_{-\\infty}^{\\infty} x^2 e^{-ax^2}dx = \\frac{1}{2a}\\sqrt{\\frac{\\pi}{a}}$ を得て、$\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2} = \\frac{k_B T}{m} \\implies \\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$（エネルギー等分配則）。",formula:"$$f(v_x, v_y, v_z) = N\\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2}\\exp\\left[-\\frac{m(v_x^2+v_y^2+v_z^2)}{2k_B T}\\right]$$"},{heading:"2. エネルギー分布関数とガンマ関数（第3回）",body:"運動エネルギー $\\varepsilon = \\frac{1}{2}mv^2$ へ変数変換すると $4\\pi v^2 dv = \\frac{4\\sqrt{2}\\pi\\sqrt{\\varepsilon}}{m^{3/2}}d\\varepsilon$ より、エネルギー分布は $G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon = D\\sqrt{\\varepsilon}e^{-\\varepsilon/(k_B T)}d\\varepsilon$ となる。<br/>**ガンマ関数** $\\Gamma(s) = \\int_0^\\infty x^{s-1}e^{-x}dx$ の性質（$\\Gamma(s+1)=s\\Gamma(s)$, $\\Gamma(n)=(n-1)!$, $\\Gamma(\\frac{1}{2})=\\sqrt{\\pi}$, $\\Gamma(\\frac{3}{2})=\\frac{\\sqrt{\\pi}}{2}$, $\\Gamma(\\frac{5}{2})=\\frac{3\\sqrt{\\pi}}{4}$）を用いて規格化定数 $D = \\frac{2}{\\sqrt{\\pi}(k_B T)^{3/2}}N$ と平均値 $\\langle \\varepsilon \\rangle = \\frac{3}{2}k_B T$ を得る。"},{heading:"3. 1粒子エネルギーのゆらぎ（分散）と比熱（第3回）",body:"$\\langle \\varepsilon^2 \\rangle = \\frac{15}{4}(k_B T)^2$ を計算すると、分散は $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\left(\\frac{15}{4} - \\frac{9}{4}\\right)(k_B T)^2 = \\frac{3}{2}(k_B T)^2$。また平均エネルギー $\\langle \\varepsilon \\rangle = \\frac{\\int \\varepsilon G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon}{\\int G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon}$ を $T$ で微分すると、**1粒子あたり比熱がエネルギー分散に比例する**一般関係式が導かれる。",formula:"$$c_V = \\frac{d\\langle \\varepsilon \\rangle}{dT} = \\frac{1}{k_B T^2}\\left(\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2\\right) = \\frac{3}{2}k_B$$"}]},{id:"unit-principles",chapter:"CHAPTER 03 · 第4回〜第6回（教科書 §2.2〜§2.5）",category:"explanation",title:"等確率の原理・熱力学的重率・スターリングの公式・ギブスの定理",summary:"位相空間（μ・Γ空間）、等確率の原理とエルゴード仮説、状態数・熱力学的重率（量子調和振動子・古典理想気体）、スターリングの公式、エントロピー、結合系の熱平衡とギブスの定理。",blocks:[{heading:"1. 位相空間・等確率の原理・エルゴード仮説（第4回）",body:"一般座標 $q_j$ と共役運動量 $p_j$ を軸にとる空間を**位相空間**という（1粒子3次元は6次元の **$\\mu$ 空間**、$N$ 粒子全体は $6N$ 次元の **$\\Gamma$ 空間**）。$N$ 粒子系の全状態は $\\Gamma$ 空間内の1つの**代表点**で表される。<br/>・**等確率の原理**：孤立系（全エネルギー $E$ 一定）の熱平衡では、$E$ と $E+dE$ に囲まれた領域内の実現可能な**すべての微視状態が等しい出現確率を持つ**。<br/>・**エルゴード仮説**：熱平衡状態での物理量観測値の**長時間平均**は、位相空間上の母集団に対する**位相平均**に等しい。"},{heading:"2. 状態数 Ω(E) と熱力学的重率 W(E)（第4回〜第5回）",body:"エネルギー $0 \\sim E$ の微視状態総数を $\\Omega(E)$ とすると、幅 $\\Delta E$ の微視状態数（**熱力学的重率**）は $W(E) = \\frac{d\\Omega(E)}{dE}\\Delta E$（$\\frac{d\\Omega}{dE}$ は状態密度）。<br/>・**量子調和振動子**（$N$ 個、エネルギー $E = M\\hbar\\omega$、ゼロ点エネルギー無視）：重複組合せ（$M$ 個の量子を $N-1$ 個の仕切りで分ける）より $W_N(M) = \\frac{(M+N-1)!}{M!(N-1)!}$。<br/>・**古典理想気体**（$N$ 粒子・体積 $V$）：不確定性原理 $\\Delta q \\cdot \\Delta p \\sim h$ より $6N$ 次元位相空間体積を $h^{3N}$ で割る。単位 $n$ 次元球体積 $C_n = \\frac{\\pi^{n/2}}{\\Gamma(n/2+1)}$ を使うと、$W(E) = \\frac{V^N}{N!}\\left(\\frac{2\\pi m}{h^2}\\right)^{3N/2}\\frac{1}{\\Gamma(3N/2)}E^{3N/2 - 1}\\Delta E$（**不可区別性のため $N!$ で割る**のが示量性の鍵！）。"},{heading:"3. スターリングの公式とボルツマンの関係式（第6回）",body:"$N \\gg 1$ で $\\ln N! \\approx N(\\ln N - 1) + \\frac{1}{2}\\ln(2\\pi N)$（本講義では主に **$\\ln N! \\approx N(\\ln N - 1)$**）。**ボルツマンの関係式 $S = k_B \\ln W(E)$** に適用すると：<br/>・**量子調和振動子**：$S = k_B N\\left[\\frac{E}{N\\hbar\\omega}\\ln\\left(1+\\frac{N\\hbar\\omega}{E}\\right) + \\ln\\left(1+\\frac{E}{N\\hbar\\omega}\\right)\\right]$。$\\frac{1}{T} = \\frac{\\partial S}{\\partial E}$ から（ゼロ点含む）$E = N\\hbar\\omega\\left(\\frac{1}{2} + \\frac{1}{e^{\\hbar\\omega/(k_B T)}-1}\\right)$。<br/>・**古典理想気体（ザックール-テトローデ式）**：$S = k_B N\\left[\\ln\\frac{V}{N} + \\frac{3}{2}\\ln\\left(\\frac{4\\pi m E}{3h^2 N}\\right) + \\frac{5}{2}\\right]$。$N!$ で割ったことで $S$ が $N$ に比例する示量量になる。"},{heading:"4. 結合系の熱平衡条件とギブスの定理（第6回）",body:"熱接触した2系（全エネルギー $E = E_1 + E_2$ 一定）の合成状態数 $W_{1+2}(E) = \\sum_{E_2} W_1(E-E_2)W_2(E_2)$ が最大となる条件 $\\frac{\\partial S_1}{\\partial E_1} = \\frac{\\partial S_2}{\\partial E_2}$ が熱平衡条件（温度の定義 $\\frac{1}{T} \\equiv \\frac{\\partial S}{\\partial E}$）を与える。<br/>系2が巨大な熱浴（$E_1 \\ll E_2$）のとき、系1がエネルギー $E_1$ をとる確率は **$P(E_1) \\propto W_1(E_1)e^{-E_1/(k_B T)}$（ギブスの定理・ボルツマン因子）** となる。"}]},{id:"unit-ensembles",chapter:"CHAPTER 04 · 第7回〜第8回（教科書 第3章）",category:"explanation",defaultOpen:!0,title:"3つの統計集団（小正準・正準・大正準集団）とゆらぎ",summary:"孤立系・閉鎖系（熱浴接触）・開放系（熱・粒子浴接触）に対応する3大アンサンブルの出現確率、分配関数・大分配関数、熱力学ポテンシャル、エネルギー＆粒子数ゆらぎを完全比較。",blocks:[{heading:"1. 3大統計集団（アンサンブル）の完全比較表（第7回〜第8回）",body:"同じマクロ条件を満たす $M$ 個のコピーを用意し、ラグランジュの未定係数法で状態数 $W$ の対数を最大化することで、3つの分布が統一的に導かれる。",table:{headers:["統計集団（アンサンブル）","固定変数 / 交換量","確率重み / 分配関数","直結する熱力学量・ゆらぎ"],rows:[["**小正準集団**<br/>（ミクロカノニカル）","$(E, V, N)$ 一定<br/>孤立系（交換なし）","等確率 $P = \\frac{1}{W(E)}$<br/>$n_j^* = \\frac{N}{Z_1}\\Delta_j e^{-\\beta \\varepsilon_j}$","$S = k_B \\ln W(E)$<br/>$\\frac{1}{T} = \\frac{\\partial S}{\\partial E} = k_B\\beta$"],["**正準集団**<br/>（カノニカル）","$(T, V, N)$ 一定<br/>エネルギー交換可","$p(E_j) = \\frac{g_j e^{-\\beta E_j}}{Z}$<br/>$Z = \\sum_j g_j e^{-\\beta E_j}$","$F = -k_B T\\ln Z$, $\\langle E \\rangle = -\\partial_\\beta \\ln Z$<br/>$C_V = k_B\\beta^2(\\langle E^2 \\rangle - \\langle E \\rangle^2)$"],["**大正準集団**<br/>（グランドカノニカル）","$(T, V, \\mu)$ 一定<br/>エネルギー・粒子交換可","$p(N_i, E_{ij}) = \\frac{g_{ij}e^{-\\beta(E_{ij}-\\mu N_i)}}{Z_G}$<br/>$Z_G = \\sum_{i,j} g_{ij}e^{-\\beta(E_{ij}-\\mu N_i)}$","$\\Omega = -pV = -k_B T\\ln Z_G$<br/>$\\langle N \\rangle = k_B T(\\partial_\\mu \\ln Z_G)_{V,T}$<br/>$(\\partial_\\mu \\langle N \\rangle)_{V,T} = \\beta(\\langle N^2 \\rangle - \\langle N \\rangle^2)$"]]}},{heading:"2. 状態和の分離と量子調和振動子（第7回）",body:"系が相互作用しない $N$ 個の同等な部分系からなるとき、全分配関数は $Z = Z_1^N$ と積に分解できる。角振動数 $\\omega$ の1次元量子調和振動子（$\\varepsilon_n = \\hbar\\omega(n + \\frac{1}{2})$）では等比級数より $Z_1 = \\frac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$。よって $N$ 個の系で $E = N\\hbar\\omega\\left(\\frac{1}{2} + \\frac{1}{e^{\\beta\\hbar\\omega}-1}\\right)$、$F = N\\hbar\\omega\\left[\\frac{1}{2} + \\frac{1}{\\beta\\hbar\\omega}\\ln(1 - e^{-\\beta\\hbar\\omega})\\right]$ が即座に求まる（小正準の結果と完全一致）。"},{heading:"3. 大正準集団とギブス-デュエムの関係式（第8回）",body:"未定係数 $\\gamma$ の意味を特定するため、$d\\ln Z_G = -\\langle E \\rangle d\\beta - \\langle N \\rangle d\\gamma$ と、オイラーの関係式 $G = E - TS + pV = N\\mu$ から導かれる**ギブス-デュエムの式** $Nd\\mu + SdT - Vdp = 0$（変形：$d(pV) = Nd\\mu + SdT + pdV$）を比較すると、**$\\gamma = -\\frac{\\mu}{k_B T} = -\\beta\\mu$** および **$\\ln Z_G = \\frac{pV}{k_B T} = -\\beta\\Omega$** が得られる。<br/>**グランドポテンシャル**：$\\Omega(T,V,\\mu) = F - \\mu N = -pV$、$d\\Omega = -SdT - pdV - Nd\\mu$。"}]},{id:"unit-applications",chapter:"CHAPTER 05 · 第9回〜第10回（教科書 第4章）",category:"explanation",title:"統計力学の応用：2原子分子回転比熱・固体比熱・格子欠陥・吸着",summary:"剛体回転子の低温・高温比熱（オイラー・マクローリン公式）、アインシュタイン/デバイ比熱の完全比較、フレンケル欠陥、ラングミューアの等温吸着式を整理。",blocks:[{heading:"1. 2原子分子気体の回転比熱（第9回 §4.1）",body:"重心まわりの慣性モーメント $I = m_A a_A^2 + m_B a_B^2$ をもつ剛体回転子のエネルギー固有値は $E_l = \\frac{\\hbar^2 l(l+1)}{2I}$（縮退度 $2l+1$）。1分子の分配関数は $Z_1 = \\sum_{l=0}^\\infty (2l+1)e^{-\\beta\\hbar^2 l(l+1)/(2I)}$。<br/>・**低温（$\\frac{\\beta\\hbar^2}{I} \\gg 1$）**：$l=0,1$ のみで $Z_1 \\approx 1 + 3e^{-\\beta\\hbar^2/I}$、$E \\approx 3N\\frac{\\hbar^2}{I}e^{-\\beta\\hbar^2/I}$、$C_V \\approx 3Nk_B\\left(\\frac{\\beta\\hbar^2}{I}\\right)^2 e^{-\\beta\\hbar^2/I} \\to 0$（回転自由度の凍結）。<br/>・**高温（$\\frac{\\beta\\hbar^2}{I} \\ll 1$）**：オイラー・マクローリンの総和公式で $\\sigma = \\frac{\\beta\\hbar^2}{2I}$ とおくと $Z_1 \\approx \\frac{1}{\\sigma} + \\frac{1}{3} + \\frac{\\sigma}{15}$。比熱は $C_V \\approx Nk_B\\left(1 + \\frac{\\beta^2\\hbar^4}{180 I^2}\\right) \\to Nk_B$（**回転自由度2 × $\\frac{1}{2}k_B$** の等分配則）。"},{heading:"2. 固体の格子振動比熱：アインシュタインモデル vs デバイモデル（第9回 §4.2）",body:"3次元固体の $N$ 原子は $3N$ 個の調和振動子モードをもつ。低温極限での振る舞いが実験との決定的な差を生む。",table:{headers:["項目","アインシュタインモデル","デバイモデル"],rows:[["状態密度 $g(\\omega)$","$3N\\delta(\\omega - \\omega_E)$（全モード単一振動数）","$\\frac{9N}{\\omega_D^3}\\omega^2$（$\\omega \\le \\omega_D$、縦波1＋横波2）"],["特性温度","$\\Theta_E = \\frac{\\hbar\\omega_E}{k_B}$","$\\Theta_D = \\frac{\\hbar\\omega_D}{k_B}$"],["定積比熱 $C_V$","$3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2\\frac{e^{\\Theta_E/T}}{(e^{\\Theta_E/T}-1)^2}$","$3Nk_B\\left[4D\\left(\\frac{\\Theta_D}{T}\\right) - \\frac{3\\Theta_D/T}{e^{\\Theta_D/T}-1}\\right]$"],["高温極限（$T \\gg \\Theta$）","$3Nk_B = 3R$（デュロン・プティ則）","$3Nk_B = 3R$（$\\approx 1 - \\frac{1}{20}(\\Theta_D/T)^2$）"],["低温極限（$T \\ll \\Theta$）","$3Nk_B(\\Theta_E/T)^2 e^{-\\Theta_E/T}$（急減しすぎ）","$\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$（実験と一致）"]]}},{heading:"3. 格子欠陥：フレンケル欠陥の平衡濃度（第10回 §4.3）",body:"原子が格子点から格子間位置（隙間）へ移る欠陥を**フレンケル欠陥**、表面へ抜けて空孔を作る欠陥を**ショットキー欠陥**という。格子点 $N$・隙間 $N'$ に $n$ 個の欠陥（生成エネルギー $n\\varepsilon$）ができる場合の状態数は $W_n = \\frac{N!}{(N-n)!n!}\\frac{N'!}{(N'-n)!n!}$。$F = n\\varepsilon - k_B T\\ln W_n$ を極小にする条件 $\\frac{\\partial F}{\\partial n} = 0$（$N, N' \\gg n$）より **$n \\cong \\sqrt{NN'}\\exp\\left(-\\frac{\\varepsilon}{2k_B T}\\right)$** が得られる（因子 $2$ に注意！）。"},{heading:"4. 気体分子の吸着：ラングミューアの等温吸着式（第10回 §4.4）",body:"固体表面の吸着中心 $N_0$ 個（各サイト最大1分子吸着、吸着エネルギー $-\\varepsilon$）に大正準集団を適用すると、大分配関数は二項定理より $Z_G = \\sum_{n=0}^{N_0} \\binom{N_0}{n}e^{\\beta(\\varepsilon+\\mu)n} = (1 + e^{\\beta(\\varepsilon+\\mu)})^{N_0}$。平均被覆率は $\\frac{\\langle n \\rangle}{N_0} = \\frac{1}{1 + e^{-\\beta(\\varepsilon+\\mu)}}$。理想気体の化学ポテンシャル $e^{\\beta\\mu} = \\frac{p}{k_B T}\\lambda_T^3$（熱的ド・ブロイ波長 $\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$）を代入すると、**低温・高圧ほど吸着が進む**ラングミューア式が得られる。",formula:"$$\\frac{\\langle n \\rangle}{N_0} = \\frac{p}{p + \\frac{k_B T}{\\lambda_T^3}e^{-\\beta\\varepsilon}} \\quad \\text{（ラングミューアの等温吸着式）}$$"}]},{id:"unit-bose-fermi",chapter:"CHAPTER 06 · 第11回〜第12回前半（教科書 第5章）",category:"explanation",title:"ボース統計・フェルミ統計とパウリの排他原理",summary:"同種量子粒子の不可区別性と波動関数の対称性（ボース・フェルミ）、スレーター行列式、パウリの排他原理、小正準＆大正準集団による両分布の導出を整理。",blocks:[{heading:"1. 素粒子の統計性とパウリの排他原理（第11回 §5.1）",body:"同種の量子力学的粒子は区別できないため、2粒子の座標交換で観測量 $|\\psi|^2$ が変わらない条件 $\\psi(\\boldsymbol{r}_2, \\boldsymbol{r}_1) = e^{i\\theta}\\psi(\\boldsymbol{r}_1, \\boldsymbol{r}_2)$ を2回適用すると $(e^{i\\theta})^2 = 1 \\implies e^{i\\theta} = \\pm 1$ となる。<br/>・**対称波動関数（$+$）：ボース粒子（ボソン）**（光子フォトン・フォノン・$\\pi$ 中間子・$^4\\text{He}$ 等）。同じ1粒子状態を**何個でも占有できる**。<br/>・**反対称波動関数（$-$）：フェルミ粒子（フェルミオン）**（電子・陽子・中性子・$^3\\text{He}$ 等）。$N$ 粒子では**スレーター行列式**で表され、同じ状態に2粒子を入れると $\\psi_- = \\phi_\\alpha\\phi_\\alpha - \\phi_\\alpha\\phi_\\alpha = 0$ となるため、**1つの1粒子状態は最大1個しか占有できない（パウリの排他原理）**。"},{heading:"2. ボース分布とフェルミ分布の比較（第11回 §5.2〜第12回 §5.3）",body:"小正準集団でのラグランジュ未定係数法（$\\alpha = -\\frac{\\mu}{k_B T}, \\beta = \\frac{1}{k_B T}$）と、大正準集団の大分配関数 $Z_G = \\prod_j (1 \\mp e^{-\\beta(\\varepsilon_j - \\mu)})^{\\mp 1}$ からの導出 $\\langle n_j \\rangle = \\frac{\\partial \\Omega}{\\partial \\varepsilon_j}$ は完全に一致する。なお $\\beta(\\varepsilon_j - \\mu) \\gg 1$ の古典極限では両者とも**マクスウェル-ボルツマン統計** $\\langle n_j \\rangle \\approx e^{-\\beta(\\varepsilon_j - \\mu)}$ に帰着する。",table:{headers:["比較項目","ボース統計（ボソン）","フェルミ統計（フェルミオン）"],rows:[["波動関数の交換対称性","対称（$+$）：$\\psi(\\boldsymbol{r}_2,\\boldsymbol{r}_1)=+\\psi(\\boldsymbol{r}_1,\\boldsymbol{r}_2)$","反対称（$-$）：$\\psi(\\boldsymbol{r}_2,\\boldsymbol{r}_1)=-\\psi(\\boldsymbol{r}_1,\\boldsymbol{r}_2)$"],["1状態の占有数 $n_j$","$n_j = 0, 1, 2, \\dots, \\infty$","$n_j = 0, 1$（パウリの排他原理）"],["微視状態数 $W(\\{n_j\\})$","$\\prod_j \\frac{(n_j + \\Delta_j - 1)!}{n_j!(\\Delta_j - 1)!}$","$\\prod_j \\frac{\\Delta_j!}{n_j!(\\Delta_j - n_j)!}$"],["大分配関数 $Z_G$","$\\prod_j \\frac{1}{1 - e^{-\\beta(\\varepsilon_j - \\mu)}}$","$\\prod_j \\left(1 + e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$"],["平均占有数 $\\langle n_j \\rangle$","$\\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} - 1}$","$\\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} + 1}$"]]}},{heading:"3. グランドポテンシャルとエントロピー（第12回 §5.3）",body:"グランドポテンシャルは $\\Omega = -\\frac{1}{\\beta}\\ln Z_G = \\pm\\frac{1}{\\beta}\\sum_j \\ln(1 \\mp e^{-\\beta(\\varepsilon_j - \\mu)})$（上: ボース, 下: フェルミ）。$S = -\\left(\\frac{\\partial \\Omega}{\\partial T}\\right)_{V,\\mu}$ を $\\langle n_j \\rangle$ で書き直すと **$S = -k_B\\sum_j\\left[\\langle n_j \\rangle\\ln\\langle n_j \\rangle \\mp (1 \\pm \\langle n_j \\rangle)\\ln(1 \\pm \\langle n_j \\rangle)\\right]$** と統一的に表せる。"}]},{id:"unit-quantum-gas",chapter:"CHAPTER 07 · 第12回後半〜第13回（教科書 §6.1〜§6.2）",category:"supplement",defaultOpen:!0,title:"理想量子気体：量子補正・フェルミ気体・金属 K 計算・低温比熱",summary:"k空間の状態密度、熱的ド・ブロイ波長 λ_T による量子補正（ボース引力・フェルミ斥力）、フェルミ波数・温度、金属カリウムの具体計算、低温電子比熱 C_V = γT を整理。",blocks:[{heading:"1. ボルツマン統計に対する量子補正（第12回後半 §6.1）",body:"1辺 $L$ の立方体（$V=L^3$）の周期的境界条件より波数は $\\frac{2\\pi}{L}$ の整数倍となり、スピン縮退度 $g$ を考慮すると $k$ 空間の単位体積あたり $\\frac{gV}{(2\\pi)^3}$ 個の状態が存在する。高温（$e^{\\beta\\mu} \\ll 1$）で展開して $E$ と $pV = \\frac{2}{3}E$ を求めると、熱的ド・ブロイ波長 **$\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$** を用いた第1次量子補正が得られる。",formula:"$$pV = Nk_B T\\left(1 \\mp \\frac{1}{2^{5/2}}\\frac{N}{gV}\\lambda_T^3\\right), \\quad e^{\\beta\\mu} = \\frac{N}{gV}\\lambda_T^3$$"},{heading:"2. 量子補正の符号と古典近似の条件（第12回後半）",body:"・**ボース統計（$-$ 符号）**：見かけ上**引力**が働いたように振る舞い、圧力が古典理想気体より小さくなる（定圧では体積が小さい）。<br/>・**フェルミ統計（$+$ 符号）**：パウリの原理による見かけの**斥力**が働き、圧力・体積が大きくなる。<br/>・**古典極限の条件**：$e^{\\beta\\mu} = \\frac{N}{gV}\\lambda_T^3 \\ll 1 \\iff \\lambda_T \\ll \\left(\\frac{V}{N}\\right)^{1/3}$（粒子の平均間隔が熱的ド・ブロイ波長より十分大きい）。低温・高密度ほど量子効果が顕著になる。"},{heading:"3. 理想フェルミ気体の基本量と金属カリウム（K）数値例（第13回 §6.2）",body:"電子（スピン $s=\\frac{1}{2} \\implies g=2$）では $T=0\\text{ K}$ で $\\varepsilon \\lt \\mu_0$ が占有され、$\\varepsilon \\gt \\mu_0$ は空（**フェルミ球・フェルミ面**）。数密度 $n = \\frac{N}{V}$ に対し、フェルミ波数 $k_F = \\left(\\frac{6\\pi^2 n}{g}\\right)^{1/3} = (3\\pi^2 n)^{1/3}$、フェルミ速度 $v_F = \\frac{\\hbar k_F}{m}$、フェルミエネルギー $\\mu_0 = \\varepsilon_F = \\frac{\\hbar^2 k_F^2}{2m} = k_B T_F$。<br/>・**金属 K の計算例（電卓計算演習に最適！）**：BCC 格子（格子定数 $0.533\\text{ nm}$, 単位格子内2原子）より $n = \\frac{2}{(0.533\\times 10^{-9})^3} \\approx 1.32\\times 10^{28}\\text{ m}^{-3}$。<br/>　→ $k_F = 7.31\\times 10^9\\text{ m}^{-1}$、$v_F = 8.47\\times 10^5\\text{ m/s}$、$\\mu_0 = 3.27\\times 10^{-19}\\text{ J} = \\mathbf{2.04\\text{ eV}}$、$T_F = \\mathbf{2.37\\times 10^4\\text{ K}}$。"},{heading:"4. 低温電子比熱・熱的有効質量・化学ポテンシャルの温度変化（第13回 §6.2）",body:"ゾンマーフェルト展開により低温（$T \\ll T_F$）で $C_V = \\gamma T$（電子比熱係数 $\\gamma = \\frac{\\pi^2 N k_B^2}{2\\mu_0} = \\frac{g k_B^2 m k_F V}{6\\hbar^2}$）。また $e^{\\beta\\mu} \\sim \\frac{4}{3\\sqrt{\\pi}}\\left(\\frac{T_F}{T}\\right)^{3/2}$ となるため、$T_F$ は**縮退温度**とも呼ばれる。<br/>・**金属 K の $\\gamma$（1 mol あたり）**：自由電子値 $\\gamma_{\\text{free}} = 1.73\\times 10^{-3}\\text{ J mol}^{-1}\\text{K}^{-2}$ に対し実験値 $\\gamma_{\\text{exp}} = 2.08\\times 10^{-3}\\text{ J mol}^{-1}\\text{K}^{-2}$。比 **$\\frac{\\gamma_{\\text{exp}}}{\\gamma_{\\text{free}}} = \\frac{m_{\\text{th}}}{m} = 1.20$**（**熱的有効質量**。差異の原因は①結晶格子の周期ポテンシャル、②電子-フォノン相互作用、③電子間相互作用。重い電子系では約1000倍に達するものもある）。",formula:"$$\\mu \\approx \\mu_0\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right], \\quad E \\approx \\frac{3}{5}N\\mu_0\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]$$"}]}],exercises:[{id:"past-2019",set:"★ 過去問（2019年11月7日 1限・常盤和靖 先生・試験60分・全3大問）",items:[{no:"過去問 大問1",badge:"用語・基本式（一問一答・確実な得点源）",question:"以下の内容に関係する用語や式を記入しなさい。<br/>(1) 系が運動するとき、ある物理量の熱平衡状態における観測値について「一つの系の長い時間にわたる平均（長時間平均）は位相空間における母集団に対する平均（位相平均）に等しい」という考え方。<br/>(2) エントロピー $S$ は熱力学的重率 $W(E)$ を用いてどのような式で表されるか。（ボルツマンの関係式）<br/>(3) 固体の格子振動比熱に対するデバイモデルによると、デバイ温度より十分に低温における比熱はどのような温度依存性を示すか。<br/>(4) 素粒子に関して、同等な2つの粒子の波動関数は座標の入れ替えに対して不変であるもの（対称）と、符号を交換して不変であるもの（反対称）が存在する。これらの粒子はそれぞれなんというか。<br/>(5) (4)で反対称な粒子は、同じ状態をただ1個の粒子しか占有することができない。この原理を何というか。",hint:"いずれも講義4・6・9・11回目の最基本キーワード。数式は自然対数（$\\ln$ または $\\log$）で書く。",solution:"(1) **エルゴード仮説**<br/>(2) **$S = k_B \\ln W(E)$**（または $S = k_B \\log W(E)$）<br/>(3) **$T^3$ に比例する（$C_V \\propto T^3$、デバイの $T^3$ 則）**<br/>(4) 対称：**ボース粒子（ボソン）**、反対称：**フェルミ粒子（フェルミオン）**<br/>(5) **パウリの原理（パウリの排他原理）**"},{no:"過去問 大問2",badge:"熱力学関係式・実在気体＆理想気体",question:"ある体系の内部エネルギーを $U$、温度を $T$、体積を $V$、圧力を $p$、エントロピーを $S$ として以下の問いに答えなさい。<br/>(1) 次の関係が成り立つことを証明しなさい。$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$$<br/>(2) 1モルの気体の状態方程式が $\\dfrac{pV}{RT} = 1 + \\dfrac{b}{V} - \\dfrac{a}{RVT}$ で与えられるとして $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T$ を計算しなさい。ただし $a, b, R$ は定数である。<br/>(3) (2)の特別な場合として、理想気体の状態方程式が成り立つとき、内部エネルギーは $T$ だけの関数で $V$ には依存しないことを示しなさい。",hint:"(1) $F = U - TS$ の全微分からマクスウェルの関係式 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ を導く。(2) $p$ について解いてから $T$ で偏微分する。(3) $a = b = 0$ を代入。",solution:"(1) 熱力学第1法則 $dU = TdS - pdV$ と $F = U - TS$ より $dF = -SdT - pdV$。完全微分の条件より $\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$。一方 $dS = \\left(\\dfrac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\dfrac{\\partial S}{\\partial V}\\right)_T dV$ を $dU$ に代入して $dV$ の係数を比較（$T$ 一定で $V$ 偏微分）すると、$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$$<br/>(2) 与式を $p$ について解くと $p = \\dfrac{RT}{V} + \\dfrac{bRT}{V^2} - \\dfrac{a}{V^2}$。$V$ 一定で $T$ 偏微分すると $\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V = \\dfrac{R}{V} + \\dfrac{bR}{V^2}$。(1)に代入して $$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{R}{V} + \\frac{bR}{V^2}\\right) - \\left(\\frac{RT}{V} + \\frac{bRT}{V^2} - \\frac{a}{V^2}\\right) = \\mathbf{\\frac{a}{V^2}}$$<br/>(3) 理想気体は $a = 0, b = 0$ の特別な場合なので $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = 0$。よって内部エネルギー $U$ は体積 $V$ に依存せず、温度 $T$ のみの関数である。"},{no:"過去問 大問3",badge:"カノニカル集団の分配関数 Z",question:"以下の問いに答えなさい。<br/>(1) 温度 $T$ を持つ外界（熱浴）と接している系がある。系の平均エネルギーを $\\langle E \\rangle$ とするとカノニカル集団の分配関数 $Z$ を用いて $\\langle E \\rangle = -\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\;\\left(\\beta = \\dfrac{1}{k_B T}\\right)$ となることを示せ。<br/>(2) カノニカル集団の分配関数 $Z$ を用いて圧力 $p$ は $p = k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$ となることを示しなさい。",hint:"(1) $Z = \\sum_j e^{-\\beta E_j}$ の対数を $\\beta$ で偏微分する。(2) $F = -k_B T\\ln Z$ と $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ を使う。",solution:"(1) カノニカル集団の分配関数 $Z = \\sum_j e^{-\\beta E_j}$ に対し、対数 $\\ln Z$ を $\\beta$ で偏微分すると $$-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\frac{\\partial Z}{\\partial \\beta} = -\\frac{1}{Z}\\sum_j (-E_j)e^{-\\beta E_j} = \\sum_j E_j\\frac{e^{-\\beta E_j}}{Z} = \\langle E \\rangle$$<br/>(2) ヘルムホルツの自由エネルギーは $F = -k_B T\\ln Z$。また $dF = -SdT - pdV$（$N$ 一定）より $p = -\\left(\\dfrac{\\partial F}{\\partial V}\\right)_{N,T}$ が成り立つ。したがって $T, N$ 一定のとき、$$p = -\\left(\\frac{\\partial (-k_B T\\ln Z)}{\\partial V}\\right)_{N,T} = \\mathbf{k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}}$$"}]},{id:"report-1",set:"★ レポート1 課題・公式解答例（2026/11/30・全5題）",items:[{no:"レポート 問1",badge:"熱力学関係式 ＆ Cp − Cv",question:"(i) 熱力学の基本関係式 $dU = TdS - pdV$ から Maxwell の関係式を使うと $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V - p$ となることを説明しなさい。<br/>(ii) (i)の結果を用いて $C_p - C_V = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$ を証明しなさい。",hint:"$dS$ を $(T,V)$ で展開する方法でも、$F=U-TS$ を使う方法でも導ける。(ii) は $d'Q = C_V dT + [(\\partial U/\\partial V)_T + p]dV$ を圧力一定で $T$ 微分する。",solution:"(i) $dS = \\dfrac{dU+pdV}{T} = \\dfrac{1}{T}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_V dT + \\dfrac{1}{T}\\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$。一方 $dS = \\left(\\dfrac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\dfrac{\\partial S}{\\partial V}\\right)_T dV$ と比較して $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T - p$。Maxwell の関係式 $\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$ より **$\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V - p$**。<br/>(ii) $d'Q = C_V dT + \\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$ より、定圧条件で $C_p = C_V + \\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right]\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$。(i)を代入して **$C_p - C_V = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$**。"},{no:"レポート 問2",badge:"プランク振動子（Z1, Z, F, S, E, Cv）",question:"黒体輻射を記述するプランク振動子のエネルギー固有値は $\\varepsilon_n = n\\hbar\\omega\\;(n=0,1,2,3,\\dots)$ で与えられる。温度 $T$ の熱浴に接する互いに相互作用しない $N$ 個の振動子について、(1) 1振動子の状態和 $Z_1$、(2) 全体の分配関数 $Z$、(3) 自由エネルギー $F$、(4) エントロピー $S$・エネルギー $E$・定積比熱 $C_V$ を求めよ。",hint:"等比級数 $\\sum_{n=0}^\\infty r^n = \\frac{1}{1-r}$ を使い、$Z = Z_1^N$、$F = -k_B T\\ln Z$ から順次微分する。",solution:"(1) $Z_1 = \\sum_{n=0}^\\infty e^{-\\beta n\\hbar\\omega} = \\mathbf{\\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}}$<br/>(2) 区別できるので $Z = Z_1^N = \\mathbf{(1 - e^{-\\beta\\hbar\\omega})^{-N}}$<br/>(3) $F = -k_B T\\ln Z = \\mathbf{Nk_B T\\ln(1 - e^{-\\beta\\hbar\\omega})}$<br/>(4)<br/>・$S = -\\left(\\dfrac{\\partial F}{\\partial T}\\right)_V = \\mathbf{-Nk_B\\ln(1 - e^{-\\beta\\hbar\\omega}) + \\dfrac{N\\hbar\\omega}{T(e^{\\beta\\hbar\\omega}-1)}}$<br/>・$E = -\\dfrac{\\partial \\ln Z}{\\partial \\beta} = \\mathbf{\\dfrac{N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}}$<br/>・$C_V = -k_B\\beta^2\\left(\\dfrac{\\partial E}{\\partial \\beta}\\right)_V = \\mathbf{Nk_B\\dfrac{(\\beta\\hbar\\omega)^2 e^{\\beta\\hbar\\omega}}{(e^{\\beta\\hbar\\omega}-1)^2}}$"},{no:"レポート 問3",badge:"アインシュタインモデルのエントロピー",question:"アインシュタインモデルにおけるエントロピーが $$S = 3Nk_B\\left[\\frac{\\Theta_E/T}{e^{\\Theta_E/T}-1} - \\ln\\left(1 - e^{-\\Theta_E/T}\\right)\\right]$$ で表されることを示しなさい（$\\Theta_E$ はアインシュタイン温度）。",hint:"$3N$ 個の1次元調和振動子（$\\varepsilon_n = \\hbar\\omega_E(n + \\frac{1}{2})$、$k_B\\Theta_E = \\hbar\\omega_E$）について $F$ と $E$ を求め、$S = \\frac{E - F}{T}$ に代入する。",solution:"$Z_1 = \\dfrac{e^{-\\beta\\hbar\\omega_E/2}}{1 - e^{-\\beta\\hbar\\omega_E}}$、$Z = Z_1^{3N}$ より $F = 3N\\hbar\\omega_E\\left[\\frac{1}{2} + \\frac{1}{\\beta\\hbar\\omega_E}\\ln(1 - e^{-\\beta\\hbar\\omega_E})\\right]$、$E = 3N\\hbar\\omega_E\\left(\\frac{1}{2} + \\frac{1}{e^{\\beta\\hbar\\omega_E}-1}\\right)$。$S = \\dfrac{E - F}{T}$ を計算すると零点エネルギー項 $\\frac{1}{2}$ が相殺され、$\\beta\\hbar\\omega_E = \\dfrac{\\Theta_E}{T}$ を代入して $$S = \\frac{3N\\hbar\\omega_E}{T}\\left[\\frac{1}{e^{\\beta\\hbar\\omega_E}-1} - \\frac{k_B T}{\\hbar\\omega_E}\\ln(1 - e^{-\\beta\\hbar\\omega_E})\\right] = \\mathbf{3Nk_B\\left[\\frac{\\Theta_E/T}{e^{\\Theta_E/T}-1} - \\ln\\left(1 - e^{-\\Theta_E/T}\\right)\\right]}$$"},{no:"レポート 問4",badge:"1次元ゴム高分子鎖（エントロピー弾性）",question:"長さ $a$ の棒状セグメント $N$ 個（$N \\gg 1$）が右または左を向いて1次元に連結した高分子鎖の始点から終点までの変位を $x$ とする。(1) セグメント配置数 $W$ とエントロピー $S$ を求めよ。(2) 温度 $T$ 一定で変位を $x$ に保つために外部から加える力 $f$ と、$\\frac{x}{Na} \\ll 1$ のときのばね定数を求めよ（内部エネルギー $U$ は $x$ に依存しない）。",hint:"右向き $N_+$、左向き $N_-$ とすると $N_+ + N_- = N$, $a(N_+ - N_-) = x$。$W = \\frac{N!}{N_+! N_-!}$ にスターリングの公式を使う。(2) は $f = \\left(\\frac{\\partial F}{\\partial x}\\right)_T = -T\\left(\\frac{\\partial S}{\\partial x}\\right)_T$。",solution:"(1) $N_+ = \\dfrac{N + x/a}{2},\\; N_- = \\dfrac{N - x/a}{2}$ より $W = \\dfrac{N!}{N_+! N_-!}$。スターリングの公式を適用して整理すると $$S = \\mathbf{\\frac{Nk_B}{2}\\left[2\\ln 2 - \\left(1+\\frac{x}{Na}\\right)\\ln\\left(1+\\frac{x}{Na}\\right) - \\left(1-\\frac{x}{Na}\\right)\\ln\\left(1-\\frac{x}{Na}\\right)\\right]}$$<br/>(2) $dF = -SdT + fdx$ と $\\left(\\dfrac{\\partial U}{\\partial x}\\right)_T = 0$ より $$f = -T\\left(\\frac{\\partial S}{\\partial x}\\right)_T = \\mathbf{\\frac{k_B T}{2a}\\ln\\frac{1 + x/(Na)}{1 - x/(Na)}}$$ $\\dfrac{x}{Na} \\ll 1$ で $\\ln(1\\pm u) \\approx \\pm u$ を用いるとゴムが引き戻す力 $f' = -f \\approx -\\dfrac{k_B T}{Na^2}x$。したがってばね定数は **$\\dfrac{k_B T}{Na^2}$**（温度 $T$ に比例するエントロピー弾性）。"},{no:"レポート 問5",badge:"古典理想気体の位相空間分配関数（全7小問）",question:"体積 $V$・質量 $m$・粒子数 $N$ の古典理想気体について、(1) 位相空間積分による $Z(\\beta, V) = \\frac{1}{N!h^{3N}}\\int e^{-\\beta E(\\boldsymbol{q},\\boldsymbol{p})}d\\boldsymbol{q}d\\boldsymbol{p}$ の導出と $1/N!$ の理由、(2) 位置積分、(3) 運動量積分、(4) スターリングの公式による $Z$、(5) 内部エネルギー $U$、(6) 定積モル比熱 $C_V$ と等分配則、(7) 状態方程式 $pV = Nk_B T$ を示しなさい。",hint:"運動量積分はガウス積分の $3N$ 乗。$Z \\simeq \\left(\\frac{2\\pi m}{\\beta h^2}\\right)^{3N/2}\\left(\\frac{eV}{N}\\right)^N$ の対数を $\\beta$ および $V$ で偏微分する。",solution:"(1) 1微視状態の位相空間体積は $h^{3N}$。同種粒子は区別できないため、$N$ 粒子の順列入れ替え **$N!$ 通りの重複**を除く目的で $N!$ で割り $Z(\\beta,V) = \\dfrac{1}{N!h^{3N}}\\int e^{-\\beta E(\\boldsymbol{q},\\boldsymbol{p})}d\\boldsymbol{q}d\\boldsymbol{p}$。<br/>(2) $E = K(\\boldsymbol{p}) = \\sum_{j=1}^N \\frac{1}{2m}(p_{xj}^2+p_{yj}^2+p_{zj}^2)$ は $\\boldsymbol{q}$ に依らないので積に分離でき、位置積分は $\\int d\\boldsymbol{q} = V^N$。<br/>(3) ガウス積分 $\\int_{-\\infty}^\\infty e^{-\\frac{\\beta}{2m}p^2}dp = \\sqrt{\\frac{2\\pi m}{\\beta}}$ の $3N$ 乗より $\\int e^{-\\beta K(\\boldsymbol{p})}d\\boldsymbol{p} = \\left(\\dfrac{2\\pi m}{\\beta}\\right)^{3N/2}$。<br/>(4) $N! \\simeq (N/e)^N$ より $$Z(\\beta,V) \\simeq \\mathbf{\\left(\\frac{2\\pi m}{\\beta h^2}\\right)^{3N/2}\\left(\\frac{eV}{N}\\right)^N}$$<br/>(5) $\\ln Z \\simeq \\frac{3N}{2}\\ln\\left(\\frac{2\\pi m}{\\beta h^2}\\right) + N\\ln\\left(\\frac{eV}{N}\\right)$ より $U = -\\left(\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\right)_{V,N} = \\dfrac{3N}{2\\beta} = \\mathbf{\\dfrac{3}{2}Nk_B T = \\dfrac{3}{2}nRT}$。<br/>(6) $C_V = \\frac{1}{n}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_{V,N} = \\mathbf{\\dfrac{3}{2}R}$。1粒子あたり $\\langle \\varepsilon \\rangle = \\frac{3}{2}k_B T$ で、$x,y,z$ の3自由度それぞれに $\\frac{1}{2}k_B T$ が配分される等分配則に一致。<br/>(7) $p = k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{T,N} = k_B T\\cdot\\dfrac{N}{V} \\implies \\mathbf{pV = Nk_B T = nRT}$。"}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL — ALL 13 LECTURES & PAST EXAM",heading:"エレクトロニクスの基礎2 理解度チェック 4択問題（全20問）",lead:"過去問・レポート・全13回の講義内容から頻出ポイントを厳選した20問です。カテゴリ絞り込みと不正解レビュー機能で試験前の総仕上げに活用してください。",items:[{id:"elec2-q01",no:"Q01",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第1回・第2回",tag:"状態量",question:"熱力学における**示強性変数**（物質の量に依存しない変数）のみを組み合わせたものはどれか。",options:["温度 $T$、圧力 $p$、化学ポテンシャル $\\mu$","体積 $V$、内部エネルギー $U$、エントロピー $S$","温度 $T$、体積 $V$、エンタルピー $H$","圧力 $p$、粒子数 $N$、ギブスの自由エネルギー $G$"],answer:0,explanation:"物質の量に比例する量（$V, U, S, H, G, N$）が**示量性変数**、量に依存しない量（$T, p, \\mu$）が**示強性変数**です。"},{id:"elec2-q02",no:"Q02",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第2回 / 過去問大問2",tag:"マクスウェル",question:"ヘルムホルツの自由エネルギー $F(T,V) = U - TS$ の完全微分性（$dF = -SdT - pdV$）から直接導かれるマクスウェルの関係式はどれか。",options:["$\\left(\\dfrac{\\partial T}{\\partial V}\\right)_S = -\\left(\\dfrac{\\partial p}{\\partial S}\\right)_V$","$\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$","$\\left(\\dfrac{\\partial S}{\\partial p}\\right)_T = -\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$","$\\left(\\dfrac{\\partial T}{\\partial p}\\right)_S = \\left(\\dfrac{\\partial V}{\\partial S}\\right)_p$"],answer:1,explanation:"$dF = -SdT - pdV$ より $\\frac{\\partial^2 F}{\\partial V\\partial T} = -\\left(\\frac{\\partial S}{\\partial V}\\right)_T$、$\\frac{\\partial^2 F}{\\partial T\\partial V} = -\\left(\\frac{\\partial p}{\\partial T}\\right)_V$ となり、符号が打ち消し合って $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ が得られます。"},{id:"elec2-q03",no:"Q03",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第4回 / 過去問大問1",tag:"過去問必出",question:"「一つの系の長時間にわたる平均（長時間平均）は、位相空間における母集団に対する平均（位相平均）に等しい」という考え方を何というか。",options:["等確率の原理","エネルギー等分配則","エルゴード仮説","ギブスの定理"],answer:2,explanation:"2019年度過去問 大問1(1) のそのままの出題です。熱平衡状態での時間平均＝位相平均とする考え方が**エルゴード仮説**です。"},{id:"elec2-q04",no:"Q04",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第5回・第6回",tag:"熱力学的重率",question:"古典理想気体（$N$ 粒子・体積 $V$）の熱力学的重率 $W(E)$ を計算する際、$6N$ 次元位相空間体積を $h^{3N}$ で割るだけでなく、さらに **$N!$ で割る理由**として正しいものはどれか。",options:["エネルギーのゼロ点振動を差し引くため","ハイゼンベルクの不確定性原理 $\\Delta q\\Delta p \\sim h$ を満たすため","粒子間のファンデルワールス引力を補正するため","同種粒子は区別できず、順列の入れ替え $N!$ 通りの重複を除くため（エントロピーの示量性を保証する）"],answer:3,explanation:"レポート1 問5(1) でも問われる重要ポイントです。$N!$ で割らないと $S$ が $N$ に比例する示量量になりません（ギブスのパラドックス解消）。"},{id:"elec2-q05",no:"Q05",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第3回",tag:"ゆらぎと比熱",question:"マクスウェル-ボルツマンのエネルギー分布に従う理想気体分子1個あたりの運動エネルギー平均 $\\langle \\varepsilon \\rangle$ と分散 $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2$ の正しい組み合わせはどれか。",options:["$\\langle \\varepsilon \\rangle = \\dfrac{3}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{3}{2}(k_B T)^2$","$\\langle \\varepsilon \\rangle = \\dfrac{3}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{15}{4}(k_B T)^2$","$\\langle \\varepsilon \\rangle = \\dfrac{1}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{1}{2}(k_B T)^2$","$\\langle \\varepsilon \\rangle = 3k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = 3(k_B T)^2$"],answer:0,explanation:"$\\langle \\varepsilon^2 \\rangle = \\frac{15}{4}(k_B T)^2$ なので、分散は $\\left(\\frac{15}{4} - \\frac{9}{4}\\right)(k_B T)^2 = \\frac{3}{2}(k_B T)^2$。また $c_V = \\frac{1}{k_B T^2}(\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2) = \\frac{3}{2}k_B$ となります。"},{id:"elec2-q06",no:"Q06",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第7回・第8回",tag:"3大集団比較",question:"「温度 $T$、体積 $V$、化学ポテンシャル $\\mu$」が固定され、熱浴と**エネルギーおよび粒子**のやり取りが可能な系を扱う統計集団はどれか。",options:["小正準集団（ミクロカノニカル）","大正準集団（グランドカノニカル）","正準集団（カノニカル）","マクスウェル集団"],answer:1,explanation:"小正準は $(E,V,N)$ 一定、正準は $(T,V,N)$ 一定（エネルギー交換）、**大正準は $(T,V,\\mu)$ 一定（エネルギー＋粒子交換）**です。"},{id:"elec2-q07",no:"Q07",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第7回 / 過去問大問3",tag:"分配関数Z",question:"カノニカル集団の分配関数 $Z$（$\\beta = \\frac{1}{k_B T}$）と自由エネルギー $F$・平均エネルギー $\\langle E \\rangle$・圧力 $p$ の関係式として**誤っているもの**はどれか。",options:["$F = -k_B T \\ln Z$","$\\langle E \\rangle = -\\left(\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\right)_{V,N}$","$p = -k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$","$C_V = k_B \\beta^2\\left(\\langle E^2 \\rangle - \\langle E \\rangle^2\\right)$"],answer:2,explanation:"$p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ と $F = -k_B T\\ln Z$ のマイナス同士が打ち消し合うため、正しくは **$p = +k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$** です。"},{id:"elec2-q08",no:"Q08",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第7回",tag:"調和振動子",question:"固有エネルギー $\\varepsilon_n = \\hbar\\omega\\left(n + \\frac{1}{2}\\right)\\;(n=0,1,2,\\dots)$ をもつ1次元量子調和振動子1個の状態和 $Z_1$ として正しいものはどれか。",options:["$Z_1 = \\dfrac{1}{1 + e^{-\\beta\\hbar\\omega}}$","$Z_1 = \\dfrac{e^{+\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$","$Z_1 = \\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}$","$Z_1 = \\dfrac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$"],answer:3,explanation:"ゼロ点エネルギー $\\frac{1}{2}\\hbar\\omega$ を含む場合は分子に $e^{-\\beta\\hbar\\omega/2}$ が掛かります（ゼロ点を0としたプランク振動子なら $\\frac{1}{1-e^{-\\beta\\hbar\\omega}}$）。"},{id:"elec2-q09",no:"Q09",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第8回",tag:"大正準集団",question:"大正準集団において、大分配関数 $Z_G$ とグランドポテンシャル $\\Omega = F - \\mu N = -pV$、平均粒子数 $\\langle N \\rangle$ の関係式として正しいものはどれか。",options:["$\\ln Z_G = \\dfrac{pV}{k_B T} = -\\beta\\Omega$, $\\langle N \\rangle = k_B T\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$","$\\ln Z_G = -\\dfrac{pV}{k_B T} = \\beta\\Omega$, $\\langle N \\rangle = -k_B T\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$","$Z_G = -k_B T \\Omega$, $\\langle N \\rangle = \\left(\\dfrac{\\partial \\Omega}{\\partial \\mu}\\right)_{V,T}$","$\\ln Z_G = \\dfrac{G}{k_B T}$, $\\langle N \\rangle = \\beta\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$"],answer:0,explanation:"$Z_G = e^{-\\beta\\Omega}$ より $\\ln Z_G = -\\beta\\Omega = \\frac{pV}{k_B T}$。また $\\langle N \\rangle = -\\left(\\frac{\\partial \\Omega}{\\partial \\mu}\\right)_{V,T} = k_B T\\left(\\frac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$ です。"},{id:"elec2-q10",no:"Q10",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"レポート問4",tag:"ゴム弾性",question:"レポート1 問4 の1次元ゴム高分子鎖モデル（セグメント長 $a$、総数 $N$、温度 $T$、内部エネルギーは変位 $x$ に依存しない）において、$\\frac{x}{Na} \\ll 1$ でのばね定数はいくらか。",options:["$\\dfrac{Na^2}{k_B T}$","$\\dfrac{k_B T}{Na^2}$","$\\dfrac{2k_B T}{Na^2}$","$\\dfrac{k_B T}{2a}$"],answer:1,explanation:"張力は $f = \\frac{k_B T}{2a}\\ln\\frac{1+x/(Na)}{1-x/(Na)}$。$\\frac{x}{Na} \\ll 1$ では $f \\approx \\frac{k_B T}{Na^2}x$ となるため、ばね定数は $\\frac{k_B T}{Na^2}$（温度上昇で硬くなるエントロピー弾性）です。"},{id:"elec2-q11",no:"Q11",category:"applications",categoryLabel:"統計力学の応用",lecture:"第9回 §4.1",tag:"2原子分子回転",question:"2原子分子気体の回転運動による定積比熱 $C_V$ の**高温極限**（$\\frac{\\beta\\hbar^2}{I} \\ll 1$）の値として正しいものはどれか。",options:["$\\dfrac{1}{2}Nk_B$","$\\dfrac{3}{2}Nk_B$","$Nk_B$","$3Nk_B$"],answer:2,explanation:"剛体2原子分子の回転自由度は $\\theta, \\varphi$ の **2** なので、エネルギー等分配則により $2 \\times \\frac{1}{2}k_B \\times N = Nk_B$ に漸近します。"},{id:"elec2-q12",no:"Q12",category:"applications",categoryLabel:"統計力学の応用",lecture:"第9回 §4.2 / 過去問大問1",tag:"過去問必出",question:"固体の格子振動比熱に関する**デバイモデル**の特徴として正しいものはどれか。",options:["すべての振動モードが単一の角振動数 $\\omega_E$ をもつと仮定する","高温極限では $C_V = \\frac{3}{2}R$ に近づく","低温では $C_V \\propto (\\Theta_D/T)^2 e^{-\\Theta_D/T}$ と指数関数的に減少する","低温（$T \\ll \\Theta_D$）で $C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$ となり実験とよく一致する"],answer:3,explanation:"単一振動数・低温指数減衰なのはアインシュタインモデル。デバイモデルは $g(\\omega) \\propto \\omega^2$（1縦波＋2横波）により低温で **$T^3$ 則**、高温で $3R$（デュロン・プティ則）を再現します。"},{id:"elec2-q13",no:"Q13",category:"applications",categoryLabel:"統計力学の応用",lecture:"第9回 §4.2",tag:"状態密度",question:"デバイモデルで3次元固体の弾性波の状態密度 $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\;(\\omega \\le \\omega_D)$ を $0$ からカットオフ $\\omega_D$ まで積分した値はいくらか。",options:["$3N$","$N$","$\\dfrac{3}{2}N$","$6N$"],answer:0,explanation:"$N$ 個の原子は3次元空間で計 **$3N$** 個の振動自由度（1縦波＋2横波モード）をもつため、$\\int_0^{\\omega_D} g(\\omega)d\\omega = 3N$ がカットオフ振動数 $\\omega_D$ を決める条件になります。"},{id:"elec2-q14",no:"Q14",category:"applications",categoryLabel:"統計力学の応用",lecture:"第10回 §4.3",tag:"格子欠陥",question:"格子点 $N$、格子間位置（隙間）$N'$、1欠陥生成エネルギー $\\varepsilon$ の結晶において、$N, N' \\gg n$ のときの**フレンケル欠陥**の平衡数 $n$ はどれか。",options:["$n \\cong \\sqrt{NN'}\\exp\\left(-\\dfrac{\\varepsilon}{k_B T}\\right)$","$n \\cong \\sqrt{NN'}\\exp\\left(-\\dfrac{\\varepsilon}{2k_B T}\\right)$","$n \\cong (N+N')\\exp\\left(-\\dfrac{\\varepsilon}{k_B T}\\right)$","$n \\cong \\dfrac{N}{N'}\\exp\\left(-\\dfrac{2\\varepsilon}{k_B T}\\right)$"],answer:1,explanation:"$\\frac{\\partial F}{\\partial n} = 0$ から $\\frac{n^2}{(N-n)(N'-n)} = e^{-\\varepsilon/(k_B T)}$ となるため、平方根をとった結果 **$n \\cong \\sqrt{NN'}\\exp\\left(-\\frac{\\varepsilon}{2k_B T}\\right)$**（指数分母に $2$ が入る）となります。"},{id:"elec2-q15",no:"Q15",category:"applications",categoryLabel:"統計力学の応用",lecture:"第10回 §4.4",tag:"ラングミューア",question:"ラングミューアの等温吸着式 $\\frac{\\langle n \\rangle}{N_0} = \\frac{p}{p + (k_B T/\\lambda_T^3)e^{-\\beta\\varepsilon}}$ が示す物理的傾向として正しいものはどれか。",options:["高温・低圧ほど吸着が進みやすい","圧力 $p$ を限りなく大きくしても吸着率は $1/2$ までしか上がらない","低温・高圧ほど吸着率 $\\langle n \\rangle / N_0$ が高くなり、高圧極限で $1$ に近づく","吸着エネルギー $\\varepsilon$ が大きいほど吸着しにくくなる"],answer:2,explanation:"$\\frac{k_B T}{\\lambda_T^3}e^{-\\beta\\varepsilon}$ は低温ほど小さく、また $p$ が大きいほど分母の定数項が無視できて $\\frac{\\langle n \\rangle}{N_0} \\to 1$ に近づきます。"},{id:"elec2-q16",no:"Q16",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第11回 / 過去問大問1",tag:"過去問必出",question:"次の粒子のうち、**ボース粒子（ボソン）**のみを正しく並べた組み合わせはどれか。",options:["電子、陽子、中性子","光子（フォトン）、電子、$^3\\text{He}$","フォノン、中性子、$^4\\text{He}$","光子（フォトン）、フォノン、$\\pi$ 中間子、$^4\\text{He}$"],answer:3,explanation:"ボース粒子の例：フォトン、フォノン、$\\pi$ 中間子、$^4\\text{He}$。フェルミ粒子の例：電子、陽子、中性子、$^3\\text{He}$。"},{id:"elec2-q17",no:"Q17",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第11回・第12回",tag:"分布関数",question:"大正準集団の方法で導かれる**フェルミ分布**（1状態を占有する平均粒子数 $\\langle n_j \\rangle$）と大分配関数 $Z_G$ の正しい組はどれか。",options:["$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j - \\mu)} + 1}$, $Z_G = \\prod_j \\left(1 + e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$","$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j - \\mu)} - 1}$, $Z_G = \\prod_j \\dfrac{1}{1 - e^{-\\beta(\\varepsilon_j - \\mu)}}$","$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j + \\mu)} + 1}$, $Z_G = \\prod_j \\left(1 - e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$","$\\langle n_j \\rangle = e^{-\\beta(\\varepsilon_j - \\mu)}$, $Z_G = \\sum_j e^{-\\beta(\\varepsilon_j - \\mu)}$"],answer:0,explanation:"フェルミ粒子はパウリの原理から $n_j = 0, 1$ しか取れないため $Z_G = \\prod_j (1 + e^{-\\beta(\\varepsilon_j - \\mu)})$、平均占有数は分母が **$+1$** のフェルミ分布になります。"},{id:"elec2-q18",no:"Q18",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第12回 §6.1",tag:"量子補正",question:"理想量子気体の高温における状態方程式 $pV = Nk_B T\\left(1 \\mp \\frac{1}{2^{5/2}}\\frac{N}{gV}\\lambda_T^3\\right)$ の解釈として正しいものはどれか。",options:["ボース統計は $+$ 符号で見かけの斥力が働く","ボース統計は $-$ 符号で見かけの引力が働き、フェルミ統計は $+$ 符号で見かけの斥力が働く","熱的ド・ブロイ波長 $\\lambda_T$ が粒子平均間隔より十分長いとき古典近似が成り立つ","高温・低密度になるほど量子補正が大きくなる"],answer:1,explanation:"ボース粒子は同一状態に集まりやすいため見かけ上**引力（$-$ 符号・圧力減）**、フェルミ粒子はパウリの排他原理のため見かけ上**斥力（$+$ 符号・圧力増）**が働きます。古典極限は $\\lambda_T \\ll (V/N)^{1/3}$ です。"},{id:"elec2-q19",no:"Q19",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第13回 §6.2",tag:"フェルミ比熱",question:"理想フェルミ気体（自由電子）の低温（$T \\ll T_F$）における定積比熱 $C_V = \\gamma T$ が絶対温度 $T$ に比例する物理的理由として正しいものはどれか。",options:["すべての自由電子がそれぞれ $\\frac{3}{2}k_B T$ のエネルギーを吸収するから","高温の電子が格子振動（フォノン）へ完全に変化するから","パウリの原理により、フェルミ面 $\\mu_0$ 付近の幅 $k_B T$ 程度の電子（全体の約 $\\frac{k_B T}{\\mu_0}$）だけが $k_B T$ の熱エネルギーを得るため $\\Delta E \\propto T^2$ となるから","フェルミエネルギー $\\mu_0$ が絶対温度 $T$ に比例して増加するから"],answer:2,explanation:"フェルミ面より深い状態にある電子はパウリの原理で励起できず、自由度が凍結しています（**フェルミ縮退**）。その結果 $\\Delta E \\sim N\\frac{k_B T}{\\mu_0}\\cdot k_B T \\propto T^2 \\implies C_V = \\frac{dE}{dT} \\propto T$ となります。"},{id:"elec2-q20",no:"Q20",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第13回 §6.2",tag:"数値・定義",question:"絶対零度における3次元理想フェルミ気体の全エネルギー $E_0$ および低温（$T \\ll T_F$）の化学ポテンシャル $\\mu$ として正しいものはどれか。",options:["$E_0 = \\dfrac{3}{2}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 + \\dfrac{\\pi^2}{12}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$","$E_0 = \\dfrac{1}{2}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 - \\dfrac{\\pi^2}{6}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$","$E_0 = N\\mu_0$, $\\mu = \\mu_0$（温度に依存しない）","$E_0 = \\dfrac{3}{5}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 - \\dfrac{\\pi^2}{12}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$"],answer:3,explanation:"$D(\\varepsilon) \\propto \\varepsilon^{1/2}$ のため、$T=0$ の平均エネルギーは $\\frac{E_0}{N} = \\frac{3}{5}\\mu_0$ です。また有限温度では状態密度が $\\varepsilon$ とともに増加するため、粒子数を保つために $\\mu$ は $\\mu_0$ から $\\frac{\\pi^2}{12}(T/T_F)^2$ だけわずかに低下します。"}]}},_p={notice:"**レポート課題1（問0〜問6）・レポート課題2（問1〜問4）**と**過去問2年分（2024・2025年度）**、全13回講義資料・板書ノートを完全統合しました。**過去問のほぼ全問がレポート課題1・2からの直接出題**であり、試験では「**図を描いて＋括弧内の指定キーワードをすべて用いて説明する**」ことが必須です。本ページではレポート頻出テーマを最重点で対策できます。",examFocusTocLabel:"◎ レポート直結 6大必出",examFocusKicker:"EXAM PRIORITY — REPORTS 1 & 2 × 2024 & 2025 PAST EXAMS",examFocusHeading:"◎ 期末試験 6大必出テーマ（レポート課題直結）",essayTocLabel:"◎ 図解＆キーワード論述ドリル（全6題）",essayKicker:"DIAGRAM & KEYWORD ESSAY DRILL — EXAM FORMAT",essayHeading:"◎ 図を描いて答える論述ドリル（全6題：指定キーワード完全網羅）",unitsTocLabel:"単元別・全13回講義解説",unitsKicker:"LECTURE NOTES #01 – #13 & BLACKBOARD NOTES",unitsHeading:"単元別・授業資料＆板書 詳細解説（第1回〜第13回）",quizTocLabel:"4択問題演習（全20問）",exercisesTocLabel:"レポート1・2＆過去問全解答",exercisesHeading:"レポート課題1・2 ＆ 過去問2年分（2025・2024）完全解答",examHighlights:[{tag:"必出 1（レポート1 問1 / 2024・2025 問1【2年連続】）",title:"工作機械の母性の原理と創成加工 vs 成形加工",targetAnchor:"#drill-mother-principle",summary:"「部品精度は工作機械自身の機械精度で決まる」母性の原理と、単刃バイトの点接触による**創成加工**が、広幅接触の総型バイトによる**成形加工**より高精度な理由（切削抵抗・たわみ・振動・工具製作誤差）を図解で説明。",keyFormula:"$$\\text{精度：創成加工（単刃バイト・点接触）} \\gt \\text{成形加工（総型バイト・広幅接触）}$$"},{tag:"必出 2（レポート1 問0・2・6 / 2024・2025 問2【2年連続】）",title:"表面粗さ（$R_a, R_z/R_{\\max}$）・理論粗さ式・3加工比較",targetAnchor:"#drill-surface-roughness",summary:"粗さ曲線・平均線・基準長さ $L$ による $R_a$ と $R_z$（旧 $R_{\\max}$）の定義図、円弧刃先の $R_{\\max} \\approx f^2/(8R)$、直線切れ刃の (3.3) 式、および切削・研削・研磨の $R_a$ と加工速度のトレードオフを押さえる。",keyFormula:"$$R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx, \\quad R_{\\max} = R_p + R_v \\approx \\frac{f^2}{8R}$$"},{tag:"必出 3（レポート1 問3 / 2024・2025 問3【2年連続】）",title:"鏡面切削加工（単結晶ダイヤモンドバイト・Al・光学応用）",targetAnchor:"#drill-mirror-cutting",summary:"粒界のない単結晶ダイヤモンドバイトによる軟質非鉄金属（アルミニウム・無酸素銅等）の直接鏡面加工。研磨不要による高能率・高形状自由度の利点と、ピックアップレンズ・ポリゴンミラー等の応用例（鉄系不向きの理由も重要）。",keyFormula:"$$\\text{単結晶ダイヤモンド} + \\text{Al/Cu} \\implies R_a\\text{ 数 nm（数十 nm }R_{\\max}\\text{ 未満）}$$"},{tag:"必出 4（レポート1 問4 / 2024・2025 問4【2年連続】）",title:"研削砥石の自生作用（摩耗・脱落・新切れ刃露出）",targetAnchor:"#drill-self-sharpening",summary:"砥石（固定砥粒＋結合剤/バインダ＋気孔）において、砥粒の摩耗（目つぶれ）→研削抵抗増→脱落→結合剤後退→新しい鋭利な砥粒露出のサイクルを図示し、目直しなしで切れ味を維持できる利点を述べる。",keyFormula:"$$\\text{初期鋭利} \\to \\text{摩耗(目つぶれ)} \\to \\text{抵抗増} \\to \\text{脱落} \\to \\text{新切れ刃出現}$$"},{tag:"必出 5（レポート1 問5 / 2024・2025 問5【2年連続】）",title:"特殊研磨加工（遊離砥粒・滞留時間制御・単位除去形状）",targetAnchor:"#drill-special-polishing",summary:"小径研磨パッドと遊離砥粒（スラリー）を用い、プレストンの法則と**単位除去形状**に基づく**滞留時間制御**でガラス等の非球面形状を高精度創成する仕組み。なぜ研磨が必要か（硬脆材・鏡面・レイリー散乱低減）まで網羅。",keyFormula:"$$\\frac{dh}{dt} = k P V \\;\\text{（プレストンの法則）}, \\quad h(x,y) = (f * g)(x,y)$$"},{tag:"必出 6（レポート2 問1〜4 / 2024 問6・7 / 2025 問6）",title:"半導体前工程・露光（ポジ/ネガ）・解像度式・ドライエッチング",targetAnchor:"#drill-semiconductor-litho",summary:"前工程5工程（洗浄・成膜・露光・エッチング・不純物注入）のループ、フォトマスクとネガ/ポジ型レジストの現像比較、解像度 $R=k_1\\lambda/NA$ と光源変遷（i線→KrF→ArF→液浸→EUV）、平行平板 RIE の異方性加工を完全整理。",keyFormula:"$$R = k_1\\frac{\\lambda}{NA}, \\quad DOF = k_2\\frac{\\lambda}{(NA)^2}, \\quad A_f = 1 - \\frac{R_l}{R_v}$$"}],examStrategy:{tocLabel:"過去問2年分×レポート分析",kicker:"PAST EXAM (2024 & 2025) × REPORTS 1 & 2 MAPPING",heading:"過去問2年分 × レポート課題 出題分析 ＆ 満点獲得4大ルール",rules:[{badge:"最重点 ①",severity:"danger",title:"過去問のほぼ100%がレポート課題1・2からの直接出題",detail:"2024年度（全7問）・2025年度（全6問）の期末試験は、**全設問がレポート課題1（問1〜6）とレポート課題2（問1・2）と完全一致**しています。レポート課題の内容を図とセットで完璧に再現できれば高得点が確定します。"},{badge:"必須条件 ②",severity:"danger",title:"「図を描いて説明」を1問も落とさない",detail:"過去問冒頭に「**各設問では、図を描いて説明しなさい**」と明記されています。文章だけでは大幅減点になるため、本ページの論述ドリル6題の模式図（バイト/総型バイト、$R_a/R_z$、ダイヤモンド切削、自生作用5段階、滞留時間研磨、露光ポジ/ネガ・RIE）を白紙に素早く描けるように練習しましょう。"},{badge:"必須条件 ③",severity:"danger",title:"括弧内の指定キーワードを全語句もれなく使う",detail:"各設問末尾の括弧内キーワードは**全て使用必須**。2025年度では過去問に新たに「**ポリゴンミラー**」「**ガラス**」「**単位除去形状**」が追加されています。解答後に括弧内の語句にチェックを入れて抜け漏れゼロを確認してください。"},{badge:"次回最有力 ④",severity:"warn",title:"レポート2 問3（解像度式）・問4（RIE）とレポート1 問0も要警戒",detail:"2024・2025年では未出題ながらレポート課題に含まれている **直線切れ刃の(3.3)式導出**、**解像度の式 $R=k_1\\lambda/NA$ と光源変遷（i線・KrF・ArF）**、**ドライエッチング（RIE・等方性/異方性）** は次回の新規出題最有力候補です。"}],trendTable:{headers:["テーマ（レポート出典）","2024年度 期末 (2025.1.23)","2025年度 期末 (2026.1.15)","指定キーワード ＆ 満点ポイント"],rows:[["**母性の原理・創成 vs 成形**<br/>（レポート1 問1）","**問1**（図＋理由説明）","**問1**（図1穴埋め①創成②成形＋説明）","創成加工, 成形加工, バイト, 総型バイト, 機械精度（切削抵抗・たわみ・振動・工具誤差）"],["**表面粗さ定義・理論粗さ・3加工比較**<br/>（レポート1 問0・2・6）","**問2**（$R_a, R_{\\max}$＋円弧ノーズ $f^2/(8R)$）","**問2**（図2/3 $R_a, R_z$ 名称・意味＋3加工の $R_a$ 傾向）","粗さ曲線, $R_a$, $R_z$($R_{\\max}$), 平均線, 基準長さ $L$, $f^2/(8R)$, 切削/研削/研磨の傾向"],["**鏡面切削加工**<br/>（レポート1 問3）","**問3**（図＋利点・応用例）","**問3**（図＋利点・応用例：ポリゴンミラー追加）","表面粗さ, アルミニウム, 鏡面切削, ダイヤモンドバイト, ピックアップレンズ, **ポリゴンミラー**（鉄系不可も加点）"],["**砥石の自生作用**<br/>（レポート1 問4）","**問4**（図示＋利点）","**問4**（図示＋利点）","砥石, 固定砥粒, 結合剤(バインダ), 脱落, 摩耗（5段階図＋目直し不要で切れ味維持）"],["**特殊研磨加工**<br/>（レポート1 問5）","**問5**（用途・必要性含む）","**問5**（同左：**ガラス**追加）","遊離砥粒, 滞留時間制御, **単位除去形状**, 研磨工具(パッド), 表面粗さ, **ガラス**, 非球面形状"],["**半導体前工程フロー**<br/>（レポート2 問1）","**問6**（フローチャート＋説明）","—（再出題有力）","洗浄, 成膜, リソグラフィ(露光), エッチング, 不純物注入（繰り返し積層＋露光が $1/2\\sim 2/3$）"],["**露光（ポジ/ネガ）**<br/>（レポート2 問2）","**問7**（説明＋露光の役割）","**問6**（説明＋露光の役割・2年連続）","フォトマスク, ネガ型レジスト, ポジ型レジスト, 現像, 光照射（役割＝デザインルール決定・保護マスク形成）"],["**解像度式・光源変遷 / RIE**<br/>（レポート2 問3・問4）","—","—（**今年度新規出題最有力**）","開口数 $NA$, 波長 $\\lambda$, i線/KrF/ArF / RIE, レジストマスク, イオン, 等方性, 異方性（直進イオン＋側壁保護膜）"]]}},essayDrills:[{id:"mother-principle",badge:"◎ 最頻出 ①（レポート1 問1 / 2024・2025 問1【2年連続】）",title:"① 工作機械の母性の原理と創成加工・成形加工の精度比較",situation:"必須キーワード：**創成加工・成形加工・バイト・総型バイト・機械精度**。母性の原理を定義し、創成加工と成形加工のどちらが高精度な加工を行えるか、図を描いて理由まで論述する。",svg:`
        <svg viewBox="0 0 480 215" class="diagram-svg" role="img" aria-label="創成加工（単刃バイトの点接触送り）と成形加工（総型バイトの広幅転写）の比較模式図">
          <defs>
            <pattern id="pmGrid1" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="215" rx="10" fill="url(#pmGrid1)" />

          <!-- Left: 創成加工 -->
          <text x="118" y="22" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600">① 創成加工（高精度）</text>
          <line x1="26" y1="78" x2="210" y2="78" stroke="rgba(226,232,240,0.4)" stroke-dasharray="6 3 2 3" />
          <path d="M 46 52 L 82 52 Q 118 28 154 52 L 190 52 L 190 104 L 154 104 Q 118 128 82 104 L 46 104 Z" fill="rgba(186,230,253,0.12)" stroke="#bae6fd" stroke-width="1.5" />
          <path d="M 46 104 L 82 104 Q 118 128 154 104 L 190 104" fill="none" stroke="#e5c88e" stroke-width="1.6" stroke-dasharray="4 3" />
          <!-- Single point tool -->
          <polygon points="134,114 124,136 124,166 146,166 146,136" fill="rgba(148,163,184,0.35)" stroke="#e2e8f0" stroke-width="1.4" />
          <circle cx="134" cy="114" r="3.2" fill="#f87171" />
          <text x="152" y="132" fill="#fca5a5" font-size="9.5">微小な点接触</text>
          <text x="135" y="156" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="600">バイト</text>
          <path d="M 78 180 Q 118 192 158 180" fill="none" stroke="#7dd3fc" stroke-width="1.6" />
          <polygon points="162,179 154,177 156,184" fill="#7dd3fc" />
          <text x="118" y="203" text-anchor="middle" fill="#bae6fd" font-size="9.5">送り（NC運動軌跡で創成）</text>

          <line x1="240" y1="20" x2="240" y2="198" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: 成形加工 -->
          <text x="362" y="22" text-anchor="middle" fill="#f5e3bc" font-size="11.5" font-weight="600">② 成形加工（能率重視）</text>
          <line x1="270" y1="78" x2="454" y2="78" stroke="rgba(226,232,240,0.4)" stroke-dasharray="6 3 2 3" />
          <path d="M 290 52 L 326 52 Q 362 28 398 52 L 434 52 L 434 104 L 398 104 Q 362 128 326 104 L 290 104 Z" fill="rgba(186,230,253,0.12)" stroke="#bae6fd" stroke-width="1.5" />
          <!-- Form tool -->
          <path d="M 294 118 L 326 118 Q 362 142 398 118 L 430 118 L 430 166 L 294 166 Z" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.5" />
          <text x="362" y="154" text-anchor="middle" fill="#f5e3bc" font-size="9.8" font-weight="600">総型バイト（広幅接触）</text>
          <!-- Force arrows -->
          <line x1="362" y1="192" x2="362" y2="170" stroke="#f87171" stroke-width="1.8" />
          <polygon points="362,166 358,173 366,173" fill="#f87171" />
          <text x="362" y="204" text-anchor="middle" fill="#fca5a5" font-size="9.5">送り（大抵抗・たわみ・振動大）</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：工作機械の母性の原理を正確に定義する",detail:"工作機械によって加工される部品の寸法精度・形状精度・面精度は、その部品を加工する工作機械自身が持つ運動精度や剛性などの**機械精度**が転写されて決まり、**母なる工作機械の機械精度を超える精度の部品は通常の機械加工では作れない**という原理。"},{step:"ステップ 2：結論を明示する（創成加工の方が高精度）",detail:"2025年問1のように「左図＝**創成加工**（単刃**バイト**）、右図＝**成形加工**（**総型バイト**）」を正確に答え、**創成加工の方が精度の高い加工を行える**と明言する。"},{step:"ステップ 3：高精度になる2つの理由を述べる",detail:"① **切削抵抗・たわみ・振動・熱変形の差**：**成形加工**は**総型バイト**の広い刃幅全体が一度に接触するため切削抵抗が大きく、工具・工作物のたわみやびびり振動・発熱で実効的な**機械精度**が低下する。対して**創成加工**は単刃**バイト**が微小な点で接触しながら送られるため抵抗が小さく、高い**機械精度**をそのまま転写できる。<br/>② **工具製作誤差の差**：複雑な輪郭をもつ**総型バイト**は高精度製作が難しく工具誤差・偏摩耗がそのまま転写されるが、単純形状の**バイト**は高精度に仕上げやすい。"}],modelAnswer:"**工作機械の母性の原理**とは、加工される部品の精度はそれを加工する工作機械自身の**機械精度**（運動精度・位置決め精度・剛性）が転写されて決まり、母なる機械の精度以上の部品は通常の加工では得られないという原理である。**創成加工**と**成形加工**では**創成加工**の方が高精度な加工が行える。**成形加工**は目的形状の反転輪郭をもつ**総型バイト**を全面に押し当てるため接触幅が広く切削抵抗が増大し、たわみ・振動・熱変形や**総型バイト**自身の製作誤差が形状に転写される。一方、**創成加工**は単刃**バイト**が微小な点で接触して送られるため切削抵抗や発熱が小さく、工作機械本来の高い**機械精度**を最大限に発揮して高精度な輪郭を創成できる。"},{id:"surface-roughness",badge:"◎ 最頻出 ②（レポート1 問0・2・6 / 2024・2025 問2【2年連続】）",title:"② 表面粗さの定義（$R_a, R_z/R_{\\max}$）と切削理論粗さ $R_{\\max} \\approx f^2/(8R)$",situation:"必須キーワード：**表面粗さ・粗さ曲線・算術平均粗さ $R_a$・最大高さ $R_{\\max}$（現行JIS $R_z$）・平均線・基準長さ $L$・送り量 $f$・工具先端半径 $R$**。2種類の定義を図解し、円弧刃先での $R_{\\max} \\approx f^2/(8R)$ の導出と切削・研削・研磨の $R_a$ 傾向まで押さえる。",svg:`
        <svg viewBox="0 0 480 215" class="diagram-svg" role="img" aria-label="算術平均粗さRa・最大高さRz(Rmax)の定義と円弧刃先による理論仕上げ面粗さf^2/(8R)の幾何モデル">
          <defs>
            <pattern id="pmGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="215" rx="10" fill="url(#pmGrid2)" />

          <!-- Left: Ra and Rz -->
          <text x="122" y="21" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">粗さ曲線：R_a と R_z (R_max)</text>
          <line x1="28" y1="96" x2="216" y2="96" stroke="#94a3b8" stroke-width="1.2" />
          <text x="219" y="99" fill="#94a3b8" font-size="9">平均線</text>
          <!-- Roughness curve -->
          <path d="M 32 96 Q 46 58 60 96 Q 74 132 88 96 Q 102 48 116 96 Q 130 142 144 96 Q 158 66 172 96 Q 186 126 200 96" fill="none" stroke="#7dd3fc" stroke-width="1.8" />
          <!-- Rp and Rv lines -->
          <line x1="32" y1="48" x2="210" y2="48" stroke="#f87171" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="32" y1="142" x2="210" y2="142" stroke="#86efac" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="102" y1="96" x2="102" y2="48" stroke="#f87171" stroke-width="1.4" />
          <text x="108" y="72" fill="#fca5a5" font-size="9">R_p</text>
          <line x1="130" y1="96" x2="130" y2="142" stroke="#86efac" stroke-width="1.4" />
          <text x="136" y="124" fill="#86efac" font-size="9">R_v</text>
          <!-- Rz bracket -->
          <line x1="205" y1="48" x2="205" y2="142" stroke="#e5c88e" stroke-width="1.8" />
          <text x="198" y="64" text-anchor="end" fill="#f5e3bc" font-size="9.5" font-weight="600">R_z(R_max)</text>
          <!-- Baseline L -->
          <line x1="32" y1="162" x2="200" y2="162" stroke="#e2e8f0" stroke-width="1.3" />
          <text x="116" y="177" text-anchor="middle" fill="#e2e8f0" font-size="9.5">基準長さ L</text>
          <text x="116" y="198" text-anchor="middle" fill="#bae6fd" font-size="9.2">Ra = (1/L)∫|f(x)|dx ／ Rz = Rp + Rv</text>

          <line x1="252" y1="20" x2="252" y2="198" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Circular tool nose f^2/(8R) -->
          <text x="366" y="21" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">円弧刃先（半径 R・送り f）</text>
          <!-- Scallop profile -->
          <path d="M 278 134 A 52 52 0 0 1 358 134 A 52 52 0 0 1 438 134" fill="none" stroke="#7dd3fc" stroke-width="2" />
          <!-- Center O -->
          <circle cx="318" cy="172" r="2.6" fill="#e5c88e" />
          <text x="307" y="178" fill="#f5e3bc" font-size="9.5">O</text>
          <!-- Triangle OAB -->
          <line x1="318" y1="172" x2="358" y2="134" stroke="#e5c88e" stroke-width="1.4" />
          <line x1="318" y1="172" x2="318" y2="120" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2" />
          <line x1="318" y1="134" x2="358" y2="134" stroke="#99f6e4" stroke-width="1.4" />
          <text x="342" y="160" fill="#f5e3bc" font-size="9.5">R</text>
          <text x="338" y="129" fill="#ccfbf1" font-size="9">f/2</text>
          <!-- Peak to valley Ry -->
          <line x1="318" y1="120" x2="358" y2="120" stroke="#f87171" stroke-width="1" stroke-dasharray="3 2" />
          <line x1="372" y1="120" x2="372" y2="134" stroke="#f87171" stroke-width="1.8" />
          <text x="378" y="131" fill="#fca5a5" font-size="9.5">R_max(Ry)</text>
          <!-- Feed f -->
          <line x1="318" y1="92" x2="398" y2="92" stroke="#bae6fd" stroke-width="1.4" />
          <text x="358" y="86" text-anchor="middle" fill="#bae6fd" font-size="9.5">送り量 f</text>
          <text x="366" y="198" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="600">R² = (R−Ry)² + (f/2)² → Ry ≈ f²/(8R)</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：Ra（算術平均粗さ）と Rz / Rmax（最大高さ）の定義",detail:"断面曲線からうねり成分を除いた**粗さ曲線**から**基準長さ $L$** を抜き取り、偏差二乗和最小の直線（**平均線**）を $x$ 軸、高さを $f(x)$ とする。<br/>・**算術平均粗さ $R_a$**：平均線からの偏差の絶対値を平均した値 $R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx$（突発傷に左右されにくく面全体を安定評価）。<br/>・**最大高さ $R_z$（旧 JIS $R_{\\max}, R_y$）**：基準長さ内の最高山頂高さ $R_p$ と最深谷底深さ $R_v$ の和 $R_z = R_p + R_v$（局所的な最大凹凸が重要な光学面・密着面評価に適する）。"},{step:"ステップ 2：円弧刃先（半径 R・送り f）の理論最大高さ R_max ≈ f²/(8R) を導出",detail:"ノーズ半径 $R$ の工具を1回転あたり送り量 $f$ で送ると、加工面には円弧の送りマーク（カスパ）が周期 $f$ で転写される。直角三角形に三平方の定理を適用すると $R^2 = (R - R_{\\max})^2 + (f/2)^2 \\implies 2R R_{\\max} - R_{\\max}^2 = f^2/4$。$R \\gg R_{\\max}$ より $R_{\\max}^2 \\approx 0$ と近似して **$R_{\\max} \\approx \\dfrac{f^2}{8R}$** を得る（$f$ を小さく、$R$ を大きくすると面粗さが向上）。"},{step:"ステップ 3：切削・研削・研磨における Ra の傾向（2025 問2(3)）",detail:"除去単位が微小になる順に **$R_a$ は「切削（約 $0.8\\sim 12.5\\,\\mu\\text{m}$）＞ 研削（約 $0.05\\sim 1.6\\,\\mu\\text{m}$）＞ 研磨（数 $\\text{nm}$〜サブ $\\text{nm}$）」と大幅に小さく（滑らかに）なる**。一方、加工速度は逆に「切削 ＞ 研削 ＞ 研磨」と低下するトレードオフがある。"}],modelAnswer:"断面曲線からうねりを除いた**粗さ曲線**の**基準長さ $L$** において、**平均線**からの高さ偏差の絶対値平均が**算術平均粗さ $R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx$**（面全体の平均的な粗さ）、平均線から最高山頂までの高さ $R_p$ と最深谷底までの深さ $R_v$ の和が**最大高さ $R_z$（旧 JIS $R_{\\max}$）$= R_p + R_v$**（局所的な最大凹凸）である。円弧状ノーズ半径 $R$・**送り量 $f$** の切削では工具先端円弧が周期 $f$ で転写され、三平方の定理 $R^2 = (R-R_{\\max})^2 + (f/2)^2$ に $R \\gg R_{\\max}$ の近似を施すと **$R_{\\max} \\approx \\frac{f^2}{8R}$** が得られる。また一般の $R_a$ は **切削 ＞ 研削 ＞ 研磨** の順に小さくなる。"},{id:"mirror-cutting",badge:"◎ 最頻出 ③（レポート1 問3 / 2024・2025 問3【2年連続】）",title:"③ 鏡面切削加工（原理・利点・応用例・鉄系不向きの理由）",situation:"必須キーワード：**表面粗さ・アルミニウム・鏡面切削・ダイヤモンドバイト・ピックアップレンズ・ポリゴンミラー**。図を描いて原理・利点・応用例を論述する。",svg:`
        <svg viewBox="0 0 480 205" class="diagram-svg" role="img" aria-label="単結晶ダイヤモンドバイトによるアルミニウム鏡面切削とピックアップレンズ・ポリゴンミラー応用の模式図">
          <defs>
            <pattern id="pmGrid3" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="205" rx="10" fill="url(#pmGrid3)" />

          <!-- Left: Mirror cutting -->
          <text x="134" y="21" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">単結晶ダイヤモンドバイトによる鏡面切削</text>
          <rect x="24" y="58" width="58" height="72" rx="4" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="1.3" />
          <text x="53" y="92" text-anchor="middle" fill="#cbd5e1" font-size="8.8">空気静圧</text>
          <text x="53" y="105" text-anchor="middle" fill="#cbd5e1" font-size="8.8">スピンドル</text>
          <rect x="82" y="46" width="66" height="96" rx="3" fill="rgba(186,230,253,0.18)" stroke="#7dd3fc" stroke-width="1.6" />
          <text x="115" y="88" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="600">アルミニウム</text>
          <text x="115" y="103" text-anchor="middle" fill="#bae6fd" font-size="8.8">(軟質非鉄金属)</text>
          <!-- Mirror reflection -->
          <line x1="148" y1="46" x2="148" y2="142" stroke="#99f6e4" stroke-width="2.6" />
          <line x1="196" y1="54" x2="150" y2="74" stroke="#e5c88e" stroke-width="1.4" />
          <line x1="150" y1="74" x2="196" y2="94" stroke="#e5c88e" stroke-width="1.4" />
          <text x="200" y="64" fill="#f5e3bc" font-size="9">鏡面反射</text>
          <!-- Diamond tool -->
          <polygon points="150,114 176,105 176,125" fill="rgba(153,246,228,0.45)" stroke="#99f6e4" stroke-width="1.5" />
          <rect x="176" y="103" width="54" height="24" fill="rgba(148,163,184,0.3)" stroke="#cbd5e1" stroke-width="1.2" />
          <text x="203" y="119" text-anchor="middle" fill="#f8fafc" font-size="8.8">ホルダ</text>
          <text x="150" y="160" text-anchor="middle" fill="#ccfbf1" font-size="9.5" font-weight="600">単結晶ダイヤモンドバイト</text>
          <text x="150" y="176" text-anchor="middle" fill="#cbd5e1" font-size="8.8">（粒界なし・微小切込み＆微小送りf）</text>
          <text x="150" y="193" text-anchor="middle" fill="#fde68a" font-size="9">→ 数 nm Ra（数十 nm Rmax 未満）</text>

          <line x1="274" y1="20" x2="274" y2="190" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Applications -->
          <text x="376" y="21" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">主な利点 ＆ 応用例</text>
          <!-- Polygon mirror -->
          <polygon points="328,44 352,44 364,64 352,84 328,84 316,64" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" stroke-width="1.6" />
          <circle cx="340" cy="64" r="6" fill="#080e1c" stroke="#7dd3fc" stroke-width="1.2" />
          <text x="415" y="60" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="600">ポリゴンミラー</text>
          <text x="415" y="74" text-anchor="middle" fill="#cbd5e1" font-size="8.5">(Al製・レーザプリンタ)</text>
          <!-- Aspheric pickup lens -->
          <path d="M 326 106 Q 354 106 354 128 Q 354 150 326 150 Q 312 128 326 106 Z" fill="rgba(153,246,228,0.22)" stroke="#99f6e4" stroke-width="1.6" />
          <text x="415" y="124" text-anchor="middle" fill="#ccfbf1" font-size="9.5" font-weight="600">ピックアップレンズ</text>
          <text x="415" y="138" text-anchor="middle" fill="#cbd5e1" font-size="8.5">(非球面レンズ・成形金型)</text>
          <text x="376" y="168" text-anchor="middle" fill="#fde68a" font-size="9">利点：研磨不要で高速＋高い形状自由度</text>
          <text x="376" y="185" text-anchor="middle" fill="#fca5a5" font-size="8.8">※鉄系はC拡散で工具摩耗するため不向き</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：なぜ単結晶ダイヤモンドバイトで鏡面切削ができるか",detail:"超硬や焼結工具は結晶粒界による刃先の微小欠けがあるため微小切込みに限界がある。**単結晶ダイヤモンドバイト**は結晶粒界を持たず原子レベルで鋭利・平滑な切れ刃を作れるため、空気静圧スピンドル等の超精密旋盤で微小切込み・微小送り $f$ の切削を行っても刃先が破損せず、**表面粗さ**数 $\\text{nm}\\,R_a$（数十 $\\text{nm}\\,R_{\\max}$ 未満）とサブミクロン形状精度の**鏡面切削**が実現できる。"},{step:"ステップ 2：利点と対象材料（鉄系が不向きな理由）",detail:"・**利点**：本来、鏡面は加工速度の遅い研磨で得るものだが、加工の速い切削で直接鏡面を得られるため、**生産性（加工速度）と非球面などの形状自由度が大幅に向上**する。<br/>・**対象材料**：**アルミニウム**・無酸素銅・無電解ニッケル・光学プラスチックなどの軟質非鉄材料（※鉄系材料はダイヤモンドの炭素が鉄へ熱化学的に拡散して激しく工具摩耗するため不向き）。"},{step:"ステップ 3：代表的な応用例（2025年追加キーワード含む）",detail:"レーザプリンタ用の**アルミニウム**製**ポリゴンミラー**、HDD磁気ディスク基板・感光ドラム、軸はずし放物面鏡・凹球面ミラー、光ディスク用非球面**ピックアップレンズ**（およびその射出成形金型・グレーティングレンズ原版）。"}],modelAnswer:"**鏡面切削**とは、高精度な空気静圧スピンドルを備えた超精密旋盤と、結晶粒界がなく極めて鋭利な切れ刃を形成できる単結晶**ダイヤモンドバイト**を用い、微小切込み・微小送りで**表面粗さ**数 $\\text{nm}\\,R_a$（数十 $\\text{nm}\\,R_{\\max}$ 未満）の鏡面を直接削り出す加工法である。通常は加工速度の遅い研磨を要する鏡面を高速な切削で得られるため、**生産性が高く、非球面など複雑な3次元形状の自由度に優れる**という利点がある。鉄系はダイヤモンドの炭素拡散により工具摩耗するため不向きだが、**アルミニウム**や無酸素銅・樹脂に最適であり、**アルミニウム**製の**ポリゴンミラー**、HDD基板、光ディスク用非球面**ピックアップレンズ**（および成形金型）の加工に応用される。"},{id:"self-sharpening",badge:"◎ 最頻出 ④（レポート1 問4 / 2024・2025 問4【2年連続】）",title:"④ 砥石の自生作用（5段階サイクルと利点）",situation:"必須キーワード：**砥石・固定砥粒・結合剤（固定剤／バインダ）・脱落・（砥粒の）摩耗**。5段階の図を描いて自生作用のメカニズムと利点を論述する。",svg:`
        <svg viewBox="0 0 480 180" class="diagram-svg" role="img" aria-label="砥石の自生作用の5段階（初期状態・摩耗・抵抗増・脱落・新切れ刃露出）模式図">
          <defs>
            <pattern id="pmGrid4" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="180" rx="10" fill="url(#pmGrid4)" />
          <text x="240" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">砥石の自生作用サイクル（5ステップ）</text>

          <!-- 5 boxes -->
          <g font-size="8.6" text-anchor="middle">
            <!-- 1 -->
            <rect x="12" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(125,211,252,0.4)" />
            <text x="52" y="46" fill="#7dd3fc" font-weight="600">(1) 初期状態</text>
            <rect x="18" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="40,70 64,76 42,84" fill="#7dd3fc" />
            <polygon points="40,100 64,106 42,114" fill="#7dd3fc" />
            <polygon points="24,86 38,91 26,97" fill="#99f6e4" />
            <text x="68" y="96" fill="#bae6fd" font-size="7.5">鋭利な</text>
            <text x="68" y="106" fill="#bae6fd" font-size="7.5">固定砥粒</text>

            <!-- 2 -->
            <rect x="106" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(229,200,142,0.4)" />
            <text x="146" y="46" fill="#f5e3bc" font-weight="600">(2) 砥粒の摩耗</text>
            <rect x="112" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="134,70 150,73 150,81 136,84" fill="#e5c88e" />
            <polygon points="134,100 150,103 150,111 136,114" fill="#e5c88e" />
            <polygon points="118,86 132,91 120,97" fill="#99f6e4" />
            <text x="165" y="96" fill="#fde68a" font-size="7.5">先端平坦</text>
            <text x="165" y="106" fill="#fde68a" font-size="7.5">(目つぶれ)</text>

            <!-- 3 -->
            <rect x="200" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(248,113,113,0.45)" />
            <text x="240" y="46" fill="#fca5a5" font-weight="600">(3) 抵抗増大</text>
            <rect x="206" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="228,70 242,73 242,81 230,84" fill="#f87171" />
            <polygon points="228,100 242,103 242,111 230,114" fill="#f87171" />
            <line x1="270" y1="77" x2="246" y2="77" stroke="#f87171" stroke-width="1.6" />
            <polygon points="243,77 249,74 249,80" fill="#f87171" />
            <line x1="270" y1="107" x2="246" y2="107" stroke="#f87171" stroke-width="1.6" />
            <polygon points="243,107 249,104 249,110" fill="#f87171" />
            <text x="256" y="96" fill="#fca5a5" font-size="7.5">研削抵抗</text>

            <!-- 4 -->
            <rect x="294" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(248,113,113,0.45)" />
            <text x="334" y="46" fill="#fca5a5" font-weight="600">(4) 砥粒脱落</text>
            <rect x="300" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="346,74 358,77 358,85 348,87" fill="#fca5a5" />
            <line x1="330" y1="77" x2="344" y2="80" stroke="#f87171" stroke-width="1.3" />
            <polygon points="346,104 358,107 358,115 348,117" fill="#fca5a5" />
            <line x1="330" y1="107" x2="344" y2="110" stroke="#f87171" stroke-width="1.3" />
            <polygon points="306,86 320,91 308,97" fill="#99f6e4" />
            <text x="352" y="66" fill="#fca5a5" font-size="7.5">破砕・脱落</text>

            <!-- 5 -->
            <rect x="388" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(153,246,228,0.5)" />
            <text x="428" y="46" fill="#99f6e4" font-weight="600">(5) 新刃露出</text>
            <rect x="394" y="54" width="20" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="408,84 432,90 410,98" fill="#99f6e4" />
            <polygon points="408,112 430,117 410,124" fill="#99f6e4" />
            <text x="444" y="75" fill="#ccfbf1" font-size="7.5">結合剤後退</text>
            <text x="444" y="106" fill="#ccfbf1" font-size="7.5">新しい刃!</text>
          </g>

          <!-- Arrows between boxes -->
          <g stroke="#7dd3fc" stroke-width="1.5">
            <line x1="92" y1="88" x2="104" y2="88" />
            <line x1="186" y1="88" x2="198" y2="88" />
            <line x1="280" y1="88" x2="292" y2="88" />
            <line x1="374" y1="88" x2="386" y2="88" />
          </g>
          <text x="240" y="164" text-anchor="middle" fill="#f5e3bc" font-size="9.5">利点：頻繁な目直し（ドレッシング）なしで鋭い切れ味を自動維持し、高硬度材を連続研削できる</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：砥石の3要素と自生作用の定義",detail:"研削用**砥石**は、微小切れ刃である**固定砥粒**、それを保持する**結合剤（固定剤／バインダ）**、および切りくずポケットとなる**気孔**の3要素からなる。加工進行に伴い鈍化した砥粒が自動的に更新され、切れ味が保たれる現象を**自生作用**という。"},{step:"ステップ 2：5段階の進行メカニズム（板書＆レポート1対応）",detail:"(1) 初期状態：鋭利な**固定砥粒**が加工。<br/>(2) **砥粒の摩耗**：加工に伴い刃先が平坦化（目つぶれ）。<br/>(3) 抵抗増大：切れ味低下により砥粒1個に働く研削抵抗が増大。<br/>(4) **脱落**：抵抗が**結合剤（バインダ）**の保持力を超えると摩耗砥粒が破砕・**脱落**。<br/>(5) 新切れ刃出現：表層の**結合剤**も除去されて後退し、内部から新しい鋭利な**固定砥粒**が露出する。"},{step:"ステップ 3：自生作用の利点と注意点",detail:"・**利点**：高硬度材（焼入れ鋼・セラミックス等）の研削でも、頻繁な工具交換や目直し（ドレッシング）なしに鋭い切れ味と研削精度を長時間維持し、連続加工できる。<br/>・**注意**：結合力が強すぎると目つぶれ（研削焼け）、弱すぎると早期**脱落**（目こぼれ）を招くため結合度選定が重要。"}],modelAnswer:"**砥石**は硬質な**固定砥粒**を**結合剤（バインダ）**で固めた工具である。研削を続けると表面の**固定砥粒**の先端が平坦化する**摩耗**（目つぶれ）が起こり、切れ味が落ちて研削抵抗が増大する。抵抗が**結合剤（バインダ）**の保持力を超えると摩耗した古い砥粒が破砕・**脱落**し、同時に表層の**結合剤（バインダ）**も削れて後退することで内部から新しい鋭利な**固定砥粒**が露出する。これを**砥石の自生作用**という。この作用により、頻繁な目直しや工具交換を行わなくても自動的に鋭い切れ味を維持でき、高硬度材料の安定した連続精密研削が可能になる利点がある。"},{id:"special-polishing",badge:"◎ 最頻出 ⑤（レポート1 問5 / 2024・2025 問5【2年連続】）",title:"⑤ 特殊研磨加工（滞留時間制御・単位除去形状・なぜ研磨が必要か）",situation:"必須キーワード：**遊離砥粒・滞留時間制御・単位除去形状・研磨工具（研磨パッド）・表面粗さ・ガラス・非球面形状・加工速度**。用途・必要性・仕組みを図解して論述する。",svg:`
        <svg viewBox="0 0 480 210" class="diagram-svg" role="img" aria-label="遊離砥粒による凸部トップ除去と小径研磨工具・単位除去形状・滞留時間制御による非球面創成模式図">
          <defs>
            <pattern id="pmGrid5" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="210" rx="10" fill="url(#pmGrid5)" />

          <!-- Left: Free abrasive polishing -->
          <text x="115" y="21" text-anchor="middle" fill="#bae6fd" font-size="10.8" font-weight="600">遊離砥粒による凸部除去</text>
          <rect x="28" y="48" width="174" height="26" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.4" />
          <text x="115" y="65" text-anchor="middle" fill="#f5e3bc" font-size="9.5" font-weight="600">研磨工具（研磨パッド）</text>
          <line x1="115" y1="30" x2="115" y2="46" stroke="#f87171" stroke-width="1.6" />
          <polygon points="115,48 111,42 119,42" fill="#f87171" />
          <text x="128" y="41" fill="#fca5a5" font-size="8.8">圧力 P</text>
          <!-- Slurry and grains -->
          <rect x="28" y="74" width="174" height="24" fill="rgba(125,211,252,0.12)" />
          <g fill="#ffffff" stroke="#7dd3fc" stroke-width="1.1">
            <circle cx="54" cy="86" r="4" /><circle cx="92" cy="88" r="4" /><circle cx="132" cy="85" r="4" /><circle cx="172" cy="87" r="4" />
          </g>
          <!-- Workpiece wavy top -->
          <path d="M 28 102 Q 46 92 64 102 Q 82 91 100 102 Q 118 92 136 102 Q 154 91 172 102 L 202 102 L 202 142 L 28 142 Z" fill="rgba(186,230,253,0.14)" stroke="#bae6fd" stroke-width="1.4" />
          <line x1="28" y1="97" x2="202" y2="97" stroke="#f87171" stroke-width="1.2" stroke-dasharray="4 2" />
          <text x="115" y="126" text-anchor="middle" fill="#e2e8f0" font-size="9.5">ガラス・光学素子等</text>
          <text x="115" y="160" text-anchor="middle" fill="#fca5a5" font-size="9">凸部のトップを選択除去 → 平坦化</text>
          <text x="115" y="177" text-anchor="middle" fill="#cbd5e1" font-size="8.8">プレストンの法則：dh/dt = kPV</text>
          <text x="115" y="194" text-anchor="middle" fill="#99f6e4" font-size="8.8">表面粗さ：数 nm〜サブ nm Ra</text>

          <line x1="236" y1="20" x2="236" y2="196" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Dwell-time control and unit removal function -->
          <text x="358" y="21" text-anchor="middle" fill="#99f6e4" font-size="10.8" font-weight="600">小径工具による滞留時間制御</text>
          <!-- Small tool -->
          <rect x="342" y="42" width="32" height="22" rx="3" fill="rgba(148,163,184,0.3)" stroke="#cbd5e1" />
          <rect x="336" y="64" width="44" height="10" rx="2" fill="rgba(229,200,142,0.35)" stroke="#e5c88e" />
          <text x="424" y="62" text-anchor="middle" fill="#f5e3bc" font-size="8.5">小径研磨工具</text>
          <!-- Unit removal shape -->
          <path d="M 336 86 Q 358 102 380 86" fill="rgba(153,246,228,0.22)" stroke="#99f6e4" stroke-width="1.5" />
          <text x="358" y="110" text-anchor="middle" fill="#ccfbf1" font-size="8.5">単位除去形状 f(x,y)</text>
          <!-- Pre-surface vs Target asphere -->
          <path d="M 262 134 Q 310 124 358 138 Q 406 124 454 134" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
          <path d="M 262 146 Q 358 182 454 146" fill="none" stroke="#7dd3fc" stroke-width="2" />
          <line x1="358" y1="138" x2="358" y2="164" stroke="#f87171" stroke-width="1.6" />
          <text x="398" y="156" fill="#fca5a5" font-size="8.5">加工代 Z₂−Z₁</text>
          <text x="292" y="124" fill="#94a3b8" font-size="8.3">前加工面 Z₁</text>
          <text x="358" y="180" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="600">目標：非球面形状 Z₂</text>
          <text x="358" y="196" text-anchor="middle" fill="#fde68a" font-size="8.5">多く削る箇所ほど送り遅く(滞留時間大)</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：特殊研磨加工（滞留時間制御研磨）の仕組み",detail:"従来の大径定盤では平面・球面しか磨けない。そこで小径の**研磨工具（研磨パッド）**と微細な**遊離砥粒**（スラリー）を用い、工具を所定時間静止させたときの**単位除去形状** $f(x,y)$ をあらかじめ測定しておく。前加工面 $Z_1$ と目標の**非球面形状** $Z_2$ の偏差（加工代 $Z_2 - Z_1$）を、単位除去形状と工具滞留時間 $g(x,y)$ の畳み込み（コンボリューション）から逆算し、**多く削る場所ほど工具送りを遅くする（滞留時間制御）**NC制御によって高精度な**非球面形状**を創成する。"},{step:"ステップ 2：用途と「なぜ研磨が必要なのか」を明記する（過去問重要！）",detail:"・**主な用途**：天体望遠鏡・半導体露光装置・カメラ等の**ガラス**製**非球面形状**レンズ・反射鏡、シリコンウエハなど。<br/>・**なぜ研磨が必要か**：①**ガラス**などの硬脆材料はダイヤモンド切削では脆性破壊を起こし鏡面が得られない、②切削・研削では加工変質層やマイクロクラックが残る、③光学素子では**表面粗さ**が大きいと**レイリー散乱**（波長の4乗に反比例）による光損失が激増するため、ナノ〜サブナノメートルの鏡面と無歪み面を得る最終仕上げとして研磨が不可欠である。"},{step:"ステップ 3：加工速度と表面粗さの特性",detail:"除去量は**プレストンの法則**（$dh/dt = kPV$）に従う。ナノ単位の微小除去のため**加工速度**は切削・研削より極めて遅いが、**表面粗さ**は数 $\\text{nm}$〜サブ $\\text{nm}\\,R_a$（PV $0.5\\,\\text{nm}$ 級）と全加工法中で最良となる。"}],modelAnswer:"特殊研磨加工とは、小径の**研磨工具（研磨パッド）**と**遊離砥粒**（スラリー）を用い、工具が単位時間に削り取る**単位除去形状**をもとに、前加工面と目標の**非球面形状**との差（加工代）に応じて各点の送り速度を変える**滞留時間制御**（多く削る箇所ほど遅く送り滞留時間を長くする）によって高精度な自由曲面・**非球面形状**を創成する研磨法である。主にカメラ・露光装置・望遠鏡用の**ガラス**レンズや光学ミラー等の仕上げに用いられる。**ガラス**等の硬脆材料は切削では割れやすく、また研削のままでは加工変質層や粗さが残って光散乱（レイリー散乱）が生じるため、**加工速度**は遅いものの、加工変質層を除去しつつ数 $\\text{nm}$〜サブ $\\text{nm}$ 級の極小の**表面粗さ**を得るために研磨が必要である。"},{id:"semiconductor-litho",badge:"◎ 最頻出 ⑥（レポート2 問1〜4 / 2024 問6・7 / 2025 問6）",title:"⑥ 半導体前工程・露光（ポジ/ネガ）・解像度式・ドライエッチング（RIE）",situation:"必須キーワード：**洗浄・成膜・露光（リソグラフィ）・エッチング・不純物注入**／**フォトマスク・ネガ型レジスト・ポジ型レジスト・現像・光照射**／**開口数・波長・i線・KrF・ArF**／**RIE・レジストマスク・イオン・等方性・異方性**。",svg:`
        <svg viewBox="0 0 480 225" class="diagram-svg" role="img" aria-label="露光のポジ型・ネガ型レジスト現像比較と平行平板型RIEによる異方性エッチングの模式図">
          <defs>
            <pattern id="pmGrid6" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="225" rx="10" fill="url(#pmGrid6)" />

          <!-- Left: Lithography Positive vs Negative -->
          <text x="122" y="20" text-anchor="middle" fill="#bae6fd" font-size="10.8" font-weight="600">露光（光照射 → 現像）</text>
          <!-- Light rays -->
          <g stroke="#c4b5fd" stroke-width="1.3">
            <line x1="50" y1="28" x2="50" y2="72" /><line x1="72" y1="28" x2="72" y2="72" />
            <line x1="172" y1="28" x2="172" y2="72" /><line x1="194" y1="28" x2="194" y2="72" />
            <line x1="104" y1="28" x2="104" y2="50" /><line x1="140" y1="28" x2="140" y2="50" />
          </g>
          <text x="122" y="39" text-anchor="middle" fill="#ddd6fe" font-size="8.5">光照射</text>
          <!-- Photomask -->
          <rect x="34" y="50" width="176" height="8" fill="rgba(186,230,253,0.22)" stroke="#94a3b8" />
          <rect x="88" y="54" width="68" height="6" fill="#f8fafc" />
          <text x="122" y="69" text-anchor="middle" fill="#f5e3bc" font-size="8.5">フォトマスク（中央遮光）</text>

          <!-- Negative resist result -->
          <text x="64" y="92" text-anchor="middle" fill="#f9a8d4" font-size="9" font-weight="600">ネガ型（反転）</text>
          <rect x="20" y="122" width="88" height="16" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
          <rect x="20" y="102" width="26" height="20" fill="rgba(196,181,253,0.45)" stroke="#c4b5fd" />
          <rect x="82" y="102" width="26" height="20" fill="rgba(196,181,253,0.45)" stroke="#c4b5fd" />
          <text x="64" y="116" text-anchor="middle" fill="#fca5a5" font-size="8">未露光溶解</text>
          <text x="64" y="152" text-anchor="middle" fill="#cbd5e1" font-size="7.8">光照射部が硬化残留</text>

          <!-- Positive resist result -->
          <text x="180" y="92" text-anchor="middle" fill="#99f6e4" font-size="9" font-weight="600">ポジ型（同一）</text>
          <rect x="136" y="122" width="88" height="16" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
          <rect x="162" y="102" width="36" height="20" fill="rgba(153,246,228,0.4)" stroke="#99f6e4" />
          <text x="148" y="116" text-anchor="middle" fill="#fca5a5" font-size="7.8">溶解</text>
          <text x="211" y="116" text-anchor="middle" fill="#fca5a5" font-size="7.8">溶解</text>
          <text x="180" y="152" text-anchor="middle" fill="#cbd5e1" font-size="7.8">光照射部が可溶除去</text>

          <text x="122" y="177" text-anchor="middle" fill="#fde68a" font-size="8.6">前工程：①洗浄→②成膜→③露光</text>
          <text x="122" y="191" text-anchor="middle" fill="#fde68a" font-size="8.6">→④エッチング→⑤不純物注入（繰返）</text>
          <text x="122" y="210" text-anchor="middle" fill="#bae6fd" font-size="8.5">R = k₁λ/NA （i線→KrF→ArF→液浸→EUV）</text>

          <line x1="242" y1="20" x2="242" y2="212" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: RIE Isotropic vs Anisotropic -->
          <text x="362" y="20" text-anchor="middle" fill="#f5e3bc" font-size="10.8" font-weight="600">ドライエッチング（RIE・異方性）</text>
          <!-- Anisotropic schematic -->
          <rect x="266" y="146" width="192" height="18" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" />
          <text x="362" y="159" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Si 基板</text>
          <!-- Left and Right film + resist -->
          <rect x="266" y="106" width="54" height="40" fill="rgba(125,211,252,0.2)" stroke="#7dd3fc" />
          <rect x="266" y="74" width="54" height="32" fill="rgba(196,181,253,0.4)" stroke="#c4b5fd" />
          <rect x="404" y="106" width="54" height="40" fill="rgba(125,211,252,0.2)" stroke="#7dd3fc" />
          <rect x="404" y="74" width="54" height="32" fill="rgba(196,181,253,0.4)" stroke="#c4b5fd" />
          <text x="293" y="93" text-anchor="middle" fill="#f8fafc" font-size="8">レジスト</text>
          <text x="431" y="93" text-anchor="middle" fill="#f8fafc" font-size="8">マスク</text>
          <!-- Sidewall protection -->
          <rect x="320" y="106" width="5" height="40" fill="#e5c88e" />
          <rect x="399" y="106" width="5" height="40" fill="#e5c88e" />
          <!-- Straight ions -->
          <g stroke="#f87171" stroke-width="1.8">
            <line x1="344" y1="42" x2="344" y2="140" />
            <line x1="362" y1="42" x2="362" y2="140" />
            <line x1="380" y1="42" x2="380" y2="140" />
          </g>
          <polygon points="344,144 340,137 348,137" fill="#f87171" />
          <polygon points="362,144 358,137 366,137" fill="#f87171" />
          <polygon points="380,144 376,137 384,137" fill="#f87171" />
          <text x="362" y="36" text-anchor="middle" fill="#fca5a5" font-size="8.8" font-weight="600">① 垂直加速イオン（カソード負バイアス）</text>
          <text x="362" y="182" text-anchor="middle" fill="#f5e3bc" font-size="8.5">② 側壁保護膜で横方向（サイドエッチ）抑制</text>
          <text x="362" y="198" text-anchor="middle" fill="#99f6e4" font-size="8.6">→ マスク通りの垂直加工（異方性 A_f ≈ 1）</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：露光の仕組みとポジ型／ネガ型レジスト（2024 問7・2025 問6）",detail:"ウエハ上にフォトレジストを塗布し、回路パターンを描いた**フォトマスク**越しに紫外光等で**光照射**して潜像を形成した後、**現像**により不要部を除去する。<br/>・**ネガ型レジスト**：**光照射**された部分が硬化して不溶となり、未露光部が**現像**で溶解除去される（反転パターン）。<br/>・**ポジ型レジスト**：**光照射**された部分が可溶化して**現像**で除去され、未露光部が残る（マスクと同一パターン・高解像度化に有利）。"},{step:"ステップ 2：露光の役割（過去問で必ず問われる！）",detail:"① 次工程のエッチングや不純物注入において、加工領域と保護領域を正確に区切る**レジストマスクパターンを形成すること**。<br/>② 半導体前工程の **$1/2\\sim 2/3$** を占め、最小加工寸法（**デザインルール**）すなわち LSI の集積度・動作速度を決定する最重要工程であること。"},{step:"ステップ 3：解像度式・光源変遷 ＆ RIE（レポート2 問3・4）",detail:"・解像度 $R = k_1\\frac{\\lambda}{NA}$（$NA = n\\sin\\theta$）、焦点深度 $DOF = k_2\\frac{\\lambda}{(NA)^2}$。高 $NA$ 化は $DOF$ を急減させるため、光源は **g線（436 nm）→ i線（365 nm）→ KrF（248 nm）→ ArF（193 nm）→ ArF液浸（純水 $n\\approx 1.44$）→ EUV（13.5 nm）** へと短波長化した。<br/>・**RIE（反応性イオンエッチング）**：カソードに RF（$13.56\\,\\text{MHz}$）を印加し負の自己バイアス $V_{\\text{DC}}$ で**イオン**を垂直加速。①**イオンの直進性**と②**側壁保護膜**により、全方向に削る**等方性**ではなくマスク通りの垂直な**異方性**加工（$A_f = 1 - R_l/R_v \\approx 1$）を実現する。"}],modelAnswer:"露光（リソグラフィ）とは、フォトレジストを塗布したウエハに回路パターンを描いた**フォトマスク**越しに**光照射**し、光化学反応で潜像を形成した後、**現像**によって不要部を溶解除去してレジストパターンを形成する工程である。**ネガ型レジスト**は**光照射**部が硬化して残り未露光部が**現像**で溶ける反転パターンとなる一方、**ポジ型レジスト**は**光照射**部が可溶化して除去されマスクと同一パターンが得られ高解像度化に適する。露光の役割は、次工程のエッチングや不純物注入で基板を選択的に保護する精密なマスクパターンを形成することであり、前工程の $1/2\\sim 2/3$ を占め LSI の最小加工寸法（デザインルール）と性能を決める最重要工程である。"}],units:[{id:"unit-guidance-mother",chapter:"CHAPTER 01 · 第1回〜第3回（精密加工の基礎と母性の原理）",category:"explanation",defaultOpen:!0,title:"精密加工の分類・加工精度の3要素・母性の原理と創成/成形加工",summary:"機械加工から半導体プロセスまでの位置づけ、加工精度3要素（寸法・形状・面精度）、工作機械の母性の原理、創成加工と成形加工の違い、数値制御（NC）の基礎を整理。",blocks:[{heading:"1. 授業全体像と加工精度の3要素（第1〜3回・第5回）",body:"本講義は、従来の機械的除去加工（**切削・研削・研磨**）から最新の ULSI 製造技術である**半導体プロセス**（前工程・リソグラフィ・ドライエッチング）までを体系的に学ぶ（成績評価：試験60%・レポート20%・学習態度20%）。<br/>・**加工精度の3要素**：①**寸法精度**（長さ・幅・直径）、②**形状精度**（真直度・平行度・直角度・平面度・真円度・円筒度）、③**面精度**（表面粗さ・表面うねり・表面品位/光沢）。"},{heading:"2. 工作機械の母性の原理と創成加工 vs 成形加工（第3回 / レポート1 問1）",body:"**工作機械の母性の原理**：「加工される部品の精度は、その部品を加工する工作機械の精度によって決まる」。<br/>・**創成加工**：単刃**バイト**の微小な点接触と工作機械の精密な送り軌跡（NC制御）により形状を作り出す。切削抵抗・発熱・たわみ・振動が小さく、高い**機械精度**を実現できる。<br/>・**成形加工**：目的形状の反転輪郭をもつ**総型バイト**を押し当て一括転写する。量産能率は高いが、広幅接触による大抵抗・たわみ・びびり振動および工具製作誤差の転写により精度は創成加工に劣る。"}]},{id:"unit-cutting-mirror",chapter:"CHAPTER 02 · 第4回〜第6回（切削機構・理論面粗さ・鏡面切削）",category:"explanation",title:"切削加工機構・せん断角・構成刃先・理論粗さ式と鏡面切削",summary:"2次元切削モデル（切削比・せん断角・せん断ひずみ）、構成刃先、切削条件3要素、円弧/直線切れ刃の理論表面粗さ式、単結晶ダイヤモンド鏡面切削と超精密ナノ加工機（FANUC ROBOnano）を整理。",blocks:[{heading:"1. 切削機構・せん断ひずみ γ・構成刃先と切削条件（第4〜5回）",body:"金属切削の基本はせん断力によるせん断変形である。切込量 $t_1$・切りくず厚さ $t_2$ の比を**切削比** $r_c = \\frac{t_1}{t_2}$、工具すくい角を $\\alpha$、せん断角を $\\phi$ とすると、**せん断ひずみ**は $\\gamma = \\cot\\phi + \\tan(\\phi - \\alpha)$ となる。<br/>・**切れ味の法則**：せん断角 $\\phi$ が大きいほど（またすくい角 $\\alpha$ が大きいほど）せん断ひずみ $\\gamma$ は小さくなり、切削仕事が減って**切れ味が良くなる**（高速度・軽切削では $\\phi$ が大きく、低速度・重切削では小さい）。また黄銅は $\\phi$ が大きく切れ味が良い。<br/>・**構成刃先**：軟鋼等の切削時に切りくずの一部が工具刃先に溶着・硬化して成長・脱落を繰り返し、仕上げ面粗さを悪化させる現象（高速切削や適切なすくい角・切削油剤で抑制）。<br/>・**切削3条件**：切削速度 $V = \\frac{\\pi D N}{1000}\\,[\\text{m/min}]$、切込量 $a$（$2.5\\,\\text{mm}$ 以上＝荒加工、$0.5\\,\\text{mm}$ 以下＝仕上げ加工）、1回転あたり送り量 $f = \\frac{l}{N}\\,[\\text{mm/rev}]$。",formula:"$$\\gamma = \\cot\\phi + \\tan(\\phi - \\alpha), \\quad \\tan\\phi = \\frac{r_c\\cos\\alpha}{1 - r_c\\sin\\alpha}, \\quad V = \\frac{\\pi D N}{1000}$$"},{heading:"2. 理論仕上げ面粗さの2公式（第5回 / レポート1 問0・問2）",body:"工具刃先形状が理想的に転写されたときの理論最大高さ $H$（$R_{\\max}, R_y$）は次の2式で与えられる：<br/>・**円弧切れ刃工具（ノーズ半径 $R$）**：厳密式 $H = R - \\sqrt{R^2 - f^2/4}$、近似式（$R \\gg H$）**$R_{\\max} \\approx \\dfrac{f^2}{8R}$**。送り量 $f$ を減らすと加工速度が低下し、$R$ を大きくしすぎると微細形状が削れないトレードオフがある。<br/>・**直線切れ刃工具（刃先角 $\\varepsilon$・前切れ刃角 $\\theta$）**：レポート1 問0 の (3.3) 式 **$H = \\dfrac{f}{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)}$**。",formula:"$$R_{\\max} \\approx \\frac{f^2}{8R} \\;\\text{（円弧切れ刃）}, \\qquad H = \\frac{f}{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)} \\;\\text{（直線切れ刃 (3.3)式）}$$"},{heading:"3. 単結晶ダイヤモンド鏡面切削と超精密ナノ加工機（第6回 / レポート1 問3）",body:"**単結晶ダイヤモンド工具**のみが粒界欠けなしに微小切込み・微小送りで切削でき、アルミニウムや無酸素銅（$2\\sim 4\\,\\text{nm}\\,R_{\\max}$）・光学プラスチックに数 $\\text{nm}\\,R_a$ の鏡面とサブミクロン形状精度を直接付与できる。<br/>・**弱点**：鉄系材料は鉄と炭素の親和性によりダイヤモンドの炭素が鉄へ拡散して著しく摩耗するため不向き。<br/>・**応用例**：Al製ポリゴンミラー、凹球面・軸はずし放物面ミラー、グレーティングレンズ原版、非球面ピックアップレンズおよび成形金型。<br/>・**超精密ナノ加工機の例（FANUC ROBOnano UiA）**：全空気静圧式「摩擦なしサーボ・振動なし空気軸受」により $1\\,\\text{nm}$ 分解能・$0.3\\,\\text{nm}$ フィードバックを実現し、マイクロ自由形状金型や ELID 研削にも対応。"}]},{id:"unit-grinding-polishing",chapter:"CHAPTER 03 · 第7回〜第9回（研削・研磨・特殊研磨・3加工比較）",category:"explanation",defaultOpen:!0,title:"研削（砥石の自生作用）・研磨（プレストンの法則・滞留時間制御）・3加工比較",summary:"固定砥粒と遊離砥粒の違い、砥石の自生作用、ラッピングとポリッシング、プレストンの法則、レイリー散乱、小径工具のコンボリューション＆滞留時間制御、切削/研削/研磨の完全比較表。",blocks:[{heading:"1. 砥粒加工（固定砥粒 vs 遊離砥粒）と砥石の自生作用（第7回・板書 / レポート1 問4）",body:"・**固定砥粒（研削加工）**：砥粒を**結合剤（バインダ）**で固めた**砥石**を使用。加工速度が高く寸法精度に優れる。**自生作用**（初期状態 → 砥粒摩耗/目つぶれ → 研削抵抗増 → 脱落 → 結合剤後退 → 新切れ刃露出）により鋭い切れ味を自動維持する。<br/>・**遊離砥粒（研磨加工・ラッピング）**：砥粒を液体に分散させた**スラリー**（冷却・発熱防止も兼ねる）を介在させて加工。加工速度は遅いが表面粗さ $R_a, R_{\\max}$ が最も小さく良好。"},{heading:"2. ラッピング vs ポリッシング・プレストンの法則・レイリー散乱（第8〜9回・板書）",body:"・**ラッピング**：硬質定盤と遊離砥粒（転動・引っかき）により高い形状・平面度を得るが加工変質層が生じる。<br/>・**ポリッシング**：軟質・弾性的な**研磨パッド**（発泡ポリウレタン・不織布等）と微細砥粒（$\\text{CeO}_2, \\text{SiO}_2$ 等）で表面**凸部のトップのみを選択除去**し、メカノケミカル作用により加工変質層極小の鏡面（Siウエハで $R_{\\max}\\,1\\sim 2\\,\\text{nm}$〜PV $0.5\\,\\text{nm}$）を得る。<br/>・**プレストンの法則（研磨の原理）**：加工速度（単位時間除去深さ）は**圧力 $P$・相対運動速度 $V$・加工時間 $t$** に比例する（$dh/dt = kPV$）。<br/>・**表面粗さが重要な理由**：光学面では微小凹凸による**レイリー散乱**（散乱強度は**波長の4乗に反比例** $\\propto \\lambda^{-4}$）が透過率・結像性能を劣化させるため、波長より十分小さいナノオーダの鏡面（ガラス・金属）が不可欠。"},{heading:"3. 小径工具による特殊研磨（単位除去形状と滞留時間制御）（第9回 / レポート1 問5）",body:"大径定盤では曲面（特に非球面）の研磨が難しい。そこで小径の**研磨パッド**をトロイダル・N字・矩形交差パターン等で走査する。単位時間あたりの除去プロフィルである**単位除去形状 $f(x,y)$** と各座標の**工具滞留時間 $g(x,y)$** の畳み込み（コンボリューション）で研磨面形状 $h(x,y)$ が決まるため、目標非球面形状 $Z_2$ と前加工面 $Z_1$ の偏差（加工代 $Z_2 - Z_1$）からデコンボリューションにより滞留時間（送り速度）を逆算して NC 制御する（NCEEM 等）。"},{heading:"4. 切削・研削・研磨の完全比較表（レポート1 問6 / 2025 問2(3)）",body:"3加工法は除去単位の微小化に伴い「**表面粗さの向上**」と「**加工速度の低下**」がトレードオフの関係にある。",table:{headers:["比較項目","切削加工","研削加工","研磨加工"],rows:[["工具・砥粒","定形切れ刃（バイト・フライス等）","固定砥粒＋結合剤（砥石）","軟質研磨パッド＋遊離砥粒（スラリー）"],["加工速度","**高い（速い）**（大量除去向き）","**中程度**（切削より遅く研磨より速い）","**低い（極めて遅い）**（nm単位除去）"],["表面粗さ $R_a / R_{\\max}$","一般：$R_a\\,0.8\\sim 12.5\\,\\mu\\text{m}$<br/>※鏡面切削は数 $\\text{nm}\\,R_a$","$R_a\\,0.05\\sim 1.6\\,\\mu\\text{m}$<br/>（精密研削 $0.4\\,\\mu\\text{m}$ 以下）","$R_a\\le 0.1\\,\\mu\\text{m}$〜**数 $\\text{nm}$・サブ $\\text{nm}$**<br/>（PV $0.5\\,\\text{nm}$ 級・最良）"],["主な用途・材料","一般金属・樹脂（Al等は鏡面切削で光学部品）","焼入れ鋼・超硬・セラミックス等高硬度材","ガラスレンズ・Siウエハ・光学ミラー最終鏡面"]]}}]},{id:"unit-semiconductor-device",chapter:"CHAPTER 04 · 第10回〜第11回（半導体歴史・MOSFET・スケーリング則）",category:"explanation",title:"半導体の歴史・ITRS・MOSFET動作式・CMOS動作速度とスケーリング則",summary:"トランジスタ・IC発明の歴史、ムーアの法則、MOSFETのドレイン電流・チャネル変調効果・オン抵抗と利得係数、CMOS遅延時定数とデナードのスケーリング則を整理。",blocks:[{heading:"1. 半導体の歴史・ムーアの法則・ITRSロードマップ（第10回）",body:"・**1946年**：世界初の真空管式電子計算機 **ENIAC**（ペンシルバニア大）。<br/>・**1947年**：ベル研のショックレー、バーディーン、ブラッテンが**点接触型トランジスタ**発明（1956年ノーベル物理学賞）。<br/>・**1959年**：TI の **ジャック・キルビー** が集積回路特許（Ge・ワイヤボンディング、2000年ノーベル物理学賞）、同年フェアチャイルド社の **ロバート・ノイス** が Si の**プレーナートランジスタ**発明（後にゴードン・ムーアと Intel 設立）。<br/>・**ムーアの法則（1965年）**：「半導体の集積度は3年で4倍（約1.5〜2年で2倍）の割合で増加する」。これを産業界で体系化したのが **ITRS**（国際半導体技術ロードマップ）。"},{heading:"2. MOSFET の動作式・オン抵抗・CMOS スケーリング則（第11回）",body:"・**MOSFET電流式**：線形領域 $I_D = \\frac{1}{2}\\frac{W}{L}\\mu C_{\\text{ox}}\\{2(V_G-V_{\\text{th}})V_D - V_D^2\\}$、ピンチオフ電圧 $V_P = V_G - V_{\\text{th}}$、飽和領域 $I_{D\\max} = \\frac{1}{2}\\frac{W}{L}\\mu C_{\\text{ox}}V_P^2$（飽和領域で $V_D$ 増に伴い実効チャネル長 $L_{\\text{eff}}$ が短くなり $I_D$ が微増する現象を**チャネル変調効果**：$I_D \\approx \\frac{1}{2}\\frac{W}{L}\\mu C_{\\text{ox}}V_P^2(1 + \\lambda V_D)$）。デジタル回路ではノーマリオフの**エンハンスメント型**を主に用いる。<br/>・**オン抵抗と利得係数**：$r_{\\text{ON}} = \\frac{1}{\\beta(V_G - V_{\\text{th}})}$、利得係数 $\\beta = \\mu C_{\\text{ox}}\\frac{W}{L}$。$W$ を広げると面積が増えるため、**ゲート長 $L$ を短くして $\\beta$ を高め $r_{\\text{ON}}$ を下げる**のが重要。<br/>・**CMOS 動作速度とスケーリング則（1974年 Dennard）**：ゲート遅延の時定数は $\\tau_p = r_{p\\text{on}}C = \\frac{L^2}{\\mu_p(V_G - V_{\\text{th}})}$ と **$L^2$ に比例**する。ゆえにゲート長 $L$ の微細化（デザインルール $\\lambda$ 縮小、通常ゲート長 $2\\lambda$）により高速化・高集積化・低消費電力化を同時達成できる。",formula:"$$r_{\\text{ON}} = \\frac{1}{\\beta(V_G - V_{\\text{th}})}, \\quad \\beta = \\mu C_{\\text{ox}}\\frac{W}{L}, \\quad \\tau_p = \\frac{L^2}{\\mu_p(V_G - V_{\\text{th}})}$$"}]},{id:"unit-semiconductor-process",chapter:"CHAPTER 05 · 第12回（半導体前工程・露光・解像度式・光源変遷）",category:"supplement",defaultOpen:!0,title:"◎ 半導体製造プロセス（前工程）・露光（ポジ/ネガ）・解像度式と光源変遷",summary:"前工程5工程（洗浄・成膜・リソグラフィ・エッチング・不純物注入）と後工程、露光装置変遷、ネガ/ポジ型レジスト、解像度 R と焦点深度 DOF の式、光源短波長化の歴史を完全整理。",blocks:[{heading:"1. 半導体製造プロセス：前工程（ウエハプロセス）と後工程（第12回 / レポート2 問1 / 2024 問6）",body:"**前工程**では、①**洗浄**（$1\\,\\mu\\text{m}$ 以下のごみ・金属・油脂を各工程ごとに除去し歩留まり向上）→ ②**成膜**（**熱酸化**：良質な $\\text{SiO}_2$ 絶縁膜、**スパッタ**：Al等の金属配線膜、**CVD**：$\\text{SiH}_4$ 等からポリSiゲート電極膜）→ ③**露光（リソグラフィ）**（レジスト塗布・露光・現像。全工程の **$1/2\\sim 2/3$** を占めデザインルールを決める最重要工程）→ ④**エッチング**（レジストをマスクに不要膜除去）→ ⑤**不純物注入**（B, P等を**イオン注入**または熱拡散で導入し p/n 領域形成）を数十回繰り返して多層配線構造を作る。<br/>その後、**後工程**（ダイシング → マウント → ボンディング → 封止 → 仕上げ → 検査）でチップをパッケージングして完成する。"},{heading:"2. 露光方式・レジスト・解像度 R と焦点深度 DOF・光源変遷（第12回 / レポート2 問2・3）",body:"・**露光装置の変遷**：コンタクトアライナー（安価・MEMS向きだがマスク汚れが欠点）→ ミラープロジェクション（液晶テレビ用・解像度が課題）→ **縮小投影露光（ステッパ・スキャナ）**（LSI量産主流）。<br/>・**解像度と焦点深度**：$R = k_1\\frac{\\lambda}{NA}$、$NA = n\\sin\\theta$、$DOF = k_2\\frac{\\lambda}{(NA)^2}$。$NA$ を大きくすると $R$ は良くなるが $DOF$ が $(NA)^2$ に反比例して急減するため、**短波長化（$\\lambda$ 低減）**が不可欠。<br/>・**光源波長の変遷**：水銀ランプ **g線（$436\\,\\text{nm}$）→ i線（$365\\,\\text{nm}$）** → エキシマレーザ **KrF（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）** → 純水（$n\\approx 1.44$）で $NA \\gt 1$ を実現する **ArF液浸露光**（$10\\,\\text{nm}$ 世代まで対応）→ 極端紫外光 **EUV（$13.5\\,\\text{nm}$）**。",table:{headers:["露光光源","波長 $\\lambda$ [nm]","光源種別・特徴"],rows:[["g線","$436$","高圧水銀ランプ（1980年代・$\\mu\\text{m}$ 世代）"],["**i線**","$365$","高圧水銀ランプ（$0.5\\sim 0.35\\,\\mu\\text{m}$ 世代）"],["**KrF**","$248$","深紫外エキシマレーザ（$250\\sim 130\\,\\text{nm}$ 世代）"],["**ArF** / ArF液浸","$193$","深紫外エキシマレーザ＋純水液浸（$n\\approx 1.44$ で $NA\\gt 1$、$10\\,\\text{nm}$ 世代まで）"],["EUV","$13.5$","極端紫外光・反射光学系（最先端ノード）"]]}}]},{id:"unit-dry-etching",chapter:"CHAPTER 06 · 第13回（ドライエッチングと平行平板型 RIE）",category:"supplement",title:"◎ ドライエッチングの概要・平行平板型 RIE・等方性と異方性",summary:"プラズマ発生・カソードシースと負の自己バイアス、気相中の平均自由工程とガス圧力、異方性ファクター、等方性 vs 異方性エッチングの2大メカニズム（イオン直進性＋側壁保護膜）を整理。",blocks:[{heading:"1. プラズマ発生・平均自由工程と平行平板型 RIE（第13回 / レポート2 問4）",body:"減圧チャンバ内に反応性ガスを導入し、ウエハを載せた**カソード（陰極）**側へ高周波（**RF $13.56\\,\\text{MHz}$**）を印加する（カソードカップル型）。電子とイオンの移動度差によりカソード近傍の**シース**に大きな**負の自己バイアス電位（$V_{\\text{DC}}$）**が発生し、プラズマ中の正**イオン**がウエハへ垂直に強く加速される。<br/>・**平均自由工程**：粒子が他の粒子と衝突してから次の衝突までに飛行する距離で、**ガス圧力に反比例**する。減圧にすることで平均自由工程を長くし、イオンが衝突散乱せず基板へ垂直入射できるようにする。"},{heading:"2. 等方性 vs 異方性エッチングと2大メカニズム（第13回 / レポート2 問4）",body:"横方向エッチレート $R_l$、縦方向エッチレート $R_v$ に対し、**異方性ファクター $A_f = 1 - \\dfrac{R_l}{R_v}$** を定義する。<br/>・**等方性エッチング（$A_f \\approx 0$）**：化学反応のみで全方向に等しく削れ、レジストマスク下へ回り込む**サイドエッチ**が生じる。<br/>・**異方性エッチング（$A_f \\approx 1$）**：**RIE** によりマスク通りの垂直断面を得る。実現の**2大メカニズム**は、①**イオンの直進性**（垂直加速イオンが底面の反応・生成物脱離を選択的に促進）、②**側壁保護膜**（プラズマ中の堆積物が側壁を覆い横方向エッチングを抑制）である（※微細・深掘りには $\\text{SiO}_2$ や窒化膜の**ハードマスク**も用いる）。",formula:"$$A_f = 1 - \\frac{R_l}{R_v} \\quad (\\text{等方性：}A_f \\approx 0,\\; \\text{異方性：}A_f \\approx 1)$$"}]}],exercises:[{id:"report-1",set:"★ レポート課題1 全7問（問0〜問6）完全解答【テスト最頻出】",items:[{no:"レポート1 問0",badge:"幾何学的導出・直線切れ刃の(3.3)式",question:"直線切れ刃工具（刃先角 $\\varepsilon$、作用前切れ刃角 $\\theta$、1回転あたり送り量 $f$）の形状が理想的に加工面へ転写されるとき、理論仕上げ面粗さ $H$ の式 $H = \\dfrac{f}{\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}}$（(3.3)式）を導出せよ。",hint:"隣り合う2つの加工面山頂 $A, B$（$AB=f$）と谷底 $C$ で構成される三角形 $\\triangle ABC$ を考え、$C$ から $AB$ へ垂線 $CD=H$ を下ろして2つの直角三角形に分割する。",solution:"谷底 $C$ における水平基準線（平角 $\\pi$）に対する角度の和より、前切れ刃と水平線のなす角が $\\theta$、刃先角が $\\varepsilon$ なので、横切れ刃と水平線のなす角は $\\pi - \\varepsilon - \\theta$。平行移動により $\\triangle ABC$ の底角は $\\angle CAB = \\theta$、$\\angle CBA = \\pi - \\varepsilon - \\theta$。<br/>$C$ から $AB$ へ下ろした垂線 $CD = H$ により分けられた直角三角形 $\\triangle ADC, \\triangle BDC$ より、$$AD = H\\cot\\theta, \\qquad DB = H\\cot(\\pi - \\varepsilon - \\theta)$$ $AB = AD + DB = f$ に代入すると $f = H\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}$ となるため、$$H = \\mathbf{\\frac{f}{\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}}}$$（※$\\pi - \\varepsilon - \\theta \\gt \\pi/2$ で足 $D$ が $B$ の外に出る鈍角三角形でも $\\cot(\\pi-x)=-\\cot x$ より同式が成立）。"},{no:"レポート1 問1",badge:"2024 問1・2025 問1 に2年連続出題",question:"工作機械の母性の原理について説明せよ。また、創成加工の方が成形加工より精度が高い加工が行えることを図を用いて説明せよ。（創成加工, 成形加工, バイト, 総型バイト, 機械精度）",hint:"母性の原理の定義＋①切削抵抗・たわみ・振動・熱変形の違い、②工具製作誤差の転写の違い、の2本柱で記述する。",solution:"上掲「論述ドリル ①」の模式図および模範解答と完全同一。**母性の原理**＝部品精度は母なる工作機械の**機械精度**で決まる原理。**創成加工**（単刃**バイト**・点接触）は**成形加工**（**総型バイト**・広幅接触）より切削抵抗・振動・熱変形と工具誤差の転写が小さいため高精度になる。"},{no:"レポート1 問2",badge:"2024 問2・2025 問2 に2年連続出題",question:"表面粗さの定義について図を用いて説明せよ。（粗さ曲線、算術平均粗さ $R_a$、最大高さ $R_{\\max}$、平均線、基準長さ $L$）",hint:"絶対値折り返し平均の $R_a$ 図と、最高山頂 $R_p$＋最深谷底 $R_v$ の $R_{\\max}$（現行JIS $R_z$）図の2つを描く。",solution:"断面曲線から長波長のうねりを除いた**粗さ曲線**から**基準長さ $L$** を抜き取り、偏差二乗和最小の**平均線**を $x$ 軸、高さ変位を $f(x)$ とする。<br/>・**算術平均粗さ $R_a$**：$R_a = \\dfrac{1}{L}\\int_0^L |f(x)|\\,dx$（面全体の平均的な粗さを安定評価）。<br/>・**最大高さ $R_{\\max}$**（現行JIS $R_z$）：基準長さ内の平均線からの最高山頂高さ $R_p$ と最深谷底深さ $R_v$ の和 $R_{\\max} = R_p + R_v$（局所的な最大凹凸を評価）。"},{no:"レポート1 問3",badge:"2024 問3・2025 問3 に2年連続出題",question:"鏡面切削加工について図を用いて説明せよ。（表面粗さ、アルミニウム、鏡面切削、ダイヤモンドバイト、ピックアップレンズ）",hint:"単結晶ダイヤモンドの無粒界・鋭利刃先 → 研磨不要で数 nm Ra（高能率＋形状自由度）→ Al・ポリゴンミラー・ピックアップレンズへの応用をまとめる。",solution:"空気静圧スピンドルの超精密旋盤と、粒界がなく原子レベルで鋭利な単結晶**ダイヤモンドバイト**を用い、微小切込み・微小送りで**表面粗さ**数 $\\text{nm}\\,R_a$（数十 $\\text{nm}\\,R_{\\max}$ 未満）の鏡面を直接削り出すのが**鏡面切削**である。鉄系は炭素拡散で摩耗するため不向きだが、**アルミニウム**・無酸素銅・光学樹脂に最適で、研磨に比べ高速かつ高い形状自由度で、Al製ポリゴンミラーや光ディスク用非球面**ピックアップレンズ**（および成形金型）の加工に応用される。"},{no:"レポート1 問4",badge:"2024 問4・2025 問4 に2年連続出題",question:"砥石の自生作用について図を用いて説明せよ。（砥石、固定砥粒、固定剤（バインダ）、脱落、砥粒の摩耗）",hint:"①初期状態 → ②砥粒の摩耗（目つぶれ）→ ③抵抗増 → ④脱落 → ⑤結合剤後退・新切れ刃露出 の5段階図を描く。",solution:"**砥石**は**固定砥粒**を**固定剤（バインダ）**で保持した工具である。加工が進むと刃先が平坦化する**砥粒の摩耗**（目つぶれ）が生じ研削抵抗が増大する。抵抗が**固定剤（バインダ）**の保持力を超えると摩耗砥粒が破砕・**脱落**し、表層バインダも後退して内部から新しい鋭利な**固定砥粒**が露出する。このサイクル（自生作用）により頻繁な目直しなしに切れ味を維持できる（結合力が強すぎると目つぶれ・研削焼け、弱すぎると目こぼれを起こす）。"},{no:"レポート1 問5",badge:"2024 問5・2025 問5 に2年連続出題",question:"研磨加工について図を用いて説明せよ。また、研磨後の表面粗さについても述べよ。（研磨パッド、遊離砥粒、滞留時間制御、非球面形状、加工速度）",hint:"①研磨パッド＋遊離砥粒の凸部トップ除去（プレストンの法則）、②小径パッドの滞留時間制御による非球面創成、③研磨後の表面粗さ（数 nm〜サブ nm Ra）の3点を書く。",solution:"弾性的な**研磨パッド**と工作物の間に微細な**遊離砥粒**（スラリー）を供給して圧力 $P$・速度 $V$ を与えると、表面凸部のトップが選択的に微小除去される（プレストンの法則 $dh/dt = kPV$）。ナノ単位除去のため**加工速度**は極めて遅い。小径**研磨パッド**を用い、前加工面と目標の**非球面形状**との差（加工代）に応じて送り速度を変える**滞留時間制御**（多く削る所ほど遅く送る）により高精度な**非球面形状**を創成できる。**研磨後の表面粗さ**は全加工法中で最良の $R_a$ 数 $\\text{nm}$〜サブ $\\text{nm}$（$0.1\\sim$ 数 $\\text{nm}$、PV $0.5\\,\\text{nm}$ 級）に達する。"},{no:"レポート1 問6",badge:"2025 問2(3) の基礎知識",question:"切削加工、研削加工、および研磨加工の特徴と表面粗さについて、表にまとめよ。（切削、研削、研磨、表面粗さ、加工速度）",hint:"表面粗さは「切削 ＞ 研削 ＞ 研磨」の順に良くなり、加工速度は逆に「切削 ＞ 研削 ＞ 研磨」と遅くなるトレードオフを軸に整理する。",solution:"・**切削**：定形切れ刃。**加工速度**は最も高いが、一般の**表面粗さ**は $R_a\\,0.8\\sim 12.5\\,\\mu\\text{m}$（単結晶ダイヤモンド鏡面切削のみ数 $\\text{nm}\\,R_a$）。形状自由度が極めて高い。<br/>・**研削**：固定砥粒（砥石・自生作用）。**加工速度**は中程度、**表面粗さ**は $R_a\\,0.05\\sim 1.6\\,\\mu\\text{m}$（精密研削 $0.4\\,\\mu\\text{m}$ 以下）。高硬度材に適する。<br/>・**研磨**：研磨パッド＋遊離砥粒。**加工速度**は極めて遅いが、**表面粗さ**は $R_a$ 数 $\\text{nm}$〜サブ $\\text{nm}$ と最良で加工変質層が極小。ガラス光学部品やSiウエハの最終仕上げに用いる。"}]},{id:"report-2",set:"★ レポート課題2 全4問（半導体プロセス・露光・解像度・RIE）完全解答【テスト頻出】",items:[{no:"レポート2 問1",badge:"2024 問6 に出題・前工程5工程",question:"半導体製造プロセスの前工程（ウエハプロセス）について、プロセスフローを示し説明せよ。（洗浄、成膜、露光、エッチング、不純物注入）",hint:"①洗浄 → ②成膜 → ③露光 → ④エッチング → ⑤不純物注入 の5工程が繰り返し積層されるループ図を描く。",solution:"Siウエハ上で **①洗浄 → ②成膜 → ③露光 → ④エッチング → ⑤不純物注入** の5工程を数十回繰り返し積層してトランジスタと多層配線を形成する。<br/>・**洗浄**：$1\\,\\mu\\text{m}$ 以下の微細ごみ・金属・油脂を各工程ごとに除去し歩留まりを向上。<br/>・**成膜**：熱酸化（良質な $\\text{SiO}_2$ 絶縁膜）、スパッタ（Al等金属配線）、CVD（ポリSiゲート電極等）。<br/>・**露光**：レジストへマスクパターンを転写・現像（全工程の $1/2\\sim 2/3$ を占めデザインルールを決める最重要工程）。<br/>・**エッチング**：レジストをマスクに不要膜を選択除去。<br/>・**不純物注入**：BやP等をイオン注入（または熱拡散）で導入し p型・n型領域を形成。"},{no:"レポート2 問2",badge:"2024 問7・2025 問6 に2年連続出題",question:"露光について図を用いて説明せよ。（フォトマスク、ネガ型レジスト、ポジ型レジスト、現像、光照射）",hint:"光照射→フォトマスク→レジスト→現像の流れをネガ型（光照射部が硬化残留）とポジ型（光照射部が可溶除去）の2列図で対比する。",solution:"フォトレジストを塗布したウエハに回路パターンを描いた**フォトマスク**越しに**光照射**し、潜像を作った後、**現像**液で不要部を除去する工程。<br/>・**ネガ型レジスト**：**光照射**部が硬化して不溶となり、未露光部が**現像**で溶解除去される（遮光部と反転したパターン）。<br/>・**ポジ型レジスト**：**光照射**部が可溶化して**現像**で除去され、未露光部が残る（遮光部と同一パターン・高解像度化に有利）。"},{no:"レポート2 問3",badge:"次回新規出題最有力・レイリーの式＆光源変遷",question:"露光における解像度の式と、光源波長の変遷について図を用いて説明せよ。（開口数、波長、i線、KrF、ArF）",hint:"$R = k_1\\frac{\\lambda}{NA}$、$NA = n\\sin\\theta$、$DOF = k_2\\frac{\\lambda}{(NA)^2}$ と、投影レンズ光学系＋横軸年代・縦軸波長の階段推移図を描く。",solution:"解像度 $R$、**開口数** $NA$、焦点深度 $DOF$ は $$R = k_1\\frac{\\lambda}{NA}, \\qquad NA = n\\sin\\theta, \\qquad DOF = k_2\\frac{\\lambda}{(NA)^2}$$ で与えられる。微細化（$R$ 低減）には短**波長**化・高 $NA$ 化が有効だが、高 $NA$ 化は $DOF$ を $(NA)^2$ に反比例して急減させるため短**波長**化が不可欠となった。光源は水銀ランプの g線（$436\\,\\text{nm}$）→ **i線（$365\\,\\text{nm}$）** → 深紫外エキシマレーザ **KrF（$248\\,\\text{nm}$）** → **ArF（$193\\,\\text{nm}$）** へと短波長化し、さらに純水（$n\\approx 1.44$）による **ArF液浸露光**（$NA \\gt 1$）を経て、現在は極端紫外光 EUV（$13.5\\,\\text{nm}$）へ移行している。"},{no:"レポート2 問4",badge:"次回新規出題最有力・平行平板型 RIE",question:"ドライエッチングの概要について図を用いて説明せよ。（RIE、レジストマスク、イオン、等方性、異方性）",hint:"平行平板型 RIE 装置（RF 13.56MHz・カソード負バイアス）と、等方性（サイドエッチ）vs 異方性（直進イオン＋側壁保護膜）の断面図を描く。",solution:"減圧反応槽内で反応性ガスを RF（$13.56\\,\\text{MHz}$）でプラズマ化し、**レジストマスク**開口部の薄膜を除去する加工法。平行平板型 **RIE**（反応性イオンエッチング）ではウエハ側カソードに RF を印加してシースに負の自己バイアスを生じさせ、正**イオン**を基板へ垂直加速する（減圧により平均自由工程を長く保つ）。全方向へ進みサイドエッチが生じる**等方性**（$A_f = 1 - R_l/R_v \\approx 0$）に対し、**RIE** は ①垂直加速**イオン**の直進性による底面反応・脱離促進、②堆積物による**側壁保護膜**での横方向反応抑制、の2作用で**レジストマスク**に忠実な垂直**異方性**加工（$A_f \\approx 1$）を実現する。"}]},{id:"past-2025",set:"★ 令和7年度（2025年度）期末試験 過去問（2026.1.15・全6問）解答ポイント",items:[{no:"2025 問1",badge:"図1穴埋め＋母性の原理説明",question:"図1の左側のバイトを用いた加工方法を【①】加工、右側の総型バイトを用いた加工方法を【②】加工という。(1) ①と②を答えよ。(2) どちらが精度の高い加工ができるか、工作機械の母性の原理を用いて説明し、母性の原理の意味も述べよ。",hint:"①＝創成、②＝成形。左図（単刃バイト）と右図（総型バイト）の取り違えに注意！",solution:"(1) **① 創成（加工）、② 成形（加工）**。<br/>(2) **① 創成加工**の方が高精度。母性の原理（部品精度は母なる工作機械の機械精度で決まる）と、創成加工は点接触で抵抗・たわみ・振動が小さく工具誤差も少ない点を述べる（レポート1 問1 と同一）。"},{no:"2025 問2",badge:"図2/3 Ra・Rz 名称＆意味＋3加工の Ra 傾向",question:"(1) 図2の $R_a$、図3の $R_z$（旧JISでは $R_{\\max}$）はそれぞれ何というか記載せよ。(2) $R_a, R_z$ のそれぞれの粗さの意味を説明せよ。(3) 切削加工、研削加工、および研磨加工において $R_a$ の傾向を説明せよ。",hint:"図2には $R_a = \\frac{1}{l}\\int_0^l |f(x)|dx$、図3には $R_z = R_p + R_v$ が描かれている。",solution:"(1) **$R_a$：算術平均粗さ**、**$R_z$（旧 $R_{\\max}$）：最大高さ**。<br/>(2) $R_a$ は基準長さ内の平均線から粗さ曲線までの偏差絶対値の平均（面全体の平均的な粗さ）、$R_z$ は平均線から最高山頂までの高さ $R_p$ と最深谷底までの深さ $R_v$ の和（局所的な最大凹凸）。<br/>(3) 1刃/1砥粒あたりの除去単位が小さくなる順に **$R_a$ は「切削 ＞ 研削 ＞ 研磨」の順に小さく（滑らかに）なる**（一般切削 $\\sim\\mu\\text{m}$ 級 → 研削サブ〜$1\\,\\mu\\text{m}$ 級 → 研磨数 $\\text{nm}$〜サブ $\\text{nm}$ 級。ただし単結晶ダイヤモンド鏡面切削は例外的に数 $\\text{nm}$ 級）。"},{no:"2025 問3〜問6",badge:"図＋全キーワード必須（ポリゴンミラー・ガラス・単位除去形状追加）",question:"問3：鏡面切削加工（図＋利点・応用例：アルミニウム、鏡面切削、ダイヤモンドバイト、ピックアップレンズ、**ポリゴンミラー**）<br/>問4：砥石の自生作用（図＋利点：砥石、固定砥粒、結合剤(バインダ)、脱落、摩耗）<br/>問5：特殊研磨加工（用途・必要性：遊離砥粒、滞留時間制御、**単位除去形状**、研磨工具、表面粗さ、**ガラス**、非球面形状）<br/>問6：露光と露光の役割（フォトマスク、ネガ型レジスト、ポジ型レジスト、現像、光照射）",hint:"レポート課題1（問3〜5）とレポート課題2（問2）の解答に、2025年追加キーワード（ポリゴンミラー、単位除去形状、ガラス）と「利点・用途・必要性・役割」を漏れなく組み込む。",solution:"・**問3**：論述ドリル ③ の図・解答をそのまま記述（Al製**ポリゴンミラー**と非球面**ピックアップレンズ**を明記）。<br/>・**問4**：論述ドリル ④ の5段階図・解答をそのまま記述（利点＝目直し不要で切れ味維持）。<br/>・**問5**：論述ドリル ⑤ の図・解答をそのまま記述（**単位除去形状**＋**滞留時間制御**、用途＝**ガラス**製非球面レンズ等、必要性＝硬脆材割れ防止・変質層除去・光散乱低減）。<br/>・**問6**：論述ドリル ⑥ の図・解答をそのまま記述（役割＝次工程の保護マスク形成・デザインルール決定）。"}]},{id:"past-2024",set:"★ 令和6年度（2024年度）期末試験 過去問（2025.1.23・全7問）差分チェック",items:[{no:"2024 問2（重要差分）",badge:"円弧状ノーズの理論粗さ f²/(8R) 導出",question:"表面粗さの定義を2種類説明しなさい。また、切削加工における表面粗さについて、切削加工後の形状を用いて説明し、最大高さで表しなさい。（表面粗さ、算術平均粗さ $R_a$、最大高さ $R_{\\max}$、送り量 $f$、工具先端半径 $R$（円弧状ノーズの場合））",hint:"2025年には出なかったが2024年に出題された「円弧刃先 $R_{\\max} \\approx f^2/(8R)$」の図と三平方の定理による導出。",solution:"2種類の定義（$R_a, R_{\\max}$）に加え、円弧状ノーズ（半径 $R$）の工具を1回転あたり**送り量 $f$** で送ると加工面に周期 $f$ の円弧溝（カスパ）が連続転写される図を描く。三平方の定理 $R^2 = (R - R_{\\max})^2 + (f/2)^2$ を展開し、$R \\gg R_{\\max}$ として $R_{\\max}^2 \\approx 0$ を無視すると、$$2R R_{\\max} \\approx \\frac{f^2}{4} \\implies R_{\\max} \\approx \\mathbf{\\frac{f^2}{8R}}$$"},{no:"2024 問1・3〜7",badge:"レポート1（問1・3〜5）＆ レポート2（問1・2）と完全一致",question:"問1：母性の原理・創成 vs 成形 ／ 問3：鏡面切削 ／ 問4：砥石の自生作用 ／ 問5：特殊研磨加工（単位除去形状あり） ／ **問6：半導体プロセスの流れ（フローチャート：洗浄・成膜・リソグラフィ・エッチング・不純物注入）** ／ 問7：露光と役割",hint:"2024年問6は「リソグラフィ」表記（レポート2問1の「露光」と同義）。全問で図と括弧内キーワード全使用が必須。",solution:"問1・3・4・5・7 は 2025年度および論述ドリル ①・③・④・⑤・⑥ と共通。問6（半導体プロセスフロー）はレポート2 問1 と同一で、**洗浄 → 成膜 → リソグラフィ → エッチング → 不純物注入** の繰り返しループ図を描き各工程の役割を簡潔に記述する。"}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL — REPORTS 1 & 2 × PAST EXAMS",heading:"精密加工法 理解度チェック 4択問題（全20問）",lead:"レポート課題1・2および2024・2025年度過去問の頻出ポイントと講義1〜13回の重要事項から厳選した20問です。直前チェックに活用してください。",items:[{id:"pm-q01",no:"Q01",category:"machining-basics",categoryLabel:"母性の原理・切削・鏡面切削",lecture:"レポート1 問1 / 過去問問1",tag:"2年連続必出",question:"工作機械の母性の原理および**創成加工**・**成形加工**に関する記述として**正しいもの**はどれか。",options:["単刃バイトの微小な点接触と精密な送り軌跡による**創成加工**の方が、広幅接触の総型バイトによる**成形加工**より切削抵抗・たわみが小さく高精度な加工ができる。","総型バイトを用いる**成形加工**の方が、接触面積が広いため振動が生じにくく母性の原理を超えた精度が得られる。","工作機械の母性の原理とは、工具の硬さが工作物の硬さを超えていれば任意の加工精度が得られるという原理である。","創成加工では目的形状の反転輪郭をもつ総型バイトを1方向に押し当てて輪郭を一括転写する。"],answer:0,explanation:"母性の原理＝「部品精度は工作機械の機械精度で決まる」。単刃バイトの点接触で削る**創成加工**の方が、抵抗・振動・熱変形や工具製作誤差の転写が少なく高精度です。"},{id:"pm-q02",no:"Q02",category:"machining-basics",categoryLabel:"母性の原理・切削・鏡面切削",lecture:"レポート1 問2 / 過去問問2",tag:"2年連続必出",question:"表面粗さの定義である**算術平均粗さ $R_a$** と**最大高さ $R_z$（旧JIS $R_{\\max}$）**の説明として**正しいもの**はどれか。",options:["$R_a$ は基準長さ内の最高山頂から最深谷底までの距離であり、突発的な1か所の傷に大きく影響される。","$R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx$ は平均線からの偏差絶対値の平均であり、$R_z = R_p + R_v$ は基準長さ内の最高山頂高さと最深谷底深さの和である。","粗さ曲線は断面曲線から短波長の微細凹凸を除去して長波長のうねり成分だけを残した曲線である。","$R_z$ は常に $R_a$ より小さい値をとる。"],answer:1,explanation:"粗さ曲線は断面曲線から「長波長のうねり」を除いた曲線です。$R_a$ は絶対値平均（安定評価）、$R_z = R_p + R_v$ は山頂と谷底の最大高低差（$R_z \\ge R_a$）です。"},{id:"pm-q03",no:"Q03",category:"machining-basics",categoryLabel:"母性の原理・切削・鏡面切削",lecture:"レポート1 問0 / 2024 問2",tag:"理論粗さ式",question:"円弧切れ刃工具（ノーズ半径 $R$、送り量 $f$）および直線切れ刃工具（刃先角 $\\varepsilon$、前切れ刃角 $\\theta$）の理論仕上げ面粗さの正しい組み合わせはどれか。",options:["円弧：$R_{\\max} \\approx \\dfrac{f}{8R}$ ／ 直線：$H = \\dfrac{f}{\\tan\\theta + \\tan(\\pi - \\varepsilon - \\theta)}$","円弧：$R_{\\max} \\approx \\dfrac{8R}{f^2}$ ／ 直線：$H = f\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}$","円弧：$R_{\\max} \\approx \\dfrac{f^2}{8R}$ ／ 直線：$H = \\dfrac{f}{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)}$","円弧：$R_{\\max} \\approx \\dfrac{f^2}{4R}$ ／ 直線：$H = \\dfrac{f}{\\sin\\theta + \\sin(\\pi - \\varepsilon - \\theta)}$"],answer:2,explanation:"円弧刃先は $R^2 = (R-R_{\\max})^2 + (f/2)^2 \\implies R_{\\max} \\approx \\frac{f^2}{8R}$、直線刃先は $f = H\\cot\\theta + H\\cot(\\pi-\\varepsilon-\\theta)$ より (3.3) 式となります。"},{id:"pm-q04",no:"Q04",category:"machining-basics",categoryLabel:"母性の原理・切削・鏡面切削",lecture:"第4回・第5回",tag:"切削機構",question:"金属切削における**せん断角 $\\phi$・せん断ひずみ $\\gamma = \\cot\\phi + \\tan(\\phi - \\alpha)$** に関する記述として**正しいもの**はどれか。",options:["せん断角 $\\phi$ が小さいほどせん断ひずみ $\\gamma$ が小さくなり、切れ味が良くなる。","低速度・重切削の方が高速度・軽切削よりもせん断角 $\\phi$ が大きくなる。","構成刃先が生成・脱落を繰り返すと、仕上げ面粗さは自動的に鏡面へ改善される。","せん断角 $\\phi$（およびすくい角 $\\alpha$）が大きいほどせん断ひずみ $\\gamma$ が小さくなり、切削仕事が減って切れ味が良くなる。"],answer:3,explanation:"講義4回目スライドの通り、$\\phi$ が大きいほど $\\gamma$ が小さくなり切れ味が向上します（高速度・軽切削ほど $\\phi$ は大きい）。また構成刃先は面粗さを悪化させます。"},{id:"pm-q05",no:"Q05",category:"machining-basics",categoryLabel:"母性の原理・切削・鏡面切削",lecture:"レポート1 問3 / 過去問問3",tag:"2年連続必出",question:"単結晶ダイヤモンドバイトを用いた**鏡面切削加工**について、鉄系材料の加工に不向きな理由および代表的な応用例の正しい組はどれか。",options:["鉄系はダイヤモンドの炭素が鉄へ拡散して工具摩耗が激しいため不向き。応用例は Al製ポリゴンミラーや非球面ピックアップレンズ。","鉄系はダイヤモンドより硬く刃先が欠けるため不向き。応用例は焼入れ鋼ギアの荒削り。","鉄系は熱伝導率が低すぎるため不向き。応用例はシリコンウエハの最終CMP。","鉄系は非磁性体であり空気静圧スピンドルで把持できないため不向き。応用例はガラス製望遠鏡主鏡。"],answer:0,explanation:"鉄と炭素は親和性が高く炭素鋼を作るため、ダイヤモンドの炭素が鉄へ熱化学的に拡散して激しく摩耗します。軟質非鉄金属（Al, 無酸素銅）や樹脂の鏡面加工に最適です。"},{id:"pm-q06",no:"Q06",category:"abrasive-polishing",categoryLabel:"研削・自生作用・研磨",lecture:"レポート1 問4 / 過去問問4",tag:"2年連続必出",question:"研削砥石の**自生作用**の正しい進行順序と、結合剤（バインダ）の保持力が強すぎる場合に生じる現象はどれか。",options:["砥粒脱落 → 砥粒摩耗 → 抵抗減少 → 新刃出現 ／ 保持力が強すぎると目こぼれが生じる","初期鋭利 → 砥粒の摩耗（目つぶれ）→ 研削抵抗増 → 摩耗砥粒の脱落 → 新しい鋭利な切れ刃露出 ／ 保持力が強すぎると目つぶれ・研削焼けが生じる","初期鋭利 → 結合剤先行脱落 → 砥粒摩耗 → 抵抗増 ／ 保持力が強すぎると加工速度が無限に上がる","遊離砥粒の供給 → 凸部トップ除去 → 砥粒摩耗 → 新刃出現 ／ 保持力は自生作用に関係しない"],answer:1,explanation:"摩耗した砥粒が適度に脱落して新切れ刃が出るのが自生作用です。結合力が強すぎると摩耗砥粒が脱落できず目つぶれ・研削焼け、弱すぎると早期脱落（目こぼれ）が起きます。"},{id:"pm-q07",no:"Q07",category:"abrasive-polishing",categoryLabel:"研削・自生作用・研磨",lecture:"第7回・第8回・板書",tag:"砥粒加工",question:"砥粒加工における**固定砥粒**（研削）と**遊離砥粒**（研磨・ラッピング）の比較として**正しいもの**はどれか。",options:["遊離砥粒はバインダで強固に固定されているため研削加工に用いられ、加工速度が高い。","固定砥粒はスラリー中に浮遊させて用いるため、研磨後の表面粗さがサブ nm になる。","固定砥粒（砥石）を用いる研削は加工速度が高い一方、遊離砥粒を用いる研磨は加工速度が遅いものの表面粗さ $R_a, R_{\\max}$ が最も小さくなる。","固定砥粒・遊離砥粒ともに加工速度と表面粗さに違いはない。"],answer:2,explanation:"板書ノートの通り、固定砥粒＝研削（加工速度が高い）、遊離砥粒＝研磨・ラッピング（スラリー使用、加工速度は遅いが表面粗さが最良）と明確に区別します。"},{id:"pm-q08",no:"Q08",category:"abrasive-polishing",categoryLabel:"研削・自生作用・研磨",lecture:"第8回・第9回 / レポート1 問5",tag:"プレストンの法則",question:"研磨加工の基本原理である**プレストンの法則**によると、研磨の加工量（除去深さ）は何に比例するか。",options:["加工圧力 $P$ の2乗のみに比例し、運動速度 $V$ には依存しない","光の波長の4乗に反比例する","送り量 $f$ の2乗に比例し、ノーズ半径 $R$ に反比例する","加工圧力 $P$、相対運動速度 $V$、および加工時間 $t$ に比例する（$dh/dt = kPV$）"],answer:3,explanation:"プレストンの法則は $dh/dt = kPV$（総除去量 $\\propto P \\cdot V \\cdot t$）です。滞留時間制御は、この「時間に比例する」性質を使って各点の送り速度で除去量を制御します。"},{id:"pm-q09",no:"Q09",category:"abrasive-polishing",categoryLabel:"研削・自生作用・研磨",lecture:"レポート1 問5 / 過去問問5",tag:"2年連続必出",question:"小径研磨工具を用いた**特殊研磨加工（滞留時間制御）**によってガラスの**非球面形状**を創成する際、前加工面より**多く削りたい箇所**では工具をどう制御するか。",options:["工具の送り速度を遅くしてその箇所での滞留時間を長くする（単位除去形状と滞留時間の畳み込みから算出）。","工具の送り速度を速くして摩擦熱による溶融を促進する。","研磨パッドを外して単結晶ダイヤモンドバイトへ交換して切削する。","大径定盤を全面に押し当てて一括で球面転写する。"],answer:0,explanation:"プレストンの法則より除去量は滞留時間に比例するため、加工代 $Z_2 - Z_1$ が大きい箇所ほど送り速度を遅く（滞留時間を長く）制御します。"},{id:"pm-q10",no:"Q10",category:"abrasive-polishing",categoryLabel:"研削・自生作用・研磨",lecture:"第9回・レポート1 問6",tag:"表面粗さ・3加工",question:"光学素子でナノオーダの表面粗さが重要な理由（レイリー散乱）および、一般の切削・研削・研磨の比較として**正しいもの**はどれか。",options:["レイリー散乱は波長の2乗に比例し、一般の表面粗さ $R_a$ は「研磨 ＞ 研削 ＞ 切削」の順に大きい。","レイリー散乱は波長の4乗に反比例し、一般の表面粗さ $R_a$ および加工速度はいずれも「切削 ＞ 研削 ＞ 研磨」の傾向を示す。","研磨は最も加工速度が速く、切削は最も加工速度が遅い。","研削加工は遊離砥粒を用いるため、研磨加工より表面粗さ $R_a$ が小さくなる。"],answer:1,explanation:"レイリー散乱は $\\propto \\lambda^{-4}$（短波長ほど散乱が激しい）。また3加工法は $R_a$ も加工速度も「切削 ＞ 研削 ＞ 研磨」の順（滑らかさと能率のトレードオフ）です。"},{id:"pm-q11",no:"Q11",category:"semiconductor-device",categoryLabel:"半導体基礎・前工程",lecture:"第10回",tag:"半導体歴史",question:"半導体の歴史および**ムーアの法則**に関する記述として**正しいもの**はどれか。",options:["1959年にショックレーが世界初の真空管式電子計算機 ENIAC を開発した。","ゴードン・ムーアは「半導体の集積度は10年で2倍になる」と予言した。","1959年にジャック・キルビーが集積回路特許を出願し、同年ロバート・ノイスが Si のプレーナートランジスタを発明した。ムーアの法則（1965年）は「集積度は3年で4倍」と述べた。","ITRS とは機械切削工具の国際標準規格のことである。"],answer:2,explanation:"講義10回目スライドの通り：1946年 ENIAC、1947年点接触型トランジスタ（ショックレーら）、1959年キルビー（IC）・ノイス（プレーナーSi）、1965年ムーアの法則（3年で4倍）。"},{id:"pm-q12",no:"Q12",category:"semiconductor-device",categoryLabel:"半導体基礎・前工程",lecture:"第11回",tag:"MOSFET・スケーリング",question:"CMOS 論理ゲートの動作速度（時定数 $\\tau_p = r_{p\\text{on}}C = \\frac{L^2}{\\mu_p(V_G - V_{\\text{th}})}$）および**スケーリング則**に関する記述として**正しいもの**はどれか。",options:["ゲート長 $L$ を長くするほど利得係数 $\\beta$ が大きくなり高速動作する。","オン抵抗 $r_{\\text{ON}}$ が大きいほど大電流が流せてスイッチングが高速になる。","デジタル集積回路ではノーマリオンのデプレッション型 MOSFET が主に用いられる。","時定数 $\\tau_p$ はゲート長 $L$ の2乗に比例するため、ゲート長 $L$ を微細化することで高速化と高集積化を同時に達成できる（デナードのスケーリング則）。"],answer:3,explanation:"$\\beta = \\mu C_{\\text{ox}}(W/L)$、$r_{\\text{ON}} = 1/(\\beta(V_G-V_{\\text{th}}))$、$\\tau_p \\propto L^2$。$L$ を短くすることが高速・高集積の鍵であり、デジタル回路ではエンハンスメント型を用います。"},{id:"pm-q13",no:"Q13",category:"semiconductor-device",categoryLabel:"半導体基礎・前工程",lecture:"レポート2 問1 / 2024 問6",tag:"頻出・前工程",question:"半導体製造プロセスの**前工程（ウエハプロセス）**を構成する5つの基本工程の正しい組み合わせはどれか。",options:["洗浄、成膜、露光（リソグラフィ）、エッチング、不純物注入","ダイシング、マウント、ボンディング、封止、検査","切削、研削、ラッピング、ポリッシング、検査","熱酸化、ダイシング、封止、露光、洗浄"],answer:0,explanation:"ダイシング・マウント・ボンディング・封止・検査は**後工程**です。前工程は「洗浄・成膜・露光（リソグラフィ）・エッチング・不純物注入」の5工程の繰り返しです。"},{id:"pm-q14",no:"Q14",category:"semiconductor-device",categoryLabel:"半導体基礎・前工程",lecture:"第12回 / レポート2 問1",tag:"成膜・不純物注入",question:"前工程における**成膜**および**不純物注入**の手法と用途の対応として**正しいもの**はどれか。",options:["スパッタ法は Si 表面を高温酸素で酸化させて絶縁膜 $\\text{SiO}_2$ を形成する手法である。","熱酸化法は良質な $\\text{SiO}_2$ 絶縁膜、スパッタ法は Al 等の金属配線膜、CVD 法は $\\text{SiH}_4$ 等からポリSi ゲート電極膜を形成し、イオン注入法はマスク通りに B・P 等を導入する。","CVD 法は Ar イオンを Al ターゲットに物理衝突させて金属膜を飛ばす手法である。","イオン注入法はウエハ上の微細なごみ・油脂を洗い流す洗浄手法である。"],answer:1,explanation:"熱酸化＝$\\text{SiO}_2$ 絶縁膜、スパッタ＝物理的衝突による金属配線膜、CVD（化学気相成長）＝ガス反応によるポリSi膜等、イオン注入＝マスク通りの p/n 不純物導入です。"},{id:"pm-q15",no:"Q15",category:"semiconductor-device",categoryLabel:"半導体基礎・前工程",lecture:"第12回 / 過去問問6・7",tag:"露光の重要性",question:"半導体前工程において**露光（リソグラフィ）工程**が最も重要とされる理由として講義資料に明記されているものはどれか。",options:["ウエハをチップごとに切り分ける最終工程だから","Si ウエハ表面に酸化膜を成長させる唯一の工程だから","全工程の $1/2\\sim 2/3$ を占め、最小加工寸法（デザインルール）すなわち LSI の性能を決める工程だから","金属配線のボンディング強度を決める工程だから"],answer:2,explanation:"講義12回目スライドの強調ポイント：「リソ工程が $1/2$ から $2/3$ の工程を占める。またデザインルールを決めるので LSI の性能を決める一番重要な工程」。"},{id:"pm-q16",no:"Q16",category:"litho-etch",categoryLabel:"露光・解像度・RIE",lecture:"レポート2 問2 / 過去問問6・7",tag:"2年連続必出",question:"露光に用いる**ネガ型レジスト**と**ポジ型レジスト**の現像後の振る舞いとして**正しいもの**はどれか。",options:["ネガ型は光照射部が可溶化して除去され、ポジ型は光照射部が硬化して残る。","ネガ型・ポジ型ともに光照射部が現像で溶解除去される。","ポジ型はフォトマスクの遮光部と反転したパターンが残り、ネガ型は同一パターンが残る。","ネガ型は光照射部が硬化して残り未露光部が現像で溶解する（反転パターン）一方、ポジ型は光照射部が可溶化して除去されマスクと同一パターンが残る。"],answer:3,explanation:"2024 問7・2025 問6 で2年連続出題の超頻出知識。ポジ型は遮光部と同一パターンが残り、高解像度化に有利です。"},{id:"pm-q17",no:"Q17",category:"litho-etch",categoryLabel:"露光・解像度・RIE",lecture:"レポート2 問3 / 第12回",tag:"解像度・DOF",question:"縮小投影露光における解像度 $R = k_1\\frac{\\lambda}{NA}$ および焦点深度 $DOF = k_2\\frac{\\lambda}{(NA)^2}$ に関する記述として**正しいもの**はどれか。",options:["開口数 $NA$ を大きくすると解像度 $R$ は向上（小さく）するが、焦点深度 $DOF$ は $(NA)^2$ に反比例して急激に浅くなるため、短波長化が不可欠となる。","開口数 $NA$ を大きくすると解像度 $R$ も焦点深度 $DOF$ も両方大きく改善する。","波長 $\\lambda$ を長くするほど解像度 $R$ は小さくなり微細化に有利である。","液浸露光ではレンズとウエハの間を真空（$n=1$）にすることで $NA$ を下げている。"],answer:0,explanation:"$NA = n\\sin\\theta$ を上げると $DOF \\propto \\lambda/(NA)^2$ が急減するため短波長化が必須。また ArF 液浸露光は純水（$n\\approx 1.44$）で $NA \\gt 1$ を実現します。"},{id:"pm-q18",no:"Q18",category:"litho-etch",categoryLabel:"露光・解像度・RIE",lecture:"レポート2 問3 / 第12回",tag:"光源波長変遷",question:"半導体露光装置の光源波長の変遷を**長波長から短波長へ**正しく並べたものはどれか。",options:["i線（$365\\,\\text{nm}$）→ g線（$436\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ KrF（$248\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）","g線（$436\\,\\text{nm}$）→ i線（$365\\,\\text{nm}$）→ KrF（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）","KrF（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ i線（$365\\,\\text{nm}$）→ g線（$436\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）","g線（$436\\,\\text{nm}$）→ KrF（$365\\,\\text{nm}$）→ i線（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）"],answer:1,explanation:"水銀ランプの g線（436）→ i線（365）から、エキシマレーザの KrF（248）→ ArF（193・＋液浸）→ 極端紫外光 EUV（13.5 nm）へと短波長化してきました。"},{id:"pm-q19",no:"Q19",category:"litho-etch",categoryLabel:"露光・解像度・RIE",lecture:"レポート2 問4 / 第13回",tag:"RIE装置原理",question:"平行平板型 **RIE（反応性イオンエッチング）** 装置において、減圧下でカソード側に高周波（RF $13.56\\,\\text{MHz}$）を印加する目的として**正しいもの**はどれか。",options:["ガス圧力を高くして平均自由工程を短くし、イオンを全方向へランダム衝突させるため。","カソードを正電位にして正イオンをウエハから遠ざけるため。","カソードシースに大きな負の自己バイアスを生じさせて正イオンをウエハへ垂直加速するとともに、減圧で平均自由工程を長く保ち衝突散乱を抑えるため。","レジストマスクを熱で溶融させて等方性エッチングを起こすため。"],answer:2,explanation:"平均自由工程はガス圧力に反比例するため減圧が必須。またカソードカップル RF 印加により負の自己バイアス $V_{\\text{DC}}$ が生じ、正イオンが垂直加速されます。"},{id:"pm-q20",no:"Q20",category:"litho-etch",categoryLabel:"露光・解像度・RIE",lecture:"レポート2 問4 / 第13回",tag:"異方性メカニズム",question:"ドライエッチング（RIE）において、サイドエッチを抑えてレジストマスク通りに垂直加工する**異方性エッチング**（$A_f = 1 - R_l/R_v \\approx 1$）を実現する2大メカニズムはどれか。",options:["液体薬液の撹拌と超音波振動","砥石の自生作用とプレストンの法則","高温炉での熱酸化とワイヤボンディング","①垂直加速されたイオンの直進性（底面反応・生成物脱離の促進）と、②堆積物等による側壁保護膜（横方向反応の抑制）"],answer:3,explanation:"講義13回目スライド＆レポート2 問4 の核心：「異方性のメカニズム＝①イオンの直進性、②側壁保護膜」。この2作用で $R_l \\ll R_v$（$A_f \\approx 1$）を達成します。"}]}},bp={notice:"更新された「コンピュータシステム1授業資料.pdf」（第1回〜第14回・全444スライド）をもとに構成しています。期末試験に向け、講義固有の定義・計算式・比較表と、全単元から作成したインタラクティブ4択問題（全32問）で理解度を確認できます（例題集は後日追加予定）。",examFocusTocLabel:"◎ 試験重点 6大テーマ",examFocusKicker:"EXAM PRIORITY — COMPLETE 14 LECTURES",examFocusHeading:"◎ 期末試験 最頻出6大ポイント",unitsTocLabel:"単元別・講義解説（全14回）",unitsKicker:"LECTURE SLIDES #01 – #14 (444 PAGES)",unitsHeading:"単元別・授業資料 詳細解説",quizTocLabel:"4択問題演習（全32問）",examHighlights:[{tag:"重点 1（第1〜3回）",title:"2の補数・IEEE 754浮動小数点・6つの数値誤差",targetAnchor:"#unit-data-rep",summary:"8bit 2の補数表現の範囲（$-128 \\sim +127$）と同符号オーバーフロー則、IEEE 754 単精度/倍精度（非正規化数 $2^{-126}$・$\\pm\\infty$・NaN）、情報落ちと桁落ちの厳密な区別を整理。",keyFormula:"$$(-1)^s \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}), \\quad B = 2^n - A$$"},{tag:"重点 2（第4〜5回）",title:"ExOR加減算回路・FFとSRAM/DRAM・3ポートレジスタ",targetAnchor:"#unit-logic-memory",summary:"半加算器2個＋ORによる全加算器、$S/\\overline{A}$ 信号とExORによる加減算器、エッジトリガJK/D-FF、ROM分類、SRAM/DRAMと3ポートレジスタファイルの違いを押さえる。",keyFormula:"$$X - Y = X + \\overline{Y} + 1 \\quad (S/\\overline{A} = 1,\\; C_{\\text{in}} = 1)$$"},{tag:"重点 3（第6〜8回）",title:"R/I/A型フォーマット・エンディアン・本講義のスタック",targetAnchor:"#unit-isa",summary:"R型・I型・本講義のA型フォーマットのビット幅計算、算術/論理右シフト（`sra`/`srl`）、ビッグ/リトルエンディアン、本講義固有のスタック操作（Pushで`+4`、Popで`-4`）、RISC/CISC比較。",keyFormula:"$$\\text{op}=\\log_2(\\text{命令数}), \\quad \\text{reg}=\\log_2(\\text{レジスタ数})$$"},{tag:"重点 4（第9回）",title:"4段パイプライン（F・D・E・W）とハザード・2bit分岐予測",targetAnchor:"#unit-pipeline",summary:"本講義特有の4ステージ構成とスループット向上（$N$倍）、連続データ依存（16クロック）とフォワーディングのDステージ例外（`add → lw`）、2ビット飽和カウンタBHT（`01`→T1回で即`10`）を完全理解。",keyFormula:"$$\\text{Throughput}=\\frac{1}{T}, \\quad T_{\\text{total}}=(N+K-1)T$$"},{tag:"重点 5（第10〜11回）",title:"キャッシュ連想度（$L=S\\times A$）・性能式と仮想記憶・TLB",targetAnchor:"#unit-cache-vm",summary:"ライトスルー vs ライトバック、ダイレクトマップ／セットアソシアティブ／フルアソシアティブのビット分割と実行時間式 $T_p$、ページフォールト、TLB並列参照とエイリアス問題・表8.1を網羅。",keyFormula:"$$T_p = N\\frac{1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall}}{C}, \\quad L = S \\times A$$"},{tag:"重点 6（第12〜14回）",title:"VLIW/スーパスカラ・OoO（ROB）とHDD計算・DMA・例外",targetAnchor:"#unit-ilp-ooo",summary:"並列度 $P$ の資源要件（$3P$ポート・$P^2$配線）、トレーススケジューリング、WAR/WAWを解消するレジスタリネーミング（ROB）、HDDアクセス時間計算、アービタ/デイジーチェイン、DMA・マスクレジスタを整理。",keyFormula:"$$T_{\\text{HDD}} = T_{\\text{seek}} + \\frac{0.5}{R/60} + T_{\\text{transfer}}, \\quad \\text{Perf} = \\text{IPC}\\times f$$"}],units:[{id:"unit-intro-structure",chapter:"CHAPTER 01 · 第1回〜第2回（P.1–77）",category:"explanation",defaultOpen:!0,title:"半導体・AIの潮流とノイマン型コンピュータの構造",summary:"ISAとマイクロアーキテクチャの違い、ムーアの法則・SoC・水平分業・富岳（A64FX）・GPGPU、初期電子計算機の比較、5大装置とCPU 6要素、ハーバードアーキテクチャを整理。",blocks:[{heading:"1. ISAとマイクロアーキテクチャ、ムーアの法則とSoC（第1回）",body:"本講義の4本柱は「①コンピュータの構造」「②**命令セットアーキテクチャ（ISA）**＝プロセッサの働き（ソフトウェアから見た仕様）」「③**マイクロアーキテクチャ**＝具体的な中身のハードウェア構造」「④高速化手法」。<br/>**ムーアの法則**（1965年）は「**半導体の性能と集積は2年毎に2倍になる**」という経験則である。近年は汎用CPUの限界・AI等専用処理（アクセラレータ）の増加・垂直統合の強みから、CPU/GPU/メモリ等を1チップに統合する **SoC（System-on-a-Chip）** 独自設計（Apple Mシリーズ、Google Tensor、AWS Graviton）が主流となった。"},{heading:"2. 半導体産業の水平分業と日本の先端企業・スーパーコンピュータ「富岳」（第1回）",body:"・**ファブレス**：工場を持たず設計に特化（Apple, NVIDIA, Qualcomm, AMD, **ソシオネクスト**）。<br/>・**IP/EDAベンダー**：基本設計図（IP）や設計ツール提供（**Arm**, Synopsys, Cadence）。<br/>・**ファウンドリ**：受託製造専門（**TSMC**, Samsung, **Rapidus**＝IBM等と連携し北海道千歳市で2nm GAA量産を2027年度目標）。<br/>・**キオクシア**：NAND型フラッシュメモリ（ストレージ）製造。**富士通**：「富岳」（ARMベース **A64FX**、約41.6京回/秒、TOP500・HPCG・HPL-AI・Graph500の**4冠**）に続き、2027年投入予定の2nm省電力CPU **FUJITSU-MONAKA**（日程上TSMC製造予定、1.4nmのMONAKA-XでRapidus検討）を開発。"},{heading:"3. GPGPU・ディープラーニング・シンギュラリティ（第1回）",body:"**GPGPU** とは GPU を画像処理以外の汎用計算（深層学習など）に最適化したもので、NVIDIA社が牽引している。ディープラーニングは入力層・中間層・出力層からなるニューラルネットワークのうち**中間層（隠れ層）を多層にしたもの**であり、活性化関数として滑らかな単調増加関数である**シグモイド関数**などが用いられる。未来科学者 **レイ・カーツワイル** は2029年にAIが人間の知能を超え、**2045年にシンギュラリティ（技術的特異点）**が到来すると予測した。",formula:"$$f(x) = \\frac{1}{1 + e^{-x}} \\quad \\text{（シグモイド関数：} f(0)=0.5\\text{）}$$"},{heading:"4. 計算機の歴史と初期電子式コンピュータの比較（第2回）",body:"・**ジョン・ネイピア**：乗算補助具「ネイピアの骨」、対数、小数点を発案。**バベッジ**：階差機関。<br/>・**ABC**：2進法採用・コンデンサメモリ（DRAM原型）分離の最初期電子計算機だが、連立一次方程式専用（**汎用でもプログラム内蔵式でもない**）。<br/>・**ENIAC（1946）**：**世界初の電子式汎用コンピュータ**（真空管17,468本、10進方式）。ただし**プログラム内蔵式ではなく**手動で配線を繋ぎ変えていた。<br/>・**EDVAC**：ノイマンが関与した**プログラム内蔵式**コンピュータ。**FUJIC（1956）**：岡崎文次らによる**日本初の電子式コンピュータ**（レンズ設計計算用）。<br/>・**素子世代**：第1世代（真空管）→ 第2世代（トランジスタ）→ 第3世代（IC/LSI）→ 第4世代（VLSI：世界初商用マイクロプロセッサ `Intel 4004`）。"},{heading:"5. ノイマン型・5大装置・CPU 6要素とハーバードアーキテクチャ（第2回）",body:"**ノイマン型の3大特徴**：①プログラム可変内蔵方式、②逐次処理方式、③単一メモリ方式（命令とデータが同一メモリに共存）。<br/>**5大装置**：演算装置・制御装置（合わせて **CPU / プロセッサ**）・記憶装置（主記憶＋補助記憶）・入力・出力装置。入出力や補助記憶のデータは**主記憶装置を経由**して演算装置とやり取りされる。<br/>**CPU 6要素**：演算側の **ALU・汎用レジスタ（GR）・フラグレジスタ（FR）** と、制御側の **プログラムカウンタ（PC：次に実行する命令アドレス）**・**命令レジスタ（IR：取り出した命令 `OP + opr`）**・**デコーダ（DEC：$n$ビットを$2^n$出力に変換する組み合わせ回路）**。<br/>単一メモリ・単一バスで命令フェッチとデータアクセスが競合する問題を**フォン・ノイマンのボトルネック**といい、命令メモリとデータメモリ（およびバス）を分離する**ハーバードアーキテクチャ**で解消できる（**広義にはノイマン型に分類**）。現代のCPUはメインメモリを単一にしつつ**CPU内部のキャッシュを命令用とデータ用に分離**する構成をとる。"}]},{id:"unit-data-rep",chapter:"CHAPTER 02 · 第3回（P.78–111）",category:"explanation",title:"データの表現・2の補数・IEEE 754浮動小数点と6つの誤差",summary:"基数変換アルゴリズム、絶対値／1の補数／2の補数の表現範囲とオーバーフロー判定、IEEE 754（単精度・倍精度・非正規化数）、そして数値計算における6種類の誤差を解説。",blocks:[{heading:"1. 基数変換と負の数の表現（絶対値・1の補数・2の補数）",body:"10進→2進変換は、**整数部**を2で繰り返し割り**余りを下から上へ**並べ、**小数部**は2を繰り返し掛け**整数部を上から順**に並べる。<br/>$n$ bit の負数表現（MSBが `1` で負）：<br/>・**絶対値表現 / 1の補数表現**：範囲は共に $-(2^{n-1}-1) \\sim +(2^{n-1}-1)$（8bitで **$-127 \\sim +127$**）。ゼロが **`+0` と `-0` の2通り**存在する（総数 $2^n - 1$ 個）。1の補数は $C=(2^n-1)-A$（全ビット反転）。<br/>・**2の補数表現**：$B = 2^n - A = C + 1$（**全ビット反転＋1**）。範囲は **$-2^{n-1} \\sim +(2^{n-1}-1)$**（8bitで **$-128 \\sim +127$**、`10000000` が **$-128$**、`11111111` が **$-1$**）。ゼロは**1通り**のみで $2^n$ 個を表せる。<br/>・**オーバーフロー判定**：MSBからの桁上がりは無視し、**同じ符号同士を加算して結果の符号ビット（MSB）が反転したとき**にオーバーフローが発生する（異符号加算では起きない）。",formula:"$$\\text{C言語整数：}\\texttt{short}\\,(16\\text{bit})=\\text{10進5桁}, \\quad \\texttt{int}\\,(32\\text{bit})=\\text{10進10桁}$$"},{heading:"2. IEEE 754 浮動小数点表示（単精度32bit・倍精度64bit）",body:"固定小数点は高速・小回路だがダイナミックレンジが狭い。浮動小数点（IEEE 754）は広いダイナミックレンジを持つ。<br/>・**単精度（32bit / `float`）**：符号 **1** bit ｜ 指数部 **8** bit（バイアス **127**）｜ 仮数部 **23** bit。10進有効桁数 **7桁**。<br/>・**倍精度（64bit / `double`）**：符号 **1** bit ｜ 指数部 **11** bit（バイアス **1023**）｜ 仮数部 **52** bit。10進有効桁数 **15桁**。<br/>・**特殊値の規約（単精度の例）**：<br/>　- $\\text{exp} = 0$（**非正規化数・ゼロ**）：指数は $-127$ ではなく **$2^{-126}$**、隠れビットが `0.0` になる（`frac = 0` で $\\pm 0$）。<br/>　- $\\text{exp} = 255,\\, \\text{frac} = 0$：**無限大（$\\pm\\infty$）**。<br/>　- $\\text{exp} = 255,\\, \\text{frac} \\neq 0$：**非数（NaN）**。",formula:"$$(-1)^{\\text{sign}} \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}) \\quad (1 \\le \\text{exp} \\le 254)$$",svg:`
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
          `},{heading:"4. 例外処理の3分類・手順・マスクレジスタと割込みベクタ（第14回）",body:"通常のプログラムにはない処理が必要な状態を**例外**という。処理手順は以下の4段階：<br/>① **受付判定**：**マスクレジスタ**（各ビットが優先度に対応し、**`1` のときは受け付けない**。カーネルのみ**特権命令**で設定可能）を確認し、複数要因が重なった場合は**最も高い優先度の要因を1つ選択**する。<br/>② **状態の退避**：実行中プログラムの**データレジスタ・PC・状態レジスタ**などを主記憶の適切な場所へ退避する。<br/>③ **カーネル起動**：状態レジスタの要因や**割込みベクタ**（例外処理ルーチンの先頭番地）に基づき、OSの中核である**カーネルプログラム**を起動して要因別の処理を実行する。<br/>④ **復帰**：処理完了後、必要に応じてPC等を復帰し元のプログラム実行へ戻る。",table:{headers:["例外の分類（表7.2）","主な発生要因","カーネルによる処理内容"],rows:[["ハードウェアエラー","電源エラー、バスエラー","プログラムの終了"],["命令実行による例外","オーバフロー、アドレスエラー、メモリ保護違反 ／ **ページフォルト** ／ **TLBミス** ／ 未定義命令 ／ **システムコール（トラップ）**","終了等 ／ **ページスワップ** ／ **TLBエントリ読込** ／ 専用ルーチン ／ **カーネルプログラム実行**"],["プログラム外割込み","**入出力要求** ／ **タイマ割込み**","データ転送後に復帰 ／ **プロセススイッチ**など"]]}}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL",heading:"4択問題演習（全14回スライド完全対応・全32問）",lead:"第1回〜第14回（全444スライド）の定義・計算式・比較表・赤字強調ポイントから作成した4択問題です。選択肢をクリックすると即座に正誤判定と詳しい解説が表示されます（例題集は準備でき次第追加予定）。",items:[{id:"cs-q01",no:"Q01",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第1回",tag:"定義確認",question:"命令セットアーキテクチャ（ISA）とマイクロアーキテクチャ、および半導体分業に関する記述として**正しいもの**はどれか。",options:["ISAは具体的な内部ハードウェア構造そのものを指し、マイクロアーキテクチャはソフトウェアから見た命令仕様を指す。","AppleやNVIDIA、ソシオネクストは製造工場を持たずに独自設計に特化する「ファブレス」企業に分類される。","スーパーコンピュータ「富岳」に搭載されたA64FXは、Intel x86アーキテクチャをベースに設計されている。","GPGPUとは、CPUとGPUを1つの半導体チップ上に統合したSoCを指す用語である。"],answer:1,explanation:"Apple・NVIDIA・ソシオネクストはファブレス企業です（ArmはIPベンダー、TSMCやRapidusはファウンドリ）。ISA＝「プロセッサの働き（仕様）」・マイクロアーキテクチャ＝「具体的ハードウェア構造」でAは逆。「富岳」のA64FXはARMベースであり、GPGPUはGPUを汎用計算（深層学習など）に最適化した技術です。"},{id:"cs-q02",no:"Q02",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"ひっかけ注意",question:"初期の電子式コンピュータ（ABC・ENIAC・EDVAC・FUJIC）に関する説明として**最も適切なもの**はどれか。",options:["ENIACは世界初の電子式汎用コンピュータであり、当初からプログラム内蔵式として動作した。","ABCは2進法を採用しメモリと演算機能を分離した最初期の電子計算機だが、プログラム内蔵式の汎用機ではなかった。","FUJICは日本で最初に開発されたトランジスタ式コンピュータであり、数値制御工作機械の制御に使われた。","EDVACは第3世代（IC/LSI）素子を用いて設計された世界初のプログラム内蔵式コンピュータである。"],answer:1,explanation:"ABCは2進法・コンデンサメモリ分離を備えた最初期の電子計算機ですが、連立一次方程式専用の非汎用機かつプログラム内蔵式ではありません。ENIACは世界初の電子式「汎用」機ですがプログラム内蔵式ではなく配線繋ぎ変えが必要でした。FUJIC（1956）は日本初の電子式（真空管式）コンピュータでレンズ設計用、EDVACも第1世代（真空管）です。"},{id:"cs-q03",no:"Q03",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"重要概念",question:"CPU内部の構成要素およびデコーダの定義に関する組み合わせとして**正しいもの**はどれか。",options:["プログラムカウンタ（PC）：主記憶から取り出した命令コードとオペランドそのものを一時記憶するレジスタ","命令レジスタ（IR）：次に実行すべき命令が格納されているメモリの番地を保持するレジスタ","デコーダ（DEC）：$n$ ビットの入力信号を $2^n$ 本の一意の出力に変換し、制御信号を生成する組み合わせ論理回路","フラグレジスタ（FR）：入力装置から送られたデータを演算装置へ直接中継するための専用バス制御レジスタ"],answer:2,explanation:"デコーダは $n$ ビット入力を $2^n$ の一意の出力に変換する組み合わせ論理回路です。選択肢Aは命令レジスタ（IR）の説明、Bはプログラムカウンタ（PC）の説明で役割が逆になっています。またFRはALUの演算結果によるCPU状態（ゼロ・負・桁上がり等）を保持するステータスレジスタです。"},{id:"cs-q04",no:"Q04",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"赤字重要",question:"フォン・ノイマンのボトルネックとハーバードアーキテクチャに関する説明として**誤っているもの**はどれか。",options:["フォン・ノイマンのボトルネックは、単一メモリ上の命令とデータが同一のデータバスで競合し速度が制限される問題である。","ハーバードアーキテクチャは命令メモリとデータメモリ（およびバス）を分離し、命令取出しとデータアクセスを並列化する。","ハーバードアーキテクチャは広義にはノイマン型コンピュータには分類されず、全く別の非ノイマン型体系である。","現代の多くのプロセッサは、メインメモリを単一にしつつCPU内部のキャッシュを命令用とデータ用に分離して高速化している。"],answer:2,explanation:"講義スライド（P.71）に明記されている通り、ハーバードアーキテクチャはプログラム内蔵・逐次処理などの基本特徴を備えているため、**広義にはノイマン型コンピュータに分類されます**。現代CPUがL1命令キャッシュとL1データキャッシュを分離している点も正しい記述です。"},{id:"cs-q05",no:"Q05",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"計算",question:"10進数 $21.625_{(10)}$ を2進数に変換し、さらに「符号付き8ビット・2の補数表現」における `-1` を2進数で表した組み合わせとして**正しいもの**はどれか。",options:["$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `11111111`","$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `10000001`","$21.625_{(10)} = 10110.011_{(2)}$、8ビット2の補数の `-1` = `11111111`","$21.625_{(10)} = 10101.011_{(2)}$、8ビット2の補数の `-1` = `11111110`"],answer:0,explanation:"$21 = 16 + 4 + 1 = 10101_{(2)}$、小数部 $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3} = 0.101_{(2)}$ です。また8bitの `+1`（`00000001`）を全ビット反転して `1` を足すと `11111110 + 1 = 11111111` になります（`10000001` は絶対値表現の `-1`、`11111110` は1の補数の `-1`）。"},{id:"cs-q06",no:"Q06",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"ひっかけ注意",question:"8ビット2の補数表現とオーバーフローに関する記述として**正しいもの**はどれか。",options:["8ビット2の補数表現では `+0` と `-0` の2つのゼロが存在し、表現範囲は $-127 \\sim +127$ である。","ビット列 `10000000` は 10進数で $-127$ を表し、`+128` は8ビット2の補数で表せる最大値である。","2の補数加算では、異符号の2数を加算したときに最上位ビットからの桁上がりが発生するとオーバーフローになる。","2の補数加算では最上位からの桁上がりは無視し、同じ符号の数を加えて結果の符号ビットが変化したときにオーバーフローとなる。"],answer:3,explanation:"8bit 2の補数表現はゼロが `00000000` の1通りのみで、範囲は $-128 \\sim +127$（`10000000` $= -128$）です。加算時はMSBからのキャリーアウトを無視し、**同符号同士を加えて結果の符号ビット（MSB）が反転したとき**にのみオーバーフローが発生します（異符号加算ではオーバーフローしません）。"},{id:"cs-q07",no:"Q07",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"規格詳細",question:"IEEE 754 単精度浮動小数点（32ビット）規格に関する記述として**誤っているもの**はどれか。",options:["符号部 1ビット、指数部 8ビット（バイアス 127）、仮数部 23ビットで構成され、10進有効桁数は約7桁である。","指数部が `0`（`00000000`）の非正規化数では、値式は $(-1)^{\\text{sign}} \\times 2^{-127} \\times (1.0 + \\text{frac})$ で計算される。","指数部が `255`（`11111111`）かつ仮数部がすべて `0` のとき、符号に応じて $+\\infty$ または $-\\infty$ を表す。","指数部が `255`（`11111111`）かつ仮数部が `0` でないとき、非数（NaN）を表す。"],answer:1,explanation:"重要な規約として、指数部 `exp = 0` の非正規化数では指数は $-127$ ではなく **`-126`** となり、隠れビット `1.0` も外れて **`(0.0 + frac)`** で計算されます（よって $(-1)^{\\text{sign}} \\times 2^{-126} \\times (0.0 + \\text{frac})$）。これにより `0` 周辺へ滑らかに接続できます。"},{id:"cs-q08",no:"Q08",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"定義区別",question:"数値計算における誤差の名称と原因の組み合わせとして**正しいもの**はどれか。",options:["情報落ち：値がほぼ等しい2つの数の減算を行い、上位の有効数字が打ち消し合って有効桁数が急減する誤差","桁落ち：絶対値が極めて大きい数と小さい数を加減算し、小さい数の有効桁が仮数部からはみ出して失われる誤差","丸め誤差：10進の `0.1` のように2進で無限循環小数となる値を有限ビットに収める際などに生じる誤差","アンダーフロー：負の方向に絶対値が大きくなりすぎて最小表現可能数（例：$-10^{400}$）を下回ること"],answer:2,explanation:"選択肢AとBは「情報落ち（大小差が激しい加減算）」と「桁落ち（ほぼ等しい数の減算）」の定義が入れ替わっています。Dは「負のオーバーフロー」であり、アンダーフローは **0付近の微小な絶対値** が小さすぎて表せなくなる現象です。Cの丸め誤差（$0.1_{(10)} = 0.000110011\\dots_{(2)}$）が正解です。"},{id:"cs-q09",no:"Q09",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第4回",tag:"回路構成",question:"全加算器・$n$ビット加減算器およびALUに関する説明として**正しいもの**はどれか。",options:["全加算器（FA）は、半加算器（HA）2個と、それぞれの桁上げ出力を結合する ANDゲート 1個で構成される。","$n$ビット加減算器では、減数の各ビットに ExORゲート を接続し、制御信号 $S/\\overline{A}=1$ を全ExORと最下位 $C_{\\text{in}}$ に同時入力して減算を実現する。","浮動小数点数の加算では、仮数部の桁合わせを行う際に指数部を「小さい方」に合わせて仮数を左シフトする。","一般的なALU（74181など）は、整数の四則演算・論理演算だけでなく IEEE 754 浮動小数点演算も直接実行できる。"],answer:1,explanation:"Aは誤りで、2つの半加算器の桁上げは **ORゲート** で結合します。Cは「大きい方」の指数に合わせて小さい方の仮数を右シフトします。Dは誤りで、スライド（P.128）に「※一般的にALUでは浮動小数点演算は出来ない」と明記されています。BのExORと $C_{\\text{in}}=1$ による2の補数減算が正解です。"},{id:"cs-q10",no:"Q10",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第4回",tag:"順序回路",question:"立ち上がりエッジトリガ型 JKフリップフロップ（`↑` の瞬間に同期）と Dフリップフロップに関する記述として**誤っているもの**はどれか。",options:["クロックが High（`1`）に保たれている定常状態の間に入力 $J, K$ が変化すると、その瞬間に即座に出力 $Q$ が切り替わる。","立ち上がりエッジ `↑` の瞬間に $J=1,\\, K=1$ であれば、出力は直前状態の反転（$\\overline{Q_n}$）となる。","立ち上がりエッジ `↑` の瞬間に $J=0,\\, K=1$ であればリセット（$Q_{n+1}=0$）、$J=1,\\, K=0$ であればセット（$Q_{n+1}=1$）となる。","JKフリップフロップの $J$ に信号 $D$ を入れ、NOTゲートで反転した $\\overline{D}$ を $K$ に入力すると Dフリップフロップを構成できる。"],answer:0,explanation:"エッジトリガ方式では、出力の発振・意図しない反転を防ぐため、**クロックが立ち上がる瞬間（`↑`）にだけ**入力を取り込みます。クロックが High や Low で一定の期間中に入力が変化しても出力 $Q$ は変化しません。"},{id:"cs-q11",no:"Q11",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第5回",tag:"分類整理",question:"不揮発性メモリ（ROM）の分類と消去・書込み特性の組み合わせとして**正しいもの**はどれか。",options:["ヒューズROM：紫外線を用いて何度でも消去・書込みが可能である。","UVEPROM：電気的に1バイト単位で消去・書込みが行われる。","フラッシュメモリ：電気的に消去・書込みができ、ブロック単位での消去と高速書込みが可能である。","マスクROM：電源を切ると内容が消える揮発性メモリであり、ユーザが自由に書き換えられる。"],answer:2,explanation:"ROMはいずれも不揮発性です。ヒューズROM＝1回のみ書込可、UVEPROM＝紫外線で消去、EEPROM＝電気的に消去、フラッシュメモリ＝電気的に**ブロック単位**の消去・高速書込みが可能、マスクROM＝設計時固定で書換不可です。"},{id:"cs-q12",no:"Q12",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第5回",tag:"赤字重要",question:"SRAM・DRAM・レジスタファイルおよび主記憶装置の比較として**誤っているもの**はどれか。",options:["DRAMセルは「1トランジスタ＋1コンデンサ」で構成され、自然放電を防ぐため定期的なリフレッシュ操作が必要である。","SRAMセルは「4〜6トランジスタ」のフリップフロップで構成され、リフレッシュ不要で高速なためキャッシュやレジスタに使われる。","主記憶装置とレジスタファイルの相違点の1つは、構成素子が前者はDRAM、後者はSRAMである点である。","レジスタファイルは主記憶装置と同様に、1回のアクセスで原則1語の読出しまたは書込みしか行えない（1ポート構成）。"],answer:3,explanation:"レジスタファイルは演算サイクル（`レジスタ ⇒ ALU ⇒ レジスタ`）を1回で回すため、**2語の読出し＋1語の書込みを同時に行える3ポート構成**（読出しポート×2、書込みポート×1）を持っています。主記憶装置が原則1回に1語アクセスです。"},{id:"cs-q13",no:"Q13",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7回",tag:"計算",question:"命令語長が **32ビット**、命令の種類数（命令セットの大きさ）が **128種類**、汎用レジスタ数が **64個** のプロセッサを考える。R型（`op | rs | rt | rd | aux`）および I型（`op | rs | rt | imm`）における `aux` と `imm` のビット数として**正しいもの**はどれか。",options:["`aux` = 7ビット、`imm` = 13ビット","`aux` = 8ビット、`imm` = 14ビット","`aux` = 11ビット、`imm` = 16ビット","`aux` = 6ビット、`imm` = 12ビット"],answer:0,explanation:"公式より `op` $= \\log_2(128) = 7$ bit、各レジスタ番号（`rs`, `rt`, `rd`）$= \\log_2(64) = 6$ bit となります。よって R型の `aux` $= 32 - (7 + 6 \\times 3) = 32 - 25 =$ **7ビット**、I型の `imm` $= 32 - (7 + 6 \\times 2) = 32 - 19 =$ **13ビット** です。"},{id:"cs-q14",no:"Q14",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7回",tag:"ビット操作",question:"8ビットの2進数 `10110100` に対し、2ビットの**算術右シフト（`sra`）**を行った結果と、2ビットの**論理右シフト（`srl`）**を行った結果の組み合わせとして**正しいもの**はどれか。",options:["`sra` = `00101101`、`srl` = `11101101`","`sra` = `11101101`、`srl` = `00101101`","`sra` = `10101101`、`srl` = `00101101`","`sra` = `11101101`、`srl` = `11101101`"],answer:1,explanation:"`sra`（算術右シフト）は右に2ビットずらして空いた左端2ビットに**元の符号ビット（MSB = `1`）と同じ値**を詰めるため **`11101101`** となります。一方 `srl`（論理右シフト）は空いた左端2ビットに**常に `0`** を詰めるため **`00101101`** となります。"},{id:"cs-q15",no:"Q15",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第8回",tag:"赤字重要",question:"本講義（第8回）で定義されているスタック操作（プッシュ／ポップ）、エンディアン、およびゼロレジスタ `r0` に関する記述として**正しいもの**はどれか。",options:["プッシュは `subi sp, sp, 4` の後に `sw r1, 0(sp)` を行い、ポップは `lw r1, 0(sp)` の後に `addi sp, sp, 4` を行う。","ビッグエンディアンでは、32ビットデータ `1A 3B 44 C1` を若い番地 $A_{00}$ から順に `C1, 44, 3B, 1A` と格納する。","プッシュは `sw r1, 0(sp)` の後に `addi sp, sp, 4` を行い、ポップは `subi sp, sp, 4` の後に `lw r1, 0(sp)` を行う。","ゼロレジスタ `r0` を用いて `r1` の全ビット反転を行う命令は `xor r1, r0, r1` である。"],answer:2,explanation:"第8回スライド（P.247）で赤字強調されている通り、本講義のスタックはプッシュで `sw r1, 0(sp)` → **`addi sp, sp, 4`**、ポップで **`subi sp, sp, 4`** → `lw r1, 0(sp)` と定義されています。ビッグエンディアンは上位から `1A, 3B, 44, C1`、ビット反転は `0` との同値演算 **`eq r1, r0, r1`**（`xor` では不変）です。"},{id:"cs-q16",no:"Q16",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7・8回",tag:"比較整理",question:"RISC と CISC の設計手法、および命令形式の分類に関する記述として**誤っているもの**はどれか。",options:["RISCではメモリアクセスを LOAD/STORE 命令のみに限定し、演算対象はレジスタのみとするためパイプライン処理が容易である。","RISCの制御方式には主にワイヤードロジック制御が用いられ、CISCには主にマイクロプログラム制御が用いられる。","代表例として ARM・MIPS・RISC-V は RISC に分類され、Intel x86 や AMD の多くのアーキテクチャは CISC に分類される。","`j` 命令および `jal` 命令は R型、`jr` 命令は A型に分類され、`jal` は戻り番地をレジスタ `R0` に保存する。"],answer:3,explanation:"`j` と `jal` は **A型**、`jr` は **R型** に分類されます。さらに `jal` が戻り番地 `(pc)+4` を保存するレジスタは `R0`（ゼロレジスタ）ではなく **`R31`** です。A・B・CのRISC/CISC対比はいずれも正しい記述です。"},{id:"cs-q17",no:"Q17",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"基本公式",question:"1ステージの処理時間が $T$ の $N$ 段パイプライン（ハザードなし・オーバーヘッド無視）の性能に関する説明として**正しいもの**はどれか。",options:["パイプライン化によって 1命令あたりの実行時間（レイテンシ）が $T$ へと $1/N$ に短縮される。","パイプライン化により 1命令の実行時間は $N \\times T$ のままだが、スループットが $1/T$（非パイプライン時の $N$ 倍）に向上する。","$K$ 個の命令を $N$ 段パイプラインで実行完了するまでの総時間は $(N \\times K) \\times T$ となる。","各ステージの処理時間が不均一な場合、パイプライン全体のスループットは「全ステージの平均時間」で決まる。"],answer:1,explanation:"パイプライン化しても1命令単体の実行時間は $N \\times T$ のまま短縮されず、向上するのは**スループット（$1/T$＝$N$ 倍）**です。$K$ 命令の総実行時間は $(N + K - 1)T$、ボトルネックは平均ではなく**もっとも遅いステージの処理時間 $T_{\\max}$** で決まります。"},{id:"cs-q18",no:"Q18",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"計算",question:"本講義の 4ステージ構成（F・D・E・W）のパイプラインで、**フォワーディングなし**の場合、5つの命令が**毎回すぐ直前の命令の結果レジスタを参照する（データ依存が連続する）**とき、5命令すべての完了までに何クロックかかるか。",options:["8 クロック","10 クロック","16 クロック","20 クロック"],answer:2,explanation:"第9回スライド（P.267）の計算例そのものです。直前命令の Wステージ終了後にレジスタ値が確定するため、第2〜第5命令はそれぞれ F のあと **2クロックずつストール** します。よって第1命令の4クロック＋後続4命令 $\\times$ 3クロックずつ $= 4 + 12 =$ **16クロック** です（1つおきに依存する場合は10クロック）。"},{id:"cs-q19",no:"Q19",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"ひっかけ注意",question:"本講義の 4段パイプライン（F・D・E・W）におけるハザード解消法に関する記述として**誤っているもの**はどれか。",options:["Eステージの演算結果を転送するフォワーディングは、直後の命令だけでなく「2つ後の命令」にも適用する必要がある。","メモリアドレス加算器がDステージにある構成では、`add r1, r2, r3` の直後に `lw r4, dpl(r1)` が来ても E→E フォワーディングだけでは間に合わずストールする。","コンパイラが行う「命令スケジューリング」は、構造ハザードの解消に対しても効果が大きいソフトウェア的手法である。","4段パイプラインにおいて無条件分岐命令の分岐先決定を Wステージから Dステージに早めると、制御ハザードのストールが 3クロックから 0クロックになる。"],answer:3,explanation:"無条件分岐命令のアドレス確定を Dステージに早めても、Dステージ実行中に次の命令を誤ってF（フェッチ）してしまっているため、**1クロック分のストール**が残ります（3クロック → 1クロックに削減）。0クロックにするには「遅延分岐」や「完全一致する分岐予測」が必要です。A・B・Cはすべてスライドに明記された重要事項です。"},{id:"cs-q20",no:"Q20",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"分岐予測",question:"動的な分岐予測（2ビット予測器および2レベル適応形予測器）の動作として**正しいもの**はどれか。",options:["BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合でも BHT値は `01` のまま変化しない。","BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合はパイプラインをフラッシュし、BHT値は `10`（予測：分岐する）へ更新される。","2レベル適応形予測器では、各分岐命令ごとの個別履歴のみを用い、他の分岐命令の履歴（大域履歴）は一切参照しない。","投機実行で分岐予測が外れた場合、Wステージの完了まで待ってからレジスタファイル上の計算結果を上書きして破棄する。"],answer:1,explanation:"本講義の2ビット飽和カウンタ（P.284–286）では、`01` で「分岐した（T）」場合は1回で即座に **`10`** へ遷移し、誤って実行中だった `F, D, E` の命令を**フラッシュ**します。また2レベル適応形予測器は「分岐命令ごとの履歴」と「全分岐の大域履歴」の**両方**を利用して90%超の成功率を出します。"},{id:"cs-q21",no:"Q21",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第10回",tag:"方式比較",question:"キャッシュの書き込み方式（ライトスルー・ライトバック）および命令キャッシュに関する記述として**正しいもの**はどれか。",options:["ライトスルー方式ではストア命令実行のたびにキャッシュと主記憶の両方へ書き込むため高速なライトバッファを別途実装するが、命令キャッシュには書き戻し機構自体が不要である。","ライトバック方式ではストア命令の実行時に毎回主記憶へ書き込むため、キャッシュライン追い出し時の主記憶への書き戻しは不要である。","ライトスルー方式の方がライトバック方式よりもハードウェア実装が複雑であり、ライン追い出しが頻発した際にボトルネックとなりやすい。","データキャッシュでキャッシュミスが発生した場合でも、CPUはパイプラインを止めずに後続命令の実行を継続する。"],answer:0,explanation:"ライトスルー方式は毎回主記憶へもストアするため**ライトバッファ**を実装し、追出し時の書戻しは不要で実装が単純です（ライトバック方式は追出し時のみライン全体を書戻し、実装が複雑）。また**命令キャッシュは書込みが発生しないため書き戻し機構は不要**（P.318）であり、キャッシュミス時はパイプライン全体を止めてライン交換を行います。"},{id:"cs-q22",no:"Q22",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第10回",tag:"計算・公式",question:"32ビットアドレス、容量 **32KB**（$2^{15}\\text{ B}$）、ラインサイズ **16B（4語）** の **2ウェイ・セットアソシアティブ形キャッシュ**における「タグ」と「インデックス」のビット数、および総命令数 $N$・クロック速度 $C$・ロード/ストア割合 $r_{ls}=0.3$・ミス率 $r_{miss}=0.05$・ストール時間 $t_{mstall}=20$ クロックのときの実行時間 $T_p$ の組み合わせとして**正しいもの**はどれか。",options:["タグ = 17ビット・インデックス = 11ビット、$T_p = 1.3 N / C$","タグ = 18ビット・インデックス = 10ビット、$T_p = 1.15 N / C$","タグ = 28ビット・インデックス = 0ビット、$T_p = 2.0 N / C$","タグ = 18ビット・インデックス = 10ビット、$T_p = 1.3 N / C$"],answer:3,explanation:"ライン内オフセットは $\\log_2(16) = 4$ bit、総ライン数 $L = 2^{15}/2^4 = 2^{11} = 2048$ です。2ウェイ（$A=2$）では $S = L/A = 1024 = 2^{10}$ より**インデックス 10ビット**、**タグ $= 32 - 10 - 4 =$ 18ビット**（P.313）となります（17/11はダイレクトマップ、28/0はフルアソシアティブ）。実行時間は $T_p = N(1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall})/C = N(1 + 0.3\\times 0.05\\times 20)/C =$ **$1.3 N / C$**（P.321）です。"},{id:"cs-q23",no:"Q23",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第11回",tag:"ひっかけ注意",question:"ページング方式の仮想記憶・ページフォールト・TLB（Translation Lookaside Buffer）に関する記述として**誤っているもの**はどれか。",options:["ページテーブルの先頭物理アドレスを保持するページテーブルレジスタの値はプログラム（プロセス）ごとに決まり、ページテーブルはOSが管理するためユーザプログラムからの書き換えはできない。","二次記憶へのアクセス速度は極めて遅いため、仮想記憶の構成にはフルアソシアティブ形かつライトバック方式が用いられる。","ページテーブルの有効ビットが `0` のときに起こるページフォールトは、数クロックで完了するためOSを介さずCPUの専用ハードウェア回路のみで処理される。","TLBはページテーブル専用のフルアソシアティブ形キャッシュであり、そのタグの大きさは仮想ページアドレスの大きさに等しい。"],answer:2,explanation:"有効ビットが `0`（対象ページが主記憶に不在）で発生する**ページフォールト**は二次記憶アクセスを伴い非常に時間がかかるため、ハードウェアだけでなく**例外を発生させてOSの特権命令（ソフトウェア）でページイン／ページアウトとページテーブル更新を行います**（P.332）。A・B・Dはいずれも講義スライド通りの重要事項です。"},{id:"cs-q24",no:"Q24",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第11回",tag:"表8.1・比較",question:"キャッシュとTLBを組み合わせたメモリアクセス機構、および「仮想メモリとキャッシュメモリの比較（表8.1）」に関する記述として**正しいもの**はどれか。",options:["並列形物理アドレスキャッシュは、TLB参照と同時にページ内オフセットをインデックスとしてキャッシュを引くため高速でエイリアスも生じないが、キャッシュサイズが制限される。","仮想アドレスキャッシュは、高速かつキャッシュサイズの制限がなく、複数の仮想アドレスが同一物理アドレスを指すエイリアス（別名）問題も一切発生しない。","直列形物理アドレスキャッシュは、3方式の中で語アクセスまでの時間が最も短いが、インデックスがページ内オフセットに制限される。","表8.1において、仮想メモリの制御方法は「ハードウェア主体（高速性を重視）」であり、キャッシュメモリの制御方法は「OS主体」である。"],answer:0,explanation:"**並列形物理アドレスキャッシュ**はページ内オフセットでキャッシュ探索をTLBと並列化するため高速・エイリアスなしですが、インデックス幅がページ内オフセットに縛られ容量制限があります（P.343）。仮想アドレスキャッシュは**エイリアスが発生**し、直列形は制限なしですが**遅い**です。また表8.1（P.351）の通り、仮想メモリ＝空間的増大・**OS主体**、キャッシュメモリ＝時間的高速化・**ハードウェア主体**です。"},{id:"cs-q25",no:"Q25",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第12回",tag:"比較・資源計算",question:"並列度 $P$ の並列パイプラインにおけるハードウェア要件、および VLIW とスーパスカラの比較として**誤っているもの**はどれか。",options:["並列度 $P$ のパイプラインでは、レジスタファイルに「読み出し用 $2P$ 個・書き込み用 $P$ 個」の合計 $3P$ ポートが必要となり、フォワーディングのマルチプレクサ規模は $P^2$ に増大する。","VLIWは1命令（100ビット以上）中に複数演算を詰め込みコンパイラが静的にハザードを解決するため制御ロジックが簡単になるが、プロセッサ構成に固定化され互換性・透過性が失われる。","スーパスカラは逐次形の機械語プログラムを入力とし、命令プリデコード段階でハードウェアが動的に依存関係を検出して並列実行するため、透過性と互換性が維持される。","VLIWは命令フィールドの無駄が一切生じず高いバイナリ互換性を持つのに対し、スーパスカラはコンパイラのみでハザードを検出するためハードウェアが極めて単純である。"],answer:3,explanation:"P.366の比較表の通り、**VLIW**は透過性・互換性が `×`・静的（コンパイラ）並列化・ハード簡単・制御遅延小・**命令フィールドの無駄「有」**（メモリ上で圧縮し解凍）、**スーパスカラ**は透過性・互換性が `○`・動的（ハードウェアのプリデコード）並列化・ハード複雑・制御遅延大・命令フィールドの無駄「無」であり、Dはすべて逆です。"},{id:"cs-q26",no:"Q26",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第12回",tag:"静的最適化",question:"コンパイラが行う静的最適化（ループアンローリング・ソフトウェアパイプライニング・トレーススケジューリング）に関する説明として**正しいもの**はどれか。",options:["トレーススケジューリングでは、実行確率の最も高い分岐パス上の基本ブロックを「トレース」として統合し分岐命令を超えた命令移動を行うが、トレース外へ分岐する入口には補正コード（ブックキーピング）を入れる。","ループアンローリングは、1周分のループ本体を細かく分割して分岐命令の数を増やすことで、制御ハザードの影響を軽減する手法である。","ソフトウェアパイプライニングは、同一ループ反復（イテレーション）の内部だけで命令を並べ替え、ループ間をまたぐ命令移動は一切行わない手法である。","基本ブロックとは、サブルーチンの先頭から終了命令まですべての分岐命令を内部に含んだプログラム単位のことである。"],answer:0,explanation:"**トレーススケジューリング**（P.375–377）は最頻パスの基本ブロック（ある分岐直後から次の分岐までの命令列）を統合して**トレース**とし、分岐を超えた命令移動とトレース外入口への補正コード（**ブックキーピング**）挿入を行います。ループアンローリングは複数周を1つにまとめて分岐命令を削減する手法、ソフトウェアパイプライニングは**ループ反復間にまたがって命令を移動**する手法です。"},{id:"cs-q27",no:"Q27",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第13回",tag:"依存関係",question:"アウトオブオーダ処理における3種類のデータ依存関係（フロー依存・逆依存・出力依存）と命令ウィンドウに関する記述として**正しいもの**はどれか。",options:["逆依存（WAR）および出力依存（WAW）は「真の依存関係」と呼ばれ、レジスタリネーミングを行っても解消できない。","レジスタリネーミングを行うことでレジスタ数不足に起因する逆依存（WAR）と出力依存（WAW）を解消でき、残るデータハザードは真の依存関係であるフロー依存（RAW）のみとなる。","命令Aが書き込んだ値を後続の命令Bが読み出す関係を「逆依存（WAR）」といい、命令Aが読み出したレジスタに後続の命令Bが書き込む関係を「フロー依存（RAW）」という。","各演算ユニットごとに配置する分散形命令ウィンドウ（リザベーションステーション）は、集中形に比べて動作が遅くなる代わりに全体の回路規模を小さくできる。"],answer:1,explanation:"命令Aが書いた値をBが読む**フロー依存（RAW）**が真の依存関係です。Aが読んだ後にBが書く**逆依存（WAR）**と、Aが書いた後にBがまた書く**出力依存（WAW）**はレジスタ不足による見かけ上の依存であり、**レジスタリネーミングで解消されてハザードはRAWだけになります**（P.392–393）。分散形（リザベーションステーション）は高速動作できる反面、全体の回路規模が大きくなります。"},{id:"cs-q28",no:"Q28",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第13回",tag:"リネーミング・性能",question:"ハードウェアによる動的レジスタリネーミング（マッピングテーブル・リオーダバッファ）およびプロセッサ性能指標に関する記述として**誤っているもの**はどれか。",options:["マッピングテーブル方式は、命令中の論理レジスタアドレスを多数の物理レジスタアドレスへ動的に対応付ける方式で、エントリ作成まではインオーダで処理されパイプラインステージが1つ増える。","リオーダバッファ（ROB）方式は、命令ごとのエントリ番号をレジスタアドレスの代わりに使ってWAR/WAWを防ぎ、リタイア（コミット）時に元のプログラム順通りにレジスタファイルへ移すことで実行順の乱れを回復する。","プロセッサの性能は「クロックあたりの平均実行命令数 $\\times$ クロック周波数」で表され、MIPSは1秒間に実行される命令数を百万（$10^6$）単位で表した指標である。","リオーダバッファ（ROB）方式では、演算が完了した命令から順不同のまま即座にレジスタファイル本体を上書きするため、例外発生時のプログラム順序整合性は失われる。"],answer:3,explanation:"リオーダバッファ（ROB）の核心は、演算完了がアウトオブオーダ（順不同）であっても、**リタイア（コミット）時に元のプログラム順番通りにROBからレジスタファイルへ書き戻すことで、例外やプログラムの見かけ上の整合性（実行順の乱れ）を回復する**点にあります（P.401, P.404）。"},{id:"cs-q29",no:"Q29",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"計算",question:"シーク時間が **$15\\text{ ms}$**、1トラックあたりの記憶容量が **$25,000\\text{ バイト}$**、回転数が **$6,000\\text{ rpm}$**（回／分）のハードディスクにおいて、**$5,000\\text{ バイト}$** のデータを読み取る場合の平均アクセス時間（オーバーヘッド無視）として**正しいもの**はどれか。",options:["$17\\text{ ms}$","$20\\text{ ms}$","$22\\text{ ms}$","$27\\text{ ms}$"],answer:2,explanation:"講義スライド（P.427–428）と同じ3ステップで求めます。①**シーク時間** $= 15\\text{ ms}$。②**サーチ時間（平均0.5回転）**：$6,000\\text{ rpm} = 100\\text{ 回/秒}$ より1回転は $10\\text{ ms}$、よって平均半回転は **$5\\text{ ms}$**。③**データ伝送時間**：転送速度 $= 25,000\\text{ B} / 10\\text{ ms} = 2,500\\text{ B/ms}$ より、$5,000\\text{ B}$ の転送は $5,000 / 2,500 =$ **$2\\text{ ms}$**。合計 $= 15 + 5 + 2 =$ **$22\\text{ ms}$** です。"},{id:"cs-q30",no:"Q30",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"周辺機器・バス",question:"周辺機器（TN型液晶ディスプレイ・磁気ディスク）およびバス・入出力起動方式に関する記述として**正しいもの**はどれか。",options:["TN型液晶ディスプレイでは、偏光方向を直交させた2枚の偏光フィルター間に90度ねじれた液晶を挟み、電圧OFFで光が通過し、電圧ONで液晶分子が直立して光を遮断するシャッター機能を利用する。","複数のアクセスアームが同時に指す同一半径トラックの集合を「クラスタ」と呼び、外周ほど分割数を減らす改良方式を「ゾーンビット記録方式」と呼ぶ。","CPUと周辺装置を接続するバスは複数回路からの同時出力が可能であり、周辺装置との通信はすべてCPUクロックに完全同期して行われる。","ポーリング方式は周辺装置からCPUへ割込み信号を送るため無駄な時間が一切なく、割込み方式はCPUが定期的に見回るため前処理と後処理が非常に軽い。"],answer:0,explanation:"TN型液晶は直交偏光板＋90度ねじれ液晶により「電圧OFF＝光通過、電圧ON＝分子直立で光遮断」のシャッター動作を行います（P.419）。同一半径トラックの集合は**シリンダ**（ゾーンビット記録は外周ほど分割数を増やし高密度化）、バスは**同時出力不可かつCPUクロックと非同期**（P.430）、Dはポーリングと割込みの説明が逆です。"},{id:"cs-q31",no:"Q31",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"割込み調停・DMA",question:"割込みの調停方式（アービタ・デイジーチェイン）およびデータ転送方式（メモリマップドI/O・DMA）に関する記述として**誤っているもの**はどれか。",options:["アービタ方式では、同一優先度の複数装置からの割込みをランダムアービタが乱数で選び、異なる優先度間はプライオリティエンコーダが優先度順に選択する。","デイジーチェイン方式はアービタを用いず、CPUからの割込み許可信号をCPUに近い装置から直列に順送りするため、優先度の高い装置が独占する場合がある。","メモリマップドI/Oは周辺装置にメモリアドレスを割り振ってロード／ストア命令で読み書きする方式であり、入出力専用命令方式と同様にCPUを利用したデータ転送である。","DMA転送では、1語を書き込むたびにCPUが介入してDMAC内のMARを1減らし、カウンタ（C）が最大値に達したところで転送を終了する。"],answer:3,explanation:"DMA転送（P.441）では、最初にCPUがDMACの **MAR（開始アドレス）** と **カウンタC（転送量）** を設定した後はCPUがバスアクセスをやめ、DMACがバス主導権を握って主記憶へ書き込むたびに **`MAR` を1増やし、`C` を1減らし、`C = 0` になったところで転送を終了**してバス制御をCPUへ返します。"},{id:"cs-q32",no:"Q32",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"例外処理",question:"例外処理の分類・マスクレジスタ・処理手順に関する記述として**正しいもの**はどれか。",options:["マスクレジスタの各ビットは例外の優先度に対応しており、ビットが `1` のときはその例外を受け付けず、そのセットはカーネルプログラムの特権命令でのみ可能である。","システムコール（トラップ）やページフォルトは「プログラム外割込み」に分類され、タイマ割込みや入出力要求は「命令実行による例外」に分類される。","CPUが例外を受け付けた際、実行中プログラムのPCやデータレジスタの退避は行わず、ユーザプログラム自身が直接例外処理を実行する。","複数の例外要因が重なって発生した場合、CPUは最も優先度の低い要因から順番にすべて同時に受け付ける。"],answer:0,explanation:"マスクレジスタ（P.444）は各ビットが優先度に対応し、**`1` のときは受け付けず、カーネルの特権命令のみセット可能**です。システムコールやページフォルトは「命令実行による例外」、タイマ割込み（プロセススイッチ等）や入出力要求は「プログラム外割込み」です。受付時は最高優先度を1つ選び、データレジスタ・PC・状態レジスタ等を退避してから割込みベクタ経由でカーネルを起動します。"}]}},yp={notice:"全13課題（課題1「一次元セルオートマトン」〜課題13「反応拡散方程式・Gray-Scottモデル」）と配布PDF・実ソースコード（`kadai1.c`〜`kadai13-5.c`・`kadai8_model_answer.c`・`error.xlsx`）を総点検した予想試験対策ページです。過去問未入手のため、過去出題例のある**`int`/`double` 混在除算・型変換バグの原因記述**を筆頭に、全課題に潜むバグ発見問題・コード穴埋め・離散化式/安定性解析・4択予想問題（24問）を網羅しています。",examFocusTocLabel:"◎ 予想出題 6大テーマ",examFocusKicker:"PREDICTED EXAM PRIORITY — ALL 13 ASSIGNMENTS",examFocusHeading:"◎ 定期試験 予想必出 6大テーマ",essayTocLabel:"バグ原因・数理記述（6問）",essayKicker:"BUG DIAGNOSIS & LOGICAL EXPLANATION DRILL",essayHeading:"◎ 予想記述対策：バグの発生理由と数値計算の原理",unitsTocLabel:"全13課題 体系解説",unitsKicker:"LECTURE NOTES — KADAI 01 TO KADAI 13",unitsHeading:"全13課題・Cプログラム＆数値計算法 詳細解説",quizTocLabel:"4択予想問題（24問）",exercisesTocLabel:"予想試験問題 15題＋解答",exercisesKicker:"PREDICTED EXAM PROBLEMS & SOLUTIONS",exercisesHeading:"予想試験問題（バグ記述・コード穴埋め・数理計算）",examHighlights:[{tag:"最頻出バグ［過去出題あり］",title:"int / double 混在除算とキャスト順序の罠",summary:"整数同士の除算は小数点以下が切り捨てられ、結果が `0` や `1` になる。`(double)(m/n)` は除算後のキャストなので手遅れ。`RAND_MAX+1` の32bit整数オーバーフローにも要注意。",keyFormula:"$$\\text{NG: } \\texttt{(double)(m/n)} \\quad\\longrightarrow\\quad \\text{OK: } \\texttt{(double)m / n} \\;\\text{or}\\; \\texttt{1.0 * m / n}$$",targetAnchor:"#drill-int-div"},{tag:"構造バグ［複数課題共通］",title:"同時更新（一時配列）vs インプレース上書き",summary:"CA・ライフゲーム・マンデルブロ・連立ODE・拡散/反応拡散では、現世代を `u0` や `xt, yt` に退避しないと新旧値が混ざる。逆に**ガウス-ザイデル法だけは意図的に新値を使う**。",keyFormula:"$$u_i^{(n+1)} = F\\!\\left(u_{i-1}^{(n)},\\, u_i^{(n)},\\, u_{i+1}^{(n)}\\right) \\quad\\text{（一時配列で同時更新）}$$",targetAnchor:"#drill-simultaneous"},{tag:"課題4・5・7［乱数＆統計］",title:"モンテカルロ収束則・中心極限定理・I/Oの罠",summary:"円周率推定の相対誤差は $N^{-1/2}$ に比例し、精度を1桁上げるのに試行回数は100倍必要。`grand()` は一様乱数12個の和から `6` を引く。`fscanf` の `%lf`・`&`・`EOF` 判定順序も頻出。",keyFormula:"$$\\text{Error} \\propto N^{-1/2}, \\qquad z = \\sum_{i=1}^{12} x_i - 6 \\sim \\mathcal{N}(0, 1)$$",targetAnchor:"#unit-mc-rw"},{tag:"課題8［線形代数］",title:"最小二乗法・正規方程式・ガウスの消去法",summary:"計画行列 $\\mathbf{X}$ の最終列を `1.0` にして切片を組み込み、正規方程式をガウスの消去法（前進消去＋後退代入）で解く。行列の次元 `m` と `n` の取り違えやゼロ初期化忘れが狙われる。",keyFormula:"$$(\\mathbf{X}^T \\mathbf{X})\\mathbf{w} = \\mathbf{X}^T \\mathbf{y}, \\qquad R^2 = \\frac{\\text{Var}(\\hat{y})}{\\text{Var}(y)} = r_{y,\\hat{y}}^2$$",targetAnchor:"#unit-least-squares"},{tag:"課題9・10［常微分方程式］",title:"オイラー・ホイン・RK4の誤差次数と2階連立化",summary:"刻み幅 $h$ を $1/10$ にしたとき、誤差はオイラー $1/10$・ホイン $1/100$・4次RK $1/10000$ 倍になる。2階ODEは位置・速度の1階連立系へ変換し、角度は必ずラジアンにする。",keyFormula:"$$\\text{誤差次数: } \\text{Euler } O(h),\\quad \\text{Heun } O(h^2),\\quad \\text{RK4 } O(h^4)$$",targetAnchor:"#unit-ode"},{tag:"課題11〜13［偏微分方程式］",title:"5点ラプラシアン・SOR加速・FTCS安定性条件",summary:"静電ポアソンの符号 `+ h*h*rho/eps0`、SOR加速パラメータ $0 \\lt \\omega \\lt 2$（最適値 `1.94`）、拡散方程式の安定性限界（1D: `0.005`、2D: `0.0025`）と周期境界ゴーストセル `[N+2]`。",keyFormula:"$$\\Delta t \\le \\frac{(\\Delta x)^2}{2D} \\;(\\text{1D}), \\qquad \\Delta t \\le \\frac{(\\Delta x)^2}{4D} \\;(\\text{2D}), \\qquad 0 \\lt \\omega \\lt 2$$",targetAnchor:"#drill-stability"}],examStrategy:{tocLabel:"バグ診断の鉄則＆全13課題マップ",kicker:"EXAM PREDICTION & BUG-CHECK STRATEGY",heading:"定期試験 予想出題マップ＆バグ原因記述の鉄則",rules:[{severity:"danger",badge:"鉄則1｜最頻出バグ",title:"整数除算・キャスト順序・オーバーフローを疑え",detail:"割り算 `/` を見たら**左辺の型ではなく左右のオペランドの型**を必ず確認！`m/n`・`(double)(m/n)`・`i/NX`・`4/3`・`1/6`・`L/N`（`L` が整数マクロのとき `0`）はすべて切り捨てバグになる。`RAND_MAX+1` や `k*=10`（$10^9$ 超）の32bit `int` オーバーフロー、`long long` を `%ld` で出力する書式不一致も要チェック。"},{severity:"danger",badge:"鉄則2｜同時更新",title:"一時配列 `temp`/`u0`/`xt,yt` の有無と唯一の例外",detail:"CA（`cell_temp`）、ライフゲーム（`cell_temp`）、複素反復（`xt, yt`）、アフィン変換（`xt, yt`）、連立ODE（`x0, y0`）、ヤコビ法（`phi0`）、拡散・反応拡散（`u0, uu, vv`）では**全要素を現世代の値で計算する**ため一時退避が必須。例外は**ガウス-ザイデル法・SOR法**のみで、既に更新された `phi[i-1][j]` と `phi[i][j-1]` を意図的に使う。"},{severity:"danger",badge:"鉄則3｜配列境界",title:"`[N]` / `[N+1]` / `[N+2]` の違いと範囲外アクセス",detail:"課題1・3・6・7・8は `0..N-1` の **`[N]`**。課題11・12（節点ベース分割 $N$ 区間）は `0..N` の **`[N+1]`**。課題2・13（両端ゴーストセル）は `0..N+1` の **`[N+2]`**（内部更新は `1..N`）。また `x >= XMAX` のとき `x = XMAX` ではなく `x = XMAX - 1`、`writeVtk` での添字クリップ忘れによるセグフォにも注意。"},{severity:"warn",badge:"鉄則4｜スコープ・I/O",title:"寿命・`fscanf`・累積変数の初期化漏れを点検",detail:"ローカル変数は関数を抜けると破棄される（再呼出で値がリセット）。`fscanf` で `double` を読むときは `%f` ではなく **`%lf`**、`&x[i]` のアドレス演算子 `&` 必須（ただし文字列配列 `filename` は先頭アドレスなので不要）。`while (n < 4096 && fscanf(...) != EOF)` の短絡順序、反復ループ内の **`error = 0.0;`** リセット忘れも典型的なバグ。"},{severity:"warn",badge:"鉄則5｜物理・数値",title:"安定性 $\\Delta t$・ラジアン・符号・ノイズ範囲を確認",detail:"拡散方程式で `DT` が $\\Delta x^2/(2D)$（1D）や $\\Delta x^2/(4D)$（2D）を超えると数値振動が指数発散し `NaN`/異常終了する。`sin`/`cos` に度数法をそのまま渡すバグ（`deg * M_PI / 180.0` 必須）、ポアソン方程式 $\\Delta\\phi = -\\rho/\\varepsilon_0$ の符号反転、Gray-Scott の非負ノイズ（`+0.1*urand()`）vs BZの $\\pm 1\\%$ ノイズも区別。"},{severity:"warn",badge:"鉄則6｜記述の型",title:"バグ原因記述は「現象 → 原因 → 修正コード」の3段で書く",detail:"記述問題で満点を取るには ①**何が起きるか**（例：常に `0.0` になる／左右非対称に歪む／値が発散して `NaN` になる）、②**なぜ起きるか**（例：C言語の規約で `int` 同士の除算は先に整数演算され小数部が切り捨てられるため）、③**どう直すか**（例：`(double)m / n` または `1.0 * m / n` とする）の3要素を必ずセットで書く。"}],trendTable:{headers:["課題・テーマ","核となる数理・アルゴリズム","狙われやすいバグ・罠","予想される試験問題タイプ"],rows:[["**課題1・2**<br/>1D CA（ルール90）<br/>ライフゲーム","XOR遷移 `cell_temp[i-1] != cell_temp[i+1]`、ムーア8近傍、`init/dump/update` 関数分割","一時配列 `cell_temp` なしの逐次上書き、ローカル変数の寿命リセット、`i=0, N-1` 更新ミス","バグ記述（同時更新・スコープ）／第0〜3世代トレース"],["**課題3**<br/>マンデルブロ集合<br/>ジュリア集合","$z_{n+1}=z_n^2+c$ の実部・虚部分解、発散判定 $|z_n|^2 \\gt 4$、拡大 $2^{20}$、回転 $\\theta=2\\pi k/180$","`i/NX` の整数除算、`xt, yt` なしで `x` を先に更新、`a,b` と `x,y` の固定/変動取り違え、PDFの `NAMX`/二重宣言","バグ記述（`x` 先更新・整数除算）／コード穴埋め・2集合の対比"],["**課題4**<br/>モンテカルロ法<br/>乱数・超球体積","`urand()`、`dice()`、`grand()`（12個和−6）、$\\pi$推定、誤差 $\\propto N^{-1/2}$、積分・$d$次元超球","`rand()/(RAND_MAX+1)` のオーバーフロー、`4*(N_in/n)`、`4/3`、`k*=10` の `int` オーバーフロー、`srand()` 混入、`y*y <= x` で `sqrt` 使用禁止","バグ記述（型変換・`RAND_MAX`）／誤差計算（精度10倍に $N$ 100倍）／CLT導出"],["**課題5**<br/>ランダムウォーク<br/>ブラウン運動","2D等確率4方向移動、CSVリダイレクト、$\\mathbf{r}(t+h)=\\mathbf{r}(t)+\\alpha\\mathbf{z}$、MP・MSD","`mpx, mpy, msd` の毎ステップ `0.0` 初期化忘れ、CSV出力の書式・区切りミス、`sqrt(2)` を `1/sqrt(2)` でなく整数除算","コード穴埋め／$\\alpha=1/\\sqrt{2}$ のとき $\\text{MSD}(t)=t$ となる導出"],["**課題6**<br/>DLA・反射/周期境界<br/>バーンズリーのシダ","反射境界 vs 周期境界、吸着判定 `s[x0][y0]=1`、非等方確率 25:25:28:22、4アフィン変換","境界はみ出しを `XMAX` に戻す（`XMAX-1` が正解）、累積確率 `0.01, 0.86, 0.93` ミス、`xt, yt` 同時更新漏れ、グリッド範囲チェック漏れ","バグ記述（配列範囲外・境界処理）／アフィン変換コード穴埋め"],["**課題7**<br/>ファイル入出力<br/>基本統計量","`fopen/fscanf/fclose`、`EOF` 終了、平均・分散（展開式）・共分散・相関係数・中央値","`%f` と `%lf` 混同、`&x[i]` の `&` 忘れ、`fp == NULL` 未確認、`fscanf` と `n<4096` の評価順、`sum/m` の型、ソートで元配列破壊","バグ記述（`fscanf`・`EOF`・短絡評価）／分散・相関係数関数穴埋め"],["**課題8**<br/>最小二乗法<br/>ガウスの消去法","$(\\mathbf{X}^T\\mathbf{X})\\mathbf{w}=\\mathbf{X}^T\\mathbf{y}$、転置・積、前進消去/後退代入、決定係数 $R^2$","行列次元 `m` と `n` の逆転、積配列 `c[i]`, `C[i][j]` の `0.0` 初期化忘れ、切片列 `X[i][n-1]=1.0` 忘れ、ピボット `p=0` 除算、テンプレートの `;` 抜け","コード穴埋め（次元指定・消去ループ）／正規方程式導出・$R^2=r^2$"],["**課題9**<br/>常微分方程式1<br/>Euler/Heun/RK4","1次オイラー、2次ホイン、4次ルンゲ-クッタ、両対数誤差評価（`%g`）、応用3題","`(1/6)*(...)` が `0` になる整数除算、`k2`〜`k4` の係数・引数ミス（`0.5*k1*h`）、`n=(int)((t1-t0)/h)` の浮動小数丸め誤差、`x` 更新後に `k2` 計算","誤差次数計算（$h\\to h/10$）／RK4・ホイン法コード穴埋め"],["**課題10**<br/>常微分方程式2<br/>連立・2階・蔵本","ロトカ-ヴォルテラ、SIR、BZ、3Dニューロン、空気抵抗投射、バネ-ダンパ、蔵本モデル（Euler/RK4）","`x` 更新後の値で `y` を更新するバグ（PDF明記）、角度のラジアン未変換、`do..while` 終了条件、減衰係数 `c` の分類混同","バグ記述（連立Euler先更新）／2階→1階連立化／臨界減衰の物理的意味"],["**課題11**<br/>Poisson方程式<br/>Jacobi / GS / SOR","2階中央差分、5点ステンシル、$\\Delta\\phi=-\\rho/\\varepsilon_0$、ヤコビ→ガウス-ザイデル→SOR（$\\omega=1.94$）","電磁気符号 `+h*h*rho/eps0` の反転、`error = 0.0` のリセット位置ミス、`omega` が `(0,2)` 外で発散、`L/N` の整数除算、境界セルを上書き","3手法の更新式比較・穴埋め／収束判定・`omega` 役割記述"],["**課題12**<br/>拡散方程式<br/>1D/2D FTCS・安定性","時間前進＋空間中央差分（FTCS）、ディリクレ vs 周期境界、フォン・ノイマン安定性 $\\Delta t \\le \\Delta x^2/(2D)$","`DT=0.006` での数値発散（`NaN`）と `writeVtk` 配列外アクセス、周期境界を毎ステップ適用し忘れ、一時配列 `u0` なし","安定性条件の計算（1D/2D上限値）／`dt=0.004, 0.005, 0.006` の結果記述"],["**課題13**<br/>反応拡散方程式<br/>BZ・Gray-Scott","拡散項＋反応項、ゴーストセル `[N+2]`、Fisher-KPP、BZ渦巻波、Gray-Scottチューリングパターン","`u[0]=u[N]; u[N+1]=u[1];` を `u[N-1]` と混同、グローバル `u` と仮引数名衝突、ノイズ範囲（BZ $\\pm 1\\%$ vs GS $+0.1$ 非負）、`init()` 後の `pbc()` 忘れ","ゴーストセル境界条件の実装・穴埋め／反応項コード・パターン条件"]]}},essayDrills:[{id:"int-div",badge:"予想記述 01｜過去出題テーマ直撃",title:"int / double 混在の除算・キャスト順序・RAND_MAX+1.0 のバグ原因",situation:"次の4つのコード片は、本講義の課題で実際に起こりうる典型的な型変換・除算バグである。それぞれ「なぜ期待した値にならないのか」「どう修正すべきか」を論理的に説明せよ。<br/>(1) `int m = 3, n = 2; double x = (double)(m / n);`（課題4）<br/>(2) `a = CX - LX/2.0 + LX * (i / NX);`（課題3：`i, NX` は `int`）<br/>(3) `double v = (4 / 3) * M_PI;`、`xrk = xrk + (1 / 6) * (k1 + 2*k2 + 2*k3 + k4) * h;`（課題4-6・9-3）<br/>(4) `double urand(void) { return rand() / (RAND_MAX + 1); }`（課題4）",svg:`<svg viewBox="0 0 560 270" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="整数除算とキャスト順序の比較図">
  <rect x="0" y="0" width="560" height="270" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="26" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">C言語における演算子の評価順序と型昇格（int vs double）</text>

  <rect x="24" y="46" width="248" height="104" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.4"/>
  <text x="148" y="68" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="600" font-family="sans-serif">NG: 除算の後にキャスト</text>
  <text x="148" y="92" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">x = (double)(m / n);</text>
  <text x="148" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="sans-serif">① (3 / 2) → int型で 1 に切捨て</text>
  <text x="148" y="134" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="600" font-family="sans-serif">② (double)1 → 1.0（誤差 −0.5！）</text>

  <rect x="288" y="46" width="248" height="104" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.4"/>
  <text x="412" y="68" text-anchor="middle" fill="#86efac" font-size="12" font-weight="600" font-family="sans-serif">OK: 除算の前に片方を double 化</text>
  <text x="412" y="92" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">x = (double)m / n;</text>
  <text x="412" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="sans-serif">① (double)3 → 3.0 へ型変換</text>
  <text x="412" y="134" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="600" font-family="sans-serif">② 3.0 / 2 → 3.0 / 2.0 = 1.5（正確）</text>

  <rect x="24" y="166" width="512" height="86" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="40" y="188" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">課題横断で見落としやすい「0になる整数除算・オーバーフロー」一覧</text>
  <text x="40" y="210" fill="#e2e8f0" font-size="11" font-family="monospace">i / NX        → 0 (0 &lt;= i &lt; NX)  → 正: (double)i / NX</text>
  <text x="40" y="226" fill="#e2e8f0" font-size="11" font-family="monospace">4 / 3, 1 / 6  → 1, 0             → 正: 4.0 / 3.0, 1.0 / 6.0</text>
  <text x="40" y="242" fill="#e2e8f0" font-size="11" font-family="monospace">RAND_MAX + 1  → int溢出で負数化   → 正: RAND_MAX + 1.0 (double昇格)</text>
</svg>`,logicSteps:[{step:"Step 1：左辺の型ではなく、演算子 `/` の左右の型だけで演算が決まる",detail:"C言語では、代入先の変数 `x` が `double` 型であっても、右辺の `m / n` はまず**オペランド（`m` と `n`）の型**で評価される。両方が `int` なら整数除算となり小数点以下が切り捨てられる。"},{step:"Step 2：`(double)(m / n)` はカッコ内の整数除算が先に終わる",detail:"カッコにより `m / n` が優先評価されて `1`（または `i / NX` なら `0`）になった**後で** `double` 型に変換されるため、`1.0` や `0.0` にしかならない。同様に `4.0 * (N_in / n)`（課題4-4）や `LX * (i / NX)`（課題3-1）も先に `0` になる。"},{step:"Step 3：定数リテラル同士の除算 `(4 / 3)`・`(1 / 6)` も整数演算",detail:"変数を使わずリテラルで書いても `4` と `3`、`1` と `6` は `int` リテラルである。`4 / 3 == 1`、`1 / 6 == 0` となるため、`4.0 / 3.0` や `/ 6.0` のように小数点を付けて `double` リテラルにする必要がある。"},{step:"Step 4：`RAND_MAX + 1` の32bit符号付き整数オーバーフロー",detail:"大学サーバ等では `RAND_MAX = 2147483647`（$2^{31}-1$、32bit符号付き `int` の最大値）。整数リテラル `1` を足すとオーバーフローを起こし未定義動作（多くは `-2147483648`）になる。`1.0` を足すことで先に `double` 型に昇格し、安全に `[0, 1)` の実数乱数が得られる。"}],modelAnswer:"C言語では代入先の変数の型ではなく、除算演算子 `/` の左右のオペランドの型によって演算種別が決まり、`int` 型同士の除算は小数点以下が切り捨てられる。そのため、(1) `(double)(m / n)` は先に整数除算 `3 / 2 = 1` が実行されてから `double` に変換され `1.0` となる。正しくは `(double)m / n` または `1.0 * m / n` とし、除算前に一方を `double` 型へ昇格させる。(2) `i / NX` は `0 ≤ i < NX` の全範囲で整数除算により `0` となり、全画素が同一座標 `a = CX - LX/2.0` を指してしまうため、`((double)i / NX)` と修正する。(3) `4 / 3` は `1`、`1 / 6` は `0` となるため、`4.0 / 3.0` や `1.0 / 6.0` と記述する。(4) `RAND_MAX` は32bit符号付き `int` の最大値 `2147483647` であるため、`RAND_MAX + 1` は整数オーバーフローを起こして負数（`-2147483648` 等）になり、期待する `[0, 1)` の乱数が得られない。`RAND_MAX + 1.0` とすれば `double` 型へ自動昇格され、オーバーフローと整数除算の両方を防げる。"},{id:"simultaneous",badge:"予想記述 02｜複数課題にまたがる構造バグ",title:"同時更新（一時配列）を忘れたときのバグと、ガウス-ザイデル法との対比",situation:"課題1（一次元CA）・課題3（マンデルブロ）・課題10（連立ODE）・課題12（拡散方程式）では一時配列や一時変数で現世代の値を退避している。退避を忘れた場合にどのようなバグが発生するか述べよ。また、課題11-3のガウス-ザイデル法では退避済みの新値をあえて利用する理由と対比して説明せよ。",svg:`<svg viewBox="0 0 560 270" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同時更新と逐次上書きの比較図">
  <rect x="0" y="0" width="560" height="270" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="26" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">配列更新時の「新旧値の混在バグ」とガウス-ザイデル法の違い</text>

  <rect x="24" y="48" width="250" height="118" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.3"/>
  <text x="149" y="69" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="600" font-family="sans-serif">NG: 一時配列なし（逐次上書き）</text>
  <rect x="44" y="84" width="60" height="32" rx="4" fill="#fb7185" fill-opacity="0.25" stroke="#fb7185"/>
  <text x="74" y="104" text-anchor="middle" fill="#fda4af" font-size="11" font-family="monospace">u[i-1]</text>
  <rect x="119" y="84" width="60" height="32" rx="4" fill="#334155" stroke="#94a3b8"/>
  <text x="149" y="104" text-anchor="middle" fill="#f8fafc" font-size="11" font-family="monospace">u[i]</text>
  <rect x="194" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="224" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u[i+1]</text>
  <text x="74" y="132" text-anchor="middle" fill="#fda4af" font-size="10" font-family="sans-serif">新(t+dt)</text>
  <text x="149" y="132" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">更新対象</text>
  <text x="224" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="sans-serif">旧(t)</text>
  <text x="149" y="154" text-anchor="middle" fill="#fda4af" font-size="10.5" font-family="sans-serif">左右の時刻がズレて非対称・別法則に！</text>

  <rect x="286" y="48" width="250" height="118" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="411" y="69" text-anchor="middle" fill="#86efac" font-size="12" font-weight="600" font-family="sans-serif">OK: 一時配列 u0 を参照（同時更新）</text>
  <rect x="306" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="336" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u0[i-1]</text>
  <rect x="381" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="411" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u0[i]</text>
  <rect x="456" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="486" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u0[i+1]</text>
  <text x="411" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="sans-serif">3点すべて同一時刻 t の値</text>
  <text x="411" y="154" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">対称性・時間発展の整合性が保たれる</text>

  <rect x="24" y="182" width="512" height="70" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.7"/>
  <text x="40" y="204" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">例外：課題11-3 ガウス-ザイデル法（定常問題の反復解法）</text>
  <text x="40" y="224" fill="#e2e8f0" font-size="11" font-family="sans-serif">解きたいのは時間発展ではなく、最終的に到達する定常解 Δφ = −ρ/ε₀。</text>
  <text x="40" y="242" fill="#e2e8f0" font-size="11" font-family="sans-serif">更新済みの phi[i-1][j], phi[i][j-1] を即座に使うことで収束が速まる（ヤコビ法の約2倍）。</text>
</svg>`,logicSteps:[{step:"Step 1：課題1（ルール90）・課題12（拡散）で一時配列を忘れた場合",detail:"`for (i=1; i<N-1; i++)` で `i` を左から順に更新するとき、`cell[i]` を直接書き換えると、次の `i+1` の計算で参照する `cell[i-1]` は**すでに次世代の値**になっている。その結果、本来の対称なルール90（シェルピンスキーの三角形）や等方拡散が壊れ、走査方向（右方向）へ偏った別シミュレーションになる。"},{step:"Step 2：課題3（マンデルブロ）で `xt, yt` を使わない場合",detail:"`x = x*x - y*y + a; y = 2.0*x*y + b;` と書くと、2行目の `x` に**更新後の $x_{n+1}$** が入り、虚部 $y_{n+1}$ が全く別の漸化式になってしまう。課題6-5のバーンズリーのシダのアフィン変換も全く同じバグを起こす。"},{step:"Step 3：課題10（連立ODE）のPDF「*注意」のバグ",detail:"`x = x + f(t,x,y)*h; y = y + g(t,x,y)*h;` とすると、`g` に時刻 $t+h$ の `x` と時刻 $t$ の `y` が混在して渡される（これはシンプレクティック・オイラーに似た別の更新法であり、通常のオイラー法としては誤り）。`x0 = x; y0 = y;` と退避必須。"},{step:"Step 4：なぜガウス-ザイデル法・SOR法だけは新値を使ってよいのか",detail:"ポアソン方程式は時間発展ではなく**定常状態（連立一次方程式 $\\mathbf{A}\\mathbf{x}=\\mathbf{b}$ の解）**を反復で求める問題である。収束後の固定点は同じなので、新しい近似値 `phi[i-1][j], phi[i][j-1]` を直ちに反映させた方が誤差の伝搬が速くなり、反復回数を減らせる。ただし**収束判定 `error` の計算用には依然として `phi0` の退避が必要**。"}],modelAnswer:"CA（課題1・2）・拡散/反応拡散方程式（課題12・13）・複素漸化式（課題3）・連立ODE（課題10）はすべて、時刻 $t$ の全要素の値から時刻 $t+\\Delta t$ の値を同時に決定するアルゴリズムである。一時配列 `cell_temp` / `u0` や一時変数 `xt, yt` / `x0, y0` を用いずに直接上書きすると、既に更新された新世代の値（例：`u[i-1]` や `x`）と未更新の現世代の値（例：`u[i+1]` や `y`）が同一ステップの計算に混在し、本来の対称性や微分方程式の離散化が破綻して誤った結果（右方向への偏りや別図形・別軌道）になる。一方、課題11-3のガウス-ザイデル法（およびSOR法）は、時間発展の履歴ではなく定常状態の連立一次方程式の解を反復法で求める手法であり、収束先の解自体は同じであるため、既に更新されたより新しい値 `phi[i-1][j]`・`phi[i][j-1]` を即座に利用することでヤコビ法より少ない反復回数で収束させることができる（なお収束判定 `phi[i][j] - phi0[i][j]` を計算するため `phi0` の保存自体は必要である）。"},{id:"scope-io",badge:"予想記述 03｜C言語の基礎仕様バグ",title:"変数のスコープ・寿命・`fscanf` の罠・累積変数のリセット漏れ",situation:'次の4つのバグについて、実行時の振る舞いと原因・修正方法を答えよ。<br/>(1) 課題1のサンプルコード1：`add(10)` の次に `add(90)` を呼んでも2回目が `sum = 100` ではなく `sum = 90` と表示される。<br/>(2) 課題7-1：`double x; fscanf(fp, "%f", &x);` や `fscanf(fp, "%lf", x);` と書いた。<br/>(3) 課題7-3：`while (fscanf(fp, "%lf", &x[n]) != EOF && n < 4096) n++;`（4096行超のデータ入力時）。<br/>(4) 課題11-1：反復ループ `for (step=1; ...)` の**外側**で `double error = 0.0;` と初期化し、ループ内でリセットし忘れた。',svg:`<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="スコープ・寿命・ファイル入出力バグの図解">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">ローカル変数の寿命と fscanf / 配列境界・短絡評価の落とし穴</text>

  <rect x="24" y="42" width="248" height="106" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-opacity="0.7"/>
  <text x="148" y="63" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">ローカル変数の寿命（課題1）</text>
  <text x="38" y="84" fill="#cbd5e1" font-size="10.5" font-family="monospace">1回目 add(10): gokei=0 → 10 → 破棄</text>
  <text x="38" y="102" fill="#fda4af" font-size="10.5" font-family="monospace">2回目 add(90): gokei=0 → 90 → 破棄</text>
  <text x="38" y="122" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">return 時にメモリ解放されるため</text>
  <text x="38" y="138" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">前回の値は保持されない（sum = 90）</text>

  <rect x="288" y="42" width="248" height="106" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.7"/>
  <text x="412" y="63" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">fscanf / scanf の型とアドレス（課題7）</text>
  <text x="302" y="84" fill="#fda4af" font-size="10.5" font-family="monospace">NG: fscanf(fp, "%f", &amp;x); // double</text>
  <text x="302" y="102" fill="#fda4af" font-size="10.5" font-family="monospace">NG: fscanf(fp, "%lf", x); // &amp;漏れ</text>
  <text x="302" y="122" fill="#86efac" font-size="10.5" font-family="monospace">OK: fscanf(fp, "%lf", &amp;x);</text>
  <text x="302" y="138" fill="#86efac" font-size="10.5" font-family="monospace">OK: scanf("%s", filename); // 配列名</text>

  <rect x="24" y="162" width="512" height="86" rx="8" fill="#1f1218" stroke="#fb7185" stroke-opacity="0.8"/>
  <text x="40" y="183" fill="#fda4af" font-size="11.5" font-weight="600" font-family="sans-serif">短絡評価の順序逆転によるバッファオーバーフロー（課題7-3）</text>
  <text x="40" y="205" fill="#fda4af" font-size="10.5" font-family="monospace">NG: while (fscanf(fp, "%lf", &amp;x[n]) != EOF &amp;&amp; n &lt; 4096) n++;</text>
  <text x="40" y="222" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">→ n == 4096 のとき、先に &amp;x[4096] へ書き込んでから n &lt; 4096 を判定してしまう！</text>
  <text x="40" y="239" fill="#86efac" font-size="10.5" font-family="monospace">OK: while (n &lt; 4096 &amp;&amp; fscanf(fp, "%lf", &amp;x[n]) != EOF) n++;</text>
</svg>`,logicSteps:[{step:"Step 1：スコープ（見える範囲）と寿命（メモリが存在する期間）",detail:"`add` 関数内の `int gokei = 0;` はローカル変数であり、関数呼出のたびに確保され `return` で破棄される。そのため2回目の `add(90)` でも再び `0` から始まり `90` を返す。累積させたいならグローバル変数 `int sum;` にするか、`main` 側で `sum += add(x);` と加算する。"},{step:"Step 2：`fscanf` の `%lf` とアドレス渡し `&`",detail:'`printf` では `float` が自動で `double` に昇格するため `%f` が使えるが、**`fscanf` / `scanf` では `double` 型に `%lf` が必須**（`%f` だと4バイトの `float` と誤認してメモリ破壊・ゴミ値）。また変数には `&x` や `&x[i]` が必須。一方 `char filename[32]` は配列名自体が先頭アドレスなので `scanf("%s", filename)` に `&` は不要。'},{step:"Step 3：論理積 `&&` の左から右への短絡評価（Short-circuit）",detail:"`A && B` では `A` が偽なら `B` は評価されない。配列サイズが `4096`（有効添字 `0..4095`）のとき、境界チェック **`n < 4096` を左側**に置けば `n == 4096` で即座にループが止まり、`&x[4096]` への範囲外書き込みを防げる。"},{step:"Step 4：累積変数 `error = 0.0`・`mpx = 0.0` のリセット位置",detail:"課題11の収束判定 `error += (phi - phi0)*(phi - phi0)` を毎 `step` ゼロ初期化しないと、前ステップまでの誤差が永久に蓄積され続け、`error < epsilon` の終了条件を**永遠に満たさず最大100万回まで回り続ける**。課題5-3の `mpx, mpy, msd` や課題8の `c[i], C[i][j]` も同様。"}],modelAnswer:'(1) `add` 関数内の `gokei` はローカル変数であり、関数が呼ばれるたびにメモリが確保・`0` 初期化され、`return` 時に破棄される（変数の寿命）。したがって2回目の `add(90)` でも前回の `10` は保持されず `90` が返る。累積するにはグローバル変数にするか、呼び出し側で `sum += ...` と加算する必要がある。(2) `fscanf` で `double` 型に `%f` を指定すると4バイトの `float` 型として書き込まれ値が壊れるため `%lf` が必須。また `fscanf` は書き込み先のメモリアドレスを必要とするため `&x` を渡す（`filename` のような配列名は先頭アドレスを表すので `&` 不要）。(3) 課題7-3の条件式は左の `fscanf` が先に評価されるため、`n == 4096` のとき範囲外 `&x[4096]` に書き込んでから `n < 4096` で偽となるバッファオーバーフローを起こす。`n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF` の順に書くことで短絡評価が効き安全に停止する。(4) `error` が毎反復で `0.0` にリセットされないため過去のステップの誤差が単調増加で累積し続け、収束条件 `error < epsilon` が永久に満たされず最大反復回数まで終了しなくなる。`for (step=1; ...)` の内部で毎回 `error = 0.0;` と初期化すべきである。'},{id:"mc-clt",badge:"予想記述 04｜課題4・5（確率・統計の数理）",title:"モンテカルロ法の誤差 $O(N^{-1/2})$ と「一様乱数12個の和−6」の根拠",situation:"課題4-3の標準正規乱数生成関数 `grand()` は「$[0,1)$ の一様乱数を12個加えて6を引く」という手順をとる。平均・分散を計算してこの式が妥当である理由を説明せよ。また、課題4-4（`error.xlsx`）の円周率推定で両対数グラフの累乗近似式の指数 $b$ が $-0.5$ に近くなる意味と、誤差を $1/10$ にするのに必要な試行回数の倍率を答えよ。",svg:`<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="モンテカルロ法の誤差 N^-0.5 と error.xlsx の実測データ">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">課題4-4 error.xlsx 両対数プロット（相対誤差 ∝ N^(−0.5)）</text>

  <line x1="78" y1="218" x2="342" y2="218" stroke="#64748b" stroke-width="1.2"/>
  <line x1="78" y1="48" x2="78" y2="218" stroke="#64748b" stroke-width="1.2"/>

  <line x1="78" y1="175" x2="342" y2="175" stroke="#1e293b" stroke-dasharray="3 3"/>
  <line x1="78" y1="132" x2="342" y2="132" stroke="#1e293b" stroke-dasharray="3 3"/>
  <line x1="78" y1="89" x2="342" y2="89" stroke="#1e293b" stroke-dasharray="3 3"/>

  <line x1="90" y1="68" x2="328" y2="196" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="255" y="132" fill="#7dd3fc" font-size="11" font-family="sans-serif">理論傾き b = −0.5</text>
  <text x="255" y="147" fill="#7dd3fc" font-size="10" font-family="sans-serif">(y = a · N^(−0.5))</text>

  <polyline fill="none" stroke="#86efac" stroke-width="1.8" points="92,72 120,88 148,100 176,82 204,174 232,175 260,145 288,168 316,204"/>
  <circle cx="92" cy="72" r="3.5" fill="#86efac"/>
  <circle cx="120" cy="88" r="3.5" fill="#86efac"/>
  <circle cx="148" cy="100" r="3.5" fill="#86efac"/>
  <circle cx="176" cy="82" r="3.5" fill="#86efac"/>
  <circle cx="204" cy="174" r="3.5" fill="#86efac"/>
  <circle cx="232" cy="175" r="3.5" fill="#86efac"/>
  <circle cx="260" cy="145" r="3.5" fill="#86efac"/>
  <circle cx="288" cy="168" r="3.5" fill="#86efac"/>
  <circle cx="316" cy="204" r="3.5" fill="#86efac"/>

  <text x="92" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10</text>
  <text x="148" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10³</text>
  <text x="204" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10⁵</text>
  <text x="260" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10⁷</text>
  <text x="316" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10⁹</text>
  <text x="210" y="251" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="sans-serif">試行回数 N（対数軸）</text>

  <text x="70" y="75" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻²</text>
  <text x="70" y="118" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻³</text>
  <text x="70" y="161" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻⁴</text>
  <text x="70" y="204" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻⁵</text>
  <text x="22" y="135" text-anchor="middle" fill="#cbd5e1" font-size="10.5" transform="rotate(-90 22 135)" font-family="sans-serif">相対誤差（対数軸）</text>

  <rect x="360" y="54" width="180" height="164" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="450" y="76" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">中心極限定理（12個和−6）</text>
  <text x="372" y="100" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">X_i ~ U[0, 1)</text>
  <text x="372" y="118" fill="#7dd3fc" font-size="10.5" font-family="sans-serif">E[X_i] = 1/2,  Var(X_i) = 1/12</text>
  <line x1="372" y1="130" x2="528" y2="130" stroke="#334155"/>
  <text x="372" y="148" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">Z = Σ(i=1..12) X_i − 6</text>
  <text x="372" y="168" fill="#86efac" font-size="10.5" font-weight="600" font-family="sans-serif">E[Z] = 12×(1/2) − 6 = 0</text>
  <text x="372" y="186" fill="#86efac" font-size="10.5" font-weight="600" font-family="sans-serif">Var(Z) = 12×(1/12) = 1</text>
  <text x="372" y="206" fill="#94a3b8" font-size="9.5" font-family="sans-serif">※ 値域は [−6, +6) で有限</text>
</svg>`,logicSteps:[{step:"Step 1：一様分布 $U[0,1)$ の期待値と分散（課題4-1でも確認）",detail:"確率密度 $p(x)=1\\,(0\\le x\\lt 1)$ より、平均 $E[X]=\\int_0^1 x\\,dx = 1/2$、分散 $V[X]=\\int_0^1 (x-1/2)^2\\,dx = 1/12$。"},{step:"Step 2：独立な12個の和から `6` を引く理由",detail:"独立な確率変数の和は平均・分散ともに足し算できる。12個足すと平均 $12\\times(1/2)=6$、分散 $12\\times(1/12)=1$ となるため、`6` を引くだけでちょうど **平均 `0`・分散 `1`** になり、平方根の割り算が不要になる。中心極限定理により分布形状は標準正規分布 $\\mathcal{N}(0,1)$ に良好に近似される。"},{step:"Step 3：モンテカルロ誤差の $N^{-1/2}$ 則",detail:"円周率推定値 $\\pi_{\\text{MC}} = 4 N_{\\text{in}} / N$ の標準誤差は二項分布の標準偏差より $\\sigma \\propto 1/\\sqrt{N} = N^{-1/2}$ で減少する。両対数グラフでは $\\log(\\text{error}) = \\log a - 0.5\\log N$ の直線になり、傾きが $b \\approx -0.5$ となる。"},{step:"Step 4：課題4-4の実測コードに潜む `int` オーバーフロー注意",detail:"最大試行回数 $N = 10^9$（`1000000000LL`）では、最後の `k *= 10` が $10^{10}$ となり32bit `int`（上限約 $2.14\\times 10^9$）を超える。`long long` 型を使うのが安全（`kadai4-4.c` では `long long n, N, k, N_in;` で回避している）。"}],modelAnswer:"区間 $[0, 1)$ の一様乱数 $X_i$ は平均 $E[X_i] = 1/2$、分散 $V[X_i] = 1/12$ を持つ。これらを独立に12個加えて定数6を引いた $Z = \\sum_{i=1}^{12} X_i - 6$ は、期待値の線形性と独立和の分散の加法性により $E[Z] = 12\\times(1/2) - 6 = 0$、$V[Z] = 12\\times(1/12) = 1$ となり、中心極限定理によって標準正規分布 $\\mathcal{N}(0, 1)$ に近似される（12個という個数は、分散をちょうど1にして標準化の割り算を省けるため選ばれている）。また、モンテカルロ法の相対誤差は $O(N^{-1/2})$ で減衰するため、両対数グラフ上の累乗近似 $y = a N^b$ の指数 $b$ は $-0.5$ に近づく（実際 `error.xlsx` でも $N=10$ の `1.86e-2` から $N=10^9$ の `3.49e-6` までおおよそ $10^{-4}$ 倍に減少）。誤差を $1/10$ にする（有効数字を1桁増やす）には $N^{-1/2} = 1/10$ より試行回数 $N$ を **100倍** にする必要がある。"},{id:"ode-order",badge:"予想記述 05｜課題9・10（ODE誤差＆減衰）",title:"オイラー／ホイン／4次RK法の誤差次数と、質量-バネ-ダンパ系の臨界減衰",situation:"(1) 課題9-4のように $dx/dt = x,\\, x(0)=1$ の時刻 $t=1$ での誤差を刻み幅 $h = 0.1, 0.01, 0.001$ で両対数プロットしたとき、オイラー法・ホイン法・4次ルンゲ-クッタ法の3本の直線の傾きはどうなるか、その意味を含めて説明せよ。<br/>(2) 課題10-6（質量-バネ-ダンパ系 $m=1, k=1$）の $c=0.5, 2, 4$ の運動を分類し、ドアクローザーに臨界減衰（$c=2$）が選ばれる理由を述べよ。",svg:`<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ODE誤差次数と質量バネダンパ系の減衰比較">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="145" y="25" text-anchor="middle" fill="#86efac" font-size="12" font-weight="600" font-family="sans-serif">課題9-4 両対数誤差（h 縮小）</text>
  <line x1="48" y1="215" x2="255" y2="215" stroke="#64748b" stroke-width="1.2"/>
  <line x1="48" y1="45" x2="48" y2="215" stroke="#64748b" stroke-width="1.2"/>
  <line x1="65" y1="62" x2="240" y2="96" stroke="#fb7185" stroke-width="2.2"/>
  <text x="200" y="76" fill="#fda4af" font-size="10" font-family="sans-serif">Euler O(h)</text>
  <line x1="65" y1="88" x2="240" y2="152" stroke="#fcd34d" stroke-width="2.2"/>
  <text x="195" y="128" fill="#fcd34d" font-size="10" font-family="sans-serif">Heun O(h²)</text>
  <line x1="65" y1="126" x2="180" y2="208" stroke="#4ade80" stroke-width="2.2"/>
  <text x="132" y="196" fill="#86efac" font-size="10" font-family="sans-serif">RK4 O(h⁴)</text>
  <text x="65" y="230" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">0.001</text>
  <text x="152" y="230" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">0.01</text>
  <text x="240" y="230" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">0.1</text>
  <text x="152" y="248" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">刻み幅 h（対数軸）</text>

  <line x1="280" y1="18" x2="280" y2="248" stroke="#1e293b" stroke-width="1.5"/>

  <text x="420" y="25" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600" font-family="sans-serif">課題10-6 減衰応答の比較（x(0)=1）</text>
  <line x1="312" y1="165" x2="536" y2="165" stroke="#64748b" stroke-width="1.1"/>
  <line x1="312" y1="50" x2="312" y2="225" stroke="#64748b" stroke-width="1.1"/>
  <text x="304" y="168" text-anchor="end" fill="#94a3b8" font-size="9.5" font-family="monospace">0</text>
  <text x="304" y="74" text-anchor="end" fill="#94a3b8" font-size="9.5" font-family="monospace">1</text>

  <path d="M 312 72 Q 338 72 356 165 T 398 195 T 438 148 T 478 172 T 532 164" fill="none" stroke="#fb7185" stroke-width="2"/>
  <path d="M 312 72 Q 338 75 362 135 T 420 164 L 532 165" fill="none" stroke="#4ade80" stroke-width="2.4"/>
  <path d="M 312 72 Q 355 95 408 134 T 532 158" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="5 3"/>

  <rect x="388" y="54" width="148" height="62" rx="6" fill="#0f172a" stroke="#334155"/>
  <line x1="398" y1="68" x2="418" y2="68" stroke="#fb7185" stroke-width="2"/>
  <text x="424" y="72" fill="#fda4af" font-size="9.5" font-family="sans-serif">c=0.5 不足減衰</text>
  <line x1="398" y1="86" x2="418" y2="86" stroke="#4ade80" stroke-width="2.4"/>
  <text x="424" y="90" fill="#86efac" font-size="9.5" font-family="sans-serif">c=2.0 臨界減衰</text>
  <line x1="398" y1="104" x2="418" y2="104" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="424" y="108" fill="#7dd3fc" font-size="9.5" font-family="sans-serif">c=4.0 過減衰</text>
  <text x="424" y="248" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">時間 t（平衡位置 x=0 への収束）</text>
</svg>`,logicSteps:[{step:"Step 1：全体誤差の次数（Global Truncation Error）",detail:"1ステップあたりの局所誤差はオイラー $O(h^2)$、ホイン $O(h^3)$、4次RK $O(h^5)$。ステップ数 $n = T/h$ を掛けると、全体誤差はそれぞれ **$O(h)$・$O(h^2)$・$O(h^4)$** となる。"},{step:"Step 2：両対数グラフの傾きと実際の数値感",detail:"$\\log(\\text{error}) \\approx p \\log h + C$ より、傾き $p$ はオイラー **1**、ホイン **2**、4次RK **4**。$h$ を $1/10$ にすると誤差はそれぞれ約 **$1/10$、$1/100$、$1/10000$** に激減する（`h=0.001` では4次RKは倍精度浮動小数の丸め誤差限界に近づく場合もある）。"},{step:"Step 3：特性方程式 $m\\lambda^2 + c\\lambda + k = 0$ の判別式",detail:"判別式 $D = c^2 - 4mk$（$m=1, k=1$ より $c^2 - 4$）の符号で分類される。$c=0$ は単振動、$c=0.5$（$D\\lt 0$）は**不足減衰**（振動しながら収束）、$c=2$（$D=0$）は**臨界減衰**、$c=4$（$D\\gt 0$）は**過減衰**（振動せずゆっくり収束）。"},{step:"Step 4：ドアクローザーの設計理由",detail:"不足減衰だとドアがバタンと勢いよく閉まって跳ね返り（振動）危険である。過減衰だと振動はないが閉まるまでに時間がかかりすぎる。臨界減衰は**振動（オーバーシュート）を起こさずに最も速く平衡位置（閉位置）に到達する**境界条件であるため理想的。"}],modelAnswer:"(1) オイラー法は1次、ホイン法は2次、4次ルンゲ-クッタ（RK4）法は4次の解法であり、時刻 $t=1$ における大域誤差はそれぞれ $O(h)$、$O(h^2)$、$O(h^4)$ に従う。したがって両対数グラフ上の直線の傾きは、オイラー法が **1**、ホイン法が **2**、RK4法が **4** となる。これは刻み幅 $h$ を $1/10$ に縮小すると誤差がそれぞれ約 $1/10$・$1/100$・$1/10000$ に減少することを意味し、高次法ほど少ない計算ステップで高精度が得られる。(2) $m\\ddot{x} + c\\dot{x} + kx = 0$（$m=1, k=1$）の特性方程式の判別式は $c^2 - 4mk = c^2 - 4$ である。$c=0.5$ は不足減衰（振動しながら減衰）、$c=2$ は臨界減衰、$c=4$ は過減衰（非振動で緩やかに減衰）である。ドアクローザーに臨界減衰が選ばれるのは、不足減衰のような跳ね返りや衝撃（振動・オーバーシュート）を起こさず、かつ過減衰より遅れることなく**最短時間で静かに閉位置へ戻せる**ためである。"},{id:"stability",badge:"予想記述 06｜課題12・13（PDE安定性・境界）",title:"拡散方程式の安定性限界（$\\Delta t = 0.004, 0.005, 0.006$）と異常終了の理由",situation:"課題12-4（$L=10, N=100, D=1$）において、タイムステップ $\\Delta t$ を `0.004`、`0.005`、`0.006` と変えて1次元拡散方程式のFTCS法を実行した。それぞれどのような結果になるか、フォン・ノイマンの安定性条件と**`writeVtk` 関数内の配列アクセス**の両面から説明せよ。また2次元版（課題12-5）の $\\Delta t$ 上限値も求めよ。",svg:`<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1次元拡散方程式の安定・臨界・発散の比較図">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">FTCS法の安定性パラメータ r = D·Δt / Δx²（Δx = 0.1, D = 1.0）</text>

  <rect x="22" y="46" width="164" height="148" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.4"/>
  <text x="104" y="68" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="600" font-family="sans-serif">Δt = 0.004 (r = 0.4)</text>
  <path d="M 38 150 Q 104 72 170 150" fill="none" stroke="#4ade80" stroke-width="2.2"/>
  <line x1="34" y1="152" x2="174" y2="152" stroke="#475569" stroke-width="1"/>
  <text x="104" y="176" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="600" font-family="sans-serif">r &lt; 0.5：安定に拡散</text>

  <rect x="198" y="46" width="164" height="148" rx="8" fill="#1c1910" stroke="#fcd34d" stroke-width="1.4"/>
  <text x="280" y="68" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">Δt = 0.005 (r = 0.5)</text>
  <path d="M 214 150 Q 247 110 264 100 L 280 95 L 296 100 Q 313 110 346 150" fill="none" stroke="#fcd34d" stroke-width="2.2"/>
  <line x1="210" y1="152" x2="350" y2="152" stroke="#475569" stroke-width="1"/>
  <text x="280" y="176" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="sans-serif">r = 0.5：安定性の境界</text>

  <rect x="374" y="46" width="164" height="148" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.4"/>
  <text x="456" y="68" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="600" font-family="sans-serif">Δt = 0.006 (r = 0.6)</text>
  <polyline fill="none" stroke="#fb7185" stroke-width="2.2" points="390,148 404,132 418,162 432,102 446,170 460,82 474,174 488,108 502,158 518,136"/>
  <line x1="386" y1="152" x2="526" y2="152" stroke="#475569" stroke-width="1"/>
  <text x="456" y="176" text-anchor="middle" fill="#fda4af" font-size="10.5" font-weight="600" font-family="sans-serif">r &gt; 0.5：振動発散・異常終了</text>

  <rect x="22" y="206" width="516" height="44" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="280" y="225" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="monospace">u_new[i] = r · u[i-1] + (1 − 2r) · u[i] + r · u[i+1]</text>
  <text x="280" y="241" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">r &gt; 0.5 だと中央の重み (1 − 2r) が負になり、高周波の交互振動が毎ステップ増幅する</text>
</svg>`,logicSteps:[{step:"Step 1：重み係数 $(1 - 2r)$ が負になると物理法則（最大値原理）が壊れる",detail:"拡散係数比を $r = D\\Delta t / (\\Delta x)^2$ とすると更新式は $u_i^{(n+1)} = r u_{i-1}^{(n)} + (1 - 2r) u_i^{(n)} + r u_{i+1}^{(n)}$。$r \\le 0.5$ なら3点の重みがすべて非負（加重平均）だが、$r \\gt 0.5$ だと中央の係数が負になり、周囲の最小/最大を超えて振動が増幅する。"},{step:"Step 2：課題12-4の数値代入",detail:"$\\Delta x = L/N = 10.0/100 = 0.1,\\, D = 1.0$ より上限は $\\Delta t_{\\max} = \\frac{0.1^2}{2\\times 1.0} = \\mathbf{0.005}$。よって `0.004`（$r=0.4$）は滑らかに安定収束、`0.005`（$r=0.5$）は臨界境界、`0.006`（$r=0.6$）は指数関数的に振動発散する。"},{step:"Step 3：なぜ `kadai12-4_dt0006.c` が異常終了（Segmentation Fault）するのか",detail:"実際のソース `writeVtk()` には **`j = (int)(u[i]/0.01) + 10; uu[i][j] = 1.0;`** という記述があり、`j` の範囲チェック（`0..149`）がない。発散により `u[i]` が負や1.4超になると `j` が配列外添字になり、メモリ破壊・セグメンテーション違反で異常終了する。"},{step:"Step 4：2次元拡散（課題12-5）では上限が半分になる",detail:"2次元では上下左右の4点を使うため $u_{i,j}^{(n+1)} = (1-4r)u_{i,j} + r(u_{i+1,j}+u_{i-1,j}+u_{i,j+1}+u_{i,j-1})$。非負条件は $1-4r \\ge 0 \\implies r \\le 0.25$ となり、上限は $\\Delta t \\le \\frac{(\\Delta x)^2}{4D} = \\mathbf{0.0025}$。実習の `DT = 0.002`（$r=0.2$）は安定域内。"}],modelAnswer:"課題12-4のパラメータは $\\Delta x = L/N = 0.1$、$D = 1.0$ なので、1次元拡散方程式（FTCS法）のフォン・ノイマン安定性条件は $\\Delta t \\le (\\Delta x)^2 / (2D) = 0.005$ である。無次元拡散数 $r = D\\Delta t / (\\Delta x)^2$ で整理すると、更新式は $u_i^{(n+1)} = r(u_{i-1}^{(n)} + u_{i+1}^{(n)}) + (1-2r)u_i^{(n)}$ となる。したがって、①`DT = 0.004`（$r=0.4$）は重みがすべて非負で安定に滑らかな拡散が得られる。②`DT = 0.005`（$r=0.5$）は安定限界ちょうど（臨界）であり、理論上ギリギリ発散しない（丸め誤差の影響で不安定になりうる境界）。③`DT = 0.006`（$r=0.6$）では中央の重み $1-2r = -0.2$ が負になり、高周波成分の符号反転・増幅が毎ステップ繰り返されて数値解が指数発散する。さらに `writeVtk` 内の `j = (int)(u[i]/0.01) + 10; uu[i][j] = 1.0;` には範囲チェックがないため、発散値から範囲外の添字 `j` が計算され Segmentation Fault 等で異常終了する。なお2次元版（課題12-5）では中央の重みが $1-4r$ となるため安定性条件は $\\Delta t \\le (\\Delta x)^2/(4D) = 0.0025$ であり、`DT=0.002` は安定である。"}],units:[{id:"unit-ca-basics",chapter:"CHAPTER 01｜課題 1・2（kadai1.c・kadai2.c）",title:"一次元セルオートマトン（ルール90）・ライフゲーム・関数とスコープ",summary:"セルオートマトンの同時更新、ルール90のXOR簡約、2次元ライフゲームのムーア近傍、およびC言語の関数分割・プロトタイプ宣言・変数スコープ/寿命の基礎。",defaultOpen:!0,blocks:[{heading:"1.1 一次元セルオートマトン（ルール90）の簡約とコード",body:"課題1の遷移表（表1）を2進数として下から上へ並べると $(01011010)_2 = 90_{10}$ となるため「ルール90」と呼ばれる。表をよく見ると**中央 `cell[i]` 自身には依存せず、両隣の排他的論理和（XOR）**に一致する。初期状態で中央1点 `cell[N/2] = 1` を置くと、自己相似なフラクタル図形（シェルピンスキーの三角形）が現れる。",formula:"$$\\text{cell}_{\\text{next}}[i] = \\text{cell}[i-1] \\oplus \\text{cell}[i+1] \\quad\\Longleftrightarrow\\quad \\texttt{cell\\_temp[i-1] != cell\\_temp[i+1]}$$",table:{headers:["`cell[i-1]`","`cell[i]`","`cell[i+1]`","次世代 `cell[i]`","備考"],rows:[["`0`","`0` / `1`","`0`","`0`","両隣が同じ（0, 0）→ 0"],["`0`","`0` / `1`","`1`","`1`","両隣が異なる（0, 1）→ 1"],["`1`","`0` / `1`","`0`","`1`","両隣が異なる（1, 0）→ 1"],["`1`","`0` / `1`","`1`","`0`","両隣が同じ（1, 1）→ 0"]]}},{heading:"1.2 ライフゲーム（`kadai2.c`）と2次元ゴースト境界",body:"`M = 40, N = 40` の盤面を囲むように `int cell[M+2][N+2] = {0};` とし、外枠（添字 `0` と `M+1` / `N+1`）を常に `0` に固定して内部 `1..M, 1..N` のみを更新する。これにより周囲8近傍（ムーア近傍）の和 `sum` を計算するときに**端のセルでも `if` 分岐による境界チェックが不要**になる。ルール：死セル(`0`)で `sum == 3` なら誕生、生セル(`1`)で `sum <= 1` は過疎死・`sum >= 4` は過密死・`sum == 2 or 3` は生存。"},{heading:"1.3 関数プロトタイプ宣言・グローバル変数とローカル変数",body:"自作関数を `main()` より下に定義する場合は上部にプロトタイプ宣言 `int func(int, int);` が必要（書かないとコンパイルエラー／警告）。また、ローカル変数は**宣言された関数内のみ有効（スコープ）で、`return` 時に破棄される（寿命）**。グローバル変数は全関数から参照できるが予期せぬ上書きバグを招くため、`for` ループのカウンタ変数 `i, j` は必ずローカル変数にする。"}]},{id:"unit-fractal-dla",chapter:"CHAPTER 02｜課題 3・6（kadai3-1〜3-4, kadai6-1〜6-6）",title:"マンデルブロ集合・ジュリア集合・DLA・バーンズリーのシダ",summary:"複素漸化式によるフラクタル描画と座標変換、2次元格子上の反射境界 vs 周期境界、拡散律速凝集（DLA）、アフィン変換の反復関数系（IFS）。",defaultOpen:!1,blocks:[{heading:"2.1 マンデルブロ集合とジュリア集合の違い",body:"どちらも同じ漸化式 $z_{n+1} = z_n^2 + c$ を用いる。実部・虚部に分解し、$|z_n| \\gt 2$ すなわち**平方根を使わず高速な `xt*xt + yt*yt > 4.0`** で発散判定を行う。マンデルブロ集合では $z_0 = 0$ 固定で $c=(a,b)$ を格子走査し、ジュリア集合では $c=(a,b)$ 固定で初期値 $z_0=(x,y)$ を格子走査する。なお課題3-1のPDFテンプレートには `#define NAMX 1000` のスペルミスや `double CX` の二重宣言が混在しているためデバッグ注意。",formula:"$$x_{n+1} = x_n^2 - y_n^2 + a, \\qquad y_{n+1} = 2x_n y_n + b, \\qquad x_{n+1}^2 + y_{n+1}^2 \\gt 4.0 \\text{ で発散}$$",table:{headers:["課題","対象","座標に割り当てる変数","主な条件・ループ"],rows:[["`kadai3-1.c`","マンデルブロ集合","$c = (a, b)$（$x=y=0$ 固定）","`LX=LY=4.0, CX=CY=0.0, NMAX=1000`"],["`kadai3-2.c`","ジュリア集合","$z_0 = (x, y)$（$a=-0.8, b=0.156$ 固定）","発散時の反復数 `n` の平方根をVTK出力"],["`kadai3-3.c`","マンデルブロ拡大","$c = (a, b)$","`k=0..19` で毎回 `LX/=2, LY/=2`（$2^{20}$倍拡大）"],["`kadai3-4.c`","ジュリア連続変形","$z_0 = (x, y)$","`k=0..179`, $a=0.7885\\cos\\theta,\\; b=0.7885\\sin\\theta$"]]}},{heading:"2.2 格子ランダムウォーク境界（`kadai6-1`・`6-2`）とDLA（`kadai6-3`・`6-4`）",body:"配列 `s[XMAX][YMAX]` の有効添字は `0` 〜 `XMAX - 1` である。**反射境界**では `x >= XMAX` のとき `x = XMAX - 1`、`x < 0` のとき `x = 0` に戻す。**周期境界**では `x >= XMAX` のとき `x = 0`、`x < 0` のとき `x = XMAX - 1` へワープさせる。DLAモデル1（`kadai6-3`）では中央に核を置き、半径 `XMAX/2` の円周上から粒子を放ち、`s[x][y] == 1` のとき**移動前の位置 `x0, y0` に吸着（`s[x0][y0] = 1`）**させて `break` する。モデル2（`kadai6-4`）では底面 `y=0` を核・上面 `y=YMAX-1` から発生・左右周期境界・上面反射・移動確率 **右22% / 左28% / 上25% / 下25%**（累積しきい値 `0.22, 0.50, 0.75`）で非等方な樹枝状クラスタを作る。"},{heading:"2.3 バーンズリーのシダ（`kadai6-5`）とフラクタルアート（`kadai6-6`）",body:"2次元アフィン変換 $(x_{n+1}, y_{n+1}) = (ax_n + by_n + e,\\; cx_n + dy_n + f)$ を確率 $p$ に応じて `r = urand()` の累積しきい値（`r < 0.01`, `r < 0.86`, `r < 0.93`, `else`）で選び、`NMAX = 1000000` 回反復する。変換時も必ず `xt, yt` を用いて同時更新し、グリッド変換 `ix = (int)((xt - XMIN) / ((XMAX - XMIN) / NX));` の後に **`ix >= 0 && ix < NX && iy >= 0 && iy < NY`** で範囲外アクセスを防ぐ。なお配布PDFの表と実コード `kadai6-5.c` を比べると `f2` の `b, c` の符号が反転している（PDF: `b=+0.04, c=-0.04`、コード: `-0.04, +0.04`）。試験では与えられた係数表の符号を正確に写すこと！"}]},{id:"unit-mc-rw",chapter:"CHAPTER 03｜課題 4・5（kadai4-1〜4-8, kadai5-1〜5-3）",title:"モンテカルロ法・乱数・型変換・ランダムウォークとブラウン運動",summary:"擬似乱数 `rand()` と `urand()`、`srand()` を課題で使わない理由、一様/標準正規乱数、面積・体積・$d$次元超球積分、ブラウン運動の平均二乗変位（MSD）。",defaultOpen:!1,blocks:[{heading:"3.1 乱数生成と再現性・整数除算の回避",body:"標準ライブラリ `stdlib.h` の `rand()` は `0` 〜 `RAND_MAX`（サーバでは `2147483647`）の整数を返す。サイコロ `dice()` は `rand() % 6 + 1`、`[0, 1)` の一様実数乱数 `urand()` は **`rand() / (RAND_MAX + 1.0)`** とする。`srand((unsigned int)time(NULL))` を使うと実行毎に乱数列が変わり採点・再現性が失われるため、本演習では使用禁止。また課題4-1の実コードにある `long long n;` を `%ld` で出力する箇所は、Windows等の64bit環境（`long` が32bit）では `%lld` にすべきである。"},{heading:"3.2 モンテカルロ積分の判定不等式と理論値（課題4-4〜4-8）",body:"立方体・正方形などの単純な領域に一様乱数点を $N$ 個打ち、目的の領域に入った点数 $N_{\\text{in}}$ の比率に外接領域の体積（面積）を掛ける。",table:{headers:["課題","求める量","外接領域と体積/面積","内部判定条件","推定式・理論値"],rows:[["`4-4`","円周率 $\\pi$","$[0,1)^2$（1）","`x*x + y*y <= 1.0`","$4 N_{\\text{in}}/N \\approx 3.14159$"],["`4-5`","$\\int_0^1 \\sqrt{x}\\,dx$","$[0,1)^2$（1）","`y*y <= x`（`sqrt`禁止）","$N_{\\text{in}}/N \\approx 2/3$"],["`4-6`","半径1の球体積","$[0,1)^3$（1/8球）","`x*x + y*y + z*z <= 1.0`","$8 N_{\\text{in}}/N \\approx 4\\pi/3$"],["`4-7`","回転体 $x=e^z$","$[-e,e]^2\\times[0,1]$（$4e^2$）","`x*x+y*y <= exp(z)*exp(z)`","$4e^2 N_{\\text{in}}/N \\approx \\frac{\\pi}{2}(e^2-1)$"],["`4-8`","$d$次元超球体積","$[-1,1]^d$（$2^d$）","$\\sum_{i=1}^d x_i^2 \\le 1$","$2^d M / N$（$d=1..20$）"]]}},{heading:"3.3 ランダムウォークとブラウン運動の統計量（課題5-1〜5-3）",body:'1D・2D格子ランダムウォークではステップ毎に `printf("%d, %d\\n", x, y);` としてリダイレクト `./a.out > out.csv` でCSV保存する。2Dブラウン運動は標準正規乱数ベクトル $\\mathbf{z}=(z_x, z_y)$ を用いて $\\mathbf{r}(t+h) = \\mathbf{r}(t) + \\alpha\\mathbf{z}$ で更新する。各成分が独立で $E[z]=0,\\, E[z^2]=1$ より、平均位置は $MP_x(t) \\approx 0,\\, MP_y(t) \\approx 0$、平均二乗変位は $\\text{MSD}(t) = E[x(t)^2 + y(t)^2] = 2\\alpha^2 t$ となる。課題設定 $\\alpha = 1/\\sqrt{2}$ では $2\\alpha^2 = 1$ のため **$\\text{MSD}(t) = t$（傾き1の直線）** になる！',formula:"$$\\text{MSD}(t) = \\frac{1}{N}\\sum_{i=1}^N \\left[(r_{i,x}(t)-r_{i,x}(0))^2 + (r_{i,y}(t)-r_{i,y}(0))^2\\right] \\xrightarrow{N\\to\\infty} 2\\alpha^2 t = t \\quad\\left(\\alpha = \\frac{1}{\\sqrt{2}}\\right)$$"}]},{id:"unit-stats-io",chapter:"CHAPTER 04｜課題 7（kadai7-1〜7-8）",title:"ファイル入出力・基本統計量（平均・分散・共分散・相関係数・中央値）",summary:"`FILE*` ポインタとエラー処理、2列CSV読み込み、可変長配列（VLA）の関数渡し、分散の展開式と桁落ち、元配列を壊さない中央値計算。",defaultOpen:!1,blocks:[{heading:"4.1 ファイル入出力の基本パターンとチェックポイント",body:'①`fp = fopen(filename, "r");` の直後に必ず **`if (fp == NULL)`** でエラー判定して終了する。②2列CSVは `fscanf(fp, "%lf,%lf", &x[i], &y[i])` とカンマを含めた書式にする。③ループ条件は短絡評価のため **`while (i < n && fscanf(...) != EOF)`** とし、最後に `n = i; fclose(fp);` とする。なお課題7-4〜7-6のPDFヒントには `void main()` が書かれているが、標準Cでは `int main(void)` を使い `return 0;` / `return -1;` を返すこと。'},{heading:"4.2 平均・分散・共分散・相関係数・中央値（課題7-6〜7-8）",body:"分散の展開式 $v = \\frac{1}{n}\\sum x_i^2 - \\mu^2$ は1回のループで求まる利点があるが、データのばらつきに対して平均値が非常に大きい場合は**桁落ち**により負の小さな値が出ることがある（`sqrt(v)` が `NaN` になるリスク）。課題8模範解答では安全のため定義式 $\\frac{1}{m}\\sum(a_i - \\bar{a})^2$ を採用し、さらに `correlation()` で `var_a == 0.0 || var_b == 0.0` のゼロ除算ガードを入れている。中央値 `get_median()` では**元配列 `a` を書き換えないよう `temp` にコピーしてからバブルソート**し、奇数なら `temp[m/2]`、偶数なら `(temp[m/2 - 1] + temp[m/2]) / 2.0` を返す。",formula:"$$\\text{cov}[x,y] = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y}), \\qquad r = \\frac{\\text{cov}[x,y]}{s_x s_y} \\in [-1, 1]$$"}]},{id:"unit-least-squares",chapter:"CHAPTER 05｜課題 8（kadai8.c・kadai8_model_answer.c）",title:"最小二乗法・線形代数演算・ガウスの消去法・決定係数 $R^2$",summary:"残差平方和の最小化から正規方程式を導出し、C言語で転置・積・ガウスの消去法・決定係数を一貫実装する際の配列次元と注意点。",defaultOpen:!1,blocks:[{heading:"5.1 正規方程式の導出と計画行列 $\\mathbf{X}$ の構造",body:"データ組数を **`m`**、求める係数の数を **`n`** とする（単回帰 `y = ax + b` なら `n = 2`、重回帰 `y = ax₁ + bx₂ + c` なら `n = 3`）。切片項を表現するため、`X[i][n-1] = 1.0;` を全行に設定する。残差ベクトル $\\mathbf{e} = \\mathbf{y} - \\mathbf{X}\\mathbf{w}$ の二乗和 $\\|\\mathbf{e}\\|^2 = \\mathbf{w}^T\\mathbf{X}^T\\mathbf{X}\\mathbf{w} - 2\\mathbf{y}^T\\mathbf{X}\\mathbf{w} + \\mathbf{y}^T\\mathbf{y}$ を $\\mathbf{w}$ で偏微分して $\\mathbf{0}$ と置くと正規方程式が得られる。",formula:"$$\\nabla\\|\\mathbf{e}\\|^2 = 2\\mathbf{X}^T\\mathbf{X}\\mathbf{w} - 2\\mathbf{X}^T\\mathbf{y} = \\mathbf{0} \\quad\\Longrightarrow\\quad (\\mathbf{X}^T\\mathbf{X})\\mathbf{w} = \\mathbf{X}^T\\mathbf{y}$$",table:{headers:["変数名","型・次元","意味","呼び出し・計算関数"],rows:[["`X`","`double X[m][n]`","計画行列（最終列は `1.0`）","CSV読込＋`X[i][n-1] = 1.0`"],["`y`","`double y[m]`","目的変数ベクトル","CSV読込"],["`XT`","`double XT[n][m]`","転置行列 $\\mathbf{X}^T$","`transpose_matrix(m, n, X, XT)`"],["`XTy`","`double XTy[n]`","右辺ベクトル $\\mathbf{X}^T\\mathbf{y}$","`matrix_vector_product(n, m, XT, y, XTy)`"],["`XTX`","`double XTX[n][n]`","対称係数行列 $\\mathbf{X}^T\\mathbf{X}$","`matrix_matrix_product(n, m, n, XT, X, XTX)`"],["`w`","`double w[n]`","回帰係数ベクトル","`gaussian_elimination(n, XTX, XTy, w)`"],["`y_hat`","`double y_hat[m]`","予測値ベクトル $\\hat{\\mathbf{y}}=\\mathbf{X}\\mathbf{w}$","`matrix_vector_product(m, n, X, w, y_hat)`"]]}},{heading:"5.2 ガウスの消去法（前進消去＋後退代入）とバグ注意点",body:'①**前進消去**：各段 `k = 0..m-1` でピボット `p = A[k][k]` で `k` 行目と `b[k]` を割って対角成分を `1` にする（`p == 0` だとゼロ除算になるので本来はピボット選択が必要）。続いて `i = k+1..m-1` に対し `q = A[i][k]` を退避してから `A[i][j] -= q * A[k][j]; b[i] -= q * b[k];` で下側を `0` にする（`q` を退避せずループ内で `A[i][k]` を直接掛けると `j=k` で `A[i][k]` が `0` になった後が壊れる！）。②**後退代入**：`i = m-1` から `0` へ戻り、`x[i] = b[i];` のあと `j = m-1..i+1` で `x[i] -= A[i][j] * x[j];`。なお**`kadai8.c` テンプレートには `printf("\\n")` のセミコロン抜け**があり、PDF側にも `print_matix`・`print_vecotr`・`print_vector(..., y)`（正しくは `XTy`）等の誤記がある。'},{heading:"5.3 決定係数 $R^2$ と検証値（課題8-6）",body:"切片を含む線形最小二乗回帰では、予測値 $\\hat{y}$ の分散と実測値 $y$ の分散の比で定義される決定係数 $R^2$ は、**$y$ と $\\hat{y}$ の相関係数 $r$ の2乗に一致する**。実行結果：`data_10_2.csv` では `w = [1.375758, 35.333333]`、`data_10_3.csv` では `w = [0.605551, 0.441508, 0.093720]`。",formula:"$$R^2 = \\frac{\\sum_{i=1}^m (\\hat{y}_i - \\bar{\\hat{y}})^2}{\\sum_{i=1}^m (y_i - \\bar{y})^2} = \\frac{\\text{Var}(\\hat{y})}{\\text{Var}(y)} = r_{y,\\hat{y}}^2$$"}]},{id:"unit-ode",chapter:"CHAPTER 06｜課題 9・10（kadai9-1〜9-7, kadai10-1〜10-8）",title:"常微分方程式の数値解法（Euler / Heun / RK4・連立ODE・2階ODE・蔵本）",summary:"1階ODEの3解法と精度比較、連立非線形モデル（ロトカ-ヴォルテラ・SIR・BZ・3Dニューロン・蔵本モデル）、2階ODEの1階連立化と物理的考察。",defaultOpen:!1,blocks:[{heading:"6.1 オイラー法・ホイン法・4次ルンゲ-クッタ法の公式",body:"微分方程式 $dx/dt = f(t, x)$ を刻み幅 $h$ で進める。重みは**ホイン法が $(1, 1)/2$**、**4次RK法が $(1, 2, 2, 1)/6$**（中点 $t + h/2$ の傾き `k2, k3` を2倍に重み付け）。コードでは `1.0 / 6.0` または `/ 6.0` を用い、`(1/6)` と書かないこと。また `n = (int)((t1 - t0) / h);` は2進浮動小数の丸め誤差（例：`(1.0-0.0)/0.1` や `0.3/0.1` が `2.999999...`）で1回少なくなることがあるため注意。",formula:"$$k_1 = f(t, x),\\; k_2 = f\\!\\left(t+\\frac{h}{2},\\, x+\\frac{k_1}{2}h\\right),\\; k_3 = f\\!\\left(t+\\frac{h}{2},\\, x+\\frac{k_2}{2}h\\right),\\; k_4 = f(t+h,\\, x+k_3 h)$$ $$x(t+h) = x(t) + \\frac{k_1 + 2k_2 + 2k_3 + k_4}{6}h$$"},{heading:"6.2 連立ODEと2階ODEの1階連立化（課題10-1〜10-8）",body:"2階ODEは $x_1 = x,\\; x_2 = dx/dt$ と置けば1階連立系 $\\dot{x}_1 = x_2,\\; \\dot{x}_2 = g(t, x_1, x_2)$ に帰着できる。連立オイラー法では必ず `x0 = x; y0 = y;` のように**時刻 $t$ の値を退避してから**同時に更新する。",table:{headers:["課題","モデル・方程式","試験で押さえる要点・注意点"],rows:[["`10-1`","ロトカ-ヴォルテラ（捕食-被食）","被食者 $x$ と捕食者 $y$ が周期振動。`x0, y0` 退避必須"],["`10-2`","SIR感染症モデル","全人口保存 $S+I+R = \\text{const}$（式9+10+11=0）。$\\gamma$ 大（`0.5`）でピーク低下"],["`10-3`","BZ反応（タイソンの式）","化学振動。`a=0.1` で割る硬い式のため小刻み幅が必要"],["`10-4`","3次元ニューロン（Hindmarsh-Rose）","バースト発火カオス軌道。解析解なし、`h=0.01, t=0..1000`"],["`10-5`","空気抵抗のある斜方投射","抵抗なし最適角 $45^\\circ$ → 抵抗あり（$\\gamma=0.2$）では **`30°`** へ低下。ラジアン変換必須"],["`10-6`","質量-バネ-ダンパ系","$c=0$: 単振動、$0.5$: 不足減衰、$2$: 臨界減衰、$4$: 過減衰"],["`10-7/8`","蔵本モデル（$N=16, K=4.0$）","位相同期。`10-8` のRK4は配列 `tmp[N]` に中間位相を作って `calc_deriv()` を4回呼ぶ"]]}}]},{id:"unit-pde",chapter:"CHAPTER 07｜課題 11・12・13（kadai11〜kadai13）",title:"偏微分方程式（ポアソン方程式・拡散方程式・反応拡散＆Gray-Scott）",summary:"テイラー展開による2階中央差分の導出、ヤコビ／ガウス-ザイデル／SOR法の比較、1D/2D FTCS拡散の安定性条件、ゴーストセル周期境界、Gray-Scottモデル。",defaultOpen:!1,blocks:[{heading:"7.1 2階中央差分とポアソン方程式の反復解法（課題11-1〜11-5）",body:"$u(x+\\Delta x)$ と $u(x-\\Delta x)$ のテイラー展開を足すと奇数次項が打ち消し合い、2階中央差分 $\\frac{u_{i+1}+u_{i-1}-2u_i}{\\Delta x^2}$ が2次精度 $O(\\Delta x^2)$ で得られる。2次元では $\\Delta x = \\Delta y = h$ のとき**5点ステンシル**になる。静電ポアソン $\\Delta\\phi = -\\rho/\\varepsilon_0$ では $f = -\\rho/\\varepsilon_0$ なので右辺の電荷項は **`+ hxy*hxy * rho[i][j] / eps0`**（プラス符号！）になる点に要注意。",table:{headers:["手法（課題）","右辺で参照する4点","特徴・収束速度"],rows:[["ヤコビ法（`11-1, 11-2`）","`phi0[i+1][j], phi0[i-1][j], phi0[i][j+1], phi0[i][j-1]`","全点同時更新。最も遅いが並列化しやすい"],["ガウス-ザイデル法（`11-3`）","`phi0[i+1][j], phi[i-1][j], phi0[i][j+1], phi[i][j-1]`","更新済み2点を即利用。ヤコビ法の約2倍速い"],["SOR法（`11-4, 11-5`）","`(1 - omega)*phi0[i][j] + omega * GS更新式`","$0\\lt\\omega\\lt 2$ で収束。$\\omega=1$ でGS、最適値 **`1.94`**"]]}},{heading:"7.2 周期境界条件の2つの実装方式（課題12 vs 課題13）",body:"試験で添字のズレを問われやすい重要ポイント！両端を**物理点**として持つか（`[N+1]`）、**架空のゴーストセル**として持つか（`[N+2]`）でコピー元が1つズレる。どちらの場合も内部更新の**毎ステップ後**に境界コピーを再適用する必要がある。",table:{headers:["実装方式","配列サイズ","内部更新ループ","周期境界コピー式"],rows:[["`kadai12-3`（1D節点）","`double u[N+1]`","`for (i=1; i<N; i++)`","`u[0] = u[N-1]; u[N] = u[1];`"],["`kadai12-7`（2D節点）","`double u[N+1][N+1]`","`1 <= i,j < N`","`u[0][j]=u[N-1][j]; u[N][j]=u[1][j];`（$y$も同様）"],["`kadai13-1/2`（1Dゴースト）","`double u[N+2]`","`for (i=1; i<N+1; i++)`","`u[0] = u[N]; u[N+1] = u[1];`"],["`kadai13-3〜5`（2Dゴースト）","`double u[N+2][N+2]`","`1 <= i,j < N+1`","`u[0][j]=u[N][j]; u[N+1][j]=u[1][j];`（$y$も同様）"]]}},{heading:"7.3 反応拡散方程式（Fisher-KPP・BZ・Gray-Scott：課題13-1〜13-5）",body:"拡散項に反応項 $R(u, v)\\Delta t$ を加えるだけで解ける。**`kadai13-1`**：グローバル配列 `u` と衝突しないよう反応関数は `func_u(double x)` と別仮引数にする。**`kadai13-4`**（2D BZ反応）：平衡点 `0.13651` に **$\\pm 1\\%$ ノイズ** `0.13651 * (1.0 + 0.01 * (2.0 * urand() - 1.0))` を与え、**`init()` 直後にも `pbc()` を呼ぶ**（乱数で初期境界の周期性が崩れるため）。**`kadai13-5`**（Gray-Scottチューリングパターン）：`ALPHA=0.035, BETA=0.065`（提出用Bセット）、$D_u = 2\\times 10^{-5} \\gt D_v = 1\\times 10^{-5}$、ノイズはパーセントではなく **非負の `+0.1 * urand()`**。安定性チェック：$\\frac{\\Delta x^2}{4D_u} = \\frac{10^{-4}}{8\\times 10^{-5}} = 1.25 \\ge \\text{DT}(=1.0)$ なので安定！",formula:"$$\\frac{\\partial u}{\\partial t} = D_u \\nabla^2 u - uv^2 + \\alpha(1-u), \\qquad \\frac{\\partial v}{\\partial t} = D_v \\nabla^2 v + uv^2 - (\\alpha+\\beta)v$$"}]}],exercises:[{groupTitle:"予想問題①：バグ発見・原因記述問題（全6問）",items:[{badge:"予想問題 01｜型変換・除算",question:"課題4-4（円周率推定）において、`long long n, N_in;` に対して `double pi_MC = 4 * (N_in / n);` と書いたところ、ほとんどの試行で `pi_MC = 0.000000` と出力された。バグの発生理由を説明し、修正案を2通り示せ。",hint:"カッコ内の `N_in / n` が先にどの型で計算されるかに着目する。",solution:"【原因】`N_in` と `n` はともに整数型（`long long`）であり、カッコにより `N_in / n` が先に整数除算として評価される。円内の点数 $N_{\\text{in}}$ は常に $N_{\\text{in}} \\le n$ なので、小数点以下が切り捨てられて `0`（稀に全点円内なら `1`）になり、それに `4` を掛けて `double` に代入するため `0.0` となる。<br/>【修正案】①`double pi_MC = 4.0 * N_in / n;`（左から評価され `4.0 * N_in` が `double` になるため除算も実数演算になる）、②`double pi_MC = 4 * ((double)N_in / n);`（キャストで先に `double` 化）。"},{badge:"予想問題 02｜整数除算・オーバーフロー",question:"次の3つのコード片に潜むバグをそれぞれ指摘し、原因と修正を述べよ。<br/>(a) 課題4-6：`double theoretical = (4 / 3) * M_PI;`<br/>(b) 課題3-1：`a = CX - LX/2.0 + LX * (i / NX);`<br/>(c) 課題4：`double urand() { return rand() / (RAND_MAX + 1); }`",hint:"整数リテラル同士の `/` と、32bit符号付き `int` の上限 `2147483647` を思い出そう。",solution:"(a) `4 / 3` は `int` 同士の除算で `1` に切り捨てられるため、`theoretical` が $\\pi \\approx 3.14$ になる（正しくは `4.0 / 3.0 * M_PI`）。<br/>(b) `i` と `NX` が `int` で `0 <= i < NX` のため `i / NX` が常に `0` になり、全格子点が `a = CX - LX/2.0` を計算してしまう（正しくは `(double)i / NX`）。<br/>(c) `RAND_MAX = 2147483647`（$2^{31}-1$）に整数 `1` を足すと32bit `int` のオーバーフローを起こし負数になる。`rand() / (RAND_MAX + 1.0)` とすれば `double` 型に昇格してオーバーフローと整数除算を両方防げる。"},{badge:"予想問題 03｜同時更新バグ",question:"課題10-1（ロトカ-ヴォルテラ方程式）で `x = x + f(t,x,y)*h; y = y + g(t,x,y)*h;` と記述した場合、オイラー法としてなぜ誤りなのかを説明せよ。また課題1（1次元CA）で一時配列を使わずに `cell[i]` を直接更新したとき何が起きるかも述べよ。",hint:"2行目の関数が受け取る `x` と `y` の時刻に注目。",solution:"【課題10-1】1行目で `x` が時刻 $t+h$ の値に更新されてしまうため、2行目の `g(t, x, y)` には「時刻 $t+h$ の `x`」と「時刻 $t$ の `y`」が混在して渡される。本来のオイラー法はすべての傾きを時刻 $t$ の値で評価すべきなので、`x0 = x; y0 = y;` と退避して `x = x0 + f(t,x0,y0)*h; y = y0 + g(t,x0,y0)*h;` と修正する。<br/>【課題1】左（`i=1`）から順に更新すると、`i` 番目の計算時に `cell[i-1]` は次世代の値、`cell[i+1]` は現世代の値となり、同時更新ルールが壊れて非対称な誤ったパターンが生成される。"},{badge:"予想問題 04｜スコープ・I/O・初期化",question:'次の3箇所のバグ原因と修正を答えよ。<br/>(a) 課題7-1：`double x; fscanf(fp, "%f", &x);`<br/>(b) 課題7-3：`while (fscanf(fp, "%lf", &x[n]) != EOF && n < 4096) n++;`<br/>(c) 課題11-1：`error = 0.0;` を `for (step=1; ...)` の直前に書いた。',hint:"書式指定子・`&&` の短絡評価・毎ステップ初期化。",solution:'(a) `fscanf` で `double` 型に `%f` を使うと4バイト `float` として格納されメモリ破壊・ゴミ値となる。`%lf` に修正する。<br/>(b) `&&` の左側が先に実行されるため、`n == 4096` のとき配列範囲外 `&x[4096]` に書き込んでから条件が偽となる。`while (n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF) n++;` に修正する。<br/>(c) `error` が反復ごとにリセットされないため前ステップの誤差が累積し続け、`error < epsilon` の収束条件を永遠に満たさず最大100万回まで回り続ける。`for (step=1; ...)` の**内部**（2重ループの直前）で毎回 `error = 0.0;` とリセットする。'},{badge:"予想問題 05｜境界・符号・行列初期化",question:"次の3箇所のバグ原因と修正を答えよ。<br/>(a) 課題6-1（反射境界）：`if (x >= XMAX) x = XMAX;`<br/>(b) 課題11-2（静電ポアソン）：`phi[i][j] = (phi0[i+1][j] + ... - hxy*hxy*rho[i][j]/eps0) / 4.0;`<br/>(c) 課題8-4（行列積）：`C[i][j] = 0.0;` の初期化を省略して `C[i][j] += A[i][h] * B[h][j];` とした。",hint:"配列の最終添字、$\\Delta\\phi = -\\rho/\\varepsilon_0$ の符号、未初期化ローカル配列の中身。",solution:"(a) `int s[XMAX][YMAX]` の有効添字は `0` 〜 `XMAX-1`。`x = XMAX` にすると `s[x][y] = 1;` が配列範囲外アクセスになるため `x = XMAX - 1;` とする。<br/>(b) 一般形 $\\Delta u = f$ は $-h^2 f$ だが、静電ポアソンは $\\Delta\\phi = -\\rho/\\varepsilon_0$ なので $f = -\\rho/\\varepsilon_0$ より **`+ hxy*hxy*rho[i][j]/eps0`**（正符号）でなければならない。負符号だと電荷の正負による電位の高低が逆転する。<br/>(c) ローカル配列 `C` は自動初期化されず不定値（ゴミ値）が入っているため、そこに `+=` すると正しい行列積が得られない。ループ前で必ず `C[i][j] = 0.0;` とする。"},{badge:"予想問題 06｜数値発散・異常終了",question:"課題12-4で `DT = 0.006` に設定して実行すると、途中で計算が異常終了することがある。数値計算理論上の理由と、Cソースコード（`writeVtk`）上の直接的なクラッシュ原因の両方を答えよ。",hint:"無次元拡散数 $r = D\\Delta t / \\Delta x^2$ の値と、`writeVtk` 内の `j = (int)(u[i]/0.01) + 10;` を確認しよう。",solution:"【数値理論上の理由】$\\Delta x = 0.1, D = 1.0$ のとき安定条件 $\\Delta t \\le \\Delta x^2/(2D) = 0.005$ を超えるため、$r = 0.6 \\gt 0.5$ となり更新式の中心係数が $1 - 2r = -0.2 \\lt 0$ となる。これにより高周波の交互振動が毎ステップ増幅し、数値解が指数発散する。<br/>【直接のクラッシュ原因】`writeVtk` 内で `j = (int)(u[i]/0.01) + 10; uu[i][j] = 1.0;` と添字計算しており、`0 <= j < 150` の範囲チェックがない。発散して `u[i]` が負または `1.4` 以上になると配列 `uu[N+1][150]` の範囲外へ書き込み、Segmentation Fault で異常終了する。"}]},{groupTitle:"予想問題②：コード穴埋め・出力トレース問題（全5問）",items:[{badge:"予想問題 07｜トレース",question:"課題1（ルール90）で `N = 9`、第0世代が `....@....` のとき、第1・第2・第3世代の出力を答えよ。また `update()` 内の条件式を1行で書け。",hint:"ルール90は両隣のセルが異なる（XOR）とき `1`、同じとき `0`。両端 `i=0, 8` は常に `0`。",solution:"第0世代：`....@....`<br/>第1世代：`...@.@...`<br/>第2世代：`..@...@..`<br/>第3世代：`.@.@.@.@.`<br/>条件式：`cell[i] = (cell_temp[i-1] != cell_temp[i+1]) ? 1 : 0;`（または `if (cell_temp[i-1] != cell_temp[i+1]) cell[i] = 1; else cell[i] = 0;`）。"},{badge:"予想問題 08｜穴埋め",question:"課題3-1（マンデルブロ集合）のメインループの空欄 (A)〜(E) を埋めよ。<br/>`a = (A); b = (B); x = 0.0; y = 0.0;`<br/>`xt = (C); yt = (D);`<br/>`if ( (E) ) break;`",hint:"領域の中心 `CX, CY`、幅 `LX, LY`、分割数 `NX, NY`。発散判定は平方根を使わない。",solution:"(A) `CX - LX / 2.0 + LX * ((double)i / NX)`<br/>(B) `CY - LY / 2.0 + LY * ((double)j / NY)`<br/>(C) `x * x - y * y + a`<br/>(D) `2.0 * x * y + b`<br/>(E) `xt * xt + yt * yt > 4.0`"},{badge:"予想問題 09｜穴埋め",question:"課題8（最小二乗法・データ数 `m`・係数数 `n`）について、(a) `XT, XTy, XTX, w` の配列宣言、(b) `gaussian_elimination()` の前進消去・後退代入の更新式を埋めよ。<br/>`A[k][j] (①); b[k] (②);` / `A[i][j] (③); b[i] (④);` / `x[i] (⑤);`",hint:"`p = A[k][k];`、`q = A[i][k];`、`x[i] = b[i];` が直前に書かれている。",solution:"(a) `double XT[n][m]; double XTy[n]; double XTX[n][n]; double w[n];`<br/>(b) ① `/= p`、② `/= p`、③ `-= q * A[k][j]`、④ `-= q * b[k]`、⑤ `-= A[i][j] * x[j]`。"},{badge:"予想問題 10｜穴埋め・変換",question:"課題10-6（質量-バネ-ダンパ系 $m\\ddot{x} = -kx - c\\dot{x}$）を1階連立ODEに変換した関数 `fx1, fx2` を書き、課題9-3の4次ルンゲ-クッタ法の更新式を完成させよ。",hint:"$x_1 = x,\\; x_2 = dx/dt$ と置く。`double` の除算・重み `(1, 2, 2, 1)` に注意。",solution:"`double fx1(double t, double x1, double x2) { return x2; }`<br/>`double fx2(double t, double x1, double x2) { return -(K / M) * x1 - (C / M) * x2; }`<br/>RK4更新式：<br/>`k1 = f(t, xrk);`<br/>`k2 = f(t + 0.5*h, xrk + 0.5*k1*h);`<br/>`k3 = f(t + 0.5*h, xrk + 0.5*k2*h);`<br/>`k4 = f(t + h, xrk + k3*h);`<br/>`xrk = xrk + (k1 + 2.0*k2 + 2.0*k3 + k4) * h / 6.0;`"},{badge:"予想問題 11｜穴埋め",question:"課題11-4（SOR法）の更新式と、課題13-3（2次元ゴーストセル配列 `u[N+2][N+2]`）の周期境界処理 `pbc()` を記述せよ。",hint:"SOR法は `(1.0 - omega) * phi0[i][j] + omega * (...)`。ゴーストセルの有効内部は `1..N`。",solution:"SOR更新式：<br/>`phi[i][j] = (1.0 - omega) * phi0[i][j] + omega * ((phi0[i+1][j] + phi[i-1][j] + phi0[i][j+1] + phi[i][j-1] + hxy*hxy*rho[i][j]/eps0) / 4.0);`<br/>2次元 `pbc()`：<br/>`for (j=1; j<N+1; j++) { u[0][j] = u[N][j]; u[N+1][j] = u[1][j]; }`<br/>`for (i=0; i<N+2; i++) { u[i][0] = u[i][N]; u[i][N+1] = u[i][1]; }`"}]},{groupTitle:"予想問題③：数理導出・数値解析計算問題（全4問）",items:[{badge:"予想問題 12｜モンテカルロ計算",question:"課題4-5において $\\int_0^1 \\sqrt{x}\\,dx$ を平方根を使わずにモンテカルロ法で求める判定不等式を導け。また、課題4-4で試行回数 $N = 10^4$ の相対誤差が約 `0.009` だったとき、相対誤差を約 `0.0009`（$1/10$）にするには $N$ をおよそいくつにする必要があるか。",hint:"$0 \\le x, y \\le 1$ より両辺2乗しても同値。誤差は $N^{-1/2}$ に比例する。",solution:"【判定不等式】$y \\le \\sqrt{x}$ の両辺は非負なので2乗しても同値であり、**`y * y <= x`** となる（理論値は $2/3 \\approx 0.6667$）。<br/>【必要な試行回数】相対誤差 $\\varepsilon \\propto N^{-1/2}$ より、誤差を $1/10$ にするには $N^{-1/2}$ を $1/10$ にする必要がある。よって $N$ は $10^2 = \\mathbf{100}$ 倍の **$N \\approx 10^6$** が必要。"},{badge:"予想問題 13｜ブラウン運動・決定係数",question:"(1) 課題5-3の2次元ブラウン運動 $\\mathbf{r}(t+1) = \\mathbf{r}(t) + \\alpha\\mathbf{z}$（初期位置原点、$z_x, z_y$ は独立な標準正規乱数）で、$\\text{MSD}(t) = 2\\alpha^2 t$ を導き、$\\alpha = 1/\\sqrt{2}$ のときの値を求めよ。<br/>(2) 課題8-6の `data_10_2.csv` において、最小二乗法で得た決定係数 $R^2$ と相関係数 $r_{y, \\hat{y}}$ の関係を述べよ。",hint:"独立な増分 $\\Delta x_k = \\alpha z_{x,k}$ の和の2乗の期待値をとる。",solution:"(1) $x(t) = \\alpha\\sum_{k=1}^t z_{x,k}$。各ステップの乱数は独立で $E[z_{x,k}]=0,\\, E[z_{x,k}^2]=1$ より交差項の期待値は0となり、$E[x(t)^2] = \\alpha^2 t$。$y$ 方向も同様に $E[y(t)^2] = \\alpha^2 t$。よって $\\text{MSD}(t) = E[x(t)^2 + y(t)^2] = 2\\alpha^2 t$。$\\alpha = 1/\\sqrt{2}$ を代入すると **$\\text{MSD}(t) = t$**。<br/>(2) 切片ありの線形回帰では $R^2 = \\text{Var}(\\hat{y})/\\text{Var}(y) = r_{y, \\hat{y}}^2$ が厳密に成り立つ。"},{badge:"予想問題 14｜差分導出・安定性計算",question:"(1) $u(x+\\Delta x)$ と $u(x-\\Delta x)$ のテイラー展開から2階中央差分近似式を導け。<br/>(2) 課題13-5（Gray-Scottモデル：`DX = 0.01, DU = 2.0e-5, DV = 1.0e-5, DT = 1.0`）の拡散項が2次元FTCS安定性条件を満たしているか計算で確かめよ。",hint:"2つのテイラー展開を足し合わせると1階・3階微分が消える。2次元条件は $\\Delta t \\le (\\Delta x)^2/(4D)$。",solution:"(1) $u(x\\pm\\Delta x) = u(x) \\pm u'(x)\\Delta x + \\frac{1}{2}u''(x)(\\Delta x)^2 \\pm \\frac{1}{6}u'''(x)(\\Delta x)^3 + O(\\Delta x^4)$ の和をとると $u(x+\\Delta x)+u(x-\\Delta x) = 2u(x) + u''(x)(\\Delta x)^2 + O(\\Delta x^4)$。整理すると $u''(x) \\approx \\dfrac{u(x+\\Delta x)+u(x-\\Delta x)-2u(x)}{(\\Delta x)^2}$。<br/>(2) 拡散係数が大きい $D_u = 2.0\\times 10^{-5}$ が厳しい制約となる。上限は $\\Delta t_{\\max} = \\dfrac{(0.01)^2}{4\\times 2.0\\times 10^{-5}} = \\dfrac{10^{-4}}{8\\times 10^{-5}} = \\mathbf{1.25}$。実設定 `DT = 1.0 <= 1.25`（$r_u = 0.2 \\le 0.25$）より安定性条件を満たしている。"},{badge:"予想問題 15｜誤差次数計算",question:"課題9-4において、$h = 0.1$ での大域誤差がオイラー法 `1.1e-1`、ホイン法 `4.2e-3`、4次RK法 `2.1e-6` であったとする。刻み幅を $h = 0.01$ にしたとき、理論上の誤差はそれぞれおおよそいくらになると予想されるか。また出力書式指定子に `%f` ではなく `%g` が推奨される理由を述べよ。",hint:"$h$ が $1/10$ になったとき、1次・2次・4次法で誤差が何倍になるかを計算する。",solution:"【予想誤差】$h$ が $1/10$ になると、オイラー法（$O(h)$）は $10^{-1}$ 倍の **`1.1e-2`**、ホイン法（$O(h^2)$）は $10^{-2}$ 倍の **`4.2e-5`**、4次RK法（$O(h^4)$）は $10^{-4}$ 倍の **`2.1e-10`** 程度になる。<br/>【`%g` が推奨される理由】`%f` はデフォルトで小数点以下6桁までしか表示されないため、4次RK法のような極小誤差（`2.1e-10` 等）が **`0.000000` に丸められて読めなくなる**。`%g` を使えば値の大きさに応じて自動的に指数表示（`2.1e-10`）に切り替わり、有効桁を失わずExcelにもそのまま読み込める。"}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL — ALL 13 ASSIGNMENTS",heading:"プログラミング実習2 予想4択問題（全24問）",lead:"全13課題と実Cソースコードから作成した4択予想ドリルです。選択肢をクリックすると即座に正誤と根拠解説が表示されます（4カテゴリ×各6問）。",items:[{id:"p2-q01",no:"Q01",category:"bug-c",categoryLabel:"C言語の罠・バグ診断",lecture:"課題4",tag:"型変換",question:"`int m = 5, n = 2; double x = (double)(m / n);` を実行したとき、`x` に格納される値として正しいものはどれか。",options:["`2.0`","`2.5`","`0.0`","コンパイルエラー"],answer:0,explanation:"カッコ内の `m / n` が先に `int` 同士で計算されて `2` となり、その後 `(double)` で `2.0` に変換される。`2.5` を得るには `(double)m / n` とする。"},{id:"p2-q02",no:"Q02",category:"bug-c",categoryLabel:"C言語の罠・バグ診断",lecture:"課題4",tag:"乱数オーバーフロー",question:"一様実数乱数関数を `return rand() / (RAND_MAX + 1.0);` と書き、`+ 1` ではなく `+ 1.0` にする最大の理由はどれか。",options:["乱数の周期を10倍に延ばすため","整数のオーバーフローと整数除算の両方を防ぐため","`rand()` の戻り値を負数にしないため","`math.h` のインクルードを不要にするため"],answer:1,explanation:"大学サーバ環境では `RAND_MAX = 2147483647`（32bit `int` 最大値）。`1` を足すとオーバーフローし、さらに整数除算でほぼ `0` になる。`1.0` なら `double` へ昇格し安全。"},{id:"p2-q03",no:"Q03",category:"bug-c",categoryLabel:"C言語の罠・バグ診断",lecture:"課題1",tag:"スコープ・寿命",question:"関数 `int add(int x) { int gokei = 0; gokei += x; return gokei; }` を `add(10);` の次に `add(90);` と呼び出したときの2回目の戻り値はどれか。",options:["`100`","`10`","`90`","`0`"],answer:2,explanation:"`gokei` はローカル変数であり、`return` 時にメモリが破棄される。2回目の呼び出しでも `0` から再初期化されるため `90` を返す。"},{id:"p2-q04",no:"Q04",category:"bug-c",categoryLabel:"C言語の罠・バグ診断",lecture:"課題7-3",tag:"短絡評価",question:"サイズ4096の配列 `double x[4096];` へファイルから読み込む `while` ループとして最も安全な記述はどれか。",options:['`while (fscanf(fp, "%lf", &x[n]) != EOF && n < 4096) n++;`','`while (n <= 4096 && fscanf(fp, "%lf", &x[n]) != EOF) n++;`','`while (n < 4096 && fscanf(fp, "%f", &x[n]) != EOF) n++;`','`while (n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF) n++;`'],answer:3,explanation:"範囲チェック `n < 4096` を左側に置けば `n == 4096` で短絡評価が効き `&x[4096]` への書き込みを防げる。また `double` 型には `%lf` が必須。"},{id:"p2-q05",no:"Q05",category:"bug-c",categoryLabel:"C言語の罠・バグ診断",lecture:"課題9-3",tag:"整数除算",question:"4次ルンゲ-クッタ法の更新式で `xrk = xrk + (1 / 6) * (k1 + 2*k2 + 2*k3 + k4) * h;` と書くとどうなるか。",options:["`(1 / 6)` が `0` になり、`xrk` が初期値から一切変化しない","精度がオイラー法と同じ1次に落ちる","`double` へ自動昇格するため問題なく動作する","値が指数関数的に発散する"],answer:0,explanation:"`1` も `6` も整数リテラルなので `1 / 6` は `0` に切り捨てられる。`(1.0 / 6.0)` または `... * h / 6.0` と記述する必要がある。"},{id:"p2-q06",no:"Q06",category:"bug-c",categoryLabel:"C言語の罠・バグ診断",lecture:"課題7-1・7-2",tag:"I/O書式",question:"C言語の `scanf` / `fscanf` に関する記述として**正しいもの**はどれか。",options:["`double` 変数を読むときは `%f` を使っても `%lf` と全く同じ結果になる",'文字列を `char filename[32]` に読むときは `scanf("%s", filename);` と `&` を付けなくてよい',"`fopen` が失敗すると `fp` には `0` ではなく `-1` が返る","`scanf` で `int` 変数を読むときはアドレス演算子 `&` を省略できる"],answer:1,explanation:"配列名は先頭アドレスを表すので `filename` には `&` 不要。`double` 入力には `%lf` 必須、`fopen` 失敗時は `NULL` を返す、`int` 入力には `&` 必須。"},{id:"p2-q07",no:"Q07",category:"ca-fractal-mc",categoryLabel:"CA・フラクタル・MC・統計",lecture:"課題1",tag:"ルール90",question:"課題1の一次元セルオートマトン（ルール90）で、現在の3セル `(cell[i-1], cell[i], cell[i+1])` と次世代 `cell[i]` の関係と等価なC言語式はどれか。",options:["`cell_temp[i-1] && cell_temp[i+1]`","`cell_temp[i-1] || cell_temp[i+1]`","`cell_temp[i-1] != cell_temp[i+1]`","`cell_temp[i-1] == cell_temp[i]`"],answer:2,explanation:"ルール90は中央のセル自身に依存せず、両隣が異なる（0と1、または1と0）とき `1`、同じ（0と0、または1と1）とき `0` となるXORルールである。"},{id:"p2-q08",no:"Q08",category:"ca-fractal-mc",categoryLabel:"CA・フラクタル・MC・統計",lecture:"課題3-1・3-2",tag:"フラクタル",question:"マンデルブロ集合とジュリア集合（同じ漸化式 $z_{n+1} = z_n^2 + c$）の違いとして正しいものはどれか。",options:["マンデルブロ集合は $|z_n| \\gt 1$ で発散判定し、ジュリア集合は $|z_n| \\gt 2$ で判定する","マンデルブロ集合は $c$ を固定し、ジュリア集合は $z_0 = 0$ を固定する","ジュリア集合は実数のみを使い虚部は常に0とする","マンデルブロ集合は $z_0 = 0$ 固定で $c$ を走査し、ジュリア集合は $c$ 固定で $z_0$ を走査する"],answer:3,explanation:"発散条件はどちらも $|z_n| \\gt 2$（`xt*xt + yt*yt > 4.0`）。$z_0=0$ 固定で $c=(a,b)$ を動かすのがマンデルブロ集合、$c=(a,b)$ 固定で $z_0=(x,y)$ を動かすのがジュリア集合。"},{id:"p2-q09",no:"Q09",category:"ca-fractal-mc",categoryLabel:"CA・フラクタル・MC・統計",lecture:"課題4-4",tag:"収束速度",question:"モンテカルロ法による円周率推定で、相対誤差を現在の約 $1/10$ に縮めるために必要な試行回数 $N$ はおよそ何倍か。",options:["約 `100` 倍","約 `10` 倍","約 `1000` 倍","約 `3.16` 倍"],answer:0,explanation:"モンテカルロ法の相対誤差は $O(N^{-1/2})$ に従う（両対数グラフの傾き $b \\approx -0.5$）。誤差を $1/10$ にするには $N$ を $10^2 = 100$ 倍にする必要がある。"},{id:"p2-q10",no:"Q10",category:"ca-fractal-mc",categoryLabel:"CA・フラクタル・MC・統計",lecture:"課題4-3",tag:"正規乱数",question:"`[0, 1)` の一様乱数12個の和から `6` を引く `grand()` 関数で生成される乱数の理論上の平均と分散はいくらか。",options:["平均 `0`・分散 `12`","平均 `0`・分散 `1`","平均 `6`・分散 `1`","平均 `0.5`・分散 `1/12`"],answer:1,explanation:"一様乱数1個の平均は $1/2$、分散は $1/12$。独立な12個の和では平均 $6$・分散 $1$ となるので、`6` を引くと平均 `0`・分散 `1` の標準正規分布に近似される。"},{id:"p2-q11",no:"Q11",category:"ca-fractal-mc",categoryLabel:"CA・フラクタル・MC・統計",lecture:"課題5-3",tag:"ブラウン運動",question:"初期位置原点の2次元ブラウン運動 $\\mathbf{r}(t+1)=\\mathbf{r}(t)+\\alpha\\mathbf{z}$ で $\\alpha = 1/\\sqrt{2}$ としたとき、粒子数 $N$ を十分大きくしたときの平均二乗変位 $\\text{MSD}(t)$ の振る舞いはどれか。",options:["時間に依らず常に `0` に近い","$t^2$ に比例して放物線状に増加する","ほぼ $\\text{MSD}(t) = t$（傾き1の直線）になる","$\\sqrt{t}$ に比例して増加する"],answer:2,explanation:"$x$ 方向・$y$ 方向それぞれが $\\alpha^2 t$ ずつ増えるため $\\text{MSD}(t) = 2\\alpha^2 t$。$\\alpha = 1/\\sqrt{2}$ なら $2\\alpha^2 = 1$ より $\\text{MSD}(t) = t$。"},{id:"p2-q12",no:"Q12",category:"ca-fractal-mc",categoryLabel:"CA・フラクタル・MC・統計",lecture:"課題6-2・6-3",tag:"DLA境界",question:"サイズ `XMAX`（有効添字 `0..XMAX-1`）の2次元格子で `x` を `+1` した結果 `x >= XMAX` になったとき、**反射境界**と**周期境界**の修正値の組み合わせとして正しいものはどれか。",options:["反射：`x = XMAX`、周期：`x = 0`","反射：`x = XMAX - 1`、周期：`x = 1`","反射：`x = 0`、周期：`x = XMAX - 1`","反射：`x = XMAX - 1`、周期：`x = 0`"],answer:3,explanation:"格子の右端の有効な添字は `XMAX - 1` であり、反射境界では端に戻す `x = XMAX - 1`。周期境界では反対側の左端 `x = 0` にワープさせる。"},{id:"p2-q13",no:"Q13",category:"linalg-ode",categoryLabel:"最小二乗法・常微分方程式",lecture:"課題8",tag:"正規方程式",question:"データ組数 `m = 10`、説明変数2個の重回帰 `y = ax₁ + bx₂ + c`（`n = 3`）を課題8で解くとき、計画行列 `X` と係数行列 `XTX` のサイズとして正しい組み合わせはどれか。",options:["`X` は `10×3`、`XTX` は `3×3`","`X` は `10×2`、`XTX` は `2×2`","`X` は `3×10`、`XTX` は `10×10`","`X` は `10×3`、`XTX` は `10×3`"],answer:0,explanation:"切片 `c` の列（全要素 `1.0`）を含めて `X` は `m×n = 10×3`。その転置 `XT` は `3×10` なので、`XTX` は `n×n = 3×3` の対称行列となる。"},{id:"p2-q14",no:"Q14",category:"linalg-ode",categoryLabel:"最小二乗法・常微分方程式",lecture:"課題8-6",tag:"決定係数",question:"課題8-6（切片を含む線形回帰）で、実測値 `y` と予測値 `y_hat = X*w` から計算される決定係数 $R^2$ と相関係数 $r_{y, \\hat{y}}$ の関係として正しいものはどれか。",options:["$R^2 = r_{y, \\hat{y}}$","$R^2 = r_{y, \\hat{y}}^2$","$R^2 = 1 - r_{y, \\hat{y}}$","$R^2 = \\sqrt{r_{y, \\hat{y}}}$"],answer:1,explanation:"切片項を持つ線形最小二乗回帰では、予測値の分散と実測値の分散の比 $R^2 = \\text{Var}(\\hat{y})/\\text{Var}(y)$ は $y$ と $\\hat{y}$ の相関係数の2乗 $r^2$ と厳密に一致する。"},{id:"p2-q15",no:"Q15",category:"linalg-ode",categoryLabel:"最小二乗法・常微分方程式",lecture:"課題8-5",tag:"ガウスの消去法",question:"課題8-5のガウスの消去法（前進消去）で、`q = A[i][k];` を一時変数に退避せず `for (j=k; j<m; j++) A[i][j] -= A[i][k] * A[k][j];` と書いた場合何が起きるか。",options:["計算速度が上がるだけで結果は同じ","後退代入のループ回数が増える","`j = k` で `A[i][k]` が `0` になり、`j > k` の消去計算が行われなくなる","行列 `A` が転置されてしまう"],answer:2,explanation:"最初の `j = k` で `A[k][k] == 1` のため `A[i][k]` が `0` に書き換わる。その後 `j = k+1` 以降の引き算がすべて `0` を掛けることになり消去が失敗する。"},{id:"p2-q16",no:"Q16",category:"linalg-ode",categoryLabel:"最小二乗法・常微分方程式",lecture:"課題9-4",tag:"誤差次数",question:"刻み幅 $h$ を $1/10$ に縮小したとき、オイラー法・ホイン法・4次ルンゲ-クッタ法の大域誤差はそれぞれ理論上およそ何倍になるか。",options:["$1/2$, $1/4$, $1/8$ 倍","$1/10$, $1/20$, $1/40$ 倍","$1/10$, $1/100$, $1/1000$ 倍","$1/10$, $1/100$, $1/10000$ 倍"],answer:3,explanation:"大域誤差はオイラー $O(h)$（1次）、ホイン $O(h^2)$（2次）、4次RK $O(h^4)$（4次）。$h \\to h/10$ で誤差は $10^{-1}, 10^{-2}, 10^{-4}$ 倍となる。"},{id:"p2-q17",no:"Q17",category:"linalg-ode",categoryLabel:"最小二乗法・常微分方程式",lecture:"課題10-5",tag:"空気抵抗投射",question:"課題10-5の斜方投射で、空気抵抗がないとき最大到達距離を与える角度は $45^\\circ$ である。速度比例の空気抵抗 $\\gamma = 0.2$ を加えたとき（`kadai10-5.c`）、最大到達距離の角度はどう変化するか。",options:["$45^\\circ$ より小さくなる（約 $30^\\circ$）","常に $45^\\circ$ のまま変化しない","$45^\\circ$ より大きくなる（約 $60^\\circ$）","$90^\\circ$（真上）になる"],answer:0,explanation:"空気抵抗があると水平速度が減衰し続けるため、滞空時間を長くするより低く速く遠くへ飛ばした方が到達距離が伸びる。実習条件では最適角は約 `30°`。"},{id:"p2-q18",no:"Q18",category:"linalg-ode",categoryLabel:"最小二乗法・常微分方程式",lecture:"課題10-6",tag:"減衰系",question:"質量-バネ-ダンパ系（$m=1, k=1$）の課題10-6で、減衰係数 $c = 2$（臨界減衰）の運動の特徴として正しいものはどれか。",options:["減衰せず振幅一定で永久に振動する","振動（オーバーシュート）せずに最も速く平衡位置へ収束する","激しく振動しながら非常にゆっくり収束する","発散して位置が無限大へ向かう"],answer:1,explanation:"判別式 $c^2 - 4mk = 0$ となる臨界減衰（$c=2$）は、不足減衰（$c=0.5$）のような振動を起こさず、過減衰（$c=4$）よりも速く平衡位置に戻るためドアクローザーに最適。"},{id:"p2-q19",no:"Q19",category:"pde-stability",categoryLabel:"偏微分方程式・境界・安定性",lecture:"課題11-2",tag:"ポアソン符号",question:"課題11-2の2次元静電ポアソン方程式 $\\Delta\\phi = -\\rho/\\varepsilon_0$（$\\Delta x = \\Delta y = h$）のヤコビ法更新式として正しいものはどれか。",options:["`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] - h*h*rho[i][j]/eps0) / 4.0`","`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] + h*rho[i][j]/eps0) / 4.0`","`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] + h*h*rho[i][j]/eps0) / 4.0`","`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] + h*h*rho[i][j]/eps0) / 2.0`"],answer:2,explanation:"一般形 $\\Delta u = f$ では $-h^2 f$ だが、静電ポアソンでは $f = -\\rho/\\varepsilon_0$ なので符号が反転し **`+ h*h*rho[i][j]/eps0`** となる。また2次元なので `4.0` で割る。"},{id:"p2-q20",no:"Q20",category:"pde-stability",categoryLabel:"偏微分方程式・境界・安定性",lecture:"課題11-3・11-4",tag:"SOR法",question:"課題11-4のSOR法における加速パラメータ $\\omega$ の収束保証範囲と、$\\omega = 1$ のときに一致する手法の組み合わせとして正しいものはどれか。",options:["$0 \\lt \\omega \\lt 1$、ヤコビ法","$1 \\lt \\omega \\lt 2$、ヤコビ法","$0 \\lt \\omega \\lt 4$、ガウスの消去法","$0 \\lt \\omega \\lt 2$、ガウス-ザイデル法"],answer:3,explanation:"SOR法は $0 \\lt \\omega \\lt 2$ でなければ収束性が保証されない。$\\omega = 1$ のときガウス-ザイデル法と一致し、$1 \\lt \\omega \\lt 2$ で加速される（課題11-4最適値は `1.94`）。"},{id:"p2-q21",no:"Q21",category:"pde-stability",categoryLabel:"偏微分方程式・境界・安定性",lecture:"課題12-4",tag:"安定性条件",question:"課題12-4（1次元拡散方程式、$L=10, N=100, D=1$）のFTCS法におけるフォン・ノイマンの安定性上限 $\\Delta t_{\\max}$ と、発散する条件はどれか。",options:["上限 `0.005`、`DT = 0.006` で発散","上限 `0.0025`、`DT = 0.004` で発散","上限 `0.01`、`DT = 0.006` は安定","上限 `0.005`、`DT = 0.004` で発散"],answer:0,explanation:"$\\Delta x = 10/100 = 0.1$ より、1次元の安定性上限は $\\Delta x^2/(2D) = 0.01/2 = 0.005$。よって `DT = 0.006` では $r = 0.6 \\gt 0.5$ となり発散する。"},{id:"p2-q22",no:"Q22",category:"pde-stability",categoryLabel:"偏微分方程式・境界・安定性",lecture:"課題12-5",tag:"2次元安定性",question:"課題12-5（2次元拡散方程式、$L=10, N=100, D=1$）をFTCS法で解くときのタイムステップ安定性条件 $\\Delta t \\le \\Delta t_{\\max}$ はどれか。",options:["`0.005`","`0.0025`","`0.01`","`0.00125`"],answer:1,explanation:"2次元では上下左右4点を使うため中心係数が $1 - 4r$ になり、安定条件は $\\Delta t \\le \\Delta x^2/(4D) = 0.01/4 = 0.0025$ と1次元の半分になる。"},{id:"p2-q23",no:"Q23",category:"pde-stability",categoryLabel:"偏微分方程式・境界・安定性",lecture:"課題13-1",tag:"ゴーストセル",question:"課題13-1の1次元反応拡散方程式でゴーストセル配列 `double u[N+2]`（有効領域は `u[1]..u[N]`）を用いるとき、毎ステップ適用すべき周期境界条件はどれか。",options:["`u[0] = u[N-1]; u[N+1] = u[1];`","`u[0] = 0.0; u[N+1] = 0.0;`","`u[0] = u[N]; u[N+1] = u[1];`","`u[0] = u[1]; u[N+1] = u[N];`"],answer:2,explanation:"左端ゴーストセル `u[0]` には右端の内部セル `u[N]` を、右端ゴーストセル `u[N+1]` には左端の内部セル `u[1]` を毎ステップ代入する。`u[N-1]` を使うのは `[N+1]` 方式（課題12-3）。"},{id:"p2-q24",no:"Q24",category:"pde-stability",categoryLabel:"偏微分方程式・境界・安定性",lecture:"課題13-5",tag:"Gray-Scott",question:"課題13-5（Gray-Scottモデル）の初期条件にノイズを加える際の仕様として正しいものはどれか。",options:["平衡値に $\\pm 1\\%$ のノイズ（`0.01*(2*urand()-1)`）を掛ける","標準正規乱数 `grand()` をそのまま加える","ノイズは一切加えず境界条件だけでパターンを生じさせる","非負の一様乱数 `+0.1 * urand()` を加える（`u, v` が負にならない）"],answer:3,explanation:"$\\pm 1\\%$ のノイズを掛けるのは課題13-4（2D BZ反応）。Gray-Scott（課題13-5）では `u, v` が負にならないようパーセントではない `+0.1 * urand()` を全グリッドに加える。"}]}},vp={notice:"講義資料全13回（`情報理論01〜13.pdf`）・時間内課題（1）〜（12）および中間試験を完全統合した試験対策ページです。期末試験は**時間内課題と同形式の問題が後半範囲（第7〜13回：相互情報量・通信路容量・線形ブロック符号・検査行列・シンドローム・巡回符号・RS/LDPC/Polar）中心**に出題される見込みのため、後半を厚く解説し、解答未配布の**時間内課題（12）巡回符号の完全解答**と**前半（中間範囲）の総復習**も収録しています。",examFocusTocLabel:"◎ 期末必出 6大テーマ",examFocusKicker:"FINAL EXAM PRIORITY — SECOND HALF FOCUS + MIDTERM REVIEW",examFocusHeading:"◎ 期末試験 必出 6大テーマ（後半重点＋前半復習）",essayTocLabel:"時間内課題 再現演習（5問）",essayKicker:"STEP-BY-STEP QUIZ & EXAM DRILL",essayHeading:"◎ 小テスト再現ドリル：満点を取るための計算手順",unitsTocLabel:"全13回 単元別解説",unitsKicker:"LECTURE NOTES — PART 2 (MAIN) & PART 1 (REVIEW)",unitsHeading:"後半メイン（第7〜13回）＆前半復習（第1〜6回）詳細解説",quizTocLabel:"4択確認テスト（24問）",exercisesTocLabel:"時間内課題(1)〜(12) 解答集",exercisesKicker:"IN-CLASS QUIZZES & MIDTERM WORKED SOLUTIONS",exercisesHeading:"時間内課題・中間試験 厳選12題＋完全解答",examHighlights:[{tag:"後半最頻出｜課題(7)・(8)",title:"条件付きエントロピー $H(X|Y)$ と相互情報量 $I(X;Y)$",summary:"通信路行列 $P$ と入力分布 $P_X$ から出力分布 $P_Y$・事後確率 $P_{X|Y}$ をベイズの定理で計算し、$H(X|Y)$ と $I(X;Y)=H(X)-H(X|Y)$ を求める定番問題。",keyFormula:"$$I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X), \\qquad P_{X|Y}(x|y) = \\frac{P_X(x)P_{Y|X}(y|x)}{P_Y(y)}$$",targetAnchor:"#drill-bsc-mi"},{tag:"後半最頻出｜課題(9)",title:"2元対称通信路（BSC）の容量 $C(p)$ と通信路符号化定理",summary:"BSC の通信路容量 $C(p)=1-h(p)$、BEC の $C=1-\\varepsilon$、および「$R \\lt C$ ならば任意の $\\varepsilon \\gt 0$ に対し $P_e \\lt \\varepsilon$ の符号が存在する」の空欄補充。",keyFormula:"$$C(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p), \\qquad R \\lt C \\implies P_e \\lt \\varepsilon$$",targetAnchor:"#unit-channel-capacity"},{tag:"後半最頻出｜課題(10)",title:"生成行列 $G$・最小距離 $d=w_{\\min}$・復号失敗確率 $P_e$",summary:"$k\\times n$ 行列 $G$ から全 $2^k$ 符号語を列挙し、最小重み $= d$、訂正可能数 $t=\\lfloor(d-1)/2\\rfloor$、BSC での正復号率 $p_c$ と失敗確率 $P_e=1-p_c$ を算出。",keyFormula:"$$t = \\left\\lfloor \\frac{d-1}{2} \\right\\rfloor, \\qquad p_c = \\sum_{i=0}^{t} \\binom{n}{i} p^i (1-p)^{n-i}, \\qquad P_e = 1 - p_c$$",targetAnchor:"#drill-linear-pe"},{tag:"後半最頻出｜課題(11)",title:"組織符号化 $G=[I_k\\mid P]$・検査行列 $H$・シンドローム",summary:"行基本変形で $G$ を $[I_k\\mid P]$ にして $H = [P^T\\mid I_{n-k}]$（$\\mathbb{F}_2$ では $-1=1$）を構成。受信語 $r$ に対し $s = rH^T = \\mathbf{0}$ なら符号語、$\\neq \\mathbf{0}$ なら誤りあり。",keyFormula:"$$G = [I_k \\mid P] \\;\\Longrightarrow\\; H = [P^T \\mid I_{n-k}] \\;(\\mathbb{F}_2), \\qquad s = r H^T = e H^T$$",targetAnchor:"#drill-syndrome"},{tag:"後半最頻出｜課題(12)・第13回",title:"巡回符号・CRC多項式除算・RS / LDPC / Polar 符号",summary:"解答未配布の課題(12)（$g(x)=x^6+x^3+1$）を完全攻略。$r(x)\\bmod g(x)=0$ 判定、検査多項式 $h(x)=(x^n+1)/g(x)$、RS符号のMDS性・LDPC消失復号・Polar分極まで整理。",keyFormula:"$$n - k = \\deg g(x), \\qquad h(x) = \\frac{x^n + 1}{g(x)}, \\qquad r(x) \\in C \\iff r(x) \\bmod g(x) = 0$$",targetAnchor:"#drill-cyclic-crc"},{tag:"前半復習｜中間試験範囲",title:"マルコフ定常分布・ハフマン（$S^2$拡大）・SFE符号",summary:"中間試験で出題された3本柱：$wP=w$ による定常分布、ハフマン木と2次拡大 $S^2$（最後に2で割る！）、クラフトの不等式、シャノン-ファノ-イライアス符号化。",keyFormula:"$$\\sum_{i=1}^N q^{-l_i} \\le 1, \\qquad H(S) \\le \\bar{n} \\lt H(S)+1, \\qquad H(S) = \\sum_i w_i H(S_i)$$",targetAnchor:"#unit-midterm-review"}],examStrategy:{tocLabel:"試験対策の鉄則＆全12小テスト出題マップ",kicker:"QUIZ-TO-EXAM STRATEGY & CHECKLIST",heading:"期末試験 攻略の鉄則＆全12小テスト・中間試験マップ",rules:[{severity:"danger",badge:"鉄則1｜F₂演算",title:"$\\mathbb{F}_2$ 上の加算・減算はすべて XOR（$1+1=0,\\; -1=1$）",detail:"線形符号（課題10・11）や巡回符号（課題12）の計算はすべて $\\bmod 2$ で行う。$1+1=0$ であり、引き算は足し算と同じ。検査行列の一般公式 $H=[-P^T\\mid I_{n-k}]$ のマイナスも $\\mathbb{F}_2$ では消えて $H=[P^T\\mid I_{n-k}]$ になる。"},{severity:"danger",badge:"鉄則2｜必ず検算",title:"検査行列 $H$ を作ったら必ず $GH^T = O$ を確認する",detail:"課題11の行基本変形（$G \\to [I_k\\mid P]$）は途中で1ビットでもXORをミスすると $H$ 全体が崩れる。求めた $H$ に対して**元の $G$ の各行と $H$ の各行の内積がすべて $0\\pmod 2$** になるか10秒で検算すれば満点が確定する。"},{severity:"danger",badge:"鉄則3｜距離と能力",title:"訂正可能数 $t=\\lfloor(d-1)/2\\rfloor$ と検出可能数 $d-1$ を混同しない",detail:"最小距離 $d=3$ のとき、**誤り訂正は $t=1$ 個まで**（$2t+1\\le 3$）、**誤り検出は $d-1=2$ 個まで**。課題10(d) の正復号率 $p_c$ は「誤り0個＋誤り1個」の二項確率の和であり、$P_e = 1 - p_c$ で最後に $1$ から引くのを忘れない！"},{severity:"warn",badge:"鉄則4｜検算テクニック",title:"相互情報量は $H(X)-H(X|Y) = H(Y)-H(Y|X)$ で二重チェック",detail:"課題(7)・(8) で $I(X;Y)$ を求めるとき、時間があれば対称性 $H(Y)-H(Y|X)$ でも検算できる。BSC（誤り率 $p$）なら $H(Y|X) = h(p)$ と一定なので、実は **$I(X;Y) = H(Y) - h(p)$** で一瞬で検算可能！（課題(8)：$H(0.42, 0.58) - h(0.1) = 0.981 - 0.469 = 0.512$！）"},{severity:"warn",badge:"鉄則5｜巡回符号",title:"多項式除算では次数と項抜けに注意し、$h(x)g(x)=x^n+1$ を確認",detail:"課題(12) のような巡回符号では、符号長 $n$ は $x^n+1$ の指数、次元は $k = n - \\deg g(x)$。$r(x)$ が符号語かの判定は $g(x)$ で筆算割り算して余りが $0$ かを見るだけ。$x^n$ の係数位置がズレないよう降べきの順で揃えて書く。"},{severity:"warn",badge:"鉄則6｜前半の落とし穴",title:"2次拡大 $S^2$ は最後に2で割る・マルコフは $wP=w$（左から行ベクトル）",detail:"中間範囲の2大失点ポイント：①$S^2$ をハフマン符号化したら、**「$S$ の1記号あたり平均符号長」**は必ず $2$ で割る（課題4：$2.67/2 = 1.335$）。②マルコフ定常分布 $wP=w$ は $P$ の**列方向**に掛ける（第1式は $0.7w_0 + 0.3w_1 + 0.1w_2 = w_0$）。行方向と逆にならないよう注意！"}],trendTable:{headers:["回・資料","重点度","主要テーマ","小テスト・試験での出題形式"],rows:[["**課題(7)・第7回**","★★★ 後半メイン","同時分布・条件付きエントロピー・相互情報量","$4\\times 4$ 同時確率表から $H(X), H(Y|X), H(X,Y), I(X;Y)$ を分数で算出"],["**課題(8)・第8回**","★★★ 後半メイン","BSC通信路行列・事後確率・$H(X|Y)$・$I(X;Y)$","$P$ と $P_X$ から $P_Y \\to P_{X|Y} \\to H(X|Y) \\to I(X;Y)$ を計算"],["**課題(9)・第8/9回**","★★★ 後半メイン","BSC通信路容量 $C(p)$・通信路符号化定理","公式 $C(p)=1+p\\log_2 p+(1-p)\\log_2(1-p)$ と $R\\lt C,\\; P_e\\lt\\varepsilon$ 空欄"],["**課題(10)・第10回**","★★★ 後半メイン","線形ブロック符号・生成行列 $G$・復号誤り率 $P_e$","$C(p)$、$n,k,d$、符号化 $c=xG$、二項分布による $P_e=1-p_c$ 算出"],["**課題(11)・第11回**","★★★ 後半メイン","組織符号化・検査行列 $H$・シンドローム判定","全符号語列挙、$G\\to[I_k\\mid P]$、$H=[P^T\\mid I_{n-k}]$、$s=rH^T$ 判定"],["**課題(12)・第12回**","★★★ 後半メイン","巡回符号・生成多項式 $g(x)$・CRC判定","$n,k$、$G,H$ 構成、$r(x)\\bmod g(x)$ 判定、最小距離 $d$（解答未配布）"],["**第13回講義**","★★☆ 後半発展","RS符号（MDS）・LDPC消失復号・Polar通信路分極","有限体 $\\mathbb{F}_{q}$、タナーグラフ消失復号、$C(W^0), C(W^1)$ の性質"],["**課題(1)・第1回**","★☆☆ 前半復習","自己情報量・エントロピー・定常/i.i.d.情報源","定義式記述、3記号 $H(S)$ 計算、定常/i.i.d. 空欄補充"],["**課題(2)・中間1**","★★☆ 前半重要","3元一重マルコフ情報源・定常分布 $wP=w$","状態遷移図、各状態 $H(S_i)$、定常分布 $w$、$H(S)=\\sum w_i H(S_i)$"],["**課題(3)・第3回**","★☆☆ 前半復習","クラフトの不等式・シャノン第1定理・符号木","公式空欄、符号木から瞬時符号（葉のみ）か判定・平均符号長"],["**課題(4)(5)・中間2**","★★☆ 前半重要","ハフマン符号・2次拡大 $S^2$・シャノン-ファノ比較","ハフマン木・平均符号長、$S^2$ 拡大（÷2）、SF符号との比較記述"],["**課題(6)・中間3**","★★☆ 前半重要","シャノン-ファノ-イライアス（SFE）符号化","累積分布 $F(x)$・修正 $\\bar{F}(x)$・2進展開・符号長 $\\lceil-\\log_2 p(x)\\rceil+1$"]]}},essayDrills:[{id:"bsc-mi",badge:"後半最頻出 01｜時間内課題(8) 再現",title:"2元対称通信路（BSC）の $P_Y$, $P_{X|Y}$, $H(X|Y)$, $I(X;Y)$ 完全手順",situation:"通信路行列 $P = \\begin{bmatrix} 0.9 & 0.1 \\\\ 0.1 & 0.9 \\end{bmatrix}$ をもつBSCに入力分布 $P_X(0)=0.4,\\; P_X(1)=0.6$ を与えるとき、(a) 出力分布 $P_Y(y)$、(b) 事後確率 $P_{X|Y}(x|y)$、(c) 条件付きエントロピー $H(X|Y)$、(d) 相互情報量 $I(X;Y)$ を求めよ。",svg:`<svg viewBox="0 0 560 255" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2元対称通信路BSCとエントロピーのベン図">
  <rect x="0" y="0" width="560" height="255" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="145" y="26" text-anchor="middle" fill="#f9a8d4" font-size="12" font-weight="600" font-family="sans-serif">2元対称通信路 (BSC: p = 0.1)</text>

  <circle cx="62" cy="86" r="18" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.6"/>
  <text x="62" y="91" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">0</text>
  <text x="26" y="90" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="monospace">0.4</text>

  <circle cx="62" cy="186" r="18" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.6"/>
  <text x="62" y="191" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">1</text>
  <text x="26" y="190" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="monospace">0.6</text>

  <circle cx="222" cy="86" r="18" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.6"/>
  <text x="222" y="91" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">0</text>
  <text x="258" y="90" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-family="monospace">0.42</text>

  <circle cx="222" cy="186" r="18" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.6"/>
  <text x="222" y="191" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">1</text>
  <text x="258" y="190" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-family="monospace">0.58</text>

  <line x1="80" y1="86" x2="202" y2="86" stroke="#86efac" stroke-width="1.8"/>
  <text x="142" y="78" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="monospace">0.9</text>
  <line x1="80" y1="186" x2="202" y2="186" stroke="#86efac" stroke-width="1.8"/>
  <text x="142" y="202" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="monospace">0.9</text>
  <line x1="78" y1="96" x2="205" y2="176" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="115" y="128" fill="#fda4af" font-size="10" font-family="monospace">0.1</text>
  <line x1="78" y1="176" x2="205" y2="96" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="115" y="156" fill="#fda4af" font-size="10" font-family="monospace">0.1</text>

  <text x="62" y="226" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="sans-serif">入力 X</text>
  <text x="222" y="226" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="sans-serif">出力 Y</text>

  <line x1="286" y1="20" x2="286" y2="238" stroke="#1e293b" stroke-width="1.4"/>

  <text x="424" y="26" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600" font-family="sans-serif">エントロピーと相互情報量の関係</text>
  <circle cx="386" cy="128" r="64" fill="#7dd3fc" fill-opacity="0.14" stroke="#7dd3fc" stroke-width="1.5"/>
  <circle cx="462" cy="128" r="64" fill="#f9a8d4" fill-opacity="0.14" stroke="#f9a8d4" stroke-width="1.5"/>
  <text x="352" y="125" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-family="sans-serif">H(X|Y)</text>
  <text x="352" y="141" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-family="monospace">0.459</text>
  <text x="424" y="125" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="600" font-family="sans-serif">I(X;Y)</text>
  <text x="424" y="141" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="600" font-family="monospace">0.512</text>
  <text x="496" y="125" text-anchor="middle" fill="#fbcfe8" font-size="10.5" font-family="sans-serif">H(Y|X)</text>
  <text x="496" y="141" text-anchor="middle" fill="#fbcfe8" font-size="10.5" font-family="monospace">0.469</text>
  <text x="372" y="55" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="sans-serif">H(X) = 0.971</text>
  <text x="476" y="55" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-family="sans-serif">H(Y) = 0.981</text>
  <text x="424" y="218" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">検算: H(X)−H(X|Y) = H(Y)−H(Y|X) = 0.512</text>
</svg>`,logicSteps:[{step:"Step 1：出力分布 $P_Y(y) = \\sum_x P_X(x) P_{Y|X}(y|x)$ を計算",detail:"$P_Y(0) = 0.4\\times 0.9 + 0.6\\times 0.1 = \\mathbf{0.42}$、$P_Y(1) = 0.4\\times 0.1 + 0.6\\times 0.9 = \\mathbf{0.58}$（和が $1.00$ になることを確認）。"},{step:"Step 2：ベイズの定理で事後確率 $P_{X|Y}(x|y)$ を4通り求める",detail:"$P_{X|Y}(0|0) = \\frac{0.4\\times 0.9}{0.42} = \\mathbf{0.857}$、$P_{X|Y}(1|0) = \\frac{0.06}{0.42} = \\mathbf{0.143}$。同様に $P_{X|Y}(0|1) = \\frac{0.04}{0.58} = \\mathbf{0.069}$、$P_{X|Y}(1|1) = \\frac{0.54}{0.58} = \\mathbf{0.931}$。"},{step:"Step 3：事後エントロピーを $P_Y(y)$ で重み付け平均して $H(X|Y)$ を得る",detail:"$H(X|Y) = P_Y(0)H(X|0) + P_Y(1)H(X|1) = 0.42\\times h(0.857) + 0.58\\times h(0.069) = 0.42\\times 0.592 + 0.58\\times 0.362 = \\mathbf{0.459}\\text{ bit/symbol}$。"},{step:"Step 4：$I(X;Y) = H(X) - H(X|Y)$ を求め、$H(Y) - h(p)$ で検算",detail:"$H(X) = -0.4\\log_2 0.4 - 0.6\\log_2 0.6 = 0.971$ より $I(X;Y) = 0.971 - 0.459 = \\mathbf{0.512}\\text{ bit/symbol}$。BSCなので $H(Y)-h(0.1) = 0.981 - 0.469 = 0.512$ とピタリ一致！"}],modelAnswer:"(a) $P_Y(0) = 0.4\\times 0.9 + 0.6\\times 0.1 = 0.42$、$P_Y(1) = 0.4\\times 0.1 + 0.6\\times 0.9 = 0.58$。<br/>(b) ベイズの定理より $P_{X|Y}(0|0)=0.36/0.42=0.857$、$P_{X|Y}(1|0)=0.06/0.42=0.143$、$P_{X|Y}(0|1)=0.04/0.58=0.069$、$P_{X|Y}(1|1)=0.54/0.58=0.931$。<br/>(c) $H(X|Y) = 0.42(-0.857\\log_2 0.857 - 0.143\\log_2 0.143) + 0.58(-0.069\\log_2 0.069 - 0.931\\log_2 0.931) = 0.459\\text{ (bit/symbol)}$。<br/>(d) $H(X) = -0.4\\log_2 0.4 - 0.6\\log_2 0.6 = 0.971$ より、$I(X;Y) = H(X) - H(X|Y) = 0.971 - 0.459 = 0.512\\text{ (bit/symbol)}$。"},{id:"linear-pe",badge:"後半最頻出 02｜時間内課題(10) 再現",title:"生成行列 $G$ による線形符号化・最小距離・BSC復号失敗確率 $P_e$",situation:"誤り率 $p=0.1$ のBSCにおいて、生成行列 $G = \\begin{pmatrix} 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & 1 & 0 & 0 \\end{pmatrix}$ で定義される符号について、(a) 通信路容量 $C(0.1)$、(b) 符号長 $n$・次元 $k$・最小距離 $d$、(c) 情報語 $x=(0,1,1)$ の符号語、(d) 復号失敗確率 $P_e$ を求めよ。",svg:`<svg viewBox="0 0 560 245" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ハミング球と最小距離・誤り訂正能力の図">
  <rect x="0" y="0" width="560" height="245" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="600" font-family="sans-serif">最小距離 d = 3 とハミング球（t = 1 個の誤りを一意に訂正）</text>

  <circle cx="155" cy="118" r="56" fill="#7dd3fc" fill-opacity="0.13" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="155" cy="118" r="6" fill="#7dd3fc"/>
  <text x="155" y="102" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-family="monospace">c_i (000000)</text>
  <line x1="155" y1="118" x2="211" y2="118" stroke="#86efac" stroke-width="1.5"/>
  <text x="183" y="135" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">半径 t = 1</text>

  <circle cx="405" cy="118" r="56" fill="#f9a8d4" fill-opacity="0.13" stroke="#f9a8d4" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="405" cy="118" r="6" fill="#f9a8d4"/>
  <text x="405" y="102" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-family="monospace">c_j (101100)</text>
  <line x1="349" y1="118" x2="405" y2="118" stroke="#86efac" stroke-width="1.5"/>
  <text x="377" y="135" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">半径 t = 1</text>

  <line x1="163" y1="162" x2="397" y2="162" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="280" y="180" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">最小距離 d = 3  (2t + 1 = 3 &lt;= d → 球が重ならない！)</text>

  <rect x="46" y="196" width="468" height="36" rx="6" fill="#0f172a" stroke="#334155"/>
  <text x="280" y="218" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="sans-serif">正復号率 p_c = C(6,0)·0.9⁶ + C(6,1)·0.1¹·0.9⁵ = 0.531 + 0.354 = 0.885 → 失敗率 P_e = 0.115</text>
</svg>`,logicSteps:[{step:"Step 1：BSC の容量 $C(0.1)$ と符号化率 $R = k/n$ の比較",detail:"$C(0.1) = 1 + 0.1\\log_2 0.1 + 0.9\\log_2 0.9 = 1 - 0.332 - 0.137 = \\mathbf{0.531}$。この符号の符号化率は $R = 3/6 = 0.5 \\lt 0.531$ なので通信路符号化定理の条件 $R \\lt C$ を満たす。"},{step:"Step 2：$n$（列数）・$k$（行数）を読み取り、全 $2^3=8$ 符号語の重みを調べる",detail:"$G$ は $3\\times 6$ 行列なので **$n=6,\\; k=3$**。線形符号では**最小距離 $=$ 非ゼロ符号語の最小重み**。全8個：`000000`(0), `101100`(3), `011101`(4), `110001`(3), `111010`(4), `010110`(3), `100111`(4), `001011`(3) → **$d = 3$**。"},{step:"Step 3：$c = x\\cdot G$ は「$x$ が1の行をXORで足す」だけ",detail:"$x = (0, 1, 1)$ は $G$ の第2行 `011101` と第3行 `101100` のXOR：$c = (0+1, 1+0, 1+1, 1+1, 0+0, 1+0) = \\mathbf{(1, 1, 0, 0, 0, 1)}$。"},{step:"Step 4：$2t+1 \\le d$ より $t=1$、二項分布で $p_c$ を求めて $P_e = 1 - p_c$",detail:"6ビット中「誤り0個または1個」なら正しく復号できる：$p_c = \\binom{6}{0}0.9^6 + \\binom{6}{1}0.1^1 0.9^5 = 0.5314 + 6\\times 0.0590 = \\mathbf{0.885}$。よって復号失敗確率は $P_e = 1 - 0.885 = \\mathbf{0.115}$。"}],modelAnswer:"(a) $C(0.1) = 1 + 0.1\\log_2 0.1 + 0.9\\log_2 0.9 = 0.531$。<br/>(b) $G$ の列数より符号長 $n=6$、行数より次元 $k=3$。線形符号より最小距離は非ゼロ符号語の最小重みに一致し、全8符号語の重みを調べると最小重みは $3$ なので $d = 3$。<br/>(c) $c = (0,1,1)G$ は $G$ の2行目と3行目の $\\mathbb{F}_2$ 上の和なので $c = (1,1,0,0,0,1)$。<br/>(d) $2t+1 \\le 3$ より $t=1$ 個の誤りを訂正可能。正復号率は $p_c = \\binom{6}{0}0.9^6 + \\binom{6}{1}0.1^1 0.9^5 = 0.531 + 0.354 = 0.885$、よって復号失敗確率は $P_e = 1 - p_c = 0.115$。"},{id:"syndrome",badge:"後半最頻出 03｜時間内課題(11) 再現",title:"組織符号化 $G \\to [I_k \\mid P]$・検査行列 $H$・シンドローム判定",situation:"生成行列 $G = \\begin{pmatrix} 1 & 0 & 1 & 1 & 1 & 0 \\\\ 1 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 \\end{pmatrix}$ で定義される線形符号について、(a) 全符号語列挙、(b) $n, k, d$、(c) 検査行列 $H$、(d) 受信語 $r = (1,0,1,0,1,1)$ が符号語かどうか判定せよ。",svg:`<svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="組織符号化から検査行列とシンドローム判定までの手順">
  <rect x="0" y="0" width="560" height="250" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="600" font-family="sans-serif">行基本変形（F₂）による組織符号化 → 検査行列 H → シンドローム s = r Hᵀ</text>

  <rect x="20" y="44" width="150" height="96" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="95" y="64" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="600" font-family="sans-serif">① 元の生成行列 G</text>
  <text x="95" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 0 1 1 1 0</text>
  <text x="95" y="106" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 1 1 0 0 0</text>
  <text x="95" y="124" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 1 1 1 0 1</text>

  <text x="188" y="96" text-anchor="middle" fill="#fcd34d" font-size="16" font-family="sans-serif">→</text>

  <rect x="205" y="44" width="150" height="96" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="280" y="64" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">② 組織形 [I₃ | P]</text>
  <text x="280" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 0 0 | 1 0 1</text>
  <text x="280" y="106" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 1 0 | 1 1 0</text>
  <text x="280" y="124" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 0 1 | 0 1 1</text>

  <text x="373" y="96" text-anchor="middle" fill="#fcd34d" font-size="16" font-family="sans-serif">→</text>

  <rect x="390" y="44" width="150" height="96" rx="8" fill="#1f1218" stroke="#f9a8d4" stroke-width="1.3"/>
  <text x="465" y="64" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="600" font-family="sans-serif">③ 検査行列 [Pᵀ | I₃]</text>
  <text x="465" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 1 0 | 1 0 0</text>
  <text x="465" y="106" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 1 1 | 0 1 0</text>
  <text x="465" y="124" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 0 1 | 0 0 1</text>

  <rect x="20" y="156" width="520" height="76" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="36" y="178" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">④ シンドローム計算（r = 101011 と H の各行の内積 mod 2）</text>
  <text x="36" y="198" fill="#e2e8f0" font-size="11" font-family="monospace">s₁ = 1·1 + 0·1 + 1·0 + 0·1 + 1·0 + 1·0 = 1   |  s₂ = 0 + 0 + 1 + 0 + 1 + 0 = 0</text>
  <text x="36" y="218" fill="#fda4af" font-size="11" font-family="monospace">s₃ = 1 + 0 + 1 + 0 + 0 + 1 = 1  ⇒  s = (1, 0, 1) != (0, 0, 0) → 符号語ではない！</text>
</svg>`,logicSteps:[{step:"Step 1：全8符号語の列挙と $n, k, d$",detail:"$n=6, k=3$。非ゼロ符号語：`011101`(4), `111000`(3), `100101`(3), `101110`(4), `110011`(4), `010110`(3), `001011`(3) より最小重み $= \\mathbf{d = 3}$。"},{step:"Step 2：行基本変形で左3列を単位行列 $I_3$ にする（符号空間は不変！）",detail:"①3行目を2行目に加える → 第2行 `100101`。<br/>②新2行目を1行目に加える → 第1行 `001011`。<br/>③新1行目を3行目に加える → 第3行 `010110`。<br/>④行の順番を並べて $G_{\\text{sys}} = [I_3 \\mid P]$（$P = \\begin{pmatrix} 1&0&1\\\\1&1&0\\\\0&1&1 \\end{pmatrix}$）。"},{step:"Step 3：$H = [P^T \\mid I_3]$ を構成し $GH^T = O$ を検算",detail:"$P$ を転置して $P^T = \\begin{pmatrix} 1&1&0\\\\0&1&1\\\\1&0&1 \\end{pmatrix}$ とし、右に $I_3$ を連結する。元の $G$ の1行目 `101110` と $H$ 各行の内積は $1+0+1=0,\\; 1+1=0,\\; 1+1=0$ とすべて $0$！"},{step:"Step 4：シンドローム $s = r H^T$ の判定",detail:"$r = (1,0,1,0,1,1)$ に対し $s = rH^T = (1, 0, 1) \\neq (0, 0, 0)$。したがって $r \\notin C$（符号語ではなく誤りを含んでいる）。なお $H$ の第3列が $(0,1,1)^T$、第1列が $(1,0,1)^T$ なので、1ビット誤りなら**第1ビットが反転した**と即座に訂正（`001011`）まで可能！"}],modelAnswer:"(a) 符号語は `000000`, `011101`, `111000`, `100101`, `101110`, `110011`, `010110`, `001011` の8個。<br/>(b) $n = 6,\\; k = 3$、線形符号より最小距離 $d = w_{\\min}(C) = 3$。<br/>(c) 行基本変形で組織形 $G_{\\text{sys}} = [I_3 \\mid P]$（$P$ の各行は `101`, `110`, `011`）に変形できる。$\\mathbb{F}_2$ では $-P^T = P^T$ より $H = [P^T \\mid I_3] = \\begin{pmatrix} 1&1&0&1&0&0 \\\\ 0&1&1&0&1&0 \\\\ 1&0&1&0&0&1 \\end{pmatrix}$。<br/>(d) シンドローム $s = r H^T = (1, 0, 1) \\neq (0, 0, 0)$ より、受信語 $r$ は符号語ではない（誤りが含まれている）。"},{id:"cyclic-crc",badge:"後半最頻出 04｜時間内課題(12) 完全解答",title:"巡回符号 $g(x) = x^6 + x^3 + 1$（解答未配布回の完全攻略）",situation:"多項式 $g(x) = x^6 + x^3 + 1$ は $\\mathbb{F}_2$ 上で $x^9 + 1$ を割り切る。$C = \\{i(x)g(x) \\mid i(x)\\in\\mathbb{F}_2[x],\\; \\deg i(x) \\lt 3\\}$ について、(1) 符号長 $n$・次元 $k$、(2) 生成行列 $G$・検査行列 $H$、(3) $x^8+x^6+x^5+x^3+x^2+1$ は符号語か、(4) $x^8+x^7+x^5+x^2+1$ は符号語か、(5) 最小距離について述べよ。",svg:`<svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="巡回符号の多項式除算と生成・検査行列">
  <rect x="0" y="0" width="560" height="250" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="24" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="600" font-family="sans-serif">時間内課題(12) g(x) = x⁶ + x³ + 1（n = 9, k = 3, h(x) = x³ + 1）</text>

  <rect x="20" y="40" width="252" height="106" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="146" y="60" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">(3) r₁(x) = x⁸+x⁶+x⁵+x³+x²+1</text>
  <text x="34" y="82" fill="#e2e8f0" font-size="10.5" font-family="monospace">r₁(x) − x²·g(x) = x⁶ + x³ + 1</text>
  <text x="34" y="100" fill="#e2e8f0" font-size="10.5" font-family="monospace">      −  1·g(x) = 0  (余り 0)</text>
  <text x="146" y="128" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">⇒ (x²+1)g(x) より符号語である！</text>

  <rect x="288" y="40" width="252" height="106" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.3"/>
  <text x="414" y="60" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="600" font-family="sans-serif">(4) r₂(x) = x⁸+x⁷+x⁵+x²+1</text>
  <text x="302" y="82" fill="#e2e8f0" font-size="10.5" font-family="monospace">r₂(x) − x²·g(x) = x⁷ + 1</text>
  <text x="302" y="100" fill="#e2e8f0" font-size="10.5" font-family="monospace">      −  x·g(x) = x⁴ + x + 1 != 0</text>
  <text x="414" y="128" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="600" font-family="sans-serif">⇒ 余り ≠ 0 より符号語ではない！</text>

  <rect x="20" y="160" width="520" height="74" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-opacity="0.7"/>
  <text x="36" y="182" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">(5) 最小距離の決定：G の3行は非ゼロ位置が互いに素（3回反復符号）</text>
  <text x="36" y="202" fill="#e2e8f0" font-size="10.5" font-family="monospace">G = [I₃ | I₃ | I₃]  →  非ゼロ符号語の重みは 3, 6, 9 のみ</text>
  <text x="36" y="222" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="sans-serif">∴ 最小距離 d = 3（1個誤り訂正・2個誤り検出可能、シングルトン上限 7 以下）</text>
</svg>`,logicSteps:[{step:"Step 1：符号長 $n = 9$・次元 $k = 3$",detail:"$g(x) \\mid (x^9 + 1)$ より **$n = 9$**。$\\deg g(x) = 6$ より **$k = n - \\deg g(x) = 9 - 6 = 3$**（$\\deg i(x) \\lt 3$ の自由度も3）。"},{step:"Step 2：生成行列 $G$（$3\\times 9$）と検査行列 $H$（$6\\times 9$）",detail:"$g(x)$ の係数 $(1,0,0,1,0,0,1)$ をシフトして並べると $G = [I_3 \\mid I_3 \\mid I_3]$（$3\\times 9$）。検査多項式は $h(x) = (x^9+1)/(x^6+x^3+1) = x^3 + 1$ なので、$(h_3,h_2,h_1,h_0)=(1,0,0,1)$ を6行シフトした $6\\times 9$ 行列が $H$（組織形から作る $H' = [P^T\\mid I_6]$ も正解）。"},{step:"Step 3：多項式除算（$\\bmod g(x)$）による符号語判定",detail:"(3) $r_1(x) = (x^2 + 1)(x^6 + x^3 + 1)$ で割り切れる（余り $0$）→ **符号語である**。<br/>(4) $r_2(x) = (x^2 + x)(x^6 + x^3 + 1) + (x^4 + x + 1)$ で余り $x^4+x+1 \\neq 0$ → **符号語ではない**。"},{step:"Step 4：最小距離 $d = 3$ の導出",detail:"$i(x) = a_2 x^2 + a_1 x + a_0$ に $g(x)=x^6+x^3+1$ を掛けると、3項が $\\bmod 3$ で別々の次数に配置されるため互いに打ち消し合わない。よって非ゼロ符号語の重みは $3\\,\\text{wt}(i(x)) \\in \\{3, 6, 9\\}$ となり、**最小距離 $d = 3$**（$t=1$ 個誤り訂正・2個誤り検出可能）。"}],modelAnswer:"(1) $g(x) \\mid (x^9+1)$ より符号長 $n = 9$、$\\deg g(x) = 6$ より次元 $k = 9 - 6 = 3$。<br/>(2) 生成行列は $g(x), xg(x), x^2g(x)$ を並べて $G = \\begin{pmatrix} 1&0&0&1&0&0&1&0&0 \\\\ 0&1&0&0&1&0&0&1&0 \\\\ 0&0&1&0&0&1&0&0&1 \\end{pmatrix}$。検査多項式 $h(x) = (x^9+1)/g(x) = x^3+1$ より検査行列は $(1,0,0,1)$ を1列ずつシフトした $6\\times 9$ 行列 $H$（各行 $i=1..6$ は第 $i$ 列と第 $i+3$ 列が `1`、他 `0`）。<br/>(3) $r_1(x) = (x^2+1)g(x)$ より余り $0$ なので**符号語である**。<br/>(4) $r_2(x) = (x^2+x)g(x) + (x^4+x+1)$ より余り $x^4+x+1 \\neq 0$ なので**符号語ではない**。<br/>(5) 非ゼロ符号語の重みは $3, 6, 9$ のみなので線形符号より最小距離 $d = 3$ であり、1ビット誤り訂正・2ビット誤り検出が可能である（シングルトン限界 $d \\le n-k+1 = 7$ を満たす）。"},{id:"midterm-markov-huffman",badge:"前半復習 05｜中間試験・課題(2)(4) 再現",title:"3元マルコフ定常分布 $wP=w$ ＆ 2次拡大 $S^2$ ハフマン符号",situation:"(1) 遷移行列 $P = \\begin{bmatrix} 0.7&0.1&0.2 \\\\ 0.3&0.6&0.1 \\\\ 0.1&0.1&0.8 \\end{bmatrix}$ の定常分布 $w=(w_0,w_1,w_2)$ と情報源エントロピー $H(S)$ を求めよ（課題(2)＆中間1）。<br/>(2) 情報源 $S=\\binom{a\\;b\\;c}{0.6\\;0.3\\;0.1}$ の1次ハフマン符号と2次拡大 $S^2$ のハフマン符号の1記号あたり平均符号長を比較せよ（課題(4)＆中間2）。",svg:`<svg viewBox="0 0 560 245" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3元マルコフ状態遷移図とハフマン木">
  <rect x="0" y="0" width="560" height="245" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="145" y="25" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600" font-family="sans-serif">3元一重マルコフ（定常分布 wP = w）</text>

  <circle cx="80" cy="96" r="22" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.6"/>
  <text x="80" y="100" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">S₀</text>
  <text x="80" y="64" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">w₀=0.35</text>

  <circle cx="212" cy="96" r="22" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.6"/>
  <text x="212" y="100" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">S₁</text>
  <text x="212" y="64" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">w₁=0.20</text>

  <circle cx="146" cy="186" r="22" fill="#0f172a" stroke="#fcd34d" stroke-width="1.6"/>
  <text x="146" y="190" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">S₂</text>
  <text x="146" y="226" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">w₂=0.45</text>

  <line x1="102" y1="88" x2="190" y2="88" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="146" y="82" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">0.1 →</text>
  <line x1="190" y1="104" x2="102" y2="104" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="146" y="117" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">← 0.3</text>
  <line x1="94" y1="115" x2="132" y2="168" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="98" y="150" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">0.2/0.1</text>
  <line x1="198" y1="115" x2="160" y2="168" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="196" y="150" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">0.1/0.1</text>

  <line x1="286" y1="18" x2="286" y2="230" stroke="#1e293b" stroke-width="1.4"/>

  <text x="424" y="25" text-anchor="middle" fill="#f9a8d4" font-size="12" font-weight="600" font-family="sans-serif">2次拡大 S² でエントロピーに近づく</text>
  <rect x="306" y="48" width="234" height="172" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="322" y="74" fill="#7dd3fc" font-size="11" font-family="sans-serif">理論限界 H(S) = 1.295 bit/symbol</text>
  <line x1="322" y1="86" x2="524" y2="86" stroke="#334155"/>
  <text x="322" y="108" fill="#e2e8f0" font-size="11" font-family="sans-serif">1次ハフマン (S):</text>
  <text x="334" y="126" fill="#fcd34d" font-size="11" font-family="monospace">a:0, b:10, c:11 → L = 1.400</text>
  <text x="322" y="154" fill="#e2e8f0" font-size="11" font-family="sans-serif">2次拡大 (S², 9記号):</text>
  <text x="334" y="172" fill="#86efac" font-size="11" font-family="monospace">L(S²) = 2.67 bit/2-sym</text>
  <text x="334" y="194" fill="#86efac" font-size="11.5" font-weight="600" font-family="monospace">1記号あたり = 2.67 / 2 = 1.335</text>
</svg>`,logicSteps:[{step:"Step 1：マルコフ定常分布 $wP = w$ の連立方程式を立てる",detail:"行列の**列**を使って $-0.3w_0 + 0.3w_1 + 0.1w_2 = 0$、$0.1w_0 - 0.4w_1 + 0.1w_2 = 0$、$w_0+w_1+w_2=1$ を解く（3本目の遷移式は1,2本目の和から従属なので2本＋正規化式で解ける）。解は **$w = (7/20,\\, 1/5,\\, 9/20) = (0.35,\\, 0.20,\\, 0.45)$**。"},{step:"Step 2：各状態のエントロピーを定常分布で加重平均する",detail:"$H(S_0)=1.157,\\; H(S_1)=1.295,\\; H(S_2)=0.922$ より、$H(S) = 0.35\\times 1.157 + 0.20\\times 1.295 + 0.45\\times 0.922 = \\mathbf{1.079}\\text{ bit/symbol}$。"},{step:"Step 3：ハフマン木は「確率最小の2つを毎回合成」して下から組む",detail:"$S$ では `b(0.3)+c(0.1)=0.4` → `a(0.6)+0.4=1.0` より `a:0, b:10, c:11`、$\\bar{n}=1.40$。$S^2$ では9記号（`0.36, 0.18, 0.18, 0.09, 0.06, 0.06, 0.03, 0.03, 0.01`）を最小2つずつ合成し、平均符号長 $2.67$ を得る。"},{step:"Step 4：2次拡大では最後に必ず $2$ で割って1記号あたりに換算",detail:"$2.67 / 2 = \\mathbf{1.335}\\text{ bit/symbol}$ となり、1次の `1.400` よりエントロピー $H(S)=1.295$ に近づく（シャノンの第1定理 $H(S) \\le L_m/m \\lt H(S) + 1/m$）。"}],modelAnswer:"(1) $wP = w$ と $w_0+w_1+w_2=1$ より $w = (0.35, 0.20, 0.45)$。各状態のエントロピー $H(S_0)=1.157,\\; H(S_1)=1.295,\\; H(S_2)=0.922$ を重み付けして $H(S) = 0.35(1.157)+0.20(1.295)+0.45(0.922) = 1.079\\text{ (bit/symbol)}$。<br/>(2) $H(S)=1.295$。1次ハフマン符号は `a:0, b:10, c:11` で平均符号長 $1.400$。2次拡大 $S^2$（9記号）のハフマン符号の平均符号長は $2.67\\text{ bit/symbol}(S^2)$ なので、$S$ の1記号あたりは $2.67 / 2 = 1.335\\text{ bit/symbol}$ となり、拡大によってエントロピー $1.295$ に近づく。"}],units:[{id:"unit-channel-capacity",chapter:"CHAPTER 01【後半メイン】｜第7・8・9回（時間内課題 7・8・9）",title:"相互情報量・通信路容量（BSC / BEC / 対称消失）・通信路符号化定理",summary:"同時分布と条件付きエントロピー、無記憶一様通信路の容量公式、代表的な3通信路の容量、典型系列とランダム符号化によるシャノンの第2定理。",defaultOpen:!0,blocks:[{heading:"1.1 各種エントロピーと相互情報量（連鎖律）",body:"入力 $X$ と出力 $Y$ の同時確率 $P(x, y) = P(x)P(y|x) = P(y)P(x|y)$ から、**同時エントロピー** $H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$ が成り立つ。**相互情報量** $I(X;Y)$ は「$Y$ を観測して $X$ について減少したあいまいさ」であり、非負かつ対称（$I(X;Y)=I(Y;X) \\ge 0$）。$X, Y$ が独立なら $I(X;Y) = 0$。",formula:"$$I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = H(X) + H(Y) - H(X,Y)$$"},{heading:"1.2 通信路容量 $C = \\max_{P_X} I(X;Y)$ と3大通信路公式",body:"通信路行列の各行の要素集合が同一（**入力一様**）なとき $H(Y|X)$ は入力分布に依らず定数となる。さらに入力等確率 $P_X(0)=P_X(1)=1/2$ で $H(Y)$ が最大化され、以下の公式が得られる（$h(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ は2元エントロピー関数）。",table:{headers:["通信路モデル","通信路行列","通信路容量 $C$","最大化する入力分布"],rows:[["**2元対称通信路 (BSC)**","$\\begin{bmatrix} 1-p & p \\\\ p & 1-p \\end{bmatrix}$","$1 - h(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$","$P_X(0)=P_X(1)=1/2$"],["**2元消失通信路 (BEC)**","$\\begin{bmatrix} 1-\\varepsilon & \\varepsilon & 0 \\\\ 0 & \\varepsilon & 1-\\varepsilon \\end{bmatrix}$","$1 - \\varepsilon$","$P_X(0)=P_X(1)=1/2$"],["**2元対称消失通信路**","誤り $p$・消失 $\\varepsilon$","$(1-\\varepsilon)\\left\\{1 - h\\!\\left(\\dfrac{p}{1-\\varepsilon}\\right)\\right\\}$","$P_X(0)=P_X(1)=1/2$"]]}},{heading:"1.3 通信路符号化定理（シャノンの第2定理：第9回・課題9）",body:"長さ $n$ の符号で $M = 2^{nR}$ 個のメッセージを伝送するとき、情報伝送速度は $R = \\frac{\\log_2 M}{n}$。典型系列の数は $2^{nH(X)}$、1つの受信語に対応する候補数は $2^{nH(X|Y)}$ なので、ランダム符号化での復号誤り率は $P_e \\approx 2^{-n(C-R)}$ で抑えられる。よって **$R \\lt C$ ならば任意の $\\varepsilon \\gt 0$ に対し $P_e \\lt \\varepsilon$ を満たす符号が存在する**（逆に $R \\gt C$ なら $n\\to\\infty$ で $P_e \\to 1$）。"}]},{id:"unit-linear-code",chapter:"CHAPTER 02【後半メイン】｜第10回（時間内課題 10）",title:"線形ブロック符号・有限体 $\\mathbb{F}_2$・最小距離と復号誤り率 $P_e$",summary:"生成行列 $G$ による符号化、線形性から導かれる $d_{\\min} = w_{\\min}$、シングルトン限界（MDS符号）、およびBSCでの正復号率計算。",defaultOpen:!1,blocks:[{heading:"2.1 生成行列 $G$ と線形性・$d_{\\min} = w_{\\min}$ の定理",body:"符号長 $n$、次元（情報長）$k$ の線形符号は、$\\text{rank}\\, G = k$ の $k\\times n$ 行列 $G$ を用いて $C = \\{xG \\mid x\\in\\mathbb{F}_2^k\\}$ で定義される。任意の2符号語 $c_1, c_2 \\in C$ の差 $c_1 - c_2$ も再び $C$ に属するため、**最小距離 $d_{\\min}(C)$ は非ゼロ符号語の最小ハミング重み $w_{\\min}(C)$ と一致する**（全ペア $\\binom{2^k}{2}$ を比べずに $2^k - 1$ 個の重みだけ調べればよい！）。"},{heading:"2.2 誤り訂正・検出能力とシングルトン限界",body:"最小距離 $d$ の符号は、ハミング球が重ならない条件 $2t + 1 \\le d$ より **$t = \\lfloor(d-1)/2\\rfloor$ 個以下の誤りを訂正可能**、かつ **$d - 1$ 個以下の誤りを検出可能**。また任意の $(n, k)$ 符号について **$d \\le n - k + 1$（シングルトン限界）**が成り立ち、等号を満たす符号を **MDS（最大距離分離）符号**という。",formula:"$$t = \\left\\lfloor \\frac{d-1}{2} \\right\\rfloor, \\qquad d \\le n - k + 1 \\;(\\text{シングルトン限界})$$"}]},{id:"unit-check-syndrome",chapter:"CHAPTER 03【後半メイン】｜第11回（時間内課題 11）",title:"検査行列 $H$・組織符号化・シンドローム復号・ハミング符号",summary:"行基本変形による $G=[I_k\\mid P]$ 構成、$GH^T=O$、シンドローム $s=rH^T=eH^T$ による誤り検出・訂正、検査行列の列独立性と最小距離、$(7,4)$ ハミング符号。",defaultOpen:!1,blocks:[{heading:"3.1 組織符号化と検査行列 $H$ の構成",body:"生成行列 $G$ に行基本操作（行のスカラー倍・他行への加算・行の入れ替え）を行っても生成される符号空間 $C$ 全体は変わらない。これを用いて $G = [I_k \\mid P]$（組織符号：前 $k$ ビットが情報語そのまま、後ろ $n-k$ ビットが検査記号）に変形すれば、検査行列は **$H = [-P^T \\mid I_{n-k}]$**（$\\mathbb{F}_2$ 上では **$H = [P^T \\mid I_{n-k}]$**）と直ちに求まり、$GH^T = O$ を満たす。"},{heading:"3.2 シンドローム $s = rH^T$ と検査行列による最小距離",body:"受信語 $r = c + e$（$c\\in C$、$e$ は誤り語）に対し、シンドロームは **$s = rH^T = cH^T + eH^T = eH^T$** となり、送信語 $c$ によらず**誤り語 $e$ のみに依存**する。$s = \\mathbf{0}$ なら符号語（誤りなしと判定）、$s \\neq \\mathbf{0}$ なら誤り検出。さらに**1ビット誤り**（第 $j$ ビットが反転）なら $s$ は **$H$ の第 $j$ 列ベクトルと一致**する！また、$H$ の任意の $d-1$ 列が線形独立で、ある $d$ 列が線形従属のとき最小距離は $d$ となる。"},{heading:"3.3 ハミング符号（1ビット誤り訂正の代表例）",body:"検査ビット数 $m$ に対し、非ゼロの $m$ 次元列ベクトル $2^m - 1$ 個をすべて並べた $m\\times (2^m-1)$ 行列を検査行列 $H$ とする符号（$n = 2^m - 1,\\; k = n - m,\\; d = 3$）。$m=3$ の $(7,4)$ ハミング符号では $H$ の2列はすべて異なるので任意2列が線形独立、ある3列の和が0なので $d=3$（1個訂正可能）。"}]},{id:"unit-cyclic-modern",chapter:"CHAPTER 04【後半メイン】｜第12・13回（時間内課題 12・その他符号）",title:"巡回符号・CRC・Reed-Solomon・LDPC・Polar 符号",summary:"多項式表現 $\\mathbb{F}[x]/(x^n-1)$、非組織/組織巡回符号化、CRCのバースト誤り検出能力、RS符号・LDPC消失復号・Polar通信路分極の要点。",defaultOpen:!1,blocks:[{heading:"4.1 巡回符号と CRC（巡回冗長検査：第12回・課題12）",body:"任意の符号語の巡回シフトが再び符号語になる線形符号。多項式表現 $c(x)=c_0+c_1x+\\cdots+c_{n-1}x^{n-1}$ では1ビット巡回シフトが **$x c(x) \\bmod (x^n-1)$** に対応する。$x^n-1$ を割り切る次数 $n-k$ の多項式を**生成多項式 $g(x)$**、商 $h(x)=(x^n-1)/g(x)$ を**検査多項式**と呼ぶ。非組織符号化は $c(x)=i(x)g(x)$、組織符号化は $R(x) = i(x)x^{n-k} \\bmod g(x)$ を求めて $c(x)=i(x)x^{n-k}-R(x)$。受信側で $r(x) \\bmod g(x) = 0$ を検査するのが **CRC** で、以下を検出できる：①$d-1$ 個以下のランダム誤り、②$g(x)$ が $(x+1)$ を因子に持てば**奇数個の誤りすべて**、③長さ $l \\le n-k = \\deg g$ の**バースト誤り1個を100%**（$l=n-k+1$ なら $1-2^{-(n-k-1)}$、$l\\gt n-k+1$ なら $1-2^{-(n-k)}$）。"},{heading:"4.2 Reed-Solomon・LDPC・Polar 符号の要点（第13回）",body:"現代通信・記録媒体で使われる3つの重要符号の特徴を整理しておく。",table:{headers:["符号名","構造・原理","主な性質・用途"],rows:[["**Reed-Solomon (RS) 符号**","拡大体 $\\mathbb{F}_q$ 上の巡回符号（$n=q-1$）。生成多項式 $g(x)=(x-\\alpha)\\cdots(x-\\alpha^{n-k})$","**MDS符号（$d=n-k+1$）**で $t=(n-k)/2$ 誤り訂正。CD/DVD/BD・QRコード・デジタル放送・McEliece暗号"],["**LDPC 符号**","疎な検査行列 $H$（$m\\times n, k=n-m$）とタナーグラフ上の BP（sum-product）復号","シャノン限界に迫る性能。**消失復号**では「未知（消失 $E$）が1個だけのチェックノード」から順にXORで確定。DVB-S.2・無線LAN"],["**Polar 符号**","通信路分極（2本のBECを結合すると $C(W^0)=1-2\\varepsilon+\\varepsilon^2$ と $C(W^1)=1-\\varepsilon^2$ へ二極化）","和は保存 $C(W^0)+C(W^1)=2C(W)$。分極を繰り返し容量の良い通信路だけで送信（5G制御チャネル等で採用）"]]}}]},{id:"unit-midterm-entropy",chapter:"CHAPTER 05【前半復習】｜第1〜3回（課題 1〜3・中間1）",title:"情報量・エントロピー・マルコフ情報源・クラフトの不等式",summary:"自己情報量とエントロピーの定義、定常・i.i.d.情報源、マルコフ情報源の定常分布とエントロピー、瞬時符号とシャノンの第1定理。",defaultOpen:!1,blocks:[{heading:"5.1 情報量・エントロピー・定常/i.i.d.情報源（課題1）",body:"生起確率 $p$ の事象の情報量は $I(p) = -\\log_2 p\\text{ (bit)}$、エントロピー（平均情報量）は $H(S) = -\\sum_{i=1}^N p_i \\log_2 p_i\\text{ (bit/symbol)}$（$0\\le H(S)\\le \\log_2 N$、一様分布で最大）。時間のずれで同時確率が不変な情報源を**定常情報源**、さらに各出力が独立なものを **i.i.d.（独立同一分布）情報源**という。"},{heading:"5.2 マルコフ情報源（課題2・中間1）とクラフトの不等式（課題3）",body:"単純マルコフ情報源では定常状態分布 $wP = w,\\; \\sum w_i = 1$ を求め、$H(S) = \\sum_i w_i H(S_i)$ でエントロピーを計算する。また、長さ $l_1,\\dots,l_N$ の $q$ 元符号が**瞬時符号**（符号木ですべての記号が**葉**に割り当てられる接頭符号）となる必要十分条件は **クラフトの不等式 $\\sum_{i=1}^N q^{-l_i} \\le 1$**。シャノンの第1定理より、瞬時符号の平均符号長 $\\bar{n}$ は **$H(S) \\le \\bar{n} \\lt H(S)+1$** を満たすものが存在し、$H(S)$ 未満にはできない。"}]},{id:"unit-midterm-review",chapter:"CHAPTER 06【前半復習】｜第4〜6回（課題 4〜6・中間2・3）",title:"ハフマン符号・シャノン-ファノ符号・シャノン-ファノ-イライアス符号",summary:"3つの代表的な情報源符号化アルゴリズムの手順・平均符号長比較・2次拡大 $S^2$ の効果。",defaultOpen:!1,blocks:[{heading:"6.1 3つの情報源符号化法の比較まとめ",body:"中間試験・課題(4)〜(6)で出題された3手法の違いを1表で押さえる。",table:{headers:["符号化法","構成手順","特徴・最適性"],rows:[["**ハフマン符号**（課題4・5・6）","確率最小の2節点を合成し、ボトムアップで二分木を作成","**瞬時符号の中で平均符号長が最短（最適）**。$m$ 次拡大 $S^m$ で $H(S)$ へ収束"],["**シャノン-ファノ符号**（課題5）","確率降順に並べ、合計確率が均等になる位置でトップダウンに2分割","必ずしも最短にはならない（課題5：ハフマン `2.39` vs SF `2.42`）"],["**シャノン-ファノ-イライアス (SFE)**（課題6・中間3）","累積分布 $F(x)=\\sum_{a\\le x}p(a)$ から $\\bar{F}(x)=F(x)-\\frac{1}{2}p(x)$ を2進展開し、先頭 $l(x)=\\lceil-\\log_2 p(x)\\rceil+1$ 桁をとる","記号の並び替え不要。平均符号長は $H(S)+1 \\le \\bar{L} \\lt H(S)+2$（ハフマンより長くなる）"]]}}]}],exercises:[{groupTitle:"【後半メイン】時間内課題(7)〜(12) 完全収録＆解答（全6問）",items:[{badge:"時間内課題(7)｜同時分布",question:"4×4の同時確率分布 $P(X,Y)$：行 $Y=1$ が $(1/8, 1/16, 1/32, 1/32)$、$Y=2$ が $(1/16, 1/8, 1/32, 1/32)$、$Y=3$ が $(1/16, 1/16, 1/16, 1/16)$、$Y=4$ が $(1/4, 0, 0, 0)$ のとき、(1) $H(X)$、(2) $H(Y|X)$、(3) $H(X,Y)$、(4) $I(X;Y)$ を求めよ。",hint:"列和が $P(X)$、行和が $P(Y)$。$H(1/2, 1/4, 1/8, 1/8) = 7/4$ と $H(1/2, 1/4, 1/4) = 6/4$ を使うと暗算できる！",solution:"(1) 列和より $P(X) = (1/2, 1/4, 1/8, 1/8)$。よって $H(X) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 2\\cdot\\frac{1}{8}\\cdot 3 = \\mathbf{7/4}$。<br/>(2) 各列を列和で割ると条件付き分布は $X=1$ が $(1/4, 1/8, 1/8, 1/2)$（$H=7/4$）、$X=2,3,4$ がすべて $(1/4, 1/2, 1/4, 0)$ の並び替え（$H=6/4$）。よって $H(Y|X) = \\frac{1}{2}\\cdot\\frac{7}{4} + (\\frac{1}{4}+\\frac{1}{8}+\\frac{1}{8})\\cdot\\frac{6}{4} = \\frac{7}{8} + \\frac{6}{8} = \\mathbf{13/8}$。<br/>(3) $H(X,Y) = H(X) + H(Y|X) = \\frac{14}{8} + \\frac{13}{8} = \\mathbf{27/8}$。<br/>(4) 行和より $P(Y)=(1/4, 1/4, 1/4, 1/4)$ なので $H(Y) = 2$。よって $I(X;Y) = H(Y) - H(Y|X) = 2 - \\frac{13}{8} = \\mathbf{3/8}$。"},{badge:"時間内課題(8)｜BSC通信路",question:"誤り率 $p=0.1$ のBSCに入力分布 $P_X(0)=0.4, P_X(1)=0.6$ を入力したとき、$P_Y(y),\\; P_{X|Y}(x|y),\\; H(X|Y),\\; I(X;Y)$ を求めよ。",hint:"ベイズの定理で事後確率を求め、最後に $H(Y) - h(0.1)$ で検算する。",solution:"$P_Y(0)=0.42,\\; P_Y(1)=0.58$。<br/>$P_{X|Y}(0|0)=0.857,\\; P_{X|Y}(1|0)=0.143,\\; P_{X|Y}(0|1)=0.069,\\; P_{X|Y}(1|1)=0.931$。<br/>$H(X|Y) = 0.42\\times 0.592 + 0.58\\times 0.362 = \\mathbf{0.459}\\text{ bit/symbol}$。<br/>$I(X;Y) = H(X) - H(X|Y) = 0.971 - 0.459 = \\mathbf{0.512}\\text{ bit/symbol}$。"},{badge:"時間内課題(9)｜符号化定理",question:"空欄を埋めよ：(a) 誤り率 $p$ の2元対称通信路の通信路容量 $C$ は［ ① ］である。(b) 通信路容量 $C$ の通信路が与えられたとき、［ ② ］であれば、任意の正数 $\\varepsilon$ に対し、復号誤り率 $P_e$ が［ ③ ］を満たす情報速度 $R$ の符号が存在する。",hint:"BSCの2元エントロピー関数 $h(p)$ の符号に注意（$1 - h(p)$ なので $+ p\\log_2 p$）。",solution:"① **$C(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$**<br/>② **$R \\lt C$**<br/>③ **$P_e \\lt \\varepsilon$**"},{badge:"時間内課題(10)｜線形符号＆P_e",question:"BSC（$p=0.1$）で生成行列 $G$ の各行が `111010`, `011101`, `101100` の符号について、(a) $C(0.1)$、(b) $n, k, d$、(c) $x=(0,1,1)$ の符号語、(d) 復号失敗確率 $P_e$ を求めよ。",hint:"$R=k/n=0.5 \\lt C(0.1)$。$d=3 \\implies t=1$ より誤り0個と1個の和を1から引く。",solution:"(a) $C(0.1) = 1 + 0.1\\log_2 0.1 + 0.9\\log_2 0.9 = \\mathbf{0.531}$。<br/>(b) $n = 6,\\; k = 3$、全8符号語の最小重みより $d = \\mathbf{3}$。<br/>(c) 2行目と3行目のXORより $c = \\mathbf{(1,1,0,0,0,1)}$。<br/>(d) $t=1$ より $p_c = 0.9^6 + 6\\times 0.1\\times 0.9^5 = 0.531 + 0.354 = 0.885$、よって $P_e = 1 - 0.885 = \\mathbf{0.115}$。"},{badge:"時間内課題(11)｜検査行列＆シンドローム",question:"生成行列 $G$ の各行が `101110`, `111000`, `011101` の符号について、(a) $n, k, d$、(b) 検査行列 $H$、(c) 受信語 $r = (101011)$ が符号語かどうか判定せよ。",hint:"行基本変形で $G \\to [I_3\\mid P]$ にし、$H=[P^T\\mid I_3]$ を構成して $s=rH^T$ を計算。",solution:"(a) $n=6,\\; k=3,\\; d=3$。<br/>(b) 組織形 $G_{\\text{sys}}=[I_3\\mid P]$（$P$ の各行 `101`, `110`, `011`）より $H=[P^T\\mid I_3]$ の各行は **`110100`, `011010`, `101001`**。<br/>(c) $s = rH^T = (1, 0, 1) \\neq (0,0,0)$ より**符号語ではない（誤りあり）**。"},{badge:"時間内課題(12)｜巡回符号［解答未配布］",question:"$g(x) = x^6 + x^3 + 1$（$x^9+1$ の約数、$\\mathbb{F}_2$ 上）を生成多項式とする巡回符号 $C$ について、(1) $n, k$、(2) $G, H$、(3) $r_1(x)=x^8+x^6+x^5+x^3+x^2+1$ は符号語か、(4) $r_2(x)=x^8+x^7+x^5+x^2+1$ は符号語か、(5) 最小距離を答えよ。",hint:"$h(x)=(x^9+1)/g(x)=x^3+1$。多項式の引き算は $\\mathbb{F}_2$ なのでXOR。",solution:"(1) $n=9,\\; k = 9-6 = 3$。<br/>(2) $G = [I_3\\mid I_3\\mid I_3]$（$3\\times 9$）。$h(x)=x^3+1$ より $H$ は第 $i$ 行（$i=1..6$）の第 $i$ 列と第 $i+3$ 列が `1` の $6\\times 9$ 行列。<br/>(3) $r_1(x) = (x^2+1)g(x)$ より余り $0$ → **符号語である**。<br/>(4) $r_2(x) = (x^2+x)g(x) + (x^4+x+1)$ より余り $\\neq 0$ → **符号語ではない**。<br/>(5) 非ゼロ符号語の重みは $3, 6, 9$ のみなので **最小距離 $d = 3$**（1ビット訂正・2ビット検出可能）。"}]},{groupTitle:"【後半発展】第8・11・12・13回 頻出計算・応用（全3問）",items:[{badge:"後半応用 07｜BEC・対称消失容量",question:"(1) 消失確率 $\\varepsilon = 0.2$ の2元消失通信路（BEC）の通信路容量 $C$ を求めよ。<br/>(2) 消失確率 $\\varepsilon = 0.2$、反転誤り確率 $p = 0.08$ の2元対称消失通信路の通信路容量を求めよ（$h(0.1) = 0.469$ を用いよ）。",hint:"BECは $1-\\varepsilon$、対称消失は $(1-\\varepsilon)\\{1 - h(p/(1-\\varepsilon))\\}$。",solution:"(1) $C_{\\text{BEC}} = 1 - \\varepsilon = 1 - 0.2 = \\mathbf{0.8}\\text{ bit/symbol}$。<br/>(2) $\\dfrac{p}{1-\\varepsilon} = \\dfrac{0.08}{0.8} = 0.1$ なので $C = (1 - 0.2)(1 - h(0.1)) = 0.8 \\times (1 - 0.469) = 0.8 \\times 0.531 = \\mathbf{0.4248}\\text{ bit/symbol}$。"},{badge:"後半応用 08｜ハミング符号の1ビット訂正",question:"第11回講義の $(7,4)$ ハミング符号（検査行列 $H$ の各行：`1110100`, `1101010`, `0111001`）で受信語 $r = (1,1,1,1,1,0,0)$ を受け取った。シンドローム $s = rH^T$ を求め、誤りビットを特定して正しい符号語と情報語4ビットを復元せよ。",hint:"$s$ が $H$ の何列目と一致するかを見る。",solution:"$s_1 = 1+1+1+1 = 0$、$s_2 = 1+1+1+0 = 1$、$s_3 = 1+1+1+0 = 1$ より $s = (0, 1, 1)$。これは $H$ の **第4列** $(0, 1, 1)^T$ と一致するため、$r_4$ が誤りである。第4ビットを反転して正しい符号語 $c = \\mathbf{(1,1,1,0,1,0,0)}$、情報語は先頭4ビット **`(1,1,1,0)`**。"},{badge:"後半応用 09｜RS・LDPC・Polar符号",question:"(1) $\\mathbb{F}_8$ 上の $(n=7, k=3)$ Reed-Solomon 符号の最小距離 $d$ と誤り訂正数 $t$ を求めよ。<br/>(2) 第13回講義のLDPC検査行列 $c_1: x_1\\oplus x_4\\oplus x_5=0,\\; c_2: x_2\\oplus x_4=0,\\; c_3: x_2\\oplus x_3\\oplus x_5=0$ で受信語 $(0, 1, E, E, E)$ を消失復号せよ。<br/>(3) 消失率 $\\varepsilon = 0.1$ のBECを1回Polar分極させたときの $C(W^0), C(W^1)$ を求めよ。",hint:"RSはMDS（$d=n-k+1$）。LDPCは未知が1つだけの式から順に解く。Polarは $1-2\\varepsilon+\\varepsilon^2$ と $1-\\varepsilon^2$。",solution:"(1) RS符号はMDS符号なので $d = n - k + 1 = 7 - 3 + 1 = \\mathbf{5}$、訂正数 $t = (5-1)/2 = \\mathbf{2}$ 個。<br/>(2) まず $c_2: x_2 \\oplus x_4 = 0$ の未知は $x_4$ のみなので $x_4 = x_2 = 1$。次に $c_1: x_1 \\oplus x_4 \\oplus x_5 = 0$ より $x_5 = 0 \\oplus 1 = 1$。最後に $c_3: x_2 \\oplus x_3 \\oplus x_5 = 0$ より $x_3 = 1 \\oplus 1 = 0$。復元語は **`(0, 1, 0, 1, 1)`**。<br/>(3) 元の容量 $C(W)=0.9$。分極後は $C(W^0)=1-0.2+0.01=\\mathbf{0.81}$（悪化）、$C(W^1)=1-0.01=\\mathbf{0.99}$（良化）。和は $0.81+0.99 = 1.80 = 2C(W)$ で保存！"}]},{groupTitle:"【前半復習】中間試験＆時間内課題(1)〜(6) 厳選（全3問）",items:[{badge:"前半復習 10｜マルコフ情報源",question:"中間試験・課題(2)の3元マルコフ情報源 $P = \\begin{bmatrix} 0.7&0.1&0.2 \\\\ 0.3&0.6&0.1 \\\\ 0.1&0.1&0.8 \\end{bmatrix}$ について、定常分布 $w=(w_0,w_1,w_2)$ と情報源エントロピー $H(S)$ を求めよ。",hint:"$wP=w$ の連立方程式は $P$ の列ベクトルと $w$ の内積をとる。",solution:"$-0.3w_0+0.3w_1+0.1w_2=0$、$0.1w_0-0.4w_1+0.1w_2=0$、$w_0+w_1+w_2=1$ を解くと $w = (0.35, 0.20, 0.45)$。$H(S_0)=1.157, H(S_1)=1.295, H(S_2)=0.922$ より $H(S) = 0.35(1.157)+0.20(1.295)+0.45(0.922) = \\mathbf{1.079}\\text{ bit/symbol}$。"},{badge:"前半復習 11｜クラフト＆瞬時符号",question:"課題(3)：記号 $a,b,c,d,e$（確率 $0.4, 0.2, 0.2, 0.1, 0.1$）に対し、符号 $C_1 = \\{0, 01, 10, 11, 111\\}$ と $C_2 = \\{00, 01, 10, 110, 111\\}$ の平均符号長を求め、瞬時符号か判定せよ。また $C_1$ についてクラフトの不等式の左辺を計算せよ。",hint:"ある符号語が別の符号語の先頭（接頭辞）になっていれば瞬時符号ではない。",solution:"$C_1$：平均符号長 $0.4(1)+0.2(2)+0.2(2)+0.1(2)+0.1(3) = \\mathbf{1.7}$。`0` が `01` の先頭、`11` が `111` の先頭（葉にない）のため**瞬時符号ではない**。クラフト左辺 $= 2^{-1}+3\\cdot 2^{-2}+2^{-3} = 11/8 \\gt 1$。<br/>$C_2$：平均符号長 $0.4(2)+0.2(2)+0.2(2)+0.1(3)+0.1(3) = \\mathbf{2.2}$。全記号が葉にあるため**瞬時符号である**（クラフト左辺 $= 3\\cdot 2^{-2}+2\\cdot 2^{-3} = 1 \\le 1$）。"},{badge:"前半復習 12｜シャノン-ファノ-イライアス符号",question:"課題(6)：情報源 $S = \\binom{a\\;b\\;c\\;d\\;e}{0.5\\;0.2\\;0.15\\;0.1\\;0.05}$ をシャノン-ファノ-イライアス（SFE）符号化し、各記号の符号語と平均符号長を求めよ。",hint:"$\\bar{F}(x) = F(x) - p(x)/2$ を2進展開し、先頭 $l(x) = \\lceil -\\log_2 p(x) \\rceil + 1$ 桁をとる。",solution:"$a$: $\\bar{F}=0.25=(0.01)_2$, $l=\\lceil 1\\rceil+1=2$ → `01`<br/>$b$: $\\bar{F}=0.6=(0.10011\\dots)_2$, $l=\\lceil 2.32\\rceil+1=4$ → `1001`<br/>$c$: $\\bar{F}=0.775=(0.110001\\dots)_2$, $l=\\lceil 2.74\\rceil+1=4$ → `1100`<br/>$d$: $\\bar{F}=0.9=(0.111001\\dots)_2$, $l=\\lceil 3.32\\rceil+1=5$ → `11100`<br/>$e$: $\\bar{F}=0.975=(0.111110\\dots)_2$, $l=\\lceil 4.32\\rceil+1=6$ → `111110`<br/>平均符号長 $L = 0.5(2)+0.2(4)+0.15(4)+0.1(5)+0.05(6) = \\mathbf{3.2}\\text{ bit/symbol}$（ハフマン符号 `1.95` より長い）。"}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL — SECOND HALF WEIGHTED",heading:"情報理論 期末対策 4択確認テスト（全24問）",lead:"後半メイン（通信路容量・線形符号・シンドローム・巡回符号・RS/LDPC/Polar）18問＋前半復習6問の計24問です。時間内課題と同系統の問題で即座に実力チェックできます。",items:[{id:"it-q01",no:"Q01",category:"channel",categoryLabel:"通信路・相互情報量",lecture:"課題(7)・第8回",tag:"相互情報量",question:"相互情報量 $I(X; Y)$ の恒等式として**誤っているもの**はどれか。",options:["$I(X; Y) = H(X) + H(X|Y)$","$I(X; Y) = H(X) - H(X|Y)$","$I(X; Y) = H(Y) - H(Y|X)$","$I(X; Y) = H(X) + H(Y) - H(X, Y)$"],answer:0,explanation:"相互情報量は $H(X)$ から条件付きエントロピー $H(X|Y)$ を**引いた**量である。$H(X)+H(Y|X)$ は同時エントロピー $H(X,Y)$ になる。"},{id:"it-q02",no:"Q02",category:"channel",categoryLabel:"通信路・相互情報量",lecture:"課題(8)・第8回",tag:"BSC容量",question:"ビット誤り率 $p$ の2元対称通信路（BSC）の通信路容量 $C(p)$ として正しいものはどれか。",options:["$C(p) = 1 - p$","$C(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$","$C(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$","$C(p) = 1 - p\\log_2 p - (1-p)\\log_2(1-p)$"],answer:1,explanation:"$C(p) = 1 - h(p)$ であり、$h(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ なのでマイナスが打ち消して $1 + p\\log_2 p + (1-p)\\log_2(1-p)$ となる。"},{id:"it-q03",no:"Q03",category:"channel",categoryLabel:"通信路・相互情報量",lecture:"第8回",tag:"BEC容量",question:"消失確率 $\\varepsilon = 0.25$ の2元消失通信路（BEC）の通信路容量 $C$ はいくらか。",options:["`0.25`","`0.50`","`0.75`","`0.811`"],answer:2,explanation:"BECの通信路容量は $C = 1 - \\varepsilon$ である。よって $1 - 0.25 = 0.75\\text{ bit/symbol}$。"},{id:"it-q04",no:"Q04",category:"channel",categoryLabel:"通信路・相互情報量",lecture:"課題(9)・第9回",tag:"符号化定理",question:"シャノンの通信路符号化定理（第2定理）の内容として正しいものはどれか。",options:["$R \\gt C$ であれば符号長を長くすることで誤り率を0に近づけられる","$R = C$ のときのみ誤り訂正符号が存在する","符号化率 $R$ に依らず、どんな通信路でも誤り率を0にできる","$R \\lt C$ であれば任意の正数 $\\varepsilon$ に対し $P_e \\lt \\varepsilon$ を満たす情報速度 $R$ の符号が存在する"],answer:3,explanation:"時間内課題(9)そのままの出題！$R \\lt C$ なら $P_e \\lt \\varepsilon$ を達成する符号が存在し、$R \\gt C$ では $n\\to\\infty$ で $P_e \\to 1$ となる。"},{id:"it-q05",no:"Q05",category:"channel",categoryLabel:"通信路・相互情報量",lecture:"課題(8)・第8回",tag:"BSC計算",question:"誤り率 $p = 0.5$ の2元対称通信路（BSC）の通信路容量 $C(0.5)$ はいくらか。",options:["`0`","`0.5`","`1`","`0.25`"],answer:0,explanation:"$p=0.5$ では出力が入力と完全に独立（ランダム）になるため $h(0.5)=1$ より $C(0.5) = 1 - 1 = 0$。情報は一切伝わらない。"},{id:"it-q06",no:"Q06",category:"channel",categoryLabel:"通信路・相互情報量",lecture:"課題(7)",tag:"独立性",question:"確率変数 $X$ と $Y$ が互いに独立であるとき、常に成り立つ関係はどれか。",options:["$H(X, Y) = 0$","$I(X; Y) = 0$ かつ $H(X|Y) = H(X)$","$H(X|Y) = 0$","$I(X; Y) = H(X) + H(Y)$"],answer:1,explanation:"$X$ と $Y$ が独立なら $Y$ を観測しても $X$ のあいまいさは減らないため $H(X|Y) = H(X)$、よって $I(X;Y) = H(X)-H(X|Y) = 0$。"},{id:"it-q07",no:"Q07",category:"linear-syndrome",categoryLabel:"線形符号・検査行列",lecture:"課題(10)・第10回",tag:"最小距離",question:"線形ブロック符号 $C$ において最小距離 $d_{\\min}(C)$ と常に一致するものはどれか。",options:["符号長 $n$ と次元 $k$ の差 $n - k$","生成行列 $G$ の各行の重みの最大値","非ゼロ符号語の最小ハミング重み $w_{\\min}(C)$","検査行列 $H$ の行数"],answer:2,explanation:"線形性より $c_1, c_2 \\in C \\implies c_1 - c_2 \\in C$ なので $d(c_1, c_2) = w(c_1 - c_2)$。よって最小距離は非ゼロ符号語の最小重みと一致する。"},{id:"it-q08",no:"Q08",category:"linear-syndrome",categoryLabel:"線形符号・検査行列",lecture:"第10回",tag:"誤り訂正数",question:"最小距離 $d = 5$ の線形符号が必ず訂正できる誤りの最大個数 $t$ と、検出できる誤りの最大個数の組み合わせはどれか。",options:["訂正 `1` 個、検出 `2` 個","訂正 `2` 個、検出 `3` 個","訂正 `3` 個、検出 `5` 個","訂正 `2` 個、検出 `4` 個"],answer:3,explanation:"訂正可能数は $t = \\lfloor(d-1)/2\\rfloor = \\lfloor 4/2\\rfloor = 2$ 個、検出可能数は $d - 1 = 4$ 個である。"},{id:"it-q09",no:"Q09",category:"linear-syndrome",categoryLabel:"線形符号・検査行列",lecture:"課題(11)・第11回",tag:"検査行列",question:"$\\mathbb{F}_2$ 上の組織生成行列 $G = [I_k \\mid P]$（$k\\times n$）に対応する検査行列 $H$ の形として正しいものはどれか。",options:["$H = [P^T \\mid I_{n-k}]$","$H = [I_{n-k} \\mid P]$","$H = [P \\mid I_k]$","$H = [I_k \\mid P^T]$"],answer:0,explanation:"一般には $H = [-P^T \\mid I_{n-k}]$ だが、$\\mathbb{F}_2$ 上では $-1 = 1$ なので $H = [P^T \\mid I_{n-k}]$（サイズ $(n-k)\\times n$）となり $GH^T = P + P = O$ を満たす。"},{id:"it-q10",no:"Q10",category:"linear-syndrome",categoryLabel:"線形符号・検査行列",lecture:"課題(11)・第11回",tag:"シンドローム",question:"受信語 $r = c + e$（$c\\in C$、$e$ は誤り語）のシンドローム $s = r H^T$ の性質として正しいものはどれか。",options:["$s = c H^T$ となり送信符号語のみに依存する","$s = e H^T$ となり誤り語のみに依存する（$s = \\mathbf{0} \\iff r \\in C$）","$s \\neq \\mathbf{0}$ のとき誤りがないことを意味する","$s$ の長さは次元 $k$ に等しい"],answer:1,explanation:"$c H^T = \\mathbf{0}$ より $s = (c+e)H^T = eH^T$。長さは $n-k$（検査記号数）であり、$s = \\mathbf{0}$ なら符号語と判定する。"},{id:"it-q11",no:"Q11",category:"linear-syndrome",categoryLabel:"線形符号・検査行列",lecture:"第10回",tag:"シングルトン限界",question:"符号長 $n = 10$、次元 $k = 6$ の線形符号の最小距離 $d$ に対するシングルトン限界（上限）はいくらか。",options:["`3`","`4`","`5`","`6`"],answer:2,explanation:"シングルトン限界は $d \\le n - k + 1$。よって $10 - 6 + 1 = 5$ が最小距離の理論上限（等号達成がMDS符号）。"},{id:"it-q12",no:"Q12",category:"linear-syndrome",categoryLabel:"線形符号・検査行列",lecture:"第11回",tag:"ハミング符号",question:"検査ビット数 $m = 3$ の $(7, 4)$ ハミング符号で、受信語に1ビット誤りが生じたときのシンドローム $s = rH^T$ から誤り位置を特定する方法はどれか。",options:["シンドロームの重みがそのまま誤り位置になる","生成行列 $G$ の行と一致する番号が誤り位置になる","常に先頭ビットを反転させる","検査行列 $H$ の列ベクトルの中で $s^T$ と一致する列番号が誤り位置になる"],answer:3,explanation:"第 $j$ ビットのみが1の誤り語 $e_j$ に対し $s = e_j H^T$ は $H$ の第 $j$ 列（の転置）になる。ハミング符号は $H$ の全列が異なる非ゼロベクトルなので1ビット誤りを一意に特定できる。"},{id:"it-q13",no:"Q13",category:"cyclic-modern",categoryLabel:"巡回符号・RS/LDPC/Polar",lecture:"課題(12)・第12回",tag:"巡回符号の次元",question:"$\\mathbb{F}_2$ 上で $x^9 + 1$ を割り切る次数 $6$ の生成多項式 $g(x) = x^6 + x^3 + 1$ が生成する巡回符号の符号長 $n$ と次元 $k$ はどれか。",options:["$n = 9,\\; k = 3$","$n = 9,\\; k = 6$","$n = 6,\\; k = 3$","$n = 15,\\; k = 6$"],answer:0,explanation:"$g(x) \\mid (x^n+1)$ より $n=9$、$\\deg g(x) = n - k = 6$ より $k = 9 - 6 = 3$。"},{id:"it-q14",no:"Q14",category:"cyclic-modern",categoryLabel:"巡回符号・RS/LDPC/Polar",lecture:"第12回",tag:"CRC検出能力",question:"次数 $r = n - k$ の生成多項式 $g(x)$ を用いるCRCの検出能力として**正しいもの**はどれか。",options:["長さ $r$ 以下のバースト誤りは確率 $50\\%$ でしか検出できない","長さ $r = n - k$ 以下のバースト誤り1個は必ず（100%）検出できる","$g(x)$ が $(x+1)$ を因子に持つと偶数個の誤りをすべて検出できる","受信多項式 $r(x)$ を $g(x)$ で割った商が $0$ のとき誤りなしと判定する"],answer:1,explanation:"CRCは長さ $n-k = \\deg g$ 以下のバースト誤り1個を100%検出でき、$(x+1) \\mid g(x)$ なら**奇数個**の誤りをすべて検出する。判定に使うのは商ではなく**余り**。"},{id:"it-q15",no:"Q15",category:"cyclic-modern",categoryLabel:"巡回符号・RS/LDPC/Polar",lecture:"第12回",tag:"検査多項式",question:"符号長 $n = 7$ の巡回符号で生成多項式が $g(x) = x^4 + x^2 + x + 1$ のとき、検査多項式 $h(x) = (x^7 + 1)/g(x)$ はどれか（$\\mathbb{F}_2$ 上）。",options:["$x^3 + x^2 + 1$","$x^4 + x + 1$","$x^3 + x + 1$","$x^3 + 1$"],answer:2,explanation:"$(x^4+x^2+x+1)(x^3+x+1) = x^7 + (x^5+x^5) + (x^4+x^4) + (x^3+x^3) + (x^2+x^2) + (x+x) + 1 = x^7 + 1$（第12回スライド14の例題）。"},{id:"it-q16",no:"Q16",category:"cyclic-modern",categoryLabel:"巡回符号・RS/LDPC/Polar",lecture:"第13回",tag:"Reed-Solomon",question:"Reed-Solomon（RS）符号に関する記述として**誤っているもの**はどれか。",options:["最小距離 $d = n - k + 1$ を満たすMDS（最大距離分離）符号である","CD・DVD・BDやQRコードなどの記録媒体に広く利用されている","有限体の拡大体 $\\mathbb{F}_q$ 上で定義され、符号長は $n = q - 1$ である","常に2元体 $\\mathbb{F}_2$ 上の係数のみで構成され、1ビット誤りしか訂正できない"],answer:3,explanation:"RS符号は拡大体 $\\mathbb{F}_q$（$q = p^m$）上で定義され、$t = (n-k)/2$ 個のシンボル誤りを訂正できる強力なMDS符号である。"},{id:"it-q17",no:"Q17",category:"cyclic-modern",categoryLabel:"巡回符号・RS/LDPC/Polar",lecture:"第13回",tag:"LDPC符号",question:"LDPC（Low-Density Parity-Check）符号の特徴として正しいものはどれか。",options:["疎な検査行列とタナーグラフ上のBP（sum-product）復号によりシャノン限界に迫る性能を持つ","密な（1が非常に多い）検査行列を用いることで復号計算量を削減する","消失誤りには一切対応できない","最小距離が常にシングルトン限界に一致するMDS符号である"],answer:0,explanation:"LDPC符号は1の密度が低い（疎な）検査行列を特徴とし、タナーグラフ上での確率的メッセージ伝搬（BP復号）や消失復号で極めて高い性能を発揮する。"},{id:"it-q18",no:"Q18",category:"cyclic-modern",categoryLabel:"巡回符号・RS/LDPC/Polar",lecture:"第13回",tag:"Polar符号",question:"Polar符号において、消失率 $\\varepsilon$ の2つの独立なBEC（容量 $C(W)=1-\\varepsilon$）を1回結合分極したときの2つの合成通信路容量 $C(W^0),\\; C(W^1)$ の関係として正しいものはどれか。",options:["$C(W^0) + C(W^1) \\lt 2C(W)$ となり全体の容量が失われる","$C(W^0) = 1 - 2\\varepsilon + \\varepsilon^2 \\lt C(W) \\lt 1 - \\varepsilon^2 = C(W^1)$ で、和は $2C(W)$ に保存される","2つとも元の容量より大きくなり $C(W^0) = C(W^1) = 1 - \\varepsilon^2$ となる","分極を繰り返しても容量の差は広がらない"],answer:1,explanation:"通信路分極では合計容量 $C(W^0)+C(W^1)=2C(W)$ を保ったまま、悪い通信路（$1-2\\varepsilon+\\varepsilon^2$）と良い通信路（$1-\\varepsilon^2$）へ二極化していく。"},{id:"it-q19",no:"Q19",category:"midterm",categoryLabel:"前半復習（中間範囲）",lecture:"課題(1)・第1回",tag:"情報源分類",question:"発生する情報系列の統計的性質が時間をずらしても変化しない情報源を（A）、さらに各出力記号が互いに独立なものを（B）という。（A）・（B）の組み合わせはどれか。",options:["（A）マルコフ情報源、（B）拡大情報源","（A）エルゴード情報源、（B）定常情報源","（A）定常情報源、（B）独立同一分布（i.i.d.）情報源","（A）i.i.d.情報源、（B）定常情報源"],answer:2,explanation:"時間シフト不変が「定常情報源」、定常かつ各出力が独立なのが「独立同一分布情報源（i.i.d.情報源）」（課題(1)空欄問題）。"},{id:"it-q20",no:"Q20",category:"midterm",categoryLabel:"前半復習（中間範囲）",lecture:"課題(2)・中間1",tag:"マルコフ",question:"遷移確率行列 $P$ をもつ単純マルコフ情報源の定常状態分布 $w = (w_0, w_1, w_2)$ が満たす方程式として正しいものはどれか。",options:["$Pw = w$ かつ $w_0 + w_1 + w_2 = 0$","$wP = \\mathbf{0}$ かつ $w_0 + w_1 + w_2 = 1$","$wP^T = w$ かつ $w_0 w_1 w_2 = 1$","$wP = w$ かつ $w_0 + w_1 + w_2 = 1$"],answer:3,explanation:"行ベクトル $w$ を左から $P$ に掛けて $wP = w$（各列と $w$ の内積が対応成分に等しい）および正規化条件 $\\sum w_i = 1$ を解く。"},{id:"it-q21",no:"Q21",category:"midterm",categoryLabel:"前半復習（中間範囲）",lecture:"課題(3)・第3回",tag:"クラフトの不等式",question:"2元符号（$q = 2$）で符号長が $(1, 2, 2, 3)$ の4つの符号語を持つ**瞬時符号**は存在するか。",options:["クラフト左辺が $1/2 + 1/4 + 1/4 + 1/8 = 9/8 \\gt 1$ なので存在しない","クラフト左辺が $1$ 以下なので存在する","符号語数が偶数なので必ず存在する","平均符号長が $2$ 未満なので必ず存在する"],answer:0,explanation:"クラフトの不等式 $\\sum 2^{-l_i} \\le 1$ が必要十分条件。$2^{-1}+2^{-2}+2^{-2}+2^{-3} = 9/8 \\gt 1$ のため瞬時符号は構成できない。"},{id:"it-q22",no:"Q22",category:"midterm",categoryLabel:"前半復習（中間範囲）",lecture:"課題(4)・中間2",tag:"2次拡大",question:"情報源 $S$ の2次拡大情報源 $S^2$ をハフマン符号化したところ、$S^2$ の1記号（2文字ブロック）あたりの平均符号長が `2.67 bit` だった。元の情報源 $S$ の1記号あたりの平均符号長はいくらか。",options:["`2.67 bit/symbol`","`1.335 bit/symbol`","`5.34 bit/symbol`","`0.6675 bit/symbol`"],answer:1,explanation:"$S^2$ の1記号は $S$ の2記号分をまとめたブロックなので、元の1記号あたりに換算するには $2$ で割る：$2.67 / 2 = 1.335\\text{ bit/symbol}$。"},{id:"it-q23",no:"Q23",category:"midterm",categoryLabel:"前半復習（中間範囲）",lecture:"課題(5)・第5回",tag:"ハフマン vs SF",question:"ハフマン符号とシャノン-ファノ符号の比較（課題(5)）として正しいものはどれか。",options:["シャノン-ファノ符号は常にハフマン符号より平均符号長が短い","ハフマン符号とシャノン-ファノ符号は常に同じ平均符号長になる","シャノン-ファノ符号は最短符号になるとは限らず、ハフマン符号が平均符号長最小（最適）である","ハフマン符号は瞬時符号ではないため復号に区切り記号が必要である"],answer:2,explanation:"課題(5)の6記号例ではハフマン `2.39` に対しシャノン-ファノ `2.42` となった。ハフマン符号は常に瞬時符号の中で平均符号長が最短である。"},{id:"it-q24",no:"Q24",category:"midterm",categoryLabel:"前半復習（中間範囲）",lecture:"課題(6)・中間3",tag:"SFE符号長",question:"シャノン-ファノ-イライアス（SFE）符号化において、生起確率 $p(x) = 0.2$ の記号 $x$ に割り当てられる符号長 $l(x) = \\lceil -\\log_2 p(x) \\rceil + 1$ はいくらか（$-\\log_2 0.2 \\approx 2.322$）。",options:["`2`","`3`","`5`","`4`"],answer:3,explanation:"$\\lceil 2.322 \\rceil = 3$ なので、それに $1$ を足して $l(x) = 3 + 1 = 4\\text{ bit}$（課題(6)の記号 $b$ で符号語 `1001`）。"}]}},Sp=[{id:"electromagnetics",code:"01",name:"電磁気工学",enName:"ELECTROMAGNETICS",accent:"#7dd3fc",statusBadge:"EXAM READY · 過去問2年分 & ◎6大必出 & 4択12問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/></svg>',shortDesc:"過去問2年分（2025・2024）× ノート全18ページ完全統合！0点・減点回避ルール、同軸回路L、◎波動方程式導出と4択12問で高得点を狙えます。",overview:"2025年度・2024年度 期末テスト過去問（生野先生）と授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09・#11）を完全統合した試験得点特化ページです。2年連続出題の「マクスウェル4式・波動方程式導出・同軸往復回路 $L$・交流コンデンサ・太陽光/レーザ」を中心に、0点/減点回避ルールと全問途中式つき解説・直前4択12問を収録しています。",richContent:$p,lectures:[],glossary:[{term:"レンツの法則",desc:"誘導起電力（誘導電流）は、それを引き起こす磁束の変化を妨げる向きに生じるという法則（式の負号に対応）。"},{term:"ローレンツ力 F = q(E + v × B)",desc:"電場と磁場の中で運動する電荷に働く力。単極誘導やスイッチ付き回路の論述の出発点。"},{term:"自己・相互インダクタンス（L, M）",desc:"電流変化に対して自身または他方のコイルに生じる誘導起電力の比例定数。単位はヘンリー [H]。"},{term:"時定数 τ = L / R",desc:"RL回路の過渡現象で電流が定常値の約63.2%（1 - 1/e）に達する、または約36.8%（1/e）に減衰する時間。"},{term:"うず電流・表皮効果",desc:"変化磁場により導体内部に渦状に流れる誘導電流。高周波では内部で打ち消し合い表面付近に集中する。"},{term:"変位電流 I_d = ε₀ dΦ_E/dt",desc:"コンデンサ極板間など伝導電流のない空間で、電場の時間変化が磁場を生む働きを電流とみなしたもの。"},{term:"電磁波の波動方程式と光速 c = 1/√(ε₀μ₀)",desc:"真空中のマクスウェル方程式から導かれる波動方程式。有効数字4桁で 2.998×10⁸ m/s となり光速と一致。過去問では途中式が必須。"},{term:"ポインティング・ベクトル S = (E × B)/μ₀",desc:"電磁場が単位時間に単位面積を通って運ぶエネルギーの流れ [W/m²]。向きは電磁波の進行方向に一致する。"},{term:"電磁場のエネルギー保存則（連続の方程式）",desc:"ジュール熱がない空間で dU_em/dt + ∫ S·n dS = 0（微分形 ∂u_em/∂t + ∇·S = 0）が成り立つという法則。"},{term:"偏光と偏光板（U_e = U₀ cos²θ）",desc:"電磁波の電場振動方向の偏り。偏りのない自然光を偏光板に通すと透過エネルギー（強度）は半分（U₀/2）になる。"},{term:"同軸往復回路の内部インダクタンス（μ₁l / 8π）",desc:"内円柱導体（0 < r < a）では磁束が内側電流 r²/a² としか鎖交しないため部分鎖交磁束 Φ₁ = μ₁Il/(8π)（磁気エネルギーからは L₁ = μ₁l/(8π)）となる。"},{term:"ビオ・サバールの法則と磁気双極子磁場",desc:"軸上磁場 B = μ₀N₁Ia² / [2(a²+r²)^(3/2)] や、xz平面遠方点での Bx = (μ₀Ia²/4r³)(3xz/r²), Bz = (μ₀Ia²/4r³)(2 - 3x²/r²) の導出に用いる基礎法則。"}]},{id:"electronics",code:"02",name:"エレクトロニクスの基礎2",enName:"FUNDAMENTALS OF ELECTRONICS 2",accent:"#93c5fd",statusBadge:"EXAM READY · 全13回 & 過去問/レポート & 4択20問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h5l3-5v10l-3-5"/><path d="M12 12h8"/><path d="M16 8v8"/></svg>',shortDesc:"統計力学（常盤先生・全13回）と過去問・レポート1全5題を完全収録！証明ドリル4題と4択20問で高得点を狙えます。",overview:"講義資料全13回（担当：常盤和靖 先生／教科書：裳華房『統計力学』岡部豊 著）をもとに、熱力学の復習・マクスウェルの関係式・3大統計集団・固体比熱（デバイの T³ 則）・格子欠陥・ラングミューア吸着・ボース/フェルミ統計・理想フェルミ気体の低温電子比熱までを体系化。2019年度過去問・レポート1公式解答例（全5題）・4択問題演習（全20問）を収録しています。",richContent:gp,lectures:[],glossary:[{term:"エルゴード仮説",desc:"熱平衡状態である物理量の長時間平均が、位相空間における母集団に対する位相平均に等しいという考え方。"},{term:"等確率の原理",desc:"エネルギー一定の孤立系において、実現可能なすべての微視状態が等しい出現確率を持つという統計力学の根本仮定。"},{term:"ボルツマンの関係式 S = k_B ln W(E)",desc:"熱力学的重率（微視状態数）W(E) とエントロピー S を結びつける基本式。スターリングの公式と組んで用いる。"},{term:"マクスウェルの関係式",desc:"U, H, F, G が完全微分であることから導かれる偏微分関係式4式。特に (∂S/∂V)_T = (∂p/∂T)_V は証明問題で最頻出。"},{term:"正準集団（カノニカル）と分配関数 Z",desc:"温度 T・体積 V・粒子数 N 一定の平衡系。Z = Σ g_j e^(−βE_j) から F = −k_B T ln Z, ⟨E⟩ = −∂lnZ/∂β, p = k_B T(∂lnZ/∂V)_T,N を導く。"},{term:"大正準集団（グランドカノニカル）と Z_G",desc:"T, V, 化学ポテンシャル μ 一定（粒子数も変動）の系。Ω = −pV = −k_B T ln Z_G、⟨N⟩ = k_B T(∂lnZ_G/∂μ)_V,T。"},{term:"アインシュタインモデルとデバイの T³ 則",desc:"単一振動数モデルでは低温で指数減衰しすぎるが、デバイモデル（g(ω) ∝ ω²）は低温で C_V ∝ T³ を再現する。"},{term:"フレンケル欠陥の平衡濃度",desc:"原子が格子点から隙間へ移動する欠陥。生成エネルギーを ε とすると平衡数は n ≅ √(NN') exp(−ε / 2k_B T)。"},{term:"ラングミューアの等温吸着式",desc:"固体表面サイトへの分子吸着率を大正準集団で導いた式。低温・高圧ほど吸着が進み高圧極限で1に近づく。"},{term:"ボース粒子とフェルミ粒子",desc:"同種粒子の交換で波動関数が対称ならボース粒子（光子・フォノン・⁴He）、反対称ならフェルミ粒子（電子・陽子・中性子・³He）。"},{term:"パウリの排他原理",desc:"反対称波動関数を持つフェルミ粒子は、同じ1粒子量子状態を2個以上占有できない（最大1個）という原理。"},{term:"熱的ド・ブロイ波長 λ_T とフェルミ縮退",desc:"λ_T = h / √(2πmk_B T)。粒子平均間隔が λ_T より長いと古典近似が成立。低温フェルミ気体では自由度が凍結し C_V = γT となる。"}]},{id:"circuits",code:"03",name:"電気回路2",enName:"ELECTRIC CIRCUITS 2",accent:"#a5f3fc",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3l2-5 3 10 3-10 2 5h7"/><circle cx="19" cy="12" r="2"/></svg>',shortDesc:"直流・交流回路の解析手法、フェーザ表示、過渡現象の解き方をステップ別に解説します。",overview:"オームの法則・キルヒホッフの法則を出発点に、テブナンの定理、複素数を用いた交流回路計算、RLC回路の過渡応答や周波数特性までを体系的に補足します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"キルヒホッフの法則と回路方程式",summary:"節点電流則（KCL）と閉路電圧則（KVL）の立て方のコツを整理します。",supplement:"複雑な回路でも迷わず立式できるように、基準節点の選び方やループ電流法の使い分けを具体例つきでまとめていきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"交流回路とフェーザ表示のメリット",summary:"三角関数の微分・積分を複素数の四則演算に置き換える考え方を補足します。",supplement:"インダクタ（jωL）とキャパシタ（1/jωC）の位相の進み・遅れを複素平面上で視覚化すると、インピーダンス計算がスムーズになります。"}],glossary:[{term:"インピーダンス Z",desc:"交流回路における電流の流れにくさを複素数で表した量。"},{term:"フェーザ表示",desc:"正弦波交流の振幅と位相を複素ベクトルとして表現する手法。"},{term:"共振周波数",desc:"誘導性リアクタンスと容量性リアクタンスが打ち消し合う周波数。"}]},{id:"electrical-statistics",code:"04",name:"電気統計学",enName:"ELECTRICAL STATISTICS",accent:"#c4b5fd",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18"/><path d="M4 17c3 0 4.5-11 8-11s5 11 8 11"/><line x1="12" y1="6" x2="12" y2="19" stroke-dasharray="2 2"/></svg>',shortDesc:"確率分布・データ解析・推定や検定など、工学データの扱い方をわかりやすく補足します。",overview:"測定誤差の扱いや確率変数、正規分布・ポアソン分布などの主要分布、統計的推定・仮説検定まで、電気・電子工学で活きる統計の考え方を整理します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"記述統計とデータのばらつき",summary:"平均・分散・標準偏差の意味と、測定データの整理方法を確認します。",supplement:"標本分散で n ではなく n-1 で割る理由（不偏分散）など、授業中につまずきやすいポイントを具体例で補足していきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"正規分布と標準化の考え方",summary:"異なる尺度のデータを標準正規分布へ変換して確率を読み取る手順を補足します。",supplement:"ノイズ解析や品質管理で頻繁に登場する「±1σ・±2σ・±3σ」の区間確率の感覚を身につけておくと実践で役立ちます。"}],glossary:[{term:"期待値・分散",desc:"確率変数の中心的な値（平均）と、そこからの散らばり具合を表す指標。"},{term:"中心極限定理",desc:"独立な確率変数の和が、サンプル数の増加に伴い正規分布に近づく定理。"},{term:"信頼区間",desc:"標本データから母集団の真のパラメータが含まれると推定される範囲。"}]},{id:"precision-machining",code:"05",name:"精密加工法",enName:"PRECISION MACHINING",accent:"#bae6fd",statusBadge:"EXAM READY · レポート1・2 & 過去問2年分 & 4択20問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1"/></svg>',shortDesc:"テスト直結のレポート課題1・2＆過去問2年分（2024・2025）を最重点収録！図解＆キーワード論述ドリル6題と4択20問つき。",overview:"期末試験に直結するレポート課題1（母性の原理・表面粗さ・鏡面切削・自生作用・研磨・3加工比較）およびレポート課題2（半導体前工程・露光・解像度式・RIE）を中心に、過去問2年分（2024・2025年度）と全13回講義資料・板書ノートを完全統合。「図を描いて＋指定キーワードをすべて使って説明する」本番形式に対応した論述ドリル6題と4択20問を収録しています。",richContent:_p,lectures:[],glossary:[{term:"工作機械の母性の原理",desc:"加工される部品の精度は、その部品を加工する工作機械自身の機械精度によって決まり、母なる機械の精度以上は通常の加工では得られないという原理。"},{term:"創成加工と成形加工",desc:"単刃バイトの点接触・送り軌跡で削る創成加工は、総型バイトを押し当てる成形加工より抵抗・振動・工具誤差が少なく高精度。"},{term:"算術平均粗さ Ra と最大高さ Rz (Rmax)",desc:"基準長さL内で、平均線からの偏差絶対値の平均がRa、最高山頂Rpと最深谷底Rvの和がRz（旧JISのRmax）。"},{term:"理論仕上げ面粗さ f²/(8R) と (3.3)式",desc:"円弧刃先（半径R・送りf）では Rmax ≒ f²/(8R)、直線切れ刃では H = f / {cotθ + cot(π − ε − θ)} で与えられる。"},{term:"鏡面切削（単結晶ダイヤモンドバイト）",desc:"無粒界の単結晶ダイヤモンド工具でAlや無酸素銅等を数nm Raへ直接切削。ポリゴンミラーや非球面ピックアップレンズに応用（鉄系はC拡散で不可）。"},{term:"砥石の自生作用",desc:"固定砥粒が摩耗（目つぶれ）して抵抗が増すと結合剤から脱落し、内部の新しい鋭利な砥粒が露出して切れ味を自動維持する作用。"},{term:"プレストンの法則（dh/dt = kPV）",desc:"遊離砥粒による研磨の加工速度（除去深さ）は加工圧力P、相対運動速度V、加工時間tに比例するという基本法則。"},{term:"単位除去形状と滞留時間制御",desc:"小径研磨工具の単位除去形状をもとに、加工代が大きい箇所ほど送り速度を遅くして滞留時間を長く制御し、ガラス等の非球面形状を創成する手法。"},{term:"半導体前工程（ウエハプロセス）5工程",desc:"洗浄・成膜（熱酸化/スパッタ/CVD）・露光（リソグラフィ）・エッチング・不純物注入（イオン注入/熱拡散）を繰り返して素子と多層配線を形成。"},{term:"ポジ型レジストとネガ型レジスト",desc:"光照射部が可溶化して現像除去されマスクと同一パターンが残るのがポジ型（高解像度向き）、光照射部が硬化残留する反転パターンがネガ型。"},{term:"露光の解像度 R = k₁λ/NA と焦点深度 DOF",desc:"NA = n sinθ を大きくするとRは向上するがDOF = k₂λ/(NA)² が急減するため、光源は g線→i線(365)→KrF(248)→ArF(193)→液浸→EUV(13.5nm)へ短波長化。"},{term:"平行平板型 RIE と異方性エッチング",desc:"減圧下でカソードにRF印加し、①垂直加速イオンの直進性と②側壁保護膜によりサイドエッチを抑えた垂直加工（Af ≒ 1）を実現する。"}]},{id:"computer-system-1",code:"06",name:"コンピュータシステム1",enName:"COMPUTER SYSTEMS 1",accent:"#99f6e4",statusBadge:"EXAM READY · 全14回 & 4択32問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',shortDesc:"数値表現・論理回路・ISA・パイプライン・キャッシュ/仮想記憶・OoO・入出力まで、全14回資料と4択32問を完全収録。",overview:"第1回〜第14回の授業資料（全444スライド）をもとに、2の補数・IEEE 754・論理回路・命令セット（R/I/A型）・4段パイプライン・キャッシュと仮想記憶（TLB）・スーパスカラ/アウトオブオーダ処理・入出力（HDD計算・DMA・例外処理）までを体系的に解説し、即座に理解度を確認できる4択問題演習（全32問）を備えた試験対策ページです。",richContent:bp,lectures:[],glossary:[{term:"2の補数とオーバーフロー判定",desc:"全ビット反転＋1で負数を表す方式（8bitで -128〜+127）。MSBからの桁上がりは無視し、同符号加算でMSBが反転したときのみオーバーフロー。"},{term:"IEEE 754 と非正規化数",desc:"単精度は符号1・指数8（バイアス127）・仮数23bit。exp=0 の非正規化数は (-1)^s × 2^(-126) × (0.0 + frac) で表す。"},{term:"情報落ち・桁落ち",desc:"大小差が極端な加減算で小さい数が失われるのが「情報落ち」、ほぼ等しい数の減算で有効桁が激減するのが「桁落ち」。"},{term:"SRAM・DRAM と3ポートレジスタ",desc:"SRAM（4〜6Tr FF・高速・キャッシュ/レジスタ用）に対し、DRAM（1Tr+1C・要リフレッシュ・主記憶用）。レジスタファイルは読出2＋書込1の3ポート構成。"},{term:"R型・I型・A型命令とエンディアン",desc:"本講義の32bit命令3形式（j/jalはA型でR31に戻り番地保存、jrはR型）。Bigは上位バイトから、Littleは下位バイトから若い番地へ格納。"},{term:"4段パイプライン（F・D・E・W）",desc:"本講義独自の4段構成。Dステージにメモリアドレス加算があるため add 直後の lw（ベース参照）はフォワーディングのみでは間に合わず命令スケジューリングを併用。"},{term:"ライトスルーとライトバック",desc:"毎回主記憶へも書くライトスルー（ライトバッファ併用）と、ライン追出し時のみまとめて書戻すライトバック。命令キャッシュは書戻し機構不要。"},{term:"連想度（L = S × A）とLRU",desc:"総ライン数 L = セット数 S × 連想度 A（A=1がダイレクトマップ、S=1がフルアソシアティブ）。追出しには最も長く未使用のラインを選ぶLRU等を使う。"},{term:"TLB と並列形物理アドレスキャッシュ",desc:"TLBはページテーブル専用のフルアソシアティブキャッシュ。ページ内オフセットでキャッシュをTLBと並列探索することで高速かつエイリアスなしを実現。"},{term:"VLIW とスーパスカラ",desc:"コンパイラが静的に複数演算を長大命令へ束ねるVLIW（互換性×・ハード簡単）と、ハードがプリデコードで動的に並列発行するスーパスカラ（互換性○・ハード複雑）。"},{term:"レジスタリネーミングとROB",desc:"逆依存（WAR）と出力依存（WAW）を解消しRAWのみにする技術。リオーダバッファ（ROB）はOoO完了した結果をリタイア時に元の順序でコミットする。"},{term:"DMA とマスクレジスタ",desc:"DMACがCPUを介さず主記憶⇔周辺装置間を直接転送（1語ごとにMAR+1, C-1）。マスクレジスタはビット1で該当優先度の例外受付を禁止する（特権命令のみ変更可）。"}]},{id:"programming-practice-2",code:"07",name:"プログラミング実習2",enName:"PROGRAMMING PRACTICE 2",accent:"#86efac",statusBadge:"全13課題＋バグ診断・予想問題",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="13.5" y1="6" x2="10.5" y2="18"/></svg>',shortDesc:"全13課題（CA・フラクタル・MC・統計・最小二乗法・ODE・PDE）とC実ソースを総点検。int/double除算バグ記述や予想問題15題＋4択24問で対策。",overview:"全13課題（一次元CA・ライフゲーム／マンデルブロ・ジュリア／モンテカルロ・ランダムウォーク／DLA・バーンズリーのシダ／統計・ファイルI/O／最小二乗法・ガウスの消去法／常微分方程式 Euler・Heun・RK4・蔵本モデル／偏微分方程式 Poisson・拡散・反応拡散・Gray-Scott）の配布PDFとCソースコードを完全統合した試験予想ページです。バグ原因記述（型変換・整数除算・同時更新・境界条件・発散等）からコード穴埋め・数理導出まで幅広く収録しています。",richContent:yp,lectures:[],glossary:[{term:"暗黙の型変換・整数除算",desc:"演算子 / の左右が int 同士だと先に整数除算され小数部が切り捨てられる。(double)(m/n) は手遅れで、(double)m/n や 1.0*m/n が必要。"},{term:"RAND_MAX + 1.0 とオーバーフロー",desc:"RAND_MAX=2147483647 は32bit符号付き int の最大値。+1 だと整数オーバーフローするので +1.0 で double へ昇格させる。"},{term:"同時更新（一時配列・一時変数）",desc:"CA・複素反復・連立ODE・拡散/反応拡散では現世代を u0 や xt,yt に退避しないと新旧値が混ざる。ガウス-ザイデル法のみ意図的に新値を使う。"},{term:"スコープ（有効範囲）と寿命",desc:"ローカル変数は宣言された関数内のみ有効で return 時に破棄される。グローバル変数は全関数から参照できるが上書き事故に注意。"},{term:"短絡評価（&&）と EOF 読込",desc:'n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF の順に書くと、配列上限到達時に範囲外書き込みを防げる。'},{term:"中心極限定理（12個和−6）",desc:"一様乱数 U[0,1) は平均 1/2・分散 1/12。独立に12個足して 6 を引くと平均 0・分散 1 の標準正規乱数に近似される。"},{term:"モンテカルロ誤差則 N^(-1/2)",desc:"相対誤差が試行回数 N の平方根に反比例する。誤差を 1/10 に縮める（精度を1桁上げる）には N が 100 倍必要。"},{term:"正規方程式 (X^T X)w = X^T y",desc:"残差平方和 ||y - Xw||^2 を最小化する線形方程式。計画行列 X の最終列に 1.0 を入れて切片を含める。"},{term:"ガウスの消去法（前進消去＋後退代入）",desc:"上三角化してから下の未知数順に解を求める。係数 q = A[i][k] を退避せずループ内で A[i][k] を使うと破綻する。"},{term:"大域誤差次数（Euler / Heun / RK4）",desc:"刻み幅 h を 1/10 にすると誤差はそれぞれ 1/10（1次）・1/100（2次）・1/10000（4次）に減衰する。"},{term:"SOR法と加速パラメータ ω",desc:"ガウス-ザイデル法の修正量を ω 倍する反復解法。0 < ω < 2 で収束し ω=1 で GS と一致（課題11-4の最適値は 1.94）。"},{term:"FTCS安定性条件とゴーストセル",desc:"拡散方程式の安定上限は 1D: Δx²/(2D)、2D: Δx²/(4D)。[N+2] ゴーストセルの周期境界は u[0]=u[N]; u[N+1]=u[1];。"}]},{id:"information-theory",code:"08",name:"情報理論",enName:"INFORMATION THEORY",accent:"#f9a8d4",statusBadge:"後半重点＋全12小テスト・中間対策",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="7" height="14" rx="1.5"/><path d="M14 7h7M14 12h7M14 17h5"/><path d="M6.5 9v6"/></svg>',shortDesc:"全13回講義・時間内課題(1)〜(12)・中間試験を完全網羅！後半の通信路容量・線形符号・シンドローム・巡回符号（課題12解答付）を重点対策。",overview:"全13回の講義資料と時間内課題（1）〜（12）・中間試験を統合した期末試験対策ページです。小テストと同形式で出題される後半範囲（相互情報量・通信路容量・線形ブロック符号・検査行列・シンドローム・巡回符号/CRC・RS/LDPC/Polar符号）を重点的に解説し、解答未配布の課題（12）完全解答と前半（マルコフ・ハフマン・SFE）の総復習、4択確認テスト24問を収録しています。",richContent:vp,lectures:[],glossary:[{term:"相互情報量 I(X; Y)",desc:"出力 Y を観測することで入力 X について減少するあいまいさ。I(X;Y) = H(X)-H(X|Y) = H(Y)-H(Y|X) ≥ 0。"},{term:"2元対称通信路（BSC）の容量",desc:"ビット誤り率 p のとき C(p) = 1 - h(p) = 1 + p log₂ p + (1-p) log₂(1-p)。入力等確率 P_X(0)=P_X(1)=1/2 で達成。"},{term:"通信路符号化定理（第2定理）",desc:"情報伝送速度 R < C であれば、任意の ε > 0 に対し復号誤り率 P_e < ε を満たす符号が存在する（R > C なら P_e → 1）。"},{term:"最小距離 d と最小重み w_min",desc:"線形符号では任意の2符号語の差も符号語になるため、最小距離 d_min は非ゼロ符号語の最小ハミング重み w_min と一致する。"},{term:"誤り訂正数 t とシングルトン限界",desc:"最小距離 d なら t = ⌊(d-1)/2⌋ 個以下を訂正、d-1 個以下を検出可能。任意の (n,k) 符号で d ≤ n-k+1（等号達成が MDS 符号）。"},{term:"組織符号と検査行列 H",desc:"行基本変形で G = [I_k | P] とすると、F₂ 上の検査行列は H = [P^T | I_(n-k)] となり GH^T = O を満たす。"},{term:"シンドローム s = r H^T",desc:"受信語 r = c + e に対し s = e H^T と誤り語のみに依存。s = 0 なら符号語、1ビット誤りなら s^T が H の誤り位置の列と一致。"},{term:"巡回符号と CRC",desc:"x^n - 1 の約数である生成多項式 g(x)（次数 n-k）で定義。r(x) mod g(x) = 0 で誤り検出し、長さ n-k 以下のバースト誤りを100%検出。"},{term:"Reed-Solomon（RS）符号",desc:"拡大体 F_q 上の巡回符号（n = q-1）で MDS 符号（d = n-k+1）。t = (n-k)/2 個のシンボル誤りを訂正でき、CD/DVD/QRコードに利用。"},{term:"LDPC 符号と Polar 符号",desc:"LDPC は疎な検査行列とタナーグラフ上の BP/消失復号。Polar は通信路分極（C(W⁰)=1-2ε+ε², C(W¹)=1-ε²）により容量の良い路だけで送信。"},{term:"マルコフ情報源の定常分布",desc:"wP = w かつ Σw_i = 1 を解いて定常分布 w を求め、情報源エントロピーを H(S) = Σ w_i H(S_i) で計算する。"},{term:"クラフトの不等式とハフマン符号",desc:"瞬時符号の必要十分条件は Σ q^(-l_i) ≤ 1。ハフマン符号は瞬時符号の中で平均符号長最短であり、m次拡大 S^m で H(S) へ収束する。"}]}],rs={scatter:"01 // CONVERGENCE",sphere:"01 // LUMINOUS SPHERE",collapse:"02 // SINGULARITY",explode:"03 // EMERGENCE",whale:"04 // COMPLETE"},Tp=document.getElementById("whale-canvas"),as=document.getElementById("phase-label"),os=document.getElementById("intro-progress-fill"),jr=document.getElementById("skip-btn"),tr=document.getElementById("subjects-grid"),Ep=new xp(Tp,{onPhaseChange(n){as&&rs[n]&&(as.textContent=rs[n])},onProgress(n){os&&(os.style.width=`${Math.round(n*100)}%`)},onIntroComplete(){document.body.classList.remove("intro-active")}});jr==null||jr.addEventListener("click",()=>{Ep.skipToWhale()});const er=document.getElementById("mobile-menu-btn"),Zi=document.getElementById("mobile-drawer");if(er&&Zi){const n=()=>{Zi.hidden=!0,er.setAttribute("aria-expanded","false")};er.addEventListener("click",t=>{t.stopPropagation();const e=Zi.hidden;Zi.hidden=!e,er.setAttribute("aria-expanded",String(e))}),document.addEventListener("click",t=>{!Zi.hidden&&!t.target.closest(".mobile-nav-wrap")&&n()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!Zi.hidden&&n()})}const Mp=["subject-card--featured","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2"],wp=`
  <svg class="featured-art" viewBox="0 0 260 170" fill="none" aria-hidden="true">
    <path d="M20 85 C70 20, 190 20, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 45, 175 45, 240 85" stroke="currentColor" stroke-width="1" />
    <path d="M20 85 C70 150, 190 150, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 125, 175 125, 240 85" stroke="currentColor" stroke-width="1" />
    <circle cx="70" cy="85" r="5" fill="currentColor" opacity="0.7" />
    <circle cx="190" cy="85" r="5" fill="currentColor" opacity="0.7" />
  </svg>
`;if(tr){tr.innerHTML=Sp.map((t,e)=>{const i=Mp[e]||"subject-card--span2",r=e===0;return`
      <a
        href="./subject.html?id=${encodeURIComponent(t.id)}"
        class="subject-card ${i}"
        style="--card-accent: ${t.accent}; transition-delay: ${Math.min(e*65,360)}ms;"
      >
        <span class="card-watermark" aria-hidden="true">${t.code}</span>
        ${r?wp:""}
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
