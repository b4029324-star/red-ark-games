(()=>{var bc="169";var Yu=0,bh=1,Zu=2;var Lo=1,$u=2,Yn=3,gi=0,en=1,Qe=2,pi=0,ds=1,ms=2,Sh=3,Eh=4,Ku=5,Bi=100,ju=101,Ju=102,Qu=103,tf=104,ef=200,nf=201,sf=202,rf=203,Ja=204,Qa=205,of=206,af=207,lf=208,cf=209,hf=210,df=211,uf=212,ff=213,pf=214,tl=0,el=1,nl=2,gs=3,il=4,sl=5,rl=6,ol=7,Id=0,mf=1,gf=2,mi=0,yf=1,xf=2,vf=3,Sc=4,_f=5,wf=6,Mf=7;var Ld=300,ys=301,xs=302,al=303,ll=304,No=306,Zs=1e3,zi=1001,cl=1002,tn=1003,bf=1004;var _r=1005;var En=1006,ma=1007;var Oi=1008;var Kn=1009,Nd=1010,Dd=1011,$s=1012,Ec=1013,ki=1014,Dn=1015,sr=1016,Tc=1017,Ac=1018,vs=1020,Bd=35902,Ud=1021,Fd=1022,Tn=1023,zd=1024,Od=1025,us=1026,_s=1027,Rc=1028,Cc=1029,kd=1030,Pc=1031;var Ic=1033,Xr=33776,Yr=33777,Zr=33778,$r=33779,hl=35840,dl=35841,ul=35842,fl=35843,pl=36196,ml=37492,gl=37496,yl=37808,xl=37809,vl=37810,_l=37811,wl=37812,Ml=37813,bl=37814,Sl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Kr=36492,Il=36494,Ll=36495,Hd=36283,Nl=36284,Dl=36285,Bl=36286;var Jr=2300,Ul=2301,ga=2302,Th=2400,Ah=2401,Rh=2402;var Sf=3200,Ef=3201;var Vd=0,Tf=1,fi="",Je="srgb",_i="srgb-linear",Lc="display-p3",Do="display-p3-linear",Qr="linear",me="srgb",to="rec709",eo="p3";var $i=7680;var Ch=519,Af=512,Rf=513,Cf=514,Gd=515,Pf=516,If=517,Lf=518,Nf=519,Ph=35044,Wd=35048;var Ih="300 es",$n=2e3,no=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ya=Math.PI/180,Fl=180/Math.PI;function rr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function ze(r,t,e){return Math.max(t,Math.min(e,r))}function Df(r,t){return(r%t+t)%t}function xa(r,t,e){return(1-e)*r+e*t}function Ds(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var gt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=i[0],p=i[3],m=i[6],x=i[1],_=i[4],w=i[7],R=i[2],S=i[5],T=i[8];return s[0]=o*y+a*x+l*R,s[3]=o*p+a*_+l*S,s[6]=o*m+a*w+l*T,s[1]=c*y+h*x+d*R,s[4]=c*p+h*_+d*S,s[7]=c*m+h*w+d*T,s[2]=u*y+f*x+g*R,s[5]=u*p+f*_+g*S,s[8]=u*m+f*w+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=u*y,t[4]=(h*e-i*l)*y,t[5]=(i*s-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},va=new Gt;function qd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function io(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bf(){let r=io("canvas");return r.style.display="block",r}var Lh={};function jr(r){r in Lh||(Lh[r]=!0,console.warn(r))}function Uf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ff(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zf(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Nh=new Gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dh=new Gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bs={[_i]:{transfer:Qr,primaries:to,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[Je]:{transfer:me,primaries:to,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Do]:{transfer:Qr,primaries:eo,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Dh),fromReference:r=>r.applyMatrix3(Nh)},[Lc]:{transfer:me,primaries:eo,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Dh),fromReference:r=>r.applyMatrix3(Nh).convertLinearToSRGB()}},Of=new Set([_i,Do]),oe={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Of.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=Bs[t].toReference,i=Bs[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return Bs[r].primaries},getTransfer:function(r){return r===fi?Qr:Bs[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(Bs[t].luminanceCoefficients)}};function fs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _a(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ki,zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=io("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=fs(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(wa(i[o].image)):s.push(wa(i[o]))}else s=wa(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function wa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?zl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,sn=class r extends yi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=zi,i=zi,s=En,o=Oi,a=Tn,l=Kn,c=r.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=rr(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Ld;sn.DEFAULT_ANISOTROPY=1;var de=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,w=(f+1)/2,R=(m+1)/2,S=(h+u)/4,T=(d+y)/4,L=(g+p)/4;return _>w&&_>R?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=S/n,s=T/n):w>R?w<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(w),n=S/i,s=L/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=T/s,i=L/s),this.set(n,i,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new so(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var we=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],g=s[o+2],y=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let p=1-a,m=l*u+c*f+h*g+d*y,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let R=Math.sqrt(_),S=Math.atan2(R,m*x);p=Math.sin(p*S)/R,a=Math.sin(a*S)/R}let w=a*x;if(l=l*p+u*w,c=c*p+f*w,h=h*p+g*w,d=d*p+y*w,p===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ma=new I,Bh=new we,pn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Mr.subVectors(this.max,Us),ji.subVectors(t.a,Us),Ji.subVectors(t.b,Us),Qi.subVectors(t.c,Us),ai.subVectors(Ji,ji),li.subVectors(Qi,Ji),Ri.subVectors(ji,Qi);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ai.z,0,-ai.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!ba(e,ji,Ji,Qi,Mr)||(e=[1,0,0,0,1,0,0,0,1],!ba(e,ji,Ji,Qi,Mr))?!1:(br.crossVectors(ai,li),e=[br.x,br.y,br.z],ba(e,ji,Ji,Qi,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,wr=new pn,ji=new I,Ji=new I,Qi=new I,ai=new I,li=new I,Ri=new I,Us=new I,Mr=new I,br=new I,Ci=new I;function ba(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ci.fromArray(r,s);let a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vf=new pn,Fs=new I,Sa=new I,xi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Sa)),this.expandByPoint(Fs.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new I,Ea=new I,Sr=new I,ci=new I,Ta=new I,Er=new I,Aa=new I,Ks=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ea.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Ea);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=ci.dot(this.direction),l=-ci.dot(Sr),c=ci.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ea).addScaledVector(Sr,u),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,s){Ta.subVectors(e,t),Er.subVectors(n,t),Aa.crossVectors(Ta,Er);let o=this.direction.dot(Aa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);let l=a*this.direction.dot(Er.crossVectors(ci,Er));if(l<0)return null;let c=a*this.direction.dot(Ta.cross(ci));if(c<0||l+c>o)return null;let h=-a*ci.dot(Aa);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class r{constructor(t,e,n,i,s,o,a,l,c,h,d,u,f,g,y,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,f,g,y,p)}set(t,e,n,i,s,o,a,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ts.setFromMatrixColumn(t,0).length(),s=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u+y*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u-y*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,y=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Wf)}lookAt(t,e,n){let i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),hi.crossVectors(n,cn),hi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),hi.crossVectors(n,cn)),hi.normalize(),Tr.crossVectors(cn,hi),i[0]=hi.x,i[4]=Tr.x,i[8]=cn.x,i[1]=hi.y,i[5]=Tr.y,i[9]=cn.y,i[2]=hi.z,i[6]=Tr.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],_=n[7],w=n[11],R=n[15],S=i[0],T=i[4],L=i[8],O=i[12],v=i[1],b=i[5],B=i[9],P=i[13],D=i[2],F=i[6],N=i[10],$=i[14],k=i[3],K=i[7],nt=i[11],rt=i[15];return s[0]=o*S+a*v+l*D+c*k,s[4]=o*T+a*b+l*F+c*K,s[8]=o*L+a*B+l*N+c*nt,s[12]=o*O+a*P+l*$+c*rt,s[1]=h*S+d*v+u*D+f*k,s[5]=h*T+d*b+u*F+f*K,s[9]=h*L+d*B+u*N+f*nt,s[13]=h*O+d*P+u*$+f*rt,s[2]=g*S+y*v+p*D+m*k,s[6]=g*T+y*b+p*F+m*K,s[10]=g*L+y*B+p*N+m*nt,s[14]=g*O+y*P+p*$+m*rt,s[3]=x*S+_*v+w*D+R*k,s[7]=x*T+_*b+w*F+R*K,s[11]=x*L+_*B+w*N+R*nt,s[15]=x*O+_*P+w*$+R*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+y*(+e*l*f-e*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+p*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+m*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],x=d*p*c-y*u*c+y*l*f-a*p*f-d*l*m+a*u*m,_=g*u*c-h*p*c-g*l*f+o*p*f+h*l*m-o*u*m,w=h*y*c-g*d*c+g*a*f-o*y*f-h*a*m+o*d*m,R=g*d*l-h*y*l-g*a*u+o*y*u+h*a*p-o*d*p,S=e*x+n*_+i*w+s*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=x*T,t[1]=(y*u*s-d*p*s-y*i*f+n*p*f+d*i*m-n*u*m)*T,t[2]=(a*p*s-y*l*s+y*i*c-n*p*c-a*i*m+n*l*m)*T,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*T,t[4]=_*T,t[5]=(h*p*s-g*u*s+g*i*f-e*p*f-h*i*m+e*u*m)*T,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*T,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*f+e*l*f)*T,t[8]=w*T,t[9]=(g*d*s-h*y*s-g*n*f+e*y*f+h*n*m-e*d*m)*T,t[10]=(o*y*s-g*a*s+g*n*c-e*y*c-o*n*m+e*a*m)*T,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(h*y*i-g*d*i+g*n*u-e*y*u-h*n*p+e*d*p)*T,t[14]=(g*a*i-o*y*i-g*n*l+e*y*l+o*n*p-e*a*p)*T,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,y=o*h,p=o*d,m=a*d,x=l*c,_=l*h,w=l*d,R=n.x,S=n.y,T=n.z;return i[0]=(1-(y+m))*R,i[1]=(f+w)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(f-w)*S,i[5]=(1-(u+m))*S,i[6]=(p+x)*S,i[7]=0,i[8]=(g+_)*T,i[9]=(p-x)*T,i[10]=(1-(u+y))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ts.set(i[0],i[1],i[2]).length(),o=ts.set(i[4],i[5],i[6]).length(),a=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);let c=1/s,h=1/o,d=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=$n){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,g;if(a===$n)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===no)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=$n){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*c,f=(n+i)*h,g,y;if(a===$n)g=(o+s)*d,y=-2*d;else if(a===no)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new I,bn=new Qt,Gf=new I(0,0,0),Wf=new I(1,1,1),hi=new I,Tr=new I,cn=new I,Uh=new Qt,Fh=new we,mn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qf=0,zh=new I,es=new we,Wn=new Qt,Ar=new I,zs=new I,Xf=new I,Yf=new we,Oh=new I(1,0,0),kh=new I(0,1,0),Hh=new I(0,0,1),Vh={type:"added"},Zf={type:"removed"},ns={type:"childadded",child:null},Ra={type:"childremoved",child:null},Be=class r extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new mn,n=new we,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Gt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(zs,Ar,this.up):Wn.lookAt(Ar,zs,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(Wn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Be.DEFAULT_UP=new I(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new I,qn=new I,Ca=new I,Xn=new I,is=new I,ss=new I,Gh=new I,Pa=new I,Ia=new I,La=new I,Na=new de,Da=new de,Ba=new de,Ui=class r{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Sn.subVectors(i,e),qn.subVectors(n,e),Ca.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(qn),l=Sn.dot(Ca),c=qn.dot(qn),h=qn.dot(Ca),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Na.setScalar(0),Da.setScalar(0),Ba.setScalar(0),Na.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Na,s.x),o.addScaledVector(Da,s.y),o.addScaledVector(Ba,s.z),o}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),qn.subVectors(t,e),Sn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Sn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;is.subVectors(i,n),ss.subVectors(s,n),Pa.subVectors(t,n);let l=is.dot(Pa),c=ss.dot(Pa);if(l<=0&&c<=0)return e.copy(n);Ia.subVectors(t,i);let h=is.dot(Ia),d=ss.dot(Ia);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(is,o);La.subVectors(t,s);let f=is.dot(La),g=ss.dot(La);if(g>=0&&f<=g)return e.copy(s);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ss,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Gh.subVectors(s,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(Gh,a);let m=1/(p+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ua(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Df(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ua(o,s,t+1/3),this.g=Ua(o,s,t),this.b=Ua(o,s,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=_a(t.r),this.g=_a(t.g),this.b=_a(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return oe.fromWorkingColorSpace(We.copy(this),t),Math.round(ze(We.r*255,0,255))*65536+Math.round(ze(We.g*255,0,255))*256+Math.round(ze(We.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,s=We.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Je){oe.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Rr);let n=xa(di.h,Rr.h,e),i=xa(di.s,Rr.s,e),s=xa(di.l,Rr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Wt;Wt.NAMES=Xd;var $f=0,vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=ds,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Qa,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oe=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new I,Cr=new gt,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ph&&(t.usage=this.usage),t}};var oo=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ao=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kf=0,fn=new Qt,Fa=new Be,rs=new I,hn=new pn,Os=new pn,De=new I,ke=class r extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?ao:oo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ae(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(hn.min,Os.min),hn.expandByPoint(De),De.addVectors(hn.max,Os.max),hn.expandByPoint(De)):(hn.expandByPoint(Os.min),hn.expandByPoint(Os.max))}hn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),De.add(rs)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new I,l[L]=new I;let c=new I,h=new I,d=new I,u=new gt,f=new gt,g=new gt,y=new I,p=new I;function m(L,O,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,v),u.fromBufferAttribute(s,L),f.fromBufferAttribute(s,O),g.fromBufferAttribute(s,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(b),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),a[L].add(y),a[O].add(y),a[v].add(y),l[L].add(p),l[O].add(p),l[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,O=x.length;L<O;++L){let v=x[L],b=v.start,B=v.count;for(let P=b,D=b+B;P<D;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new I,w=new I,R=new I,S=new I;function T(L){R.fromBufferAttribute(i,L),S.copy(R);let O=a[L];_.copy(O),_.sub(R.multiplyScalar(R.dot(O))).normalize(),w.crossVectors(S,O);let b=w.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,b)}for(let L=0,O=x.length;L<O;++L){let v=x[L],b=v.start,B=v.count;for(let P=b,D=b+B;P<D;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new I,s=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new nn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new Qt,Pi=new Ks,Pr=new xi,qh=new I,Ir=new I,Lr=new I,Nr=new I,za=new I,Dr=new I,Xh=new I,Br=new I,at=class extends Be{constructor(t=new ke,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Dr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(za.fromBufferAttribute(d,t),o?Dr.addScaledVector(za,h):Dr.addScaledVector(za.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pi.copy(t.ray).recast(t.near),!(Pr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Pr,qh)===null||Pi.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Wh.copy(s).invert(),Pi.copy(t.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,R=_;w<R;w+=3){let S=a.getX(w),T=a.getX(w+1),L=a.getX(w+2);i=Ur(this,m,t,n,c,h,d,S,T,L),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=a.getX(p),_=a.getX(p+1),w=a.getX(p+2);i=Ur(this,o,t,n,c,h,d,x,_,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,R=_;w<R;w+=3){let S=w,T=w+1,L=w+2;i=Ur(this,m,t,n,c,h,d,S,T,L),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=p,_=p+1,w=p+2;i=Ur(this,o,t,n,c,h,d,x,_,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function jf(r,t,e,n,i,s,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===gi,a),l===null)return null;Br.copy(a),Br.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:r}}function Ur(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ir),r.getVertexPosition(l,Lr),r.getVertexPosition(c,Nr);let h=jf(r,t,e,n,Ir,Lr,Nr,Xh);if(h){let d=new I;Ui.getBarycoord(Xh,Ir,Lr,Nr,d),i&&(h.uv=Ui.getInterpolatedAttribute(i,a,l,c,d,new gt)),s&&(h.uv1=Ui.getInterpolatedAttribute(s,a,l,c,d,new gt)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Ui.getNormal(Ir,Lr,Nr,u.normal),h.face=u,h.barycoord=d}return h}var Se=class r extends ke{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(y,p,m,x,_,w,R,S,T,L,O){let v=w/T,b=R/L,B=w/2,P=R/2,D=S/2,F=T+1,N=L+1,$=0,k=0,K=new I;for(let nt=0;nt<N;nt++){let rt=nt*b-P;for(let ot=0;ot<F;ot++){let bt=ot*v-B;K[y]=bt*x,K[p]=rt*_,K[m]=D,c.push(K.x,K.y,K.z),K[y]=0,K[p]=0,K[m]=S>0?1:-1,h.push(K.x,K.y,K.z),d.push(ot/T),d.push(1-nt/L),$+=1}}for(let nt=0;nt<L;nt++)for(let rt=0;rt<T;rt++){let ot=u+rt+F*nt,bt=u+rt+F*(nt+1),q=u+(rt+1)+F*(nt+1),tt=u+(rt+1)+F*nt;l.push(ot,bt,tt),l.push(bt,q,tt),k+=6}a.addGroup(f,k,O),f+=k,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){let t={};for(let e=0;e<r.length;e++){let n=ws(r[e]);for(let i in n)t[i]=n[i]}return t}function Jf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Yd(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Qf={clone:ws,merge:Ye},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new I,Yh=new gt,Zh=new gt,qe=class extends lo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Zh),e.subVectors(Zh,Yh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,Hl=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(os,as,t,e);i.layers=this.layers,this.add(i);let s=new qe(os,as,t,e);s.layers=this.layers,this.add(s);let o=new qe(os,as,t,e);o.layers=this.layers,this.add(o);let a=new qe(os,as,t,e);a.layers=this.layers,this.add(a);let l=new qe(os,as,t,e);l.layers=this.layers,this.add(l);let c=new qe(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},co=class extends sn{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vl=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new co(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Se(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:pi});s.uniforms.tEquirect.value=e;let o=new at(i,s),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=En),new Hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Oa=new I,np=new I,ip=new Gt,Zn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oa.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),i=this.coplanarPoint(Oa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new xi,Fr=new I,Js=class{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,s=new Zn,o=new Zn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],y=i[10],p=i[11],m=i[12],x=i[13],_=i[14],w=i[15];if(n[0].setComponents(l-s,u-c,p-f,w-m).normalize(),n[1].setComponents(l+s,u+c,p+f,w+m).normalize(),n[2].setComponents(l+o,u+h,p+g,w+x).normalize(),n[3].setComponents(l-o,u-h,p-g,w-x).normalize(),n[4].setComponents(l-a,u-d,p-y,w-_).normalize(),e===$n)n[5].setComponents(l+a,u+d,p+y,w+_).normalize();else if(e===no)n[5].setComponents(a,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fr.x=i.normal.x>0?t.max.x:t.min.x,Fr.y=i.normal.y>0?t.max.y:t.min.y,Fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function sp(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Xe=class r extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let _=0;_<c;_++){let w=_*d-s;g.push(w,-x,0),y.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let _=x+c*m,w=x+c*(m+1),R=x+1+c*(m+1),S=x+1+c*m;f.push(_,w,S),f.push(w,R,S)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,P0=`#define TOON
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
}`,I0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:rp,alphahash_pars_fragment:op,alphamap_fragment:ap,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:dp,aomap_pars_fragment:up,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:yp,iridescence_fragment:xp,bumpmap_pars_fragment:vp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:bp,color_fragment:Sp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Np,emissivemap_pars_fragment:Dp,colorspace_fragment:Bp,colorspace_pars_fragment:Up,envmap_fragment:Fp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Op,envmap_pars_vertex:kp,envmap_physical_pars_fragment:jp,envmap_vertex:Hp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:qp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:$p,lights_pars_begin:Kp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:dm,map_pars_fragment:um,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:ym,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:_m,morphtarget_vertex:wm,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Nm,premultiplied_alpha_fragment:Dm,project_vertex:Bm,dithering_fragment:Um,dithering_pars_fragment:Fm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Hm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:qm,skinning_vertex:Xm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:$m,tonemapping_fragment:Km,tonemapping_pars_fragment:jm,transmission_fragment:Jm,transmission_pars_fragment:Qm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:o0,backgroundCube_frag:a0,cube_vert:l0,cube_frag:c0,depth_vert:h0,depth_frag:d0,distanceRGBA_vert:u0,distanceRGBA_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:y0,meshbasic_vert:x0,meshbasic_frag:v0,meshlambert_vert:_0,meshlambert_frag:w0,meshmatcap_vert:M0,meshmatcap_frag:b0,meshnormal_vert:S0,meshnormal_frag:E0,meshphong_vert:T0,meshphong_frag:A0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:P0,meshtoon_frag:I0,points_vert:L0,points_frag:N0,shadow_vert:D0,shadow_frag:B0,sprite_vert:U0,sprite_frag:F0},lt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ye([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ye([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ye([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ye([lt.points,lt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ye([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ye([lt.common,lt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ye([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ye([lt.sprite,lt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ye([lt.common,lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ye([lt.lights,lt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Nn.physical={uniforms:Ye([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var zr={r:0,b:0,g:0},Li=new mn,z0=new Qt;function O0(r,t,e,n,i,s,o){let a=new Wt(0),l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,w=g(x);w===null?m(a,l):w&&w.isColor&&(m(w,1),_=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(x,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===No)?(h===void 0&&(h=new at(new Se(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:ws(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(_.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Li)),h.material.toneMapped=oe.getTransfer(w.colorSpace)!==me,(d!==w||u!==w.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new at(new Xe(2,2),new Bn({name:"BackgroundMaterial",uniforms:ws(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=oe.getTransfer(w.colorSpace)!==me,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,_){x.getRGB(zr,Yd(r)),n.buffers.color.setClear(zr.r,zr.g,zr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:y,addToRenderList:p}}function k0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(v,b,B,P,D){let F=!1,N=d(P,B,b);s!==N&&(s=N,c(s.object)),F=f(v,P,B,D),F&&g(v,P,B,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,w(v,b,B,P),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function h(v){return r.deleteVertexArray(v)}function d(v,b,B){let P=B.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let F=D[b.id];F===void 0&&(F={},D[b.id]=F);let N=F[P];return N===void 0&&(N=u(l()),F[P]=N),N}function u(v){let b=[],B=[],P=[];for(let D=0;D<e;D++)b[D]=0,B[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:B,attributeDivisors:P,object:v,attributes:{},index:null}}function f(v,b,B,P){let D=s.attributes,F=b.attributes,N=0,$=B.getAttributes();for(let k in $)if($[k].location>=0){let nt=D[k],rt=F[k];if(rt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),nt===void 0||nt.attribute!==rt||rt&&nt.data!==rt.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function g(v,b,B,P){let D={},F=b.attributes,N=0,$=B.getAttributes();for(let k in $)if($[k].location>=0){let nt=F[k];nt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor));let rt={};rt.attribute=nt,nt&&nt.data&&(rt.data=nt.data),D[k]=rt,N++}s.attributes=D,s.attributesNum=N,s.index=P}function y(){let v=s.newAttributes;for(let b=0,B=v.length;b<B;b++)v[b]=0}function p(v){m(v,0)}function m(v,b){let B=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;B[v]=1,P[v]===0&&(r.enableVertexAttribArray(v),P[v]=1),D[v]!==b&&(r.vertexAttribDivisor(v,b),D[v]=b)}function x(){let v=s.newAttributes,b=s.enabledAttributes;for(let B=0,P=b.length;B<P;B++)b[B]!==v[B]&&(r.disableVertexAttribArray(B),b[B]=0)}function _(v,b,B,P,D,F,N){N===!0?r.vertexAttribIPointer(v,b,B,D,F):r.vertexAttribPointer(v,b,B,P,D,F)}function w(v,b,B,P){y();let D=P.attributes,F=B.getAttributes(),N=b.defaultAttributeValues;for(let $ in F){let k=F[$];if(k.location>=0){let K=D[$];if(K===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let nt=K.normalized,rt=K.itemSize,ot=t.get(K);if(ot===void 0)continue;let bt=ot.buffer,q=ot.type,tt=ot.bytesPerElement,dt=q===r.INT||q===r.UNSIGNED_INT||K.gpuType===Ec;if(K.isInterleavedBufferAttribute){let ct=K.data,Bt=ct.stride,Pt=K.offset;if(ct.isInstancedInterleavedBuffer){for(let qt=0;qt<k.locationSize;qt++)m(k.location+qt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let qt=0;qt<k.locationSize;qt++)p(k.location+qt);r.bindBuffer(r.ARRAY_BUFFER,bt);for(let qt=0;qt<k.locationSize;qt++)_(k.location+qt,rt/k.locationSize,q,nt,Bt*tt,(Pt+rt/k.locationSize*qt)*tt,dt)}else{if(K.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct,K.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct);r.bindBuffer(r.ARRAY_BUFFER,bt);for(let ct=0;ct<k.locationSize;ct++)_(k.location+ct,rt/k.locationSize,q,nt,rt*tt,rt/k.locationSize*ct*tt,dt)}}else if(N!==void 0){let nt=N[$];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(k.location,nt);break;case 3:r.vertexAttrib3fv(k.location,nt);break;case 4:r.vertexAttrib4fv(k.location,nt);break;default:r.vertexAttrib1fv(k.location,nt)}}}}x()}function R(){L();for(let v in n){let b=n[v];for(let B in b){let P=b[B];for(let D in P)h(P[D].object),delete P[D];delete b[B]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let B in b){let P=b[B];for(let D in P)h(P[D].object),delete P[D];delete b[B]}delete n[v.id]}function T(v){for(let b in n){let B=n[b];if(B[v.id]===void 0)continue;let P=B[v.id];for(let D in P)h(P[D].object),delete P[D];delete B[v.id]}}function L(){O(),o=!0,s!==i&&(s=i,c(s.object))}function O(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:O,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function H0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y];for(let y=0;y<u.length;y++)e.update(g,n,u[y])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Tn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let L=T===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Kn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Dn&&!L)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:R,maxSamples:S}}function G0(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Zn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{let x=s?0:n,_=x*4,w=m.clippingState||null;l.value=w,w=h(g,u,_,f);for(let R=0;R!==_;++R)w[R]=e[R];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=f;_!==y;++_,w+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function W0(r){let t=new WeakMap;function e(o,a){return a===al?o.mapping=ys:a===ll&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===ll)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vl(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ho=class extends lo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,$h=[.125,.215,.35,.446,.526,.582],Fi=20,ka=new ho,Kh=new Wt,Ha=null,Va=0,Ga=0,Wa=!1,Di=(1+Math.sqrt(5))/2,ls=1/Di,jh=[new I(-Di,ls,0),new I(Di,ls,0),new I(-ls,0,Di),new I(ls,0,Di),new I(0,Di,-ls),new I(0,Di,ls),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],uo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Ga),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:sr,format:Tn,colorSpace:_i,depthBuffer:!1},i=Jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(s)),this._blurMaterial=X0(s,t,e)}return i}_compileMaterial(t){let e=new at(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,i){let a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Kh),h.toneMapping=mi,h.autoClear=!1;let f=new Oe({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new at(new Se,f),y=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,y=!0):(f.color.copy(Kh),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Or(i,x*_,m>2?_:0,_,_),h.setRenderTarget(i),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ys||t.mapping===xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jh[(i-s-1)%jh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),y=s/g,p=isFinite(s)?1+Math.floor(h*y):Fi;p>Fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fi}`);let m=[],x=0;for(let T=0;T<Fi;++T){let L=T/y,O=Math.exp(-L*L/2);m.push(O),T===0?x+=O:T<p&&(x+=2*O)}for(let T=0;T<m.length;T++)m[T]=m[T]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let w=this._sizeLods[i],R=3*w*(i>_-hs?i-_+hs:0),S=4*(this._cubeSize-w);Or(e,R,S,3*w,2*w),l.setRenderTarget(e),l.render(d,ka)}};function q0(r){let t=[],e=[],n=[],i=r,s=r-hs+1+$h.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-hs?l=$h[o-r+hs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,p=2,m=1,x=new Float32Array(y*g*f),_=new Float32Array(p*g*f),w=new Float32Array(m*g*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,L=S>2?0:-1,O=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(O,y*g*S),_.set(u,p*g*S);let v=[S,S,S,S,S,S];w.set(v,m*g*S)}let R=new ke;R.setAttribute("position",new nn(x,y)),R.setAttribute("uv",new nn(_,p)),R.setAttribute("faceIndex",new nn(w,m)),t.push(R),i>hs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jh(r,t,e){let n=new jn(r,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function X0(r,t,e){let n=new Float32Array(Fi),i=new I(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Qh(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function td(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function Y0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===al||l===ll,h=l===ys||l===xs;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new uo(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new uo(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z0(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $0(r,t,e,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],r.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)t.update(y[p],r.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let _=0,w=x.length;_<w;_+=3){let R=x[_+0],S=x[_+1],T=x[_+2];u.push(R,S,S,T,T,R)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,w=x.length/3-1;_<w;_+=3){let R=_+0,S=_+1,T=_+2;u.push(R,S,S,T,T,R)}}else return;let p=new(qd(u)?ao:oo)(u,1);p.version=y;let m=s.get(d);m&&t.remove(m),s.set(d,p)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function K0(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function d(u,f,g,y){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,y,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];for(let x=0;x<y.length;x++)e.update(m,n,y[x])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function j0(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function J0(r,t,e){let n=new WeakMap,i=new de;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let O=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let w=a.attributes.position.count*_,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*R*4*d),T=new ro(S,w,R,d);T.type=Dn,T.needsUpdate=!0;let L=_*4;for(let v=0;v<d;v++){let b=p[v],B=m[v],P=x[v],D=w*R*4*v;for(let F=0;F<b.count;F++){let N=F*L;f===!0&&(i.fromBufferAttribute(b,F),S[D+N+0]=i.x,S[D+N+1]=i.y,S[D+N+2]=i.z,S[D+N+3]=0),g===!0&&(i.fromBufferAttribute(B,F),S[D+N+4]=i.x,S[D+N+5]=i.y,S[D+N+6]=i.z,S[D+N+7]=0),y===!0&&(i.fromBufferAttribute(P,F),S[D+N+8]=i.x,S[D+N+9]=i.y,S[D+N+10]=i.z,S[D+N+11]=P.itemSize===4?i.w:1)}}u={count:d,texture:T,size:new gt(w,R)},n.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Q0(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var fo=class extends sn{constructor(t,e,n,i,s,o,a,l,c,h=us){if(h!==us&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=ki),n===void 0&&h===_s&&(n=vs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$d=new sn,ed=new fo(1,1),Kd=new ro,jd=new kl,Jd=new co,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function Ts(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=nd[i];if(s===void 0&&(s=new Float32Array(i),nd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ie(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Bo(r,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function tg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function eg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function ng(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function ig(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function sg(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;od.set(n),r.uniformMatrix2fv(this.addr,!1,od),Le(e,n)}}function rg(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;rd.set(n),r.uniformMatrix3fv(this.addr,!1,rd),Le(e,n)}}function og(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;sd.set(n),r.uniformMatrix4fv(this.addr,!1,sd),Le(e,n)}}function ag(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function lg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function cg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function hg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function dg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ug(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function fg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function pg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function mg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(ed.compareFunction=Gd,s=ed):s=$d,e.setTexture2D(t||s,i)}function gg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||jd,i)}function yg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Jd,i)}function xg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kd,i)}function vg(r){switch(r){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return dg;case 36294:return ug;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return xg}}function _g(r,t){r.uniform1fv(this.addr,t)}function wg(r,t){let e=Ts(t,this.size,2);r.uniform2fv(this.addr,e)}function Mg(r,t){let e=Ts(t,this.size,3);r.uniform3fv(this.addr,e)}function bg(r,t){let e=Ts(t,this.size,4);r.uniform4fv(this.addr,e)}function Sg(r,t){let e=Ts(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Eg(r,t){let e=Ts(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Tg(r,t){let e=Ts(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Ag(r,t){r.uniform1iv(this.addr,t)}function Rg(r,t){r.uniform2iv(this.addr,t)}function Cg(r,t){r.uniform3iv(this.addr,t)}function Pg(r,t){r.uniform4iv(this.addr,t)}function Ig(r,t){r.uniform1uiv(this.addr,t)}function Lg(r,t){r.uniform2uiv(this.addr,t)}function Ng(r,t){r.uniform3uiv(this.addr,t)}function Dg(r,t){r.uniform4uiv(this.addr,t)}function Bg(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||$d,s[o])}function Ug(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||jd,s[o])}function Fg(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Jd,s[o])}function zg(r,t,e){let n=this.cache,i=t.length,s=Bo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Kd,s[o])}function Og(r){switch(r){case 5126:return _g;case 35664:return wg;case 35665:return Mg;case 35666:return bg;case 35674:return Sg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Ng;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return zg}}var Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function ad(r,t){r.seq.push(t),r.map[t.id]=t}function kg(r,t,e){let n=r.name,i=n.length;for(qa.lastIndex=0;;){let s=qa.exec(n),o=qa.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ad(e,c===void 0?new Gl(a,r,t):new Wl(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new ql(a),ad(e,d)),e=d}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);kg(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ld(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Hg=37297,Vg=0;function Gg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Wg(r){let t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(r),n;switch(t===e?n="":t===eo&&e===to?n="LinearDisplayP3ToLinearSRGB":t===to&&e===eo&&(n="LinearSRGBToLinearDisplayP3"),r){case _i:case Do:return[n,"LinearTransferOETF"];case Je:case Lc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function cd(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Gg(r.getShaderSource(t),o)}else return i}function qg(r,t){let e=Wg(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Xg(r,t){let e;switch(t){case yf:e="Linear";break;case xf:e="Reinhard";break;case vf:e="Cineon";break;case Sc:e="ACESFilmic";break;case wf:e="AgX";break;case Mf:e="Neutral";break;case _f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new I;function Yg(){oe.getLuminanceCoefficients(kr);let r=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function $g(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ws(r){return r!==""}function hd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(r){return r.replace(jg,Qg)}var Jg=new Map;function Qg(r,t){let e=Vt[t];if(e===void 0){let n=Jg.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(r){return r.replace(ty,ey)}function ey(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ny(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Lo?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ys:case xs:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sy(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function ry(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Id:t="ENVMAP_BLENDING_MULTIPLY";break;case mf:t="ENVMAP_BLENDING_MIX";break;case gf:t="ENVMAP_BLENDING_ADD";break}return t}function oy(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ay(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ny(e),c=iy(e),h=sy(e),d=ry(e),u=oy(e),f=Zg(e),g=$g(s),y=i.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`)):(p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==mi?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Xl(o),o=hd(o,e),o=dd(o,e),a=Xl(a),a=hd(a,e),a=dd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+p+o,w=x+m+a,R=ld(i,i.VERTEX_SHADER,_),S=ld(i,i.FRAGMENT_SHADER,w);i.attachShader(y,R),i.attachShader(y,S),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function T(b){if(r.debug.checkShaderErrors){let B=i.getProgramInfoLog(y).trim(),P=i.getShaderInfoLog(R).trim(),D=i.getShaderInfoLog(S).trim(),F=!0,N=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,R,S);else{let $=cd(i,R,"vertex"),k=cd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+$+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||D==="")&&(N=!1);N&&(b.diagnostics={runnable:F,programLog:B,vertexShader:{log:P,prefix:p},fragmentShader:{log:D,prefix:m}})}i.deleteShader(R),i.deleteShader(S),L=new ps(i,y),O=Kg(i,y)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let O;this.getAttributes=function(){return O===void 0&&T(this),O};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(y,Hg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=S,this}var ly=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function cy(r,t,e,n,i,s,o){let a=new js,l=new Yl,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.reverseDepthBuffer,f=i.vertexTextures,g=i.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,B,P,D){let F=P.fog,N=D.geometry,$=v.isMeshStandardMaterial?P.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||$),K=k&&k.mapping===No?k.image.height:null,nt=y[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=rt!==void 0?rt.length:0,bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let q,tt,dt,ct;if(nt){let Ke=Nn[nt];q=Ke.vertexShader,tt=Ke.fragmentShader}else q=v.vertexShader,tt=v.fragmentShader,l.update(v),dt=l.getVertexShaderID(v),ct=l.getFragmentShaderID(v);let Bt=r.getRenderTarget(),Pt=D.isInstancedMesh===!0,qt=D.isBatchedMesh===!0,he=!!v.map,$t=!!v.matcap,U=!!k,on=!!v.aoMap,Xt=!!v.lightMap,jt=!!v.bumpMap,Ut=!!v.normalMap,fe=!!v.displacementMap,Ot=!!v.emissiveMap,C=!!v.metalnessMap,E=!!v.roughnessMap,G=v.anisotropy>0,J=v.clearcoat>0,et=v.dispersion>0,j=v.iridescence>0,At=v.sheen>0,ht=v.transmission>0,yt=G&&!!v.anisotropyMap,Jt=J&&!!v.clearcoatMap,it=J&&!!v.clearcoatNormalMap,vt=J&&!!v.clearcoatRoughnessMap,Ft=j&&!!v.iridescenceMap,zt=j&&!!v.iridescenceThicknessMap,_t=At&&!!v.sheenColorMap,Yt=At&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,ue=!!v.specularColorMap,z=!!v.specularIntensityMap,pt=ht&&!!v.transmissionMap,Z=ht&&!!v.thicknessMap,Q=!!v.gradientMap,ut=!!v.alphaMap,mt=v.alphaTest>0,Kt=!!v.alphaHash,Re=!!v.extensions,$e=mi;v.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&($e=r.toneMapping);let ne={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:tt,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:qt,batchingColor:qt&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?r.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:_i,alphaToCoverage:!!v.alphaToCoverage,map:he,matcap:$t,envMap:U,envMapMode:U&&k.mapping,envMapCubeUVHeight:K,aoMap:on,lightMap:Xt,bumpMap:jt,normalMap:Ut,displacementMap:f&&fe,emissiveMap:Ot,normalMapObjectSpace:Ut&&v.normalMapType===Tf,normalMapTangentSpace:Ut&&v.normalMapType===Vd,metalnessMap:C,roughnessMap:E,anisotropy:G,anisotropyMap:yt,clearcoat:J,clearcoatMap:Jt,clearcoatNormalMap:it,clearcoatRoughnessMap:vt,dispersion:et,iridescence:j,iridescenceMap:Ft,iridescenceThicknessMap:zt,sheen:At,sheenColorMap:_t,sheenRoughnessMap:Yt,specularMap:Ht,specularColorMap:ue,specularIntensityMap:z,transmission:ht,transmissionMap:pt,thicknessMap:Z,gradientMap:Q,opaque:v.transparent===!1&&v.blending===ds&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:mt,alphaHash:Kt,combine:v.combine,mapUv:he&&p(v.map.channel),aoMapUv:on&&p(v.aoMap.channel),lightMapUv:Xt&&p(v.lightMap.channel),bumpMapUv:jt&&p(v.bumpMap.channel),normalMapUv:Ut&&p(v.normalMap.channel),displacementMapUv:fe&&p(v.displacementMap.channel),emissiveMapUv:Ot&&p(v.emissiveMap.channel),metalnessMapUv:C&&p(v.metalnessMap.channel),roughnessMapUv:E&&p(v.roughnessMap.channel),anisotropyMapUv:yt&&p(v.anisotropyMap.channel),clearcoatMapUv:Jt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:it&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&p(v.sheenRoughnessMap.channel),specularMapUv:Ht&&p(v.specularMap.channel),specularColorMapUv:ue&&p(v.specularColorMap.channel),specularIntensityMapUv:z&&p(v.specularIntensityMap.channel),transmissionMapUv:pt&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:ut&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ut||G),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(he||ut),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:$e,decodeVideoTexture:he&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qe,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Re&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&v.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)b.push(B),b.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(_(b,v),w(b,v),b.push(r.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function w(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),v.push(a.mask)}function R(v){let b=y[v.type],B;if(b){let P=Nn[b];B=Qf.clone(P.uniforms)}else B=v.uniforms;return B}function S(v,b){let B;for(let P=0,D=h.length;P<D;P++){let F=h[P];if(F.cacheKey===b){B=F,++B.usedTimes;break}}return B===void 0&&(B=new ay(r,b,v,s),h.push(B)),B}function T(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function L(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:R,acquireProgram:S,releaseProgram:T,releaseShaderCache:L,programs:h,dispose:O}}function hy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function dy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function pd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function md(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,y,p){let m=r[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:p},r[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=y,m.group=p),t++,m}function a(d,u,f,g,y,p){let m=o(d,u,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,u,f,g,y,p){let m=o(d,u,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||dy),n.length>1&&n.sort(u||pd),i.length>1&&i.sort(u||pd)}function h(){for(let d=t,u=r.length;d<u;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function uy(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new md,r.set(n,[o])):i>=s.length?(o=new md,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function fy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Wt};break;case"SpotLight":e={position:new I,direction:new I,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function py(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var my=0;function gy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function yy(r){let t=new fy,e=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,s=new Qt,o=new Qt;function a(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,x=0,_=0,w=0,R=0,S=0,T=0;c.sort(gy);for(let O=0,v=c.length;O<v;O++){let b=c[O],B=b.color,P=b.intensity,D=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=B.r*P,d+=B.g*P,u+=B.b*P;else if(b.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(b.sh.coefficients[N],P);T++}else if(b.isDirectionalLight){let N=t.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let $=b.shadow,k=e.get(b);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=b.shadow.matrix,x++}n.directional[f]=N,f++}else if(b.isSpotLight){let N=t.get(b);N.position.setFromMatrixPosition(b.matrixWorld),N.color.copy(B).multiplyScalar(P),N.distance=D,N.coneCos=Math.cos(b.angle),N.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),N.decay=b.decay,n.spot[y]=N;let $=b.shadow;if(b.map&&(n.spotLightMap[R]=b.map,R++,$.updateMatrices(b),b.castShadow&&S++),n.spotLightMatrix[y]=$.matrix,b.castShadow){let k=e.get(b);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=F,w++}y++}else if(b.isRectAreaLight){let N=t.get(b);N.color.copy(B).multiplyScalar(P),N.halfWidth.set(b.width*.5,0,0),N.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=N,p++}else if(b.isPointLight){let N=t.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),N.distance=b.distance,N.decay=b.decay,b.castShadow){let $=b.shadow,k=e.get(b);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=b.shadow.matrix,_++}n.point[g]=N,g++}else if(b.isHemisphereLight){let N=t.get(b);N.skyColor.copy(b.color).multiplyScalar(P),N.groundColor.copy(b.groundColor).multiplyScalar(P),n.hemi[m]=N,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==x||L.numPointShadows!==_||L.numSpotShadows!==w||L.numSpotMaps!==R||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=w+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,L.directionalLength=f,L.pointLength=g,L.spotLength=y,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=x,L.numPointShadows=_,L.numSpotShadows=w,L.numSpotMaps=R,L.numLightProbes=T,n.version=my++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),s.copy(_.matrixWorld),s.premultiply(p),o.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:n}}function gd(r){let t=new yy(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function xy(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new gd(r),t.set(i,[a])):s>=o.length?(a=new gd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $l=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`;function wy(r,t,e){let n=new Js,i=new gt,s=new gt,o=new de,a=new $l({depthPacking:Ef}),l=new Kl,c={},h=e.maxTextureSize,d={[gi]:en,[en]:gi,[Qe]:Qe},u=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:vy,fragmentShader:_y}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new at(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let m=this.type;this.render=function(S,T,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let O=r.getRenderTarget(),v=r.getActiveCubeFace(),b=r.getActiveMipmapLevel(),B=r.state;B.setBlending(pi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=m!==Yn&&this.type===Yn,D=m===Yn&&this.type!==Yn;for(let F=0,N=S.length;F<N;F++){let $=S[F],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let K=k.getFrameExtents();if(i.multiply(K),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,k.mapSize.y=s.y)),k.map===null||P===!0||D===!0){let rt=this.type!==Yn?{minFilter:tn,magFilter:tn}:{};k.map!==null&&k.map.dispose(),k.map=new jn(i.x,i.y,rt),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();let nt=k.getViewportCount();for(let rt=0;rt<nt;rt++){let ot=k.getViewport(rt);o.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),B.viewport(o),k.updateMatrices($,rt),n=k.getFrustum(),w(T,L,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===Yn&&x(k,L),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(O,v,b)};function x(S,T){let L=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jn(i.x,i.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,L,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,L,f,y,null)}function _(S,T,L,O){let v=null,b=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)v=b;else if(v=L.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=v.uuid,P=T.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let F=D[P];F===void 0&&(F=v.clone(),D[P]=F,T.addEventListener("dispose",R)),v=F}if(v.visible=T.visible,v.wireframe=T.wireframe,O===Yn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=r.properties.get(v);B.light=L}return v}function w(S,T,L,O,v){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Yn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let P=t.update(S),D=S.material;if(Array.isArray(D)){let F=P.groups;for(let N=0,$=F.length;N<$;N++){let k=F[N],K=D[k.materialIndex];if(K&&K.visible){let nt=_(S,K,O,v);S.onBeforeShadow(r,S,T,L,P,nt,k),r.renderBufferDirect(L,null,P,nt,S,k),S.onAfterShadow(r,S,T,L,P,nt,k)}}}else if(D.visible){let F=_(S,D,O,v);S.onBeforeShadow(r,S,T,L,P,F,null),r.renderBufferDirect(L,null,P,F,S,null),S.onAfterShadow(r,S,T,L,P,F,null)}}let B=S.children;for(let P=0,D=B.length;P<D;P++)w(B[P],T,L,O,v)}function R(S){S.target.removeEventListener("dispose",R);for(let L in c){let O=c[L],v=S.target.uuid;v in O&&(O[v].dispose(),delete O[v])}}}var My={[tl]:el,[nl]:rl,[il]:ol,[gs]:sl,[el]:tl,[rl]:nl,[ol]:il,[sl]:gs};function by(r){function t(){let z=!1,pt=new de,Z=null,Q=new de(0,0,0,0);return{setMask:function(ut){Z!==ut&&!z&&(r.colorMask(ut,ut,ut,ut),Z=ut)},setLocked:function(ut){z=ut},setClear:function(ut,mt,Kt,Re,$e){$e===!0&&(ut*=Re,mt*=Re,Kt*=Re),pt.set(ut,mt,Kt,Re),Q.equals(pt)===!1&&(r.clearColor(ut,mt,Kt,Re),Q.copy(pt))},reset:function(){z=!1,Z=null,Q.set(-1,0,0,0)}}}function e(){let z=!1,pt=!1,Z=null,Q=null,ut=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?dt(r.DEPTH_TEST):ct(r.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!z&&(r.depthMask(mt),Z=mt)},setFunc:function(mt){if(pt&&(mt=My[mt]),Q!==mt){switch(mt){case tl:r.depthFunc(r.NEVER);break;case el:r.depthFunc(r.ALWAYS);break;case nl:r.depthFunc(r.LESS);break;case gs:r.depthFunc(r.LEQUAL);break;case il:r.depthFunc(r.EQUAL);break;case sl:r.depthFunc(r.GEQUAL);break;case rl:r.depthFunc(r.GREATER);break;case ol:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=mt}},setLocked:function(mt){z=mt},setClear:function(mt){ut!==mt&&(r.clearDepth(mt),ut=mt)},reset:function(){z=!1,Z=null,Q=null,ut=null}}}function n(){let z=!1,pt=null,Z=null,Q=null,ut=null,mt=null,Kt=null,Re=null,$e=null;return{setTest:function(ne){z||(ne?dt(r.STENCIL_TEST):ct(r.STENCIL_TEST))},setMask:function(ne){pt!==ne&&!z&&(r.stencilMask(ne),pt=ne)},setFunc:function(ne,Ke,Hn){(Z!==ne||Q!==Ke||ut!==Hn)&&(r.stencilFunc(ne,Ke,Hn),Z=ne,Q=Ke,ut=Hn)},setOp:function(ne,Ke,Hn){(mt!==ne||Kt!==Ke||Re!==Hn)&&(r.stencilOp(ne,Ke,Hn),mt=ne,Kt=Ke,Re=Hn)},setLocked:function(ne){z=ne},setClear:function(ne){$e!==ne&&(r.clearStencil(ne),$e=ne)},reset:function(){z=!1,pt=null,Z=null,Q=null,ut=null,mt=null,Kt=null,Re=null,$e=null}}}let i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],f=null,g=!1,y=null,p=null,m=null,x=null,_=null,w=null,R=null,S=new Wt(0,0,0),T=0,L=!1,O=null,v=null,b=null,B=null,P=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,N=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec($)[1]),F=N>=1):$.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=N>=2);let k=null,K={},nt=r.getParameter(r.SCISSOR_BOX),rt=r.getParameter(r.VIEWPORT),ot=new de().fromArray(nt),bt=new de().fromArray(rt);function q(z,pt,Z,Q){let ut=new Uint8Array(4),mt=r.createTexture();r.bindTexture(z,mt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Kt=0;Kt<Z;Kt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(pt,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(pt+Kt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return mt}let tt={};tt[r.TEXTURE_2D]=q(r.TEXTURE_2D,r.TEXTURE_2D,1),tt[r.TEXTURE_CUBE_MAP]=q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[r.TEXTURE_2D_ARRAY]=q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),tt[r.TEXTURE_3D]=q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),dt(r.DEPTH_TEST),s.setFunc(gs),Xt(!1),jt(bh),dt(r.CULL_FACE),U(pi);function dt(z){c[z]!==!0&&(r.enable(z),c[z]=!0)}function ct(z){c[z]!==!1&&(r.disable(z),c[z]=!1)}function Bt(z,pt){return h[z]!==pt?(r.bindFramebuffer(z,pt),h[z]=pt,z===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=pt),z===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=pt),!0):!1}function Pt(z,pt){let Z=u,Q=!1;if(z){Z=d.get(pt),Z===void 0&&(Z=[],d.set(pt,Z));let ut=z.textures;if(Z.length!==ut.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Kt=ut.length;mt<Kt;mt++)Z[mt]=r.COLOR_ATTACHMENT0+mt;Z.length=ut.length,Q=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,Q=!0);Q&&r.drawBuffers(Z)}function qt(z){return f!==z?(r.useProgram(z),f=z,!0):!1}let he={[Bi]:r.FUNC_ADD,[ju]:r.FUNC_SUBTRACT,[Ju]:r.FUNC_REVERSE_SUBTRACT};he[Qu]=r.MIN,he[tf]=r.MAX;let $t={[ef]:r.ZERO,[nf]:r.ONE,[sf]:r.SRC_COLOR,[Ja]:r.SRC_ALPHA,[hf]:r.SRC_ALPHA_SATURATE,[lf]:r.DST_COLOR,[of]:r.DST_ALPHA,[rf]:r.ONE_MINUS_SRC_COLOR,[Qa]:r.ONE_MINUS_SRC_ALPHA,[cf]:r.ONE_MINUS_DST_COLOR,[af]:r.ONE_MINUS_DST_ALPHA,[df]:r.CONSTANT_COLOR,[uf]:r.ONE_MINUS_CONSTANT_COLOR,[ff]:r.CONSTANT_ALPHA,[pf]:r.ONE_MINUS_CONSTANT_ALPHA};function U(z,pt,Z,Q,ut,mt,Kt,Re,$e,ne){if(z===pi){g===!0&&(ct(r.BLEND),g=!1);return}if(g===!1&&(dt(r.BLEND),g=!0),z!==Ku){if(z!==y||ne!==L){if((p!==Bi||_!==Bi)&&(r.blendEquation(r.FUNC_ADD),p=Bi,_=Bi),ne)switch(z){case ds:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ms:r.blendFunc(r.ONE,r.ONE);break;case Sh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Eh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ds:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ms:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Sh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Eh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,x=null,w=null,R=null,S.set(0,0,0),T=0,y=z,L=ne}return}ut=ut||pt,mt=mt||Z,Kt=Kt||Q,(pt!==p||ut!==_)&&(r.blendEquationSeparate(he[pt],he[ut]),p=pt,_=ut),(Z!==m||Q!==x||mt!==w||Kt!==R)&&(r.blendFuncSeparate($t[Z],$t[Q],$t[mt],$t[Kt]),m=Z,x=Q,w=mt,R=Kt),(Re.equals(S)===!1||$e!==T)&&(r.blendColor(Re.r,Re.g,Re.b,$e),S.copy(Re),T=$e),y=z,L=!1}function on(z,pt){z.side===Qe?ct(r.CULL_FACE):dt(r.CULL_FACE);let Z=z.side===en;pt&&(Z=!Z),Xt(Z),z.blending===ds&&z.transparent===!1?U(pi):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),i.setMask(z.colorWrite);let Q=z.stencilWrite;o.setTest(Q),Q&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(r.SAMPLE_ALPHA_TO_COVERAGE):ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(z){O!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),O=z)}function jt(z){z!==Yu?(dt(r.CULL_FACE),z!==v&&(z===bh?r.cullFace(r.BACK):z===Zu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ct(r.CULL_FACE),v=z}function Ut(z){z!==b&&(F&&r.lineWidth(z),b=z)}function fe(z,pt,Z){z?(dt(r.POLYGON_OFFSET_FILL),(B!==pt||P!==Z)&&(r.polygonOffset(pt,Z),B=pt,P=Z)):ct(r.POLYGON_OFFSET_FILL)}function Ot(z){z?dt(r.SCISSOR_TEST):ct(r.SCISSOR_TEST)}function C(z){z===void 0&&(z=r.TEXTURE0+D-1),k!==z&&(r.activeTexture(z),k=z)}function E(z,pt,Z){Z===void 0&&(k===null?Z=r.TEXTURE0+D-1:Z=k);let Q=K[Z];Q===void 0&&(Q={type:void 0,texture:void 0},K[Z]=Q),(Q.type!==z||Q.texture!==pt)&&(k!==Z&&(r.activeTexture(Z),k=Z),r.bindTexture(z,pt||tt[z]),Q.type=z,Q.texture=pt)}function G(){let z=K[k];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(z){ot.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),ot.copy(z))}function _t(z){bt.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),bt.copy(z))}function Yt(z,pt){let Z=l.get(pt);Z===void 0&&(Z=new WeakMap,l.set(pt,Z));let Q=Z.get(z);Q===void 0&&(Q=r.getUniformBlockIndex(pt,z.name),Z.set(z,Q))}function Ht(z,pt){let Q=l.get(pt).get(z);a.get(pt)!==Q&&(r.uniformBlockBinding(pt,Q,z.__bindingPointIndex),a.set(pt,Q))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},k=null,K={},h={},d=new WeakMap,u=[],f=null,g=!1,y=null,p=null,m=null,x=null,_=null,w=null,R=null,S=new Wt(0,0,0),T=0,L=!1,O=null,v=null,b=null,B=null,P=null,ot.set(0,0,r.canvas.width,r.canvas.height),bt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:dt,disable:ct,bindFramebuffer:Bt,drawBuffers:Pt,useProgram:qt,setBlending:U,setMaterial:on,setFlipSided:Xt,setCullFace:jt,setLineWidth:Ut,setPolygonOffset:fe,setScissorTest:Ot,activeTexture:C,bindTexture:E,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:vt,texImage3D:Ft,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:Jt,texStorage3D:it,texSubImage2D:j,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:yt,scissor:zt,viewport:_t,reset:ue}}function yd(r,t,e,n){let i=Sy(n);switch(e){case Ud:return r*t;case zd:return r*t;case Od:return r*t*2;case Rc:return r*t/i.components*i.byteLength;case Cc:return r*t/i.components*i.byteLength;case kd:return r*t*2/i.components*i.byteLength;case Pc:return r*t*2/i.components*i.byteLength;case Fd:return r*t*3/i.components*i.byteLength;case Tn:return r*t*4/i.components*i.byteLength;case Ic:return r*t*4/i.components*i.byteLength;case Xr:case Yr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Zr:case $r:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case dl:case fl:return Math.max(r,16)*Math.max(t,8)/4;case hl:case ul:return Math.max(r,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Kr:case Il:case Ll:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Hd:case Nl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Dl:case Bl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sy(r){switch(r){case Kn:case Nd:return{byteLength:1,components:1};case $s:case Dd:case sr:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case ki:case Ec:case Dn:return{byteLength:4,components:1};case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Ey(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return f?new OffscreenCanvas(C,E):io("canvas")}function y(C,E,G){let J=1,et=Ot(C);if((et.width>G||et.height>G)&&(J=G/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(J*et.width),At=Math.floor(J*et.height);d===void 0&&(d=g(j,At));let ht=E?g(j,At):d;return ht.width=j,ht.height=At,ht.getContext("2d").drawImage(C,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+At+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==tn&&C.minFilter!==En}function m(C){r.generateMipmap(C)}function x(C,E,G,J,et=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=E;if(E===r.RED&&(G===r.FLOAT&&(j=r.R32F),G===r.HALF_FLOAT&&(j=r.R16F),G===r.UNSIGNED_BYTE&&(j=r.R8)),E===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.R8UI),G===r.UNSIGNED_SHORT&&(j=r.R16UI),G===r.UNSIGNED_INT&&(j=r.R32UI),G===r.BYTE&&(j=r.R8I),G===r.SHORT&&(j=r.R16I),G===r.INT&&(j=r.R32I)),E===r.RG&&(G===r.FLOAT&&(j=r.RG32F),G===r.HALF_FLOAT&&(j=r.RG16F),G===r.UNSIGNED_BYTE&&(j=r.RG8)),E===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.RG8UI),G===r.UNSIGNED_SHORT&&(j=r.RG16UI),G===r.UNSIGNED_INT&&(j=r.RG32UI),G===r.BYTE&&(j=r.RG8I),G===r.SHORT&&(j=r.RG16I),G===r.INT&&(j=r.RG32I)),E===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.RGB8UI),G===r.UNSIGNED_SHORT&&(j=r.RGB16UI),G===r.UNSIGNED_INT&&(j=r.RGB32UI),G===r.BYTE&&(j=r.RGB8I),G===r.SHORT&&(j=r.RGB16I),G===r.INT&&(j=r.RGB32I)),E===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),G===r.UNSIGNED_INT&&(j=r.RGBA32UI),G===r.BYTE&&(j=r.RGBA8I),G===r.SHORT&&(j=r.RGBA16I),G===r.INT&&(j=r.RGBA32I)),E===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),E===r.RGBA){let At=et?Qr:oe.getTransfer(J);G===r.FLOAT&&(j=r.RGBA32F),G===r.HALF_FLOAT&&(j=r.RGBA16F),G===r.UNSIGNED_BYTE&&(j=At===me?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,E){let G;return C?E===null||E===ki||E===vs?G=r.DEPTH24_STENCIL8:E===Dn?G=r.DEPTH32F_STENCIL8:E===$s&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ki||E===vs?G=r.DEPTH_COMPONENT24:E===Dn?G=r.DEPTH_COMPONENT32F:E===$s&&(G=r.DEPTH_COMPONENT16),G}function w(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=C.target;E.removeEventListener("dispose",R),T(E),E.isVideoTexture&&h.delete(E)}function S(C){let E=C.target;E.removeEventListener("dispose",S),O(E)}function T(C){let E=n.get(C);if(E.__webglInit===void 0)return;let G=C.source,J=u.get(G);if(J){let et=J[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&L(C),Object.keys(J).length===0&&u.delete(G)}n.remove(C)}function L(C){let E=n.get(C);r.deleteTexture(E.__webglTexture);let G=C.source,J=u.get(G);delete J[E.__cacheKey],o.memory.textures--}function O(C){let E=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let et=0;et<E.__webglFramebuffer[J].length;et++)r.deleteFramebuffer(E.__webglFramebuffer[J][et]);else r.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)r.deleteFramebuffer(E.__webglFramebuffer[J]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=C.textures;for(let J=0,et=G.length;J<et;J++){let j=n.get(G[J]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(C)}let v=0;function b(){v=0}function B(){let C=v;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),v+=1,C}function P(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function D(C,E){let G=n.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(G,C,E);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+E)}function F(C,E){let G=n.get(C);if(C.version>0&&G.__version!==C.version){bt(G,C,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+E)}function N(C,E){let G=n.get(C);if(C.version>0&&G.__version!==C.version){bt(G,C,E);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+E)}function $(C,E){let G=n.get(C);if(C.version>0&&G.__version!==C.version){q(G,C,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+E)}let k={[Zs]:r.REPEAT,[zi]:r.CLAMP_TO_EDGE,[cl]:r.MIRRORED_REPEAT},K={[tn]:r.NEAREST,[bf]:r.NEAREST_MIPMAP_NEAREST,[_r]:r.NEAREST_MIPMAP_LINEAR,[En]:r.LINEAR,[ma]:r.LINEAR_MIPMAP_NEAREST,[Oi]:r.LINEAR_MIPMAP_LINEAR},nt={[Af]:r.NEVER,[Nf]:r.ALWAYS,[Rf]:r.LESS,[Gd]:r.LEQUAL,[Cf]:r.EQUAL,[Lf]:r.GEQUAL,[Pf]:r.GREATER,[If]:r.NOTEQUAL};function rt(C,E){if(E.type===Dn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===En||E.magFilter===ma||E.magFilter===_r||E.magFilter===Oi||E.minFilter===En||E.minFilter===ma||E.minFilter===_r||E.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,k[E.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,k[E.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,k[E.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,K[E.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,K[E.minFilter]),E.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,nt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===tn||E.minFilter!==_r&&E.minFilter!==Oi||E.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ot(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R));let J=E.source,et=u.get(J);et===void 0&&(et={},u.set(J,et));let j=P(E);if(j!==C.__cacheKey){et[j]===void 0&&(et[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[j].usedTimes++;let At=et[C.__cacheKey];At!==void 0&&(et[C.__cacheKey].usedTimes--,At.usedTimes===0&&L(E)),C.__cacheKey=j,C.__webglTexture=et[j].texture}return G}function bt(C,E,G){let J=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=r.TEXTURE_3D);let et=ot(C,E),j=E.source;e.bindTexture(J,C.__webglTexture,r.TEXTURE0+G);let At=n.get(j);if(j.version!==At.__version||et===!0){e.activeTexture(r.TEXTURE0+G);let ht=oe.getPrimaries(oe.workingColorSpace),yt=E.colorSpace===fi?null:oe.getPrimaries(E.colorSpace),Jt=E.colorSpace===fi||ht===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let it=y(E.image,!1,i.maxTextureSize);it=fe(E,it);let vt=s.convert(E.format,E.colorSpace),Ft=s.convert(E.type),zt=x(E.internalFormat,vt,Ft,E.colorSpace,E.isVideoTexture);rt(J,E);let _t,Yt=E.mipmaps,Ht=E.isVideoTexture!==!0,ue=At.__version===void 0||et===!0,z=j.dataReady,pt=w(E,it);if(E.isDepthTexture)zt=_(E.format===_s,E.type),ue&&(Ht?e.texStorage2D(r.TEXTURE_2D,1,zt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,zt,it.width,it.height,0,vt,Ft,null));else if(E.isDataTexture)if(Yt.length>0){Ht&&ue&&e.texStorage2D(r.TEXTURE_2D,pt,zt,Yt[0].width,Yt[0].height);for(let Z=0,Q=Yt.length;Z<Q;Z++)_t=Yt[Z],Ht?z&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,_t.width,_t.height,vt,Ft,_t.data):e.texImage2D(r.TEXTURE_2D,Z,zt,_t.width,_t.height,0,vt,Ft,_t.data);E.generateMipmaps=!1}else Ht?(ue&&e.texStorage2D(r.TEXTURE_2D,pt,zt,it.width,it.height),z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,vt,Ft,it.data)):e.texImage2D(r.TEXTURE_2D,0,zt,it.width,it.height,0,vt,Ft,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ht&&ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,zt,Yt[0].width,Yt[0].height,it.depth);for(let Z=0,Q=Yt.length;Z<Q;Z++)if(_t=Yt[Z],E.format!==Tn)if(vt!==null)if(Ht){if(z)if(E.layerUpdates.size>0){let ut=yd(_t.width,_t.height,E.format,E.type);for(let mt of E.layerUpdates){let Kt=_t.data.subarray(mt*ut/_t.data.BYTES_PER_ELEMENT,(mt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,mt,_t.width,_t.height,1,vt,Kt,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,it.depth,vt,_t.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,zt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,it.depth,vt,Ft,_t.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,zt,_t.width,_t.height,it.depth,0,vt,Ft,_t.data)}else{Ht&&ue&&e.texStorage2D(r.TEXTURE_2D,pt,zt,Yt[0].width,Yt[0].height);for(let Z=0,Q=Yt.length;Z<Q;Z++)_t=Yt[Z],E.format!==Tn?vt!==null?Ht?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,zt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?z&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,_t.width,_t.height,vt,Ft,_t.data):e.texImage2D(r.TEXTURE_2D,Z,zt,_t.width,_t.height,0,vt,Ft,_t.data)}else if(E.isDataArrayTexture)if(Ht){if(ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,zt,it.width,it.height,it.depth),z)if(E.layerUpdates.size>0){let Z=yd(it.width,it.height,E.format,E.type);for(let Q of E.layerUpdates){let ut=it.data.subarray(Q*Z/it.data.BYTES_PER_ELEMENT,(Q+1)*Z/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,vt,Ft,ut)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Ft,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,zt,it.width,it.height,it.depth,0,vt,Ft,it.data);else if(E.isData3DTexture)Ht?(ue&&e.texStorage3D(r.TEXTURE_3D,pt,zt,it.width,it.height,it.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Ft,it.data)):e.texImage3D(r.TEXTURE_3D,0,zt,it.width,it.height,it.depth,0,vt,Ft,it.data);else if(E.isFramebufferTexture){if(ue)if(Ht)e.texStorage2D(r.TEXTURE_2D,pt,zt,it.width,it.height);else{let Z=it.width,Q=it.height;for(let ut=0;ut<pt;ut++)e.texImage2D(r.TEXTURE_2D,ut,zt,Z,Q,0,vt,Ft,null),Z>>=1,Q>>=1}}else if(Yt.length>0){if(Ht&&ue){let Z=Ot(Yt[0]);e.texStorage2D(r.TEXTURE_2D,pt,zt,Z.width,Z.height)}for(let Z=0,Q=Yt.length;Z<Q;Z++)_t=Yt[Z],Ht?z&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,vt,Ft,_t):e.texImage2D(r.TEXTURE_2D,Z,zt,vt,Ft,_t);E.generateMipmaps=!1}else if(Ht){if(ue){let Z=Ot(it);e.texStorage2D(r.TEXTURE_2D,pt,zt,Z.width,Z.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Ft,it)}else e.texImage2D(r.TEXTURE_2D,0,zt,vt,Ft,it);p(E)&&m(J),At.__version=j.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function q(C,E,G){if(E.image.length!==6)return;let J=ot(C,E),et=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+G);let j=n.get(et);if(et.version!==j.__version||J===!0){e.activeTexture(r.TEXTURE0+G);let At=oe.getPrimaries(oe.workingColorSpace),ht=E.colorSpace===fi?null:oe.getPrimaries(E.colorSpace),yt=E.colorSpace===fi||At===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let Q=0;Q<6;Q++)!Jt&&!it?vt[Q]=y(E.image[Q],!0,i.maxCubemapSize):vt[Q]=it?E.image[Q].image:E.image[Q],vt[Q]=fe(E,vt[Q]);let Ft=vt[0],zt=s.convert(E.format,E.colorSpace),_t=s.convert(E.type),Yt=x(E.internalFormat,zt,_t,E.colorSpace),Ht=E.isVideoTexture!==!0,ue=j.__version===void 0||J===!0,z=et.dataReady,pt=w(E,Ft);rt(r.TEXTURE_CUBE_MAP,E);let Z;if(Jt){Ht&&ue&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Yt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){Z=vt[Q].mipmaps;for(let ut=0;ut<Z.length;ut++){let mt=Z[ut];E.format!==Tn?zt!==null?Ht?z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,mt.width,mt.height,zt,_t,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Yt,mt.width,mt.height,0,zt,_t,mt.data)}}}else{if(Z=E.mipmaps,Ht&&ue){Z.length>0&&pt++;let Q=Ot(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Yt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ht?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,vt[Q].width,vt[Q].height,zt,_t,vt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,vt[Q].width,vt[Q].height,0,zt,_t,vt[Q].data);for(let ut=0;ut<Z.length;ut++){let Kt=Z[ut].image[Q].image;Ht?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Kt.width,Kt.height,zt,_t,Kt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Yt,Kt.width,Kt.height,0,zt,_t,Kt.data)}}else{Ht?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,zt,_t,vt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Yt,zt,_t,vt[Q]);for(let ut=0;ut<Z.length;ut++){let mt=Z[ut];Ht?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,zt,_t,mt.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Yt,zt,_t,mt.image[Q])}}}p(E)&&m(r.TEXTURE_CUBE_MAP),j.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function tt(C,E,G,J,et,j){let At=s.convert(G.format,G.colorSpace),ht=s.convert(G.type),yt=x(G.internalFormat,At,ht,G.colorSpace);if(!n.get(E).__hasExternalTextures){let it=Math.max(1,E.width>>j),vt=Math.max(1,E.height>>j);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,j,yt,it,vt,E.depth,0,At,ht,null):e.texImage2D(et,j,yt,it,vt,0,At,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),jt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,et,n.get(G).__webglTexture,0,Xt(E)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,et,n.get(G).__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(C,E,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),E.depthBuffer){let J=E.depthTexture,et=J&&J.isDepthTexture?J.type:null,j=_(E.stencilBuffer,et),At=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Xt(E);jt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,j,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,j,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,j,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,C)}else{let J=E.textures;for(let et=0;et<J.length;et++){let j=J[et],At=s.convert(j.format,j.colorSpace),ht=s.convert(j.type),yt=x(j.internalFormat,At,ht,j.colorSpace),Jt=Xt(E);G&&jt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,yt,E.width,E.height):jt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt,yt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,yt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ct(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),D(E.depthTexture,0);let J=n.get(E.depthTexture).__webglTexture,et=Xt(E);if(E.depthTexture.format===us)jt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(E.depthTexture.format===_s)jt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Bt(C){let E=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=J}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ct(E.__webglFramebuffer,C)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=r.createRenderbuffer(),dt(E.__webglDepthbuffer[J],C,!1);else{let et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),dt(E.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pt(C,E,G){let J=n.get(C);E!==void 0&&tt(J.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Bt(C)}function qt(C){let E=C.texture,G=n.get(C),J=n.get(E);C.addEventListener("dispose",S);let et=C.textures,j=C.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=E.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let yt=0;yt<E.mipmaps.length;yt++)G.__webglFramebuffer[ht][yt]=r.createFramebuffer()}else G.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)G.__webglFramebuffer[ht]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(At)for(let ht=0,yt=et.length;ht<yt;ht++){let Jt=n.get(et[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&jt(C)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let yt=et[ht];G.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);let Jt=s.convert(yt.format,yt.colorSpace),it=s.convert(yt.type),vt=x(yt.internalFormat,Jt,it,yt.colorSpace,C.isXRRenderTarget===!0),Ft=Xt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ft,vt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),dt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),rt(r.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)tt(G.__webglFramebuffer[ht][yt],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else tt(G.__webglFramebuffer[ht],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(E)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ht=0,yt=et.length;ht<yt;ht++){let Jt=et[ht],it=n.get(Jt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),rt(r.TEXTURE_2D,Jt),tt(G.__webglFramebuffer,C,Jt,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),p(Jt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),rt(ht,E),E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)tt(G.__webglFramebuffer[yt],C,E,r.COLOR_ATTACHMENT0,ht,yt);else tt(G.__webglFramebuffer,C,E,r.COLOR_ATTACHMENT0,ht,0);p(E)&&m(ht),e.unbindTexture()}C.depthBuffer&&Bt(C)}function he(C){let E=C.textures;for(let G=0,J=E.length;G<J;G++){let et=E[G];if(p(et)){let j=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,At=n.get(et).__webglTexture;e.bindTexture(j,At),m(j),e.unbindTexture()}}}let $t=[],U=[];function on(C){if(C.samples>0){if(jt(C)===!1){let E=C.textures,G=C.width,J=C.height,et=r.COLOR_BUFFER_BIT,j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(C),ht=E.length>1;if(ht)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let Jt=n.get(E[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Jt,0)}r.blitFramebuffer(0,0,G,J,0,0,G,J,et,r.NEAREST),l===!0&&($t.length=0,U.length=0,$t.push(r.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&($t.push(j),U.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let Jt=n.get(E[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,Jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Xt(C){return Math.min(i.maxSamples,C.samples)}function jt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function fe(C,E){let G=C.colorSpace,J=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==_i&&G!==fi&&(oe.getTransfer(G)===me?(J!==Tn||et!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=b,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=$,this.rebindTextures=Pt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=jt}function Ty(r,t){function e(n,i=fi){let s,o=oe.getTransfer(i);if(n===Kn)return r.UNSIGNED_BYTE;if(n===Tc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Nd)return r.BYTE;if(n===Dd)return r.SHORT;if(n===$s)return r.UNSIGNED_SHORT;if(n===Ec)return r.INT;if(n===ki)return r.UNSIGNED_INT;if(n===Dn)return r.FLOAT;if(n===sr)return r.HALF_FLOAT;if(n===Ud)return r.ALPHA;if(n===Fd)return r.RGB;if(n===Tn)return r.RGBA;if(n===zd)return r.LUMINANCE;if(n===Od)return r.LUMINANCE_ALPHA;if(n===us)return r.DEPTH_COMPONENT;if(n===_s)return r.DEPTH_STENCIL;if(n===Rc)return r.RED;if(n===Cc)return r.RED_INTEGER;if(n===kd)return r.RG;if(n===Pc)return r.RG_INTEGER;if(n===Ic)return r.RGBA_INTEGER;if(n===Xr||n===Yr||n===Zr||n===$r)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===dl||n===ul||n===fl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pl||n===ml)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===xl||n===vl||n===_l||n===wl||n===Ml||n===bl||n===Sl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===Il||n===Ll)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Kr)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===Nl||n===Dl||n===Bl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Kr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var jl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wt=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new sn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends yi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=new Jl,p=e.getContextAttributes(),m=null,x=null,_=[],w=[],R=new gt,S=null,T=new qe;T.layers.enable(1),T.viewport=new de;let L=new qe;L.layers.enable(2),L.viewport=new de;let O=[T,L],v=new jl;v.layers.enable(1),v.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=_[q];return tt===void 0&&(tt=new qs,_[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=_[q];return tt===void 0&&(tt=new qs,_[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=_[q];return tt===void 0&&(tt=new qs,_[q]=tt),tt.getHandSpace()};function P(q){let tt=w.indexOf(q.inputSource);if(tt===-1)return;let dt=_[tt];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",F);for(let q=0;q<_.length;q++){let tt=w[q];tt!==null&&(w[q]=null,_[q].disconnect(tt))}b=null,B=null,y.reset(),t.setRenderTarget(m),f=null,u=null,d=null,i=null,x=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",D),i.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new jn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,dt=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?_s:us,dt=p.stencil?vs:ki);let Bt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new jn(u.textureWidth,u.textureHeight,{format:Tn,type:Kn,depthTexture:new fo(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function F(q){for(let tt=0;tt<q.removed.length;tt++){let dt=q.removed[tt],ct=w.indexOf(dt);ct>=0&&(w[ct]=null,_[ct].disconnect(dt))}for(let tt=0;tt<q.added.length;tt++){let dt=q.added[tt],ct=w.indexOf(dt);if(ct===-1){for(let Pt=0;Pt<_.length;Pt++)if(Pt>=w.length){w.push(dt),ct=Pt;break}else if(w[Pt]===null){w[Pt]=dt,ct=Pt;break}if(ct===-1)break}let Bt=_[ct];Bt&&Bt.connect(dt)}}let N=new I,$=new I;function k(q,tt,dt){N.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(dt.matrixWorld);let ct=N.distanceTo($),Bt=tt.projectionMatrix.elements,Pt=dt.projectionMatrix.elements,qt=Bt[14]/(Bt[10]-1),he=Bt[14]/(Bt[10]+1),$t=(Bt[9]+1)/Bt[5],U=(Bt[9]-1)/Bt[5],on=(Bt[8]-1)/Bt[0],Xt=(Pt[8]+1)/Pt[0],jt=qt*on,Ut=qt*Xt,fe=ct/(-on+Xt),Ot=fe*-on;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ot),q.translateZ(fe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Bt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let C=qt+fe,E=he+fe,G=jt-Ot,J=Ut+(ct-Ot),et=$t*he/E*C,j=U*he/E*C;q.projectionMatrix.makePerspective(G,J,et,j,C,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,dt=q.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(dt=y.depthFar)),v.near=L.near=T.near=tt,v.far=L.far=T.far=dt,(b!==v.near||B!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,B=v.far);let ct=q.parent,Bt=v.cameras;K(v,ct);for(let Pt=0;Pt<Bt.length;Pt++)K(Bt[Pt],ct);Bt.length===2?k(v,T,L):v.projectionMatrix.copy(T.projectionMatrix),nt(q,v,ct)};function nt(q,tt,dt){dt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let rt=null;function ot(q,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;dt.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Pt=0;Pt<dt.length;Pt++){let qt=dt[Pt],he=null;if(f!==null)he=f.getViewport(qt);else{let U=d.getViewSubImage(u,qt);he=U.viewport,Pt===0&&(t.setRenderTargetTextures(x,U.colorTexture,u.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(x))}let $t=O[Pt];$t===void 0&&($t=new qe,$t.layers.enable(Pt),$t.viewport=new de,O[Pt]=$t),$t.matrix.fromArray(qt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(qt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(he.x,he.y,he.width,he.height),Pt===0&&(v.matrix.copy($t.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push($t)}let Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let Pt=d.getDepthInformation(dt[0]);Pt&&Pt.isValid&&Pt.texture&&y.init(t,Pt,i.renderState)}}for(let dt=0;dt<_.length;dt++){let ct=w[dt],Bt=_[dt];ct!==null&&Bt!==void 0&&Bt.update(ct,tt,c||o)}rt&&rt(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let bt=new Zd;bt.setAnimationLoop(ot),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}},Ni=new mn,Py=new Qt;function Iy(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yd(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,w=x.envMapRotation;_&&(p.envMap.value=_,Ni.copy(w),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Ni)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ly(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let w=_.program;n.uniformBlockBinding(x,w)}function c(x,_){let w=i[x.id];w===void 0&&(g(x),w=h(x),i[x.id]=w,x.addEventListener("dispose",p));let R=_.program;n.updateUBOMapping(x,R);let S=t.render.frame;s[x.id]!==S&&(u(x),s[x.id]=S)}function h(x){let _=d();x.__bindingPointIndex=_;let w=r.createBuffer(),R=x.__size,S=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,R,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,w),w}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=i[x.id],w=x.uniforms,R=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,T=w.length;S<T;S++){let L=Array.isArray(w[S])?w[S]:[w[S]];for(let O=0,v=L.length;O<v;O++){let b=L[O];if(f(b,S,O,R)===!0){let B=b.__offset,P=Array.isArray(b.value)?b.value:[b.value],D=0;for(let F=0;F<P.length;F++){let N=P[F],$=y(N);typeof N=="number"||typeof N=="boolean"?(b.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,B+D,b.__data)):N.isMatrix3?(b.__data[0]=N.elements[0],b.__data[1]=N.elements[1],b.__data[2]=N.elements[2],b.__data[3]=0,b.__data[4]=N.elements[3],b.__data[5]=N.elements[4],b.__data[6]=N.elements[5],b.__data[7]=0,b.__data[8]=N.elements[6],b.__data[9]=N.elements[7],b.__data[10]=N.elements[8],b.__data[11]=0):(N.toArray(b.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,b.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,_,w,R){let S=x.value,T=_+"_"+w;if(R[T]===void 0)return typeof S=="number"||typeof S=="boolean"?R[T]=S:R[T]=S.clone(),!0;{let L=R[T];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return R[T]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(x){let _=x.uniforms,w=0,R=16;for(let T=0,L=_.length;T<L;T++){let O=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,b=O.length;v<b;v++){let B=O[v],P=Array.isArray(B.value)?B.value:[B.value];for(let D=0,F=P.length;D<F;D++){let N=P[D],$=y(N),k=w%R,K=k%$.boundary,nt=k+K;w+=K,nt!==0&&R-nt<$.storage&&(w+=R-nt),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=$.storage}}}let S=w%R;return S>0&&(w+=R-S),x.__size=w,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(let x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var po=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let f=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=mi,this.toneMappingExposure=1;let _=this,w=!1,R=0,S=0,T=null,L=-1,O=null,v=new de,b=new de,B=null,P=new Wt(0),D=0,F=e.width,N=e.height,$=1,k=null,K=null,nt=new de(0,0,F,N),rt=new de(0,0,F,N),ot=!1,bt=new Js,q=!1,tt=!1,dt=new Qt,ct=new Qt,Bt=new I,Pt=new de,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function $t(){return T===null?$:1}let U=n;function on(A,H){return e.getContext(A,H)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){let H="webgl2";if(U=on(H,A),U===null)throw on(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Xt,jt,Ut,fe,Ot,C,E,G,J,et,j,At,ht,yt,Jt,it,vt,Ft,zt,_t,Yt,Ht,ue,z;function pt(){Xt=new Z0(U),Xt.init(),Ht=new Ty(U,Xt),jt=new V0(U,Xt,t,Ht),Ut=new by(U),jt.reverseDepthBuffer&&Ut.buffers.depth.setReversed(!0),fe=new j0(U),Ot=new hy,C=new Ey(U,Xt,Ut,Ot,jt,Ht,fe),E=new W0(_),G=new Y0(_),J=new sp(U),ue=new k0(U,J),et=new $0(U,J,fe,ue),j=new Q0(U,et,J,fe),zt=new J0(U,jt,C),it=new G0(Ot),At=new cy(_,E,G,Xt,jt,ue,it),ht=new Iy(_,Ot),yt=new uy,Jt=new xy(Xt),Ft=new O0(_,E,G,Ut,j,u,l),vt=new wy(_,j,jt),z=new Ly(U,fe,jt,Ut),_t=new H0(U,Xt,fe),Yt=new K0(U,Xt,fe),fe.programs=At.programs,_.capabilities=jt,_.extensions=Xt,_.properties=Ot,_.renderLists=yt,_.shadowMap=vt,_.state=Ut,_.info=fe}pt();let Z=new Ql(_,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(F,N,!1))},this.getSize=function(A){return A.set(F,N)},this.setSize=function(A,H,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,N=H,e.width=Math.floor(A*$),e.height=Math.floor(H*$),W===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(F*$,N*$).floor()},this.setDrawingBufferSize=function(A,H,W){F=A,N=H,$=W,e.width=Math.floor(A*W),e.height=Math.floor(H*W),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(v)},this.getViewport=function(A){return A.copy(nt)},this.setViewport=function(A,H,W,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,H,W,X),Ut.viewport(v.copy(nt).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,H,W,X){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,H,W,X),Ut.scissor(b.copy(rt).multiplyScalar($).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){Ut.setScissorTest(ot=A)},this.setOpaqueSort=function(A){k=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(A=!0,H=!0,W=!0){let X=0;if(A){let V=!1;if(T!==null){let st=T.texture.format;V=st===Ic||st===Pc||st===Cc}if(V){let st=T.texture.type,ft=st===Kn||st===ki||st===$s||st===vs||st===Tc||st===Ac,Mt=Ft.getClearColor(),St=Ft.getClearAlpha(),Lt=Mt.r,Nt=Mt.g,Rt=Mt.b;ft?(f[0]=Lt,f[1]=Nt,f[2]=Rt,f[3]=St,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Lt,g[1]=Nt,g[2]=Rt,g[3]=St,U.clearBufferiv(U.COLOR,0,g))}else X|=U.COLOR_BUFFER_BIT}H&&(X|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),Jt.dispose(),Ot.dispose(),E.dispose(),G.dispose(),j.dispose(),ue.dispose(),z.dispose(),At.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",mh),Z.removeEventListener("sessionend",gh),Ai.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=fe.autoReset,H=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,V=vt.type;pt(),fe.autoReset=A,vt.enabled=H,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=V}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let H=A.target;H.removeEventListener("dispose",Kt),Re(H)}function Re(A){$e(A),Ot.remove(A)}function $e(A){let H=Ot.get(A).programs;H!==void 0&&(H.forEach(function(W){At.releaseProgram(W)}),A.isShaderMaterial&&At.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,W,X,V,st){H===null&&(H=qt);let ft=V.isMesh&&V.matrixWorld.determinant()<0,Mt=Gu(A,H,W,X,V);Ut.setMaterial(X,ft);let St=W.index,Lt=1;if(X.wireframe===!0){if(St=et.getWireframeAttribute(W),St===void 0)return;Lt=2}let Nt=W.drawRange,Rt=W.attributes.position,ce=Nt.start*Lt,pe=(Nt.start+Nt.count)*Lt;st!==null&&(ce=Math.max(ce,st.start*Lt),pe=Math.min(pe,(st.start+st.count)*Lt)),St!==null?(ce=Math.max(ce,0),pe=Math.min(pe,St.count)):Rt!=null&&(ce=Math.max(ce,0),pe=Math.min(pe,Rt.count));let _e=pe-ce;if(_e<0||_e===1/0)return;ue.setup(V,X,Mt,W,St);let an,se=_t;if(St!==null&&(an=J.get(St),se=Yt,se.setIndex(an)),V.isMesh)X.wireframe===!0?(Ut.setLineWidth(X.wireframeLinewidth*$t()),se.setMode(U.LINES)):se.setMode(U.TRIANGLES);else if(V.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Ut.setLineWidth(Ct*$t()),V.isLineSegments?se.setMode(U.LINES):V.isLineLoop?se.setMode(U.LINE_LOOP):se.setMode(U.LINE_STRIP)}else V.isPoints?se.setMode(U.POINTS):V.isSprite&&se.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)se.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ct=V._multiDrawStarts,Fe=V._multiDrawCounts,re=V._multiDrawCount,wn=St?J.get(St).bytesPerElement:1,Zi=Ot.get(X).currentProgram.getUniforms();for(let ln=0;ln<re;ln++)Zi.setValue(U,"_gl_DrawID",ln),se.render(Ct[ln]/wn,Fe[ln])}else if(V.isInstancedMesh)se.renderInstances(ce,_e,V.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fe=Math.min(W.instanceCount,Ct);se.renderInstances(ce,_e,Fe)}else se.render(ce,_e)};function ne(A,H,W){A.transparent===!0&&A.side===Qe&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,vr(A,H,W),A.side=gi,A.needsUpdate=!0,vr(A,H,W),A.side=Qe):vr(A,H,W)}this.compile=function(A,H,W=null){W===null&&(W=A),p=Jt.get(W),p.init(H),x.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==W&&A.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let X=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let st=V.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let Mt=st[ft];ne(Mt,W,V),X.add(Mt)}else ne(st,W,V),X.add(st)}),x.pop(),p=null,X},this.compileAsync=function(A,H,W=null){let X=this.compile(A,H,W);return new Promise(V=>{function st(){if(X.forEach(function(ft){Ot.get(ft).currentProgram.isReady()&&X.delete(ft)}),X.size===0){V(A);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Ke=null;function Hn(A){Ke&&Ke(A)}function mh(){Ai.stop()}function gh(){Ai.start()}let Ai=new Zd;Ai.setAnimationLoop(Hn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){Ke=A,Z.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},Z.addEventListener("sessionstart",mh),Z.addEventListener("sessionend",gh),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,H,T),p=Jt.get(A,x.length),p.init(H),x.push(p),ct.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),bt.setFromProjectionMatrix(ct),tt=this.localClippingEnabled,q=it.init(this.clippingPlanes,tt),y=yt.get(A,m.length),y.init(),m.push(y),Z.enabled===!0&&Z.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&da(st,H,-1/0,_.sortObjects)}da(A,H,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(k,K),he=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,he&&Ft.addToRenderList(y,A),this.info.render.frame++,q===!0&&it.beginShadows();let W=p.state.shadowsArray;vt.render(W,A,H),q===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=y.opaque,V=y.transmissive;if(p.setupLights(),H.isArrayCamera){let st=H.cameras;if(V.length>0)for(let ft=0,Mt=st.length;ft<Mt;ft++){let St=st[ft];xh(X,V,A,St)}he&&Ft.render(A);for(let ft=0,Mt=st.length;ft<Mt;ft++){let St=st[ft];yh(y,A,St,St.viewport)}}else V.length>0&&xh(X,V,A,H),he&&Ft.render(A),yh(y,A,H);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(_,A,H),ue.resetDefaultState(),L=-1,O=null,x.pop(),x.length>0?(p=x[x.length-1],q===!0&&it.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function da(A,H,W,X){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||bt.intersectsSprite(A)){X&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ct);let ft=j.update(A),Mt=A.material;Mt.visible&&y.push(A,ft,Mt,W,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||bt.intersectsObject(A))){let ft=j.update(A),Mt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Pt.copy(ft.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(ct)),Array.isArray(Mt)){let St=ft.groups;for(let Lt=0,Nt=St.length;Lt<Nt;Lt++){let Rt=St[Lt],ce=Mt[Rt.materialIndex];ce&&ce.visible&&y.push(A,ft,ce,W,Pt.z,Rt)}}else Mt.visible&&y.push(A,ft,Mt,W,Pt.z,null)}}let st=A.children;for(let ft=0,Mt=st.length;ft<Mt;ft++)da(st[ft],H,W,X)}function yh(A,H,W,X){let V=A.opaque,st=A.transmissive,ft=A.transparent;p.setupLightsView(W),q===!0&&it.setGlobalState(_.clippingPlanes,W),X&&Ut.viewport(v.copy(X)),V.length>0&&xr(V,H,W),st.length>0&&xr(st,H,W),ft.length>0&&xr(ft,H,W),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function xh(A,H,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new jn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?sr:Kn,minFilter:Oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let st=p.state.transmissionRenderTarget[X.id],ft=X.viewport||v;st.setSize(ft.z,ft.w);let Mt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(P),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),he&&Ft.render(W);let St=_.toneMapping;_.toneMapping=mi;let Lt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),q===!0&&it.setGlobalState(_.clippingPlanes,X),xr(A,W,X),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Rt=0,ce=H.length;Rt<ce;Rt++){let pe=H[Rt],_e=pe.object,an=pe.geometry,se=pe.material,Ct=pe.group;if(se.side===Qe&&_e.layers.test(X.layers)){let Fe=se.side;se.side=en,se.needsUpdate=!0,vh(_e,W,X,an,se,Ct),se.side=Fe,se.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}_.setRenderTarget(Mt),_.setClearColor(P,D),Lt!==void 0&&(X.viewport=Lt),_.toneMapping=St}function xr(A,H,W){let X=H.isScene===!0?H.overrideMaterial:null;for(let V=0,st=A.length;V<st;V++){let ft=A[V],Mt=ft.object,St=ft.geometry,Lt=X===null?ft.material:X,Nt=ft.group;Mt.layers.test(W.layers)&&vh(Mt,H,W,St,Lt,Nt)}}function vh(A,H,W,X,V,st){A.onBeforeRender(_,H,W,X,V,st),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(_,H,W,X,A,st),V.transparent===!0&&V.side===Qe&&V.forceSinglePass===!1?(V.side=en,V.needsUpdate=!0,_.renderBufferDirect(W,H,X,V,A,st),V.side=gi,V.needsUpdate=!0,_.renderBufferDirect(W,H,X,V,A,st),V.side=Qe):_.renderBufferDirect(W,H,X,V,A,st),A.onAfterRender(_,H,W,X,V,st)}function vr(A,H,W){H.isScene!==!0&&(H=qt);let X=Ot.get(A),V=p.state.lights,st=p.state.shadowsArray,ft=V.state.version,Mt=At.getParameters(A,V.state,st,H,W),St=At.getProgramCacheKey(Mt),Lt=X.programs;X.environment=A.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(A.isMeshStandardMaterial?G:E).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Lt===void 0&&(A.addEventListener("dispose",Kt),Lt=new Map,X.programs=Lt);let Nt=Lt.get(St);if(Nt!==void 0){if(X.currentProgram===Nt&&X.lightsStateVersion===ft)return wh(A,Mt),Nt}else Mt.uniforms=At.getUniforms(A),A.onBeforeCompile(Mt,_),Nt=At.acquireProgram(Mt,St),Lt.set(St,Nt),X.uniforms=Mt.uniforms;let Rt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=it.uniform),wh(A,Mt),X.needsLights=qu(A),X.lightsStateVersion=ft,X.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Nt,X.uniformsList=null,Nt}function _h(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=ps.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function wh(A,H){let W=Ot.get(A);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Gu(A,H,W,X,V){H.isScene!==!0&&(H=qt),C.resetTextureUnits();let st=H.fog,ft=X.isMeshStandardMaterial?H.environment:null,Mt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_i,St=(X.isMeshStandardMaterial?G:E).get(X.envMap||ft),Lt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,pe=!!W.morphAttributes.color,_e=mi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=_.toneMapping);let an=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=an!==void 0?an.length:0,Ct=Ot.get(X),Fe=p.state.lights;if(q===!0&&(tt===!0||A!==O)){let un=A===O&&X.id===L;it.setState(X,A,un)}let re=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Fe.state.version||Ct.outputColorSpace!==Mt||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==St||X.fog===!0&&Ct.fog!==st||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Lt||Ct.vertexTangents!==Nt||Ct.morphTargets!==Rt||Ct.morphNormals!==ce||Ct.morphColors!==pe||Ct.toneMapping!==_e||Ct.morphTargetsCount!==se)&&(re=!0):(re=!0,Ct.__version=X.version);let wn=Ct.currentProgram;re===!0&&(wn=vr(X,H,V));let Zi=!1,ln=!1,ua=!1,be=wn.getUniforms(),oi=Ct.uniforms;if(Ut.useProgram(wn.program)&&(Zi=!0,ln=!0,ua=!0),X.id!==L&&(L=X.id,ln=!0),Zi||O!==A){jt.reverseDepthBuffer?(dt.copy(A.projectionMatrix),Ff(dt),zf(dt),be.setValue(U,"projectionMatrix",dt)):be.setValue(U,"projectionMatrix",A.projectionMatrix),be.setValue(U,"viewMatrix",A.matrixWorldInverse);let un=be.map.cameraPosition;un!==void 0&&un.setValue(U,Bt.setFromMatrixPosition(A.matrixWorld)),jt.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,ln=!0,ua=!0)}if(V.isSkinnedMesh){be.setOptional(U,V,"bindMatrix"),be.setOptional(U,V,"bindMatrixInverse");let un=V.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),be.setValue(U,"boneTexture",un.boneTexture,C))}V.isBatchedMesh&&(be.setOptional(U,V,"batchingTexture"),be.setValue(U,"batchingTexture",V._matricesTexture,C),be.setOptional(U,V,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",V._indirectTexture,C),be.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",V._colorsTexture,C));let fa=W.morphAttributes;if((fa.position!==void 0||fa.normal!==void 0||fa.color!==void 0)&&zt.update(V,W,wn),(ln||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,be.setValue(U,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(oi.envMap.value=St,oi.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(oi.envMapIntensity.value=H.environmentIntensity),ln&&(be.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&Wu(oi,ua),st&&X.fog===!0&&ht.refreshFogUniforms(oi,st),ht.refreshMaterialUniforms(oi,X,$,N,p.state.transmissionRenderTarget[A.id]),ps.upload(U,_h(Ct),oi,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ps.upload(U,_h(Ct),oi,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(U,"center",V.center),be.setValue(U,"modelViewMatrix",V.modelViewMatrix),be.setValue(U,"normalMatrix",V.normalMatrix),be.setValue(U,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let un=X.uniformsGroups;for(let pa=0,Xu=un.length;pa<Xu;pa++){let Mh=un[pa];z.update(Mh,wn),z.bind(Mh,wn)}}return wn}function Wu(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function qu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,H,W){Ot.get(A.texture).__webglTexture=H,Ot.get(A.depthTexture).__webglTexture=W;let X=Ot.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let W=Ot.get(A);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,W=0){T=A,R=H,S=W;let X=!0,V=null,st=!1,ft=!1;if(A){let St=Ot.get(A);if(St.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(St.__hasExternalTextures)C.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Rt=A.depthTexture;if(St.__boundDepthTexture!==Rt){if(Rt!==null&&Ot.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ft=!0);let Nt=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Nt[H])?V=Nt[H][W]:V=Nt[H],st=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?V=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Nt)?V=Nt[W]:V=Nt,v.copy(A.viewport),b.copy(A.scissor),B=A.scissorTest}else v.copy(nt).multiplyScalar($).floor(),b.copy(rt).multiplyScalar($).floor(),B=ot;if(Ut.bindFramebuffer(U.FRAMEBUFFER,V)&&X&&Ut.drawBuffers(A,V),Ut.viewport(v),Ut.scissor(b),Ut.setScissorTest(B),st){let St=Ot.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,W)}else if(ft){let St=Ot.get(A.texture),Lt=H||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,W||0,Lt)}L=-1},this.readRenderTargetPixels=function(A,H,W,X,V,st,ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){Ut.bindFramebuffer(U.FRAMEBUFFER,Mt);try{let St=A.texture,Lt=St.format,Nt=St.type;if(!jt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-X&&W>=0&&W<=A.height-V&&U.readPixels(H,W,X,V,Ht.convert(Lt),Ht.convert(Nt),st)}finally{let St=T!==null?Ot.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(U.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(A,H,W,X,V,st,ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(Mt=Mt[ft]),Mt){let St=A.texture,Lt=St.format,Nt=St.type;if(!jt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-X&&W>=0&&W<=A.height-V){Ut.bindFramebuffer(U.FRAMEBUFFER,Mt);let Rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.bufferData(U.PIXEL_PACK_BUFFER,st.byteLength,U.STREAM_READ),U.readPixels(H,W,X,V,Ht.convert(Lt),Ht.convert(Nt),0);let ce=T!==null?Ot.get(T).__webglFramebuffer:null;Ut.bindFramebuffer(U.FRAMEBUFFER,ce);let pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Uf(U,pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,st),U.deleteBuffer(Rt),U.deleteSync(pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,W=0){A.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);let X=Math.pow(2,-W),V=Math.floor(A.image.width*X),st=Math.floor(A.image.height*X),ft=H!==null?H.x:0,Mt=H!==null?H.y:0;C.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,ft,Mt,V,st),Ut.unbindTexture()},this.copyTextureToTexture=function(A,H,W=null,X=null,V=0){A.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],H=arguments[2],V=arguments[3]||0,W=null);let st,ft,Mt,St,Lt,Nt;W!==null?(st=W.max.x-W.min.x,ft=W.max.y-W.min.y,Mt=W.min.x,St=W.min.y):(st=A.image.width,ft=A.image.height,Mt=0,St=0),X!==null?(Lt=X.x,Nt=X.y):(Lt=0,Nt=0);let Rt=Ht.convert(H.format),ce=Ht.convert(H.type);C.setTexture2D(H,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let pe=U.getParameter(U.UNPACK_ROW_LENGTH),_e=U.getParameter(U.UNPACK_IMAGE_HEIGHT),an=U.getParameter(U.UNPACK_SKIP_PIXELS),se=U.getParameter(U.UNPACK_SKIP_ROWS),Ct=U.getParameter(U.UNPACK_SKIP_IMAGES),Fe=A.isCompressedTexture?A.mipmaps[V]:A.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,St),A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,V,Lt,Nt,st,ft,Rt,ce,Fe.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,V,Lt,Nt,Fe.width,Fe.height,Rt,Fe.data):U.texSubImage2D(U.TEXTURE_2D,V,Lt,Nt,st,ft,Rt,ce,Fe),U.pixelStorei(U.UNPACK_ROW_LENGTH,pe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),U.pixelStorei(U.UNPACK_SKIP_PIXELS,an),U.pixelStorei(U.UNPACK_SKIP_ROWS,se),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct),V===0&&H.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),Ut.unbindTexture()},this.copyTextureToTexture3D=function(A,H,W=null,X=null,V=0){A.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,A=arguments[2],H=arguments[3],V=arguments[4]||0);let st,ft,Mt,St,Lt,Nt,Rt,ce,pe,_e=A.isCompressedTexture?A.mipmaps[V]:A.image;W!==null?(st=W.max.x-W.min.x,ft=W.max.y-W.min.y,Mt=W.max.z-W.min.z,St=W.min.x,Lt=W.min.y,Nt=W.min.z):(st=_e.width,ft=_e.height,Mt=_e.depth,St=0,Lt=0,Nt=0),X!==null?(Rt=X.x,ce=X.y,pe=X.z):(Rt=0,ce=0,pe=0);let an=Ht.convert(H.format),se=Ht.convert(H.type),Ct;if(H.isData3DTexture)C.setTexture3D(H,0),Ct=U.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)C.setTexture2DArray(H,0),Ct=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Fe=U.getParameter(U.UNPACK_ROW_LENGTH),re=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zi=U.getParameter(U.UNPACK_SKIP_ROWS),ln=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,St),U.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt),A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ct,V,Rt,ce,pe,st,ft,Mt,an,se,_e.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,V,Rt,ce,pe,st,ft,Mt,an,_e.data):U.texSubImage3D(Ct,V,Rt,ce,pe,st,ft,Mt,an,se,_e),U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ln),V===0&&H.generateMipmaps&&U.generateMipmap(Ct),Ut.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Ut.unbindTexture()},this.resetState=function(){R=0,S=0,T=null,Ut.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Lc?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===Do?"display-p3":"srgb"}};var mo=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},go=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tc=class extends sn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=tn,h=tn,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=class extends nn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new Qt,xd=new Qt,Hr=[],vd=new pn,Ny=new Qt,ks=new at,Hs=new xi,Ms=class extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ny)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),vd.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Hs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,cs),xd.multiplyMatrices(n,cs),ks.matrixWorld=xd,ks.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){let l=Hr[o];l.instanceId=s,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tc(new Float32Array(i*this.count),i,this.count,Rc,Dn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bs=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xo=new I,vo=new I,_d=new Qt,Vs=new Ks,Vr=new xi,Xa=new I,wd=new I,Qs=class extends Be{constructor(t=new ke,e=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)xo.fromBufferAttribute(e,i-1),vo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xo.distanceTo(vo);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=s,t.ray.intersectsSphere(Vr)===!1)return;_d.copy(i).invert(),Vs.copy(t.ray).applyMatrix4(_d);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),x=h.getX(y+1),_=Gr(this,t,Vs,l,m,x);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Gr(this,t,Vs,l,y,p);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=Gr(this,t,Vs,l,y,y+1);m&&e.push(m)}if(this.isLineLoop){let y=Gr(this,t,Vs,l,g-1,f);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Gr(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(xo.fromBufferAttribute(o,i),vo.fromBufferAttribute(o,s),e.distanceSqToSegment(xo,vo,Xa,wd)>n)return;Xa.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Xa);if(!(l<t.near||l>t.far))return{distance:l,point:wd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Md=new I,bd=new I,ec=class extends Qs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Md.fromBufferAttribute(e,i),bd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Md.distanceTo(bd);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _o=class extends sn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new gt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],s=[],o=[],a=new I,l=new Qt;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ze(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ze(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},tr=class extends gn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nc=class extends tr{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Wr=new I,Ya=new Dc,Za=new Dc,$a=new Dc,ic=class extends gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Wr.subVectors(i[0],i[1]).add(i[0]),c=Wr);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Wr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Ya.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),Za.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),$a.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Za.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),$a.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ya.calc(l),Za.calc(l),$a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Dy(r,t){let e=1-r;return e*e*t}function By(r,t){return 2*(1-r)*r*t}function Uy(r,t){return r*r*t}function Xs(r,t,e,n){return Dy(r,t)+By(r,e)+Uy(r,n)}function Fy(r,t){let e=1-r;return e*e*e*t}function zy(r,t){let e=1-r;return 3*e*e*r*t}function Oy(r,t){return 3*(1-r)*r*r*t}function ky(r,t){return r*r*r*t}function Ys(r,t,e,n,i){return Fy(r,t)+zy(r,e)+Oy(r,n)+ky(r,i)}var wo=class extends gn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ys(t,i.x,s.x,o.x,a.x),Ys(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends gn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ys(t,i.x,s.x,o.x,a.x),Ys(t,i.y,s.y,o.y,a.y),Ys(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends gn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends gn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends gn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xs(t,i.x,s.x,o.x),Xs(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends gn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xs(t,i.x,s.x,o.x),Xs(t,i.y,s.y,o.y),Xs(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Sd(a,l.x,c.x,h.x,d.x),Sd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},Ed=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:ic,CubicBezierCurve:wo,CubicBezierCurve3:sc,EllipseCurve:tr,LineCurve:Mo,LineCurve3:rc,QuadraticBezierCurve:bo,QuadraticBezierCurve3:er,SplineCurve:So}),oc=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ed[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ed[i.type]().fromJSON(i))}return this}},ac=class extends oc{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Mo(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new bo(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new wo(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new tr(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lc=class r extends ke{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ze(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,d=new I,u=new gt,f=new I,g=new I,y=new I,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let x=0;x<=e;x++){let _=n+x*h*i,w=Math.sin(_),R=Math.cos(_);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*w,d.y=t[S].y,d.z=t[S].x*R,o.push(d.x,d.y,d.z),u.x=x/e,u.y=S/(t.length-1),a.push(u.x,u.y);let T=l[3*S+0]*w,L=l[3*S+1],O=l[3*S+0]*R;c.push(T,L,O)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let w=_+x*t.length,R=w,S=w+t.length,T=w+t.length+1,L=w+1;s.push(R,S,L),s.push(T,L,S)}this.setIndex(s),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Hi=class r extends lc{constructor(t=1,e=1,n=4,i=8){let s=new ac;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}};var Ee=class r extends ke{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function x(){let w=new I,R=new I,S=0,T=(e-t)/n;for(let L=0;L<=s;L++){let O=[],v=L/s,b=v*(e-t)+t;for(let B=0;B<=i;B++){let P=B/i,D=P*l+a,F=Math.sin(D),N=Math.cos(D);R.x=b*F,R.y=-v*n+p,R.z=b*N,d.push(R.x,R.y,R.z),w.set(F,T,N).normalize(),u.push(w.x,w.y,w.z),f.push(P,1-v),O.push(g++)}y.push(O)}for(let L=0;L<i;L++)for(let O=0;O<s;O++){let v=y[O][L],b=y[O+1][L],B=y[O+1][L+1],P=y[O][L+1];t>0&&(h.push(v,b,P),S+=3),e>0&&(h.push(b,B,P),S+=3)}c.addGroup(m,S,0),m+=S}function _(w){let R=g,S=new gt,T=new I,L=0,O=w===!0?t:e,v=w===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,p*v,0),u.push(0,v,0),f.push(.5,.5),g++;let b=g;for(let B=0;B<=i;B++){let D=B/i*l+a,F=Math.cos(D),N=Math.sin(D);T.x=O*N,T.y=p*v,T.z=O*F,d.push(T.x,T.y,T.z),u.push(0,v,0),S.x=F*.5+.5,S.y=N*.5*v+.5,f.push(S.x,S.y),g++}for(let B=0;B<i;B++){let P=R+B,D=b+B;w===!0?h.push(D,D+1,P):h.push(D+1,D,P),L+=3}c.addGroup(m,L,w===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class r extends Ee{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cc=class r extends ke{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(s.slice(),3)),this.setAttribute("uv",new ae(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new I,w=new I,R=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],w),f(e[S+2],R),l(_,w,R,x)}function l(x,_,w,R){let S=R+1,T=[];for(let L=0;L<=S;L++){T[L]=[];let O=x.clone().lerp(w,L/S),v=_.clone().lerp(w,L/S),b=S-L;for(let B=0;B<=b;B++)B===0&&L===S?T[L][B]=O:T[L][B]=O.clone().lerp(v,B/b)}for(let L=0;L<S;L++)for(let O=0;O<2*(S-L)-1;O++){let v=Math.floor(O/2);O%2===0?(u(T[L][v+1]),u(T[L+1][v]),u(T[L][v])):(u(T[L][v+1]),u(T[L+1][v+1]),u(T[L+1][v]))}}function c(x){let _=new I;for(let w=0;w<s.length;w+=3)_.x=s[w+0],_.y=s[w+1],_.z=s[w+2],_.normalize().multiplyScalar(x),s[w+0]=_.x,s[w+1]=_.y,s[w+2]=_.z}function h(){let x=new I;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];let w=p(x)/2/Math.PI+.5,R=m(x)/Math.PI+.5;o.push(w,1-R)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let _=o[x+0],w=o[x+2],R=o[x+4],S=Math.max(_,w,R),T=Math.min(_,w,R);S>.9&&T<.1&&(_<.2&&(o[x+0]+=1),w<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function f(x,_){let w=x*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function g(){let x=new I,_=new I,w=new I,R=new I,S=new gt,T=new gt,L=new gt;for(let O=0,v=0;O<s.length;O+=9,v+=6){x.set(s[O+0],s[O+1],s[O+2]),_.set(s[O+3],s[O+4],s[O+5]),w.set(s[O+6],s[O+7],s[O+8]),S.set(o[v+0],o[v+1]),T.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),R.copy(x).add(_).add(w).divideScalar(3);let b=p(R);y(S,v+0,x,b),y(T,v+2,_,b),y(L,v+4,w,b)}}function y(x,_,w,R){R<0&&x.x===1&&(o[_]=x.x-1),w.x===0&&w.z===0&&(o[_]=R/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Eo=class r extends cc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var To=class r extends ke{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new I,g=new gt;for(let y=0;y<=i;y++){for(let p=0;p<=n;p++){let m=s+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<i;y++){let p=y*(n+1);for(let m=0;m<n;m++){let x=m+p,_=x,w=x+n+1,R=x+n+2,S=x+1;a.push(_,w,S),a.push(w,R,S)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var He=class r extends ke{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new I,u=new I,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let x=[],_=m/n,w=0;m===0&&o===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let R=0;R<=e;R++){let S=R/e;d.x=-t*Math.cos(i+S*s)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(i+S*s)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(S+w,1-_),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let _=h[m][x+1],w=h[m][x],R=h[m+1][x],S=h[m+1][x+1];(m!==0||o>0)&&f.push(_,w,S),(m!==n-1||l<Math.PI)&&f.push(w,R,S)}this.setIndex(f),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(y,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class r extends ke{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let y=g/i*s,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let y=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;o.push(y,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Tt=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vd,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Hy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Es=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends Es{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:s=t,a=2*e-n;break;case Rh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=t,l=2*n-e;break;case Rh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,x=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-f)*p+(1.5+f)*y+.5*g,w=f*p-f*y;for(let R=0;R!==a;++R)s[R]=m*o[h+R]+x*o[c+R]+_*o[l+R]+w*o[d+R];return s}},dc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},uc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Hy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ga,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ul;var Vi=class extends An{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Jr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends An{};fc.prototype.ValueTypeName="color";var pc=class extends An{};pc.prototype.ValueTypeName="number";var mc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)we.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ao=class extends An{InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends An{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Jr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends An{};gc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Vy=new yc,xc=class{constructor(t){this.manager=t!==void 0?t:Vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ro=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ka=new Qt,Td=new I,Ad=new I,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rd=new Qt,Gs=new I,ja=new I,vc=class extends Co{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gs),ja.copy(n.position),ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ja),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd)}},Rn=class extends nr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_c=class extends Co{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc="\\[\\]\\.:\\/",Gy=new RegExp("["+Bc+"]","g"),Uc="[^"+Bc+"]",Wy="[^"+Bc.replace("\\.","")+"]",qy=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Xy=/(WCOD+)?/.source.replace("WCOD",Wy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),$y=new RegExp("^"+qy+Xy+Yy+Zy+"$"),Ky=["material","materials","bones","map"],wc=class{constructor(t,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(t){let e=$y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ky.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=wc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ww=new Float32Array(1);var Cd=new Qt,Po=class{constructor(t,e,n=0,i=1/0){this.ray=new Ks(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(t,e=!0,n=[]){return Mc(t,this,n,e),n.sort(Pd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Mc(t[i],this,n,e);return n.sort(Pd),n}};function Pd(r,t){return r.distance-t.distance}function Mc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Mc(s[o],t,e,!0)}}var Io=class extends ec{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new ke;s.setIndex(new nn(n,1)),s.setAttribute("position",new ae(i,3)),super(s,new bs({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);var Mi=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new M);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new M);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],g=n[8],y=i[0],p=i[1],m=i[2],x=i[3],_=i[4],w=i[5],R=i[6],S=i[7],T=i[8];return s[0]=o*y+a*x+l*R,s[1]=o*p+a*_+l*S,s[2]=o*m+a*w+l*T,s[3]=c*y+h*x+d*R,s[4]=c*p+h*_+d*S,s[5]=c*m+h*w+d*T,s[6]=u*y+f*x+g*R,s[7]=u*p+f*_+g*S,s[8]=u*m+f*w+g*T,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new M);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3+4*0]=t.x,s[3+4*1]=t.y,s[3+4*2]=t.z;let l=3,c=l,h,d=4,u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let f=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="",e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=jy,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3+6*0]=1,i[3+6*1]=0,i[3+6*2]=0,i[4+6*0]=0,i[4+6*1]=1,i[4+6*2]=0,i[5+6*0]=0,i[5+6*1]=0,i[5+6*2]=1;let a=3,l=a,c,h=n,d;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let u=i[s+n*o]/i[s+n*s];c=h;do d=h-c,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(d=i[e+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,f=n*l,g=i*l,y=s*o,p=s*a,m=s*l,x=this.elements;return x[3*0+0]=1-(u+g),x[3*0+1]=h-m,x[3*0+2]=d+p,x[3*1+0]=h+m,x[3*1+1]=1-(c+g),x[3*1+2]=f-y,x[3*2+0]=d-p,x[3*2+1]=f+y,x[3*2+2]=1-(c+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},jy=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],M=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Mi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Jy,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=Qy;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Qd),Qd.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);var Jy=new M,Qy=new M,Qd=new M,dn=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new M,this.upperBound=new M,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,tu),c=tu),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=eu,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=eu,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(g<0||f>g)}},tu=new M,eu=[new M,new M,new M,new M,new M,new M,new M,new M],Ho=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Vo=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Te=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new M),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=tx,i=ex;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new M);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,d=c*i+l*n-o*s,u=c*s+o*i-a*n,f=-o*n-a*i-l*s;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let d=o*o,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,g,y,p;return f=i*l+s*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),y=Math.sin((1-e)*u)/g,p=Math.sin(e*u)/g):(y=1-e,p=e),n.x=y*i+p*l,n.y=y*s+p*c,n.z=y*o+p*h,n.w=y*a+p*d,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+o*h-a*c),i.y+=u*(o*d+a*l-s*h),i.z+=u*(a*d+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}},tx=new M,ex=new M,nx={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},xt=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};xt.idCounter=0;xt.types=nx;var ie=class r{constructor(t){t===void 0&&(t={}),this.position=new M,this.quaternion=new Te,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),n.vsub(t,i),e.conjugate(nu),nu.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new M),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new M),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},nu=new Te,Gc=class r extends xt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:xt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new M;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new M;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new M,o=new M;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new M,d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let y=h.dot(o);y>u&&(u=y,d=g)}let f=[];for(let g=0;g<n.faces[d].length;g++){let y=n.vertices[n.faces[d][g]],p=new M;p.copy(y),s.vmult(p,p),i.vadd(p,p),f.push(p)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new M,h=new M,d=new M,u=new M,f=new M,g=new M,y=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let m=0;m!==p.uniqueAxes.length;m++){n.vmult(p.uniqueAxes[m],c);let x=p.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<y&&(y=x,o.copy(c))}else{let m=a?a.length:p.faces.length;for(let x=0;x<m;x++){let _=a?a[x]:x;c.copy(p.faceNormals[_]),n.vmult(c,c);let w=p.testSepAxis(c,t,e,n,i,s);if(w===!1)return!1;w<y&&(y=w,o.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){s.vmult(t.uniqueAxes[m],h);let x=p.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<y&&(y=x,o.copy(h))}else{let m=l?l.length:t.faces.length;for(let x=0;x<m;x++){let _=l?l[x]:x;h.copy(t.faceNormals[_]),s.vmult(h,h);let w=p.testSepAxis(h,t,e,n,i,s);if(w===!1)return!1;w<y&&(y=w,o.copy(h))}}for(let m=0;m!==p.uniqueEdges.length;m++){n.vmult(p.uniqueEdges[m],u);for(let x=0;x!==t.uniqueEdges.length;x++)if(s.vmult(t.uniqueEdges[x],f),u.cross(f,g),!g.almostZero()){g.normalize();let _=p.testSepAxis(g,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(g))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,Fc),r.project(e,t,s,o,zc);let l=Fc[0],c=Fc[1],h=zc[0],d=zc[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let n=new M,i=new M;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new M,c=new M,h=new M,d=new M,u=new M,f=new M,g=new M,y=new M,p=this,m=[],x=i,_=m,w=-1,R=Number.MAX_VALUE;for(let v=0;v<p.faces.length;v++){l.copy(p.faceNormals[v]),n.vmult(l,l);let b=l.dot(t);b<R&&(R=b,w=v)}if(w<0)return;let S=p.faces[w];S.connectedFaces=[];for(let v=0;v<p.faces.length;v++)for(let b=0;b<p.faces[v].length;b++)S.indexOf(p.faces[v][b])!==-1&&v!==w&&S.connectedFaces.indexOf(v)===-1&&S.connectedFaces.push(v);let T=S.length;for(let v=0;v<T;v++){let b=p.vertices[S[v]],B=p.vertices[S[(v+1)%T]];b.vsub(B,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[w]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(b),n.vmult(f,f),e.vadd(f,f);let P=S.connectedFaces[v];g.copy(this.faceNormals[P]);let D=this.getPlaneConstantOfFace(P);y.copy(g),n.vmult(y,y);let F=D-y.dot(e);for(this.clipFaceAgainstPlane(x,_,y,F);x.length;)x.shift();for(;_.length;)x.push(_.shift())}g.copy(this.faceNormals[w]);let L=this.getPlaneConstantOfFace(w);y.copy(g),n.vmult(y,y);let O=L-y.dot(e);for(let v=0;v<x.length;v++){let b=y.dot(x[v])+O;if(b<=s&&(console.log(`clamped: depth=${b} to minDist=${s}`),b=s),b<=o){let B=x[v];if(b<=1e-6){let P={point:B,normal:y,depth:b};a.push(P)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let d=new M;d.copy(c),e.push(d)}else{let d=new M;l.lerp(c,s/(s-o),d),e.push(d)}else if(o<0){let d=new M;l.lerp(c,s/(s-o),d),e.push(d),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new M);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,d,u=new M;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new M);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new M;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new M;t.vsub(c,h);let d=l.dot(h),u=new M;o.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=sx,l=0,c=0,h=rx,d=t.vertices;h.setZero(),ie.vectorToLocalFrame(n,i,e,a),ie.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let g=d[f].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}s[0]=l,s[1]=c}},Fc=[],zc=[],ix=new M,sx=new M,rx=new M,In=class r extends xt{constructor(t){super({type:xt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=M,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Gc({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new M),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)wi.set(s[o][0],s[o][1],s[o][2]),e.vmult(wi,wi),t.vadd(wi,wi),n(wi.x,wi.y,wi.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;Un[0].set(s.x,s.y,s.z),Un[1].set(-s.x,s.y,s.z),Un[2].set(-s.x,-s.y,s.z),Un[3].set(-s.x,-s.y,-s.z),Un[4].set(s.x,-s.y,-s.z),Un[5].set(s.x,s.y,-s.z),Un[6].set(-s.x,s.y,-s.z),Un[7].set(s.x,-s.y,s.z);let o=Un[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Un[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},wi=new M,Un=[new M,new M,new M,new M,new M,new M,new M,new M],th={DYNAMIC:1,STATIC:2,KINEMATIC:4},eh={AWAKE:0,SLEEPY:1,SLEEPING:2},It=class r extends Vo{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new M,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new M,this.force=new M;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new Te,this.initQuaternion=new Te,this.previousQuaternion=new Te,this.interpolatedQuaternion=new Te,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new M,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new Mi,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new Mi,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new M(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new M(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new dn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new M),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new M),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new M,s=new Te;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=ox,o=ax,a=this.quaternion,l=this.aabb,c=lx;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=cx,i=hx;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new M),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=ux;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new M),this.type!==r.DYNAMIC)return;let n=fx,i=px;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new M),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=mx;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=gx;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new M),this.type!==r.DYNAMIC)return;let n=yx,i=xx;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=vx;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),In.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new M;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let g=d.elements,y=this.angularFactor,p=l.x*y.x,m=l.y*y.y,x=l.z*y.z;s.x+=t*(g[0]*p+g[1]*m+g[2]*x),s.y+=t*(g[3]*p+g[4]*m+g[5]*x),s.z+=t*(g[6]*p+g[7]*m+g[8]*x),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};It.idCounter=0;It.COLLIDE_EVENT_NAME="collide";It.DYNAMIC=th.DYNAMIC;It.STATIC=th.STATIC;It.KINEMATIC=th.KINEMATIC;It.AWAKE=eh.AWAKE;It.SLEEPY=eh.SLEEPY;It.SLEEPING=eh.SLEEPING;It.wakeupEvent={type:"wakeup"};It.sleepyEvent={type:"sleepy"};It.sleepEvent={type:"sleep"};var ox=new M,ax=new Te,lx=new dn,cx=new Mi,hx=new Mi,dx=new Mi,ux=new M,fx=new M,px=new M,mx=new M,gx=new M,yx=new M,xx=new M,vx=new M,Go=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&It.STATIC||t.sleepState===It.SLEEPING)&&(e.type&It.STATIC||e.sleepState===It.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=_x;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=wx,i=Mx,s=bx,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new M;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},_x=new M;new M;new Te;new M;var wx={keys:[]},Mx=[],bx=[];new M;var Mw=new M;new M;var Wc=class extends Go{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},ii=class{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},yu,xu,vu,_u,wu,Mu,bu,nh={CLOSEST:1,ANY:2,ALL:4};yu=xt.types.SPHERE;xu=xt.types.PLANE;vu=xt.types.BOX;_u=xt.types.CYLINDER;wu=xt.types.CONVEXPOLYHEDRON;Mu=xt.types.HEIGHTFIELD;bu=xt.types.TRIMESH;var yn=class r{get[yu](){return this._intersectSphere}get[xu](){return this._intersectPlane}get[vu](){return this._intersectBox}get[_u](){return this._intersectConvex}get[wu](){return this._intersectConvex}get[Mu](){return this._intersectHeightfield}get[bu](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new M),e===void 0&&(e=new M),this.from=t.clone(),this.to=e.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new ii,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new ii,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(iu),Oc.length=0,t.broadphase.aabbQuery(t,iu,Oc),this.intersectBodies(Oc),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;let i=Sx,s=Ex;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(Hx(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new M(0,0,1);e.vmult(c,c);let h=new M;o.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let g=new M,y=new M,p=new M;o.vsub(n,g);let m=-c.dot(g)/f;l.scale(m,y),o.vadd(y,p),this.reportIntersection(c,p,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=Tx;o.from.copy(this.from),o.to.copy(this.to),ie.pointToLocalFrame(n,e,o.from,o.from),ie.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=Ax,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new dn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let g=c;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,g,!1),ie.pointToWorldFrame(n,e,t.pillarOffset,Uo),this._intersectConvex(t.pillarConvex,e,Uo,i,s,su),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),ie.pointToWorldFrame(n,e,t.pillarOffset,Uo),this._intersectConvex(t.pillarConvex,e,Uo,i,s,su)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,f=Rx,g=Cx;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1);else{let y=(-h-Math.sqrt(u))/(2*c),p=(-h+Math.sqrt(u))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=Px,l=ru,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,g=this.from,y=this.to,p=g.distanceTo(y),m=c?c.length:h.length,x=this.result;for(let _=0;!x.shouldStop&&_<m;_++){let w=c?c[_]:_,R=h[w],S=u[w],T=e,L=n;l.copy(d[R[0]]),T.vmult(l,l),l.vadd(L,l),l.vsub(g,l),T.vmult(S,a);let O=f.dot(a);if(Math.abs(O)<this.precision)continue;let v=a.dot(l)/O;if(!(v<0)){f.scale(v,rn),rn.vadd(g,rn),Pn.copy(d[R[0]]),T.vmult(Pn,Pn),L.vadd(Pn,Pn);for(let b=1;!x.shouldStop&&b<R.length-1;b++){Fn.copy(d[R[b]]),zn.copy(d[R[b+1]]),T.vmult(Fn,Fn),T.vmult(zn,zn),L.vadd(Fn,Fn),L.vadd(zn,zn);let B=rn.distanceTo(g);!(r.pointInTriangle(rn,Pn,Fn,zn)||r.pointInTriangle(rn,Fn,Pn,zn))||B>p||this.reportIntersection(a,rn,s,i,w)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=Nx,l=Ox,c=kx,h=ru,d=Dx,u=Bx,f=Ux,g=zx,y=Fx,p=t.indices;t.vertices;let m=this.from,x=this.to,_=this.direction;c.position.copy(n),c.quaternion.copy(e),ie.vectorToLocalFrame(n,e,_,d),ie.pointToLocalFrame(n,e,m,u),ie.pointToLocalFrame(n,e,x,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let w=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,S=l.length;!this.result.shouldStop&&R!==S;R++){let T=l[R];t.getNormal(T,a),t.getVertex(p[T*3],Pn),Pn.vsub(u,h);let L=d.dot(a),O=a.dot(h)/L;if(O<0)continue;d.scale(O,rn),rn.vadd(u,rn),t.getVertex(p[T*3+1],Fn),t.getVertex(p[T*3+2],zn);let v=rn.distanceSquared(u);!(r.pointInTriangle(rn,Fn,Pn,zn)||r.pointInTriangle(rn,Pn,Fn,zn))||v>w||(ie.vectorToWorldFrame(e,a,y),ie.pointToWorldFrame(n,e,rn,g),this.reportIntersection(y,g,s,i,T))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,qi),n.vsub(e,or),t.vsub(e,kc);let s=qi.dot(qi),o=qi.dot(or),a=qi.dot(kc),l=or.dot(or),c=or.dot(kc),h,d;return(h=l*a-o*c)>=0&&(d=s*c-o*a)>=0&&h+d<s*l-o*o}};yn.CLOSEST=nh.CLOSEST;yn.ANY=nh.ANY;yn.ALL=nh.ALL;var iu=new dn,Oc=[],or=new M,kc=new M,Sx=new M,Ex=new Te,rn=new M,Pn=new M,Fn=new M,zn=new M;new M;new ii;var su={faceList:[0]},Uo=new M,Tx=new yn,Ax=[],Rx=new M,Cx=new M,Px=new M,Ix=new M,Lx=new M,ru=new M,Nx=new M,Dx=new M,Bx=new M,Ux=new M,Fx=new M,zx=new M;new dn;var Ox=[],kx=new ie,qi=new M,Fo=new M;function Hx(r,t,e){e.vsub(r,qi);let n=qi.dot(t);return t.scale(n,Fo),Fo.vadd(r,Fo),e.distanceTo(Fo)}var Wo=class r extends Go{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let g=a[f],y=g.position.x;t+=y,e+=y*y;let p=g.position.y;n+=p,i+=p*p;let m=g.position.z;s+=m,o+=m*m}let h=e-t*t*c,d=i-n*n*c,u=o-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},hr=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},qc=class r{constructor(t,e,n){n===void 0&&(n={}),n=hr.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};qc.idCounter=0;var qo=class{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},dr=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new qo,this.jacobianElementB=new qo,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,ou),a.scale(h,au),n.invInertiaWorldSolve.vmult(o,lu),i.invInertiaWorldSolve.vmult(l,cu),t.multiplyVectors(ou,lu)+e.multiplyVectors(au,cu)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,zo),c+=zo.dot(t.rotational),l.vmult(e.rotational,zo),c+=zo.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=Vx;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};dr.idCounter=0;var ou=new M,au=new M,lu=new M,cu=new M,zo=new M,Vx=new M,Xc=class extends dr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=Gx,c=Wx,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,f=s.angularVelocity;s.force,s.torque;let g=qx,y=this.jacobianElementA,p=this.jacobianElementB,m=this.ni;o.cross(m,l),a.cross(m,c),m.negate(y.spatial),l.negate(y.rotational),p.spatial.copy(m),p.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let x=m.dot(g),_=this.restitution+1,w=_*u.dot(m)-_*h.dot(m)+f.dot(c)-d.dot(l),R=this.computeGiMf();return-x*e-w*n-t*R}getImpactVelocityAlongNormal(){let t=Xx,e=Yx,n=Zx,i=$x,s=Kx;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},Gx=new M,Wx=new M,qx=new M,Xx=new M,Yx=new M,Zx=new M,$x=new M,Kx=new M;var bw=new M,Sw=new M;var Ew=new M,Tw=new M;new M;new M;var Aw=new M,Rw=new M;var Cw=new M,Pw=new M,Xo=class extends dr{constructor(t,e,n){super(t,e,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=jx,o=Jx,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},jx=new M,Jx=new M,bi=class r{constructor(t,e,n){n=hr.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};bi.idCounter=0;var On=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};On.idCounter=0;var Iw=new M,Lw=new M,Nw=new M,Dw=new M,Bw=new M,Uw=new M,Fw=new M,zw=new M,Ow=new M,kw=new M,Hw=new M,Yc=class{constructor(t){t===void 0&&(t={}),t=hr.defaults(t,{chassisConnectionPointLocal:new M,chassisConnectionPointWorld:new M,directionLocal:new M,directionWorld:new M,axleLocal:new M,axleWorld:new M,suspensionRestLength:1,suspensionMaxLength:2,radius:1,suspensionStiffness:100,dampingCompression:10,dampingRelaxation:10,frictionSlip:10.5,forwardAcceleration:1,sideAcceleration:1,steering:0,rotation:0,deltaRotation:0,rollInfluence:.01,maxSuspensionForce:Number.MAX_VALUE,isFrontWheel:!0,clippedInvContactDotSuspension:1,suspensionRelativeVelocity:0,suspensionForce:0,slipInfo:0,skidInfo:0,suspensionLength:0,maxSuspensionTravel:1,useCustomSlidingRotationalSpeed:!1,customSlidingRotationalSpeed:-.1}),this.maxSuspensionTravel=t.maxSuspensionTravel,this.customSlidingRotationalSpeed=t.customSlidingRotationalSpeed,this.useCustomSlidingRotationalSpeed=t.useCustomSlidingRotationalSpeed,this.sliding=!1,this.chassisConnectionPointLocal=t.chassisConnectionPointLocal.clone(),this.chassisConnectionPointWorld=t.chassisConnectionPointWorld.clone(),this.directionLocal=t.directionLocal.clone(),this.directionWorld=t.directionWorld.clone(),this.axleLocal=t.axleLocal.clone(),this.axleWorld=t.axleWorld.clone(),this.suspensionRestLength=t.suspensionRestLength,this.suspensionMaxLength=t.suspensionMaxLength,this.radius=t.radius,this.suspensionStiffness=t.suspensionStiffness,this.dampingCompression=t.dampingCompression,this.dampingRelaxation=t.dampingRelaxation,this.frictionSlip=t.frictionSlip,this.forwardAcceleration=t.forwardAcceleration,this.sideAcceleration=t.sideAcceleration,this.steering=0,this.rotation=0,this.deltaRotation=0,this.rollInfluence=t.rollInfluence,this.maxSuspensionForce=t.maxSuspensionForce,this.engineForce=0,this.brake=0,this.isFrontWheel=t.isFrontWheel,this.clippedInvContactDotSuspension=1,this.suspensionRelativeVelocity=0,this.suspensionForce=0,this.slipInfo=0,this.skidInfo=0,this.suspensionLength=0,this.sideImpulse=0,this.forwardImpulse=0,this.raycastResult=new ii,this.worldTransform=new ie,this.isInContact=!1}updateWheel(t){let e=this.raycastResult;if(this.isInContact){let n=e.hitNormalWorld.dot(e.directionWorld);e.hitPointWorld.vsub(t.position,du),t.getVelocityAtWorldPoint(du,hu);let i=e.hitNormalWorld.dot(hu);if(n>=-.1)this.suspensionRelativeVelocity=0,this.clippedInvContactDotSuspension=1/.1;else{let s=-1/n;this.suspensionRelativeVelocity=i*s,this.clippedInvContactDotSuspension=s}}else e.suspensionLength=this.suspensionRestLength,this.suspensionRelativeVelocity=0,e.directionWorld.scale(-1,e.hitNormalWorld),this.clippedInvContactDotSuspension=1}},hu=new M,du=new M,Yo=class{constructor(t){this.chassisBody=t.chassisBody,this.wheelInfos=[],this.sliding=!1,this.world=null,this.indexRightAxis=typeof t.indexRightAxis<"u"?t.indexRightAxis:2,this.indexForwardAxis=typeof t.indexForwardAxis<"u"?t.indexForwardAxis:0,this.indexUpAxis=typeof t.indexUpAxis<"u"?t.indexUpAxis:1,this.constraints=[],this.preStepCallback=()=>{},this.currentVehicleSpeedKmHour=0,this.numWheelsOnGround=0}addWheel(t){t===void 0&&(t={});let e=new Yc(t),n=this.wheelInfos.length;return this.wheelInfos.push(e),n}setSteeringValue(t,e){let n=this.wheelInfos[e];n.steering=t}applyEngineForce(t,e){this.wheelInfos[e].engineForce=t}setBrake(t,e){this.wheelInfos[e].brake=t}addToWorld(t){t.addBody(this.chassisBody);let e=this;this.preStepCallback=()=>{e.updateVehicle(t.dt)},t.addEventListener("preStep",this.preStepCallback),this.world=t}getVehicleAxisWorld(t,e){e.set(t===0?1:0,t===1?1:0,t===2?1:0),this.chassisBody.vectorToWorldFrame(e,e)}updateVehicle(t){let e=this.wheelInfos,n=e.length,i=this.chassisBody;for(let d=0;d<n;d++)this.updateWheelTransform(d);this.currentVehicleSpeedKmHour=3.6*i.velocity.length();let s=new M;this.getVehicleAxisWorld(this.indexForwardAxis,s),s.dot(i.velocity)<0&&(this.currentVehicleSpeedKmHour*=-1);for(let d=0;d<n;d++)this.castRay(e[d]);this.updateSuspension(t);let o=new M,a=new M;for(let d=0;d<n;d++){let u=e[d],f=u.suspensionForce;f>u.maxSuspensionForce&&(f=u.maxSuspensionForce),u.raycastResult.hitNormalWorld.scale(f*t,o),u.raycastResult.hitPointWorld.vsub(i.position,a),i.applyImpulse(o,a)}this.updateFriction(t);let l=new M,c=new M,h=new M;for(let d=0;d<n;d++){let u=e[d];i.getVelocityAtWorldPoint(u.chassisConnectionPointWorld,h);let f=1;switch(this.indexUpAxis){case 1:f=-1;break}if(u.isInContact){this.getVehicleAxisWorld(this.indexForwardAxis,c);let g=c.dot(u.raycastResult.hitNormalWorld);u.raycastResult.hitNormalWorld.scale(g,l),c.vsub(l,c);let y=c.dot(h);u.deltaRotation=f*y*t/u.radius}(u.sliding||!u.isInContact)&&u.engineForce!==0&&u.useCustomSlidingRotationalSpeed&&(u.deltaRotation=(u.engineForce>0?1:-1)*u.customSlidingRotationalSpeed*t),Math.abs(u.brake)>Math.abs(u.engineForce)&&(u.deltaRotation=0),u.rotation+=u.deltaRotation,u.deltaRotation*=.99}}updateSuspension(t){let n=this.chassisBody.mass,i=this.wheelInfos,s=i.length;for(let o=0;o<s;o++){let a=i[o];if(a.isInContact){let l,c=a.suspensionRestLength,h=a.suspensionLength,d=c-h;l=a.suspensionStiffness*d*a.clippedInvContactDotSuspension;let u=a.suspensionRelativeVelocity,f;u<0?f=a.dampingCompression:f=a.dampingRelaxation,l-=f*u,a.suspensionForce=l*n,a.suspensionForce<0&&(a.suspensionForce=0)}else a.suspensionForce=0}}removeFromWorld(t){this.constraints,t.removeBody(this.chassisBody),t.removeEventListener("preStep",this.preStepCallback),this.world=null}castRay(t){let e=nv,n=iv;this.updateWheelTransformWorld(t);let i=this.chassisBody,s=-1,o=t.suspensionRestLength+t.radius;t.directionWorld.scale(o,e);let a=t.chassisConnectionPointWorld;a.vadd(e,n);let l=t.raycastResult;l.reset();let c=i.collisionResponse;i.collisionResponse=!1,this.world.rayTest(a,n,l),i.collisionResponse=c;let h=l.body;if(t.raycastResult.groundObject=0,h){s=l.distance,t.raycastResult.hitNormalWorld=l.hitNormalWorld,t.isInContact=!0;let d=l.distance;t.suspensionLength=d-t.radius;let u=t.suspensionRestLength-t.maxSuspensionTravel,f=t.suspensionRestLength+t.maxSuspensionTravel;t.suspensionLength<u&&(t.suspensionLength=u),t.suspensionLength>f&&(t.suspensionLength=f,t.raycastResult.reset());let g=t.raycastResult.hitNormalWorld.dot(t.directionWorld),y=new M;i.getVelocityAtWorldPoint(t.raycastResult.hitPointWorld,y);let p=t.raycastResult.hitNormalWorld.dot(y);if(g>=-.1)t.suspensionRelativeVelocity=0,t.clippedInvContactDotSuspension=1/.1;else{let m=-1/g;t.suspensionRelativeVelocity=p*m,t.clippedInvContactDotSuspension=m}}else t.suspensionLength=t.suspensionRestLength+0*t.maxSuspensionTravel,t.suspensionRelativeVelocity=0,t.directionWorld.scale(-1,t.raycastResult.hitNormalWorld),t.clippedInvContactDotSuspension=1;return s}updateWheelTransformWorld(t){t.isInContact=!1;let e=this.chassisBody;e.pointToWorldFrame(t.chassisConnectionPointLocal,t.chassisConnectionPointWorld),e.vectorToWorldFrame(t.directionLocal,t.directionWorld),e.vectorToWorldFrame(t.axleLocal,t.axleWorld)}updateWheelTransform(t){let e=Qx,n=tv,i=ev,s=this.wheelInfos[t];this.updateWheelTransformWorld(s),s.directionLocal.scale(-1,e),n.copy(s.axleLocal),e.cross(n,i),i.normalize(),n.normalize();let o=s.steering,a=new Te;a.setFromAxisAngle(e,o);let l=new Te;l.setFromAxisAngle(n,s.rotation);let c=s.worldTransform.quaternion;this.chassisBody.quaternion.mult(a,c),c.mult(l,c),c.normalize();let h=s.worldTransform.position;h.copy(s.directionWorld),h.scale(s.suspensionLength,h),h.vadd(s.chassisConnectionPointWorld,h)}getWheelTransformWorld(t){return this.wheelInfos[t].worldTransform}updateFriction(t){let e=rv,n=this.wheelInfos,i=n.length,s=this.chassisBody,o=av,a=ov;this.numWheelsOnGround=0;for(let h=0;h<i;h++){let d=n[h];d.raycastResult.body&&this.numWheelsOnGround++,d.sideImpulse=0,d.forwardImpulse=0,o[h]||(o[h]=new M),a[h]||(a[h]=new M)}for(let h=0;h<i;h++){let d=n[h],u=d.raycastResult.body;if(u){let f=a[h];this.getWheelTransformWorld(h).vectorToWorldFrame(sv[this.indexRightAxis],f);let y=d.raycastResult.hitNormalWorld,p=f.dot(y);y.scale(p,e),f.vsub(e,f),f.normalize(),y.cross(f,o[h]),o[h].normalize(),d.sideImpulse=_v(s,d.raycastResult.hitPointWorld,u,d.raycastResult.hitPointWorld,f),d.sideImpulse*=lv}}let l=1,c=.5;this.sliding=!1;for(let h=0;h<i;h++){let d=n[h],u=d.raycastResult.body,f=0;if(d.slipInfo=1,u){let y=d.brake?d.brake:0;f=uv(s,u,d.raycastResult.hitPointWorld,o[h],y),f+=d.engineForce*t;let p=y/f;d.slipInfo*=p}if(d.forwardImpulse=0,d.skidInfo=1,u){d.skidInfo=1;let g=d.suspensionForce*t*d.frictionSlip,p=g*g;d.forwardImpulse=f;let m=d.forwardImpulse*c/d.forwardAcceleration,x=d.sideImpulse*l/d.sideAcceleration,_=m*m+x*x;if(d.sliding=!1,_>p){this.sliding=!0,d.sliding=!0;let w=g/Math.sqrt(_);d.skidInfo*=w}}}if(this.sliding)for(let h=0;h<i;h++){let d=n[h];d.sideImpulse!==0&&d.skidInfo<1&&(d.forwardImpulse*=d.skidInfo,d.sideImpulse*=d.skidInfo)}for(let h=0;h<i;h++){let d=n[h],u=new M;if(d.raycastResult.hitPointWorld.vsub(s.position,u),d.forwardImpulse!==0){let f=new M;o[h].scale(d.forwardImpulse,f),s.applyImpulse(f,u)}if(d.sideImpulse!==0){let f=d.raycastResult.body,g=new M;d.raycastResult.hitPointWorld.vsub(f.position,g);let y=new M;a[h].scale(d.sideImpulse,y),s.vectorToLocalFrame(u,u),u["xyz"[this.indexUpAxis]]*=d.rollInfluence,s.vectorToWorldFrame(u,u),s.applyImpulse(y,u),y.scale(-1,y),f.applyImpulse(y,g)}}}};new M;new M;new M;var Qx=new M,tv=new M,ev=new M;new yn;new M;var nv=new M,iv=new M,sv=[new M(1,0,0),new M(0,1,0),new M(0,0,1)],rv=new M,ov=[],av=[],lv=1,cv=new M,hv=new M,dv=new M;function uv(r,t,e,n,i){let s=0,o=e,a=cv,l=hv,c=dv;r.getVelocityAtWorldPoint(o,a),t.getVelocityAtWorldPoint(o,l),a.vsub(l,c);let h=n.dot(c),d=uu(r,e,n),u=uu(t,e,n),g=1/(d+u);return s=-h*g,i<s&&(s=i),s<-i&&(s=-i),s}var fv=new M,pv=new M,mv=new M,gv=new M;function uu(r,t,e){let n=fv,i=pv,s=mv,o=gv;return t.vsub(r.position,n),n.cross(e,i),r.invInertiaWorld.vmult(i,o),o.cross(n,s),r.invMass+e.dot(s)}var yv=new M,xv=new M,vv=new M;function _v(r,t,e,n,i){if(i.lengthSquared()>1.1)return 0;let o=yv,a=xv,l=vv;r.getVelocityAtWorldPoint(t,o),e.getVelocityAtWorldPoint(n,a),o.vsub(a,l);let c=i.dot(l),h=.2,d=1/(r.invMass+e.invMass);return-h*c*d}var Si=class extends xt{constructor(t){if(super({type:xt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new M);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var Vw=new M,Gw=new M;var Ww=new M,qw=new M,Xw=new M,Yw=new M,Zw=new M,$w=new M,Kw=new M;var jw=new M;var Jw=new M,Qw=new M,tM=new M,eM=new M,nM=new M,iM=new M,sM=new M,rM=new M,oM=new M;var aM=new M,lM=new dn;var cM=new M,hM=new dn,dM=new M,uM=new M,fM=new M,pM=new M,mM=new M,gM=new M,yM=new M,xM=new dn,vM=new M,_M=new ie,wM=new dn,Zc=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},$c=class extends Zc{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,d,u,f,g,y,p;if(a!==0)for(let w=0;w!==c;w++)l[w].updateSolveMassProperties();let m=Mv,x=bv,_=wv;m.length=a,x.length=a,_.length=a;for(let w=0;w!==a;w++){let R=o[w];_[w]=0,x[w]=R.computeB(h),m[w]=1/R.computeC()}if(a!==0){for(let S=0;S!==c;S++){let T=l[S],L=T.vlambda,O=T.wlambda;L.set(0,0,0),O.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let S=0;S!==a;S++){let T=o[S];d=x[S],u=m[S],p=_[S],y=T.computeGWlambda(),f=u*(d-y-T.eps*p),p+f<T.minForce?f=T.minForce-p:p+f>T.maxForce&&(f=T.maxForce-p),_[S]+=f,g+=f>0?f:-f,T.addToWlambda(f)}if(g*g<s)break}for(let S=0;S!==c;S++){let T=l[S],L=T.velocity,O=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),L.vadd(T.vlambda,L),T.wlambda.vmul(T.angularFactor,T.wlambda),O.vadd(T.wlambda,O)}let w=o.length,R=1/h;for(;w--;)o[w].multiplier=_[w]*R}return n}},wv=[],Mv=[],bv=[];var MM=It.STATIC;var Kc=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},jc=class extends Kc{constructor(){super(...arguments),this.type=M}constructObject(){return new M}},ge={sphereSphere:xt.types.SPHERE,spherePlane:xt.types.SPHERE|xt.types.PLANE,boxBox:xt.types.BOX|xt.types.BOX,sphereBox:xt.types.SPHERE|xt.types.BOX,planeBox:xt.types.PLANE|xt.types.BOX,convexConvex:xt.types.CONVEXPOLYHEDRON,sphereConvex:xt.types.SPHERE|xt.types.CONVEXPOLYHEDRON,planeConvex:xt.types.PLANE|xt.types.CONVEXPOLYHEDRON,boxConvex:xt.types.BOX|xt.types.CONVEXPOLYHEDRON,sphereHeightfield:xt.types.SPHERE|xt.types.HEIGHTFIELD,boxHeightfield:xt.types.BOX|xt.types.HEIGHTFIELD,convexHeightfield:xt.types.CONVEXPOLYHEDRON|xt.types.HEIGHTFIELD,sphereParticle:xt.types.PARTICLE|xt.types.SPHERE,planeParticle:xt.types.PLANE|xt.types.PARTICLE,boxParticle:xt.types.BOX|xt.types.PARTICLE,convexParticle:xt.types.PARTICLE|xt.types.CONVEXPOLYHEDRON,cylinderCylinder:xt.types.CYLINDER,sphereCylinder:xt.types.SPHERE|xt.types.CYLINDER,planeCylinder:xt.types.PLANE|xt.types.CYLINDER,boxCylinder:xt.types.BOX|xt.types.CYLINDER,convexCylinder:xt.types.CONVEXPOLYHEDRON|xt.types.CYLINDER,heightfieldCylinder:xt.types.HEIGHTFIELD|xt.types.CYLINDER,particleCylinder:xt.types.PARTICLE|xt.types.CYLINDER,sphereTrimesh:xt.types.SPHERE|xt.types.TRIMESH,planeTrimesh:xt.types.PLANE|xt.types.TRIMESH},Jc=class{get[ge.sphereSphere](){return this.sphereSphere}get[ge.spherePlane](){return this.spherePlane}get[ge.boxBox](){return this.boxBox}get[ge.sphereBox](){return this.sphereBox}get[ge.planeBox](){return this.planeBox}get[ge.convexConvex](){return this.convexConvex}get[ge.sphereConvex](){return this.sphereConvex}get[ge.planeConvex](){return this.planeConvex}get[ge.boxConvex](){return this.boxConvex}get[ge.sphereHeightfield](){return this.sphereHeightfield}get[ge.boxHeightfield](){return this.boxHeightfield}get[ge.convexHeightfield](){return this.convexHeightfield}get[ge.sphereParticle](){return this.sphereParticle}get[ge.planeParticle](){return this.planeParticle}get[ge.boxParticle](){return this.boxParticle}get[ge.convexParticle](){return this.convexParticle}get[ge.cylinderCylinder](){return this.convexConvex}get[ge.sphereCylinder](){return this.sphereConvex}get[ge.planeCylinder](){return this.planeConvex}get[ge.boxCylinder](){return this.boxConvex}get[ge.convexCylinder](){return this.convexConvex}get[ge.heightfieldCylinder](){return this.heightfieldCylinder}get[ge.particleCylinder](){return this.particleCylinder}get[ge.sphereTrimesh](){return this.sphereTrimesh}get[ge.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new jc,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Xc(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let g=this.frictionEquationPool,y=g.length?g.pop():new Xo(n,i,u*f),p=g.length?g.pop():new Xo(n,i,u*f);return y.bi=p.bi=n,y.bj=p.bj=i,y.minForce=p.minForce=-u*f,y.maxForce=p.maxForce=u*f,y.ri.copy(t.ri),y.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(y.t,p.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),p.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=p.enabled=t.enabled,e.push(y,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Wi.setZero(),As.setZero(),Rs.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Wi.vadd(e.ni,Wi),As.vadd(e.ri,As),Rs.vadd(e.rj,Rs)):(Wi.vsub(e.ni,Wi),As.vadd(e.rj,As),Rs.vadd(e.ri,Rs));let o=1/t;As.scale(o,n.ri),Rs.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Wi.normalize(),Wi.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=Tv,c=Av,h=Sv,d=Ev;for(let u=0,f=t.length;u!==f;u++){let g=t[u],y=e[u],p=null;g.material&&y.material&&(p=n.getContactMaterial(g.material,y.material)||null);let m=g.type&It.KINEMATIC&&y.type&It.STATIC||g.type&It.STATIC&&y.type&It.KINEMATIC||g.type&It.KINEMATIC&&y.type&It.KINEMATIC;for(let x=0;x<g.shapes.length;x++){g.quaternion.mult(g.shapeOrientations[x],l),g.quaternion.vmult(g.shapeOffsets[x],h),h.vadd(g.position,h);let _=g.shapes[x];for(let w=0;w<y.shapes.length;w++){y.quaternion.mult(y.shapeOrientations[w],c),y.quaternion.vmult(y.shapeOffsets[w],d),d.vadd(y.position,d);let R=y.shapes[w];if(!(_.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(d)>_.boundingSphereRadius+R.boundingSphereRadius)continue;let S=null;_.material&&R.material&&(S=n.getContactMaterial(_.material,R.material)||null),this.currentContactMaterial=S||p||n.defaultContactMaterial;let T=_.type|R.type,L=this[T];if(L){let O=!1;_.type<R.type?O=L.call(this,_,R,h,d,l,c,g,y,_,R,m):O=L.call(this,R,_,d,h,c,l,y,g,_,R,m),O&&m&&(n.shapeOverlapKeeper.set(_.id,R.id),n.bodyOverlapKeeper.set(g.id,y.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Oo),u.ni.scale(u.ni.dot(Oo),fu),Oo.vsub(fu,u.rj),-Oo.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,g=u.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(i,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}sphereBox(t,e,n,i,s,o,a,l,c,h,d){let u=this.v3pool,f=Qv;n.vsub(i,ko),e.getSideNormals(f,o);let g=t.radius,y=!1,p=e_,m=n_,x=i_,_=null,w=0,R=0,S=0,T=null;for(let N=0,$=f.length;N!==$&&y===!1;N++){let k=Kv;k.copy(f[N]);let K=k.length();k.normalize();let nt=ko.dot(k);if(nt<K+g&&nt>0){let rt=jv,ot=Jv;rt.copy(f[(N+1)%3]),ot.copy(f[(N+2)%3]);let bt=rt.length(),q=ot.length();rt.normalize(),ot.normalize();let tt=ko.dot(rt),dt=ko.dot(ot);if(tt<bt&&tt>-bt&&dt<q&&dt>-q){let ct=Math.abs(nt-K-g);if((T===null||ct<T)&&(T=ct,R=tt,S=dt,_=K,p.copy(k),m.copy(rt),x.copy(ot),w++,d))return!0}}}if(w){y=!0;let N=this.createContactEquation(a,l,t,e,c,h);p.scale(-g,N.ri),N.ni.copy(p),N.ni.negate(N.ni),p.scale(_,p),m.scale(R,m),p.vadd(m,p),x.scale(S,x),p.vadd(x,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let L=u.get(),O=t_;for(let N=0;N!==2&&!y;N++)for(let $=0;$!==2&&!y;$++)for(let k=0;k!==2&&!y;k++)if(L.set(0,0,0),N?L.vadd(f[0],L):L.vsub(f[0],L),$?L.vadd(f[1],L):L.vsub(f[1],L),k?L.vadd(f[2],L):L.vsub(f[2],L),i.vadd(L,O),O.vsub(n,O),O.lengthSquared()<g*g){if(d)return!0;y=!0;let K=this.createContactEquation(a,l,t,e,c,h);K.ri.copy(O),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(g,K.ri),K.rj.copy(L),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(i,K.rj),K.rj.vsub(l.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}u.release(L),L=null;let v=u.get(),b=u.get(),B=u.get(),P=u.get(),D=u.get(),F=f.length;for(let N=0;N!==F&&!y;N++)for(let $=0;$!==F&&!y;$++)if(N%3!==$%3){f[$].cross(f[N],v),v.normalize(),f[N].vadd(f[$],b),B.copy(n),B.vsub(b,B),B.vsub(i,B);let k=B.dot(v);v.scale(k,P);let K=0;for(;K===N%3||K===$%3;)K++;D.copy(n),D.vsub(P,D),D.vsub(b,D),D.vsub(i,D);let nt=Math.abs(k),rt=D.length();if(nt<f[K].length()&&rt<g){if(d)return!0;y=!0;let ot=this.createContactEquation(a,l,t,e,c,h);b.vadd(P,ot.rj),ot.rj.copy(ot.rj),D.negate(ot.ni),ot.ni.normalize(),ot.ri.copy(ot.rj),ot.ri.vadd(i,ot.ri),ot.ri.vsub(n,ot.ri),ot.ri.normalize(),ot.ri.scale(g,ot.ri),ot.ri.vadd(n,ot.ri),ot.ri.vsub(a.position,ot.ri),ot.rj.vadd(i,ot.rj),ot.rj.vsub(l.position,ot.rj),this.result.push(ot),this.createFrictionEquationsFromContact(ot,this.frictionResult)}}u.release(v,b,B,P,D)}planeBox(t,e,n,i,s,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}convexConvex(t,e,n,i,s,o,a,l,c,h,d,u,f){let g=x_;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,u,f)){let y=[],p=v_;t.clipAgainstHull(n,s,e,i,o,g,-100,100,y);let m=0;for(let x=0;x!==y.length;x++){if(d)return!0;let _=this.createContactEquation(a,l,t,e,c,h),w=_.ri,R=_.rj;g.negate(_.ni),y[x].normal.negate(p),p.scale(y[x].depth,p),y[x].point.vadd(p,w),R.copy(y[x].point),w.vsub(n,w),R.vsub(i,R),w.vadd(n,w),w.vsub(a.position,w),R.vadd(i,R),R.vsub(l.position,R),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,d){let u=this.v3pool;n.vsub(i,s_);let f=e.faceNormals,g=e.faces,y=e.vertices,p=t.radius,m=!1;for(let x=0;x!==y.length;x++){let _=y[x],w=l_;o.vmult(_,w),i.vadd(w,w);let R=a_;if(w.vsub(n,R),R.lengthSquared()<p*p){if(d)return!0;m=!0;let S=this.createContactEquation(a,l,t,e,c,h);S.ri.copy(R),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(p,S.ri),w.vsub(i,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(i,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let x=0,_=g.length;x!==_&&m===!1;x++){let w=f[x],R=g[x],S=c_;o.vmult(w,S);let T=h_;o.vmult(y[R[0]],T),T.vadd(i,T);let L=d_;S.scale(-p,L),n.vadd(L,L);let O=u_;L.vsub(T,O);let v=O.dot(S),b=f_;if(n.vsub(T,b),v<0&&b.dot(S)>0){let B=[];for(let P=0,D=R.length;P!==D;P++){let F=u.get();o.vmult(y[R[P]],F),i.vadd(F,F),B.push(F)}if($v(B,S,n)){if(d)return!0;m=!0;let P=this.createContactEquation(a,l,t,e,c,h);S.scale(-p,P.ri),S.negate(P.ni);let D=u.get();S.scale(-v,D);let F=u.get();S.scale(-p,F),n.vsub(i,P.rj),P.rj.vadd(F,P.rj),P.rj.vadd(D,P.rj),P.rj.vadd(i,P.rj),P.rj.vsub(l.position,P.rj),P.ri.vadd(n,P.ri),P.ri.vsub(a.position,P.ri),u.release(D),u.release(F),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult);for(let N=0,$=B.length;N!==$;N++)u.release(B[N]);return}else for(let P=0;P!==R.length;P++){let D=u.get(),F=u.get();o.vmult(y[R[(P+1)%R.length]],D),o.vmult(y[R[(P+2)%R.length]],F),i.vadd(D,D),i.vadd(F,F);let N=r_;F.vsub(D,N);let $=o_;N.unit($);let k=u.get(),K=u.get();n.vsub(D,K);let nt=K.dot($);$.scale(nt,k),k.vadd(D,k);let rt=u.get();if(k.vsub(n,rt),nt>0&&nt*nt<N.lengthSquared()&&rt.lengthSquared()<p*p){if(d)return!0;let ot=this.createContactEquation(a,l,t,e,c,h);k.vsub(i,ot.rj),k.vsub(n,ot.ni),ot.ni.normalize(),ot.ni.scale(p,ot.ri),ot.rj.vadd(i,ot.rj),ot.rj.vsub(l.position,ot.rj),ot.ri.vadd(n,ot.ri),ot.ri.vsub(a.position,ot.ri),this.result.push(ot),this.createFrictionEquationsFromContact(ot,this.frictionResult);for(let bt=0,q=B.length;bt!==q;bt++)u.release(B[bt]);u.release(D),u.release(F),u.release(k),u.release(rt),u.release(K);return}u.release(D),u.release(F),u.release(k),u.release(rt),u.release(K)}for(let P=0,D=B.length;P!==D;P++)u.release(B[P])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,d){let u=p_,f=m_;f.set(0,0,1),s.vmult(f,f);let g=0,y=g_;for(let p=0;p!==e.vertices.length;p++)if(u.copy(e.vertices[p]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,y),f.dot(y)<=0){if(d)return!0;let x=this.createContactEquation(a,l,t,e,c,h),_=y_;f.scale(f.dot(y),_),u.vsub(_,_),_.vsub(n,x.ri),x.ni.copy(f),u.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,d){let u=e.data,f=t.radius,g=e.elementSize,y=I_,p=P_;ie.pointToLocalFrame(i,o,n,p);let m=Math.floor((p.x-f)/g)-1,x=Math.ceil((p.x+f)/g)+1,_=Math.floor((p.y-f)/g)-1,w=Math.ceil((p.y+f)/g)+1;if(x<0||w<0||m>u.length||_>u[0].length)return;m<0&&(m=0),x<0&&(x=0),_<0&&(_=0),w<0&&(w=0),m>=u.length&&(m=u.length-1),x>=u.length&&(x=u.length-1),w>=u[0].length&&(w=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let R=[];e.getRectMinMax(m,_,x,w,R);let S=R[0],T=R[1];if(p.z-f>T||p.z+f<S)return;let L=this.result;for(let O=m;O<x;O++)for(let v=_;v<w;v++){let b=L.length,B=!1;if(e.getConvexTrianglePillar(O,v,!1),ie.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,d)),d&&B||(e.getConvexTrianglePillar(O,v,!0),ie.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,d)),d&&B))return!0;if(L.length-b>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,d){let u=e.data,f=e.elementSize,g=t.boundingSphereRadius,y=R_,p=C_,m=A_;ie.pointToLocalFrame(i,o,n,m);let x=Math.floor((m.x-g)/f)-1,_=Math.ceil((m.x+g)/f)+1,w=Math.floor((m.y-g)/f)-1,R=Math.ceil((m.y+g)/f)+1;if(_<0||R<0||x>u.length||w>u[0].length)return;x<0&&(x=0),_<0&&(_=0),w<0&&(w=0),R<0&&(R=0),x>=u.length&&(x=u.length-1),_>=u.length&&(_=u.length-1),R>=u[0].length&&(R=u[0].length-1),w>=u[0].length&&(w=u[0].length-1);let S=[];e.getRectMinMax(x,w,_,R,S);let T=S[0],L=S[1];if(!(m.z-g>L||m.z+g<T))for(let O=x;O<_;O++)for(let v=w;v<R;v++){let b=!1;if(e.getConvexTrianglePillar(O,v,!1),ie.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(b=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,d,p,null)),d&&b||(e.getConvexTrianglePillar(O,v,!0),ie.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(b=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,d,p,null)),d&&b))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,d){let u=b_;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,d){let u=__;u.set(0,0,1),a.quaternion.vmult(u,u);let f=w_;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(u),y.ni.negate(y.ni),y.ri.set(0,0,0);let p=M_;u.scale(u.dot(i),p),i.vsub(p,p),y.rj.copy(p),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexParticle(t,e,n,i,s,o,a,l,c,h,d){let u=-1,f=E_,g=T_,y=null,p=S_;if(p.copy(i),p.vsub(n,p),s.conjugate(pu),pu.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let m=0,x=t.faces.length;m!==x;m++){let _=[t.worldVertices[t.faces[m][0]]],w=t.worldFaceNormals[m];i.vsub(_[0],mu);let R=-w.dot(mu);if(y===null||Math.abs(R)<Math.abs(y)){if(d)return!0;y=R,u=m,f.copy(w)}}if(u!==-1){let m=this.createContactEquation(l,a,e,t,c,h);f.scale(y,g),g.vadd(i,g),g.vsub(n,g),m.rj.copy(g),f.negate(m.ni),m.ri.set(0,0,0);let x=m.ri,_=m.rj;x.vadd(i,x),x.vsub(l.position,x),_.vadd(n,_),_.vsub(a.position,_),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,d)}particleCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,d)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,d){let u=Bv,f=Uv,g=Fv,y=zv,p=Ov,m=kv,x=Wv,_=Dv,w=Lv,R=qv;ie.pointToLocalFrame(i,o,n,p);let S=t.radius;x.lowerBound.set(p.x-S,p.y-S,p.z-S),x.upperBound.set(p.x+S,p.y+S,p.z+S),e.getTrianglesInAABB(x,R);let T=Nv,L=t.radius*t.radius;for(let P=0;P<R.length;P++)for(let D=0;D<3;D++)if(e.getVertex(e.indices[R[P]*3+D],T),T.vsub(p,w),w.lengthSquared()<=L){if(_.copy(T),ie.pointToWorldFrame(i,o,_,T),T.vsub(n,w),d)return!0;let F=this.createContactEquation(a,l,t,e,c,h);F.ni.copy(w),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(T),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let P=0;P<R.length;P++)for(let D=0;D<3;D++){e.getVertex(e.indices[R[P]*3+D],u),e.getVertex(e.indices[R[P]*3+(D+1)%3],f),f.vsub(u,g),p.vsub(f,m);let F=m.dot(g);p.vsub(u,m);let N=m.dot(g);if(N>0&&F<0&&(p.vsub(u,m),y.copy(g),y.normalize(),N=m.dot(y),y.scale(N,m),m.vadd(u,m),m.distanceTo(p)<t.radius)){if(d)return!0;let k=this.createContactEquation(a,l,t,e,c,h);m.vsub(p,k.ni),k.ni.normalize(),k.ni.scale(t.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),ie.pointToWorldFrame(i,o,m,m),m.vsub(l.position,k.rj),ie.vectorToWorldFrame(o,k.ni,k.ni),ie.vectorToWorldFrame(o,k.ri,k.ri),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}}let O=Hv,v=Vv,b=Gv,B=Iv;for(let P=0,D=R.length;P!==D;P++){e.getTriangleVertices(R[P],O,v,b),e.getNormal(R[P],B),p.vsub(O,m);let F=m.dot(B);if(B.scale(F,m),p.vsub(m,m),F=m.distanceTo(p),yn.pointInTriangle(m,O,v,b)&&F<t.radius){if(d)return!0;let N=this.createContactEquation(a,l,t,e,c,h);m.vsub(p,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),ie.pointToWorldFrame(i,o,m,m),m.vsub(l.position,N.rj),ie.vectorToWorldFrame(o,N.ni,N.ni),ie.vectorToWorldFrame(o,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,d){let u=new M,f=Rv;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);let y=new M;y.copy(u),ie.pointToWorldFrame(i,o,y,u);let p=Cv;if(u.vsub(n,p),f.dot(p)<=0){if(d)return!0;let x=this.createContactEquation(a,l,t,e,c,h);x.ni.copy(f);let _=Pv;f.scale(p.dot(f),_),u.vsub(_,_),x.ri.copy(_),x.ri.vsub(a.position,x.ri),x.rj.copy(u),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}},Wi=new M,As=new M,Rs=new M,Sv=new M,Ev=new M,Tv=new Te,Av=new Te,Rv=new M,Cv=new M,Pv=new M,Iv=new M,Lv=new M;new M;var Nv=new M,Dv=new M,Bv=new M,Uv=new M,Fv=new M,zv=new M,Ov=new M,kv=new M,Hv=new M,Vv=new M,Gv=new M,Wv=new dn,qv=[],Oo=new M,fu=new M,Xv=new M,Yv=new M,Zv=new M;function $v(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=Xv;r[(s+1)%i].vsub(o,a);let l=Yv;a.cross(t,l);let c=Zv;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var ko=new M,Kv=new M,jv=new M,Jv=new M,Qv=[new M,new M,new M,new M,new M,new M],t_=new M,e_=new M,n_=new M,i_=new M,s_=new M,r_=new M,o_=new M,a_=new M,l_=new M,c_=new M,h_=new M,d_=new M,u_=new M,f_=new M;new M;new M;var p_=new M,m_=new M,g_=new M,y_=new M,x_=new M,v_=new M,__=new M,w_=new M,M_=new M,b_=new M,pu=new Te,S_=new M;new M;var E_=new M,mu=new M,T_=new M,A_=new M,R_=new M,C_=[0],P_=new M,I_=new M,Zo=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||gu(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||gu(e,h)}}};function gu(r,t){r.push((t&4294901760)>>16,t&65535)}var Hc=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,Qc=class{constructor(){this.data={keys:[]}}get(t,e){let n=Hc(t,e);return this.data[n]}set(t,e,n){let i=Hc(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Hc(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},$o=class extends Vo{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Wc,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new $c,this.constraints=[],this.narrowphase=new Jc(this),this.collisionMatrix=new Ho,this.collisionMatrixPrevious=new Ho,this.bodyOverlapKeeper=new Zo,this.shapeOverlapKeeper=new Zo,this.contactmaterials=[],this.contactMaterialTable=new Qc,this.defaultMaterial=new On("default"),this.defaultContactMaterial=new bi(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof ii?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.ALL,n.from=t,n.to=e,n.callback=i,Vc.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.ANY,n.from=t,n.to=e,n.result=i,Vc.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.CLOSEST,n.from=t,n.to=e,n.result=i,Vc.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof It&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Ne.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Ne.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Ne.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=U_,i=F_,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=It.DYNAMIC,u=-1/0,f=this.constraints,g=B_;l.length();let y=l.x,p=l.y,m=l.z,x=0;for(c&&(u=Ne.now()),x=0;x!==s;x++){let P=o[x];if(P.type===d){let D=P.force,F=P.mass;D.x+=F*y,D.y+=F*p,D.z+=F*m}}for(let P=0,D=this.subsystems.length;P!==D;P++)this.subsystems[P].update();c&&(u=Ne.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Ne.now()-u);let _=f.length;for(x=0;x!==_;x++){let P=f[x];if(!P.collideConnected)for(let D=n.length-1;D>=0;D-=1)(P.bodyA===n[D]&&P.bodyB===i[D]||P.bodyB===n[D]&&P.bodyA===i[D])&&(n.splice(D,1),i.splice(D,1))}this.collisionMatrixTick(),c&&(u=Ne.now());let w=D_,R=e.length;for(x=0;x!==R;x++)w.push(e[x]);e.length=0;let S=this.frictionEquations.length;for(x=0;x!==S;x++)g.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,w,this.frictionEquations,g),c&&(h.narrowphase=Ne.now()-u),c&&(u=Ne.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);let T=e.length;for(let P=0;P!==T;P++){let D=e[P],F=D.bi,N=D.bj,$=D.si,k=D.sj,K;if(F.material&&N.material?K=this.getContactMaterial(F.material,N.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,F.material&&N.material&&(F.material.friction>=0&&N.material.friction>=0&&F.material.friction*N.material.friction,F.material.restitution>=0&&N.material.restitution>=0&&(D.restitution=F.material.restitution*N.material.restitution)),a.addEquation(D),F.allowSleep&&F.type===It.DYNAMIC&&F.sleepState===It.SLEEPING&&N.sleepState===It.AWAKE&&N.type!==It.STATIC){let nt=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),rt=N.sleepSpeedLimit**2;nt>=rt*2&&(F.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===It.DYNAMIC&&N.sleepState===It.SLEEPING&&F.sleepState===It.AWAKE&&F.type!==It.STATIC){let nt=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),rt=F.sleepSpeedLimit**2;nt>=rt*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,N,!0),this.collisionMatrixPrevious.get(F,N)||(ar.body=N,ar.contact=D,F.dispatchEvent(ar),ar.body=F,N.dispatchEvent(ar)),this.bodyOverlapKeeper.set(F.id,N.id),this.shapeOverlapKeeper.set($.id,k.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ne.now()-u,u=Ne.now()),x=0;x!==s;x++){let P=o[x];P.wakeUpAfterNarrowphase&&(P.wakeUp(),P.wakeUpAfterNarrowphase=!1)}for(_=f.length,x=0;x!==_;x++){let P=f[x];P.update();for(let D=0,F=P.equations.length;D!==F;D++){let N=P.equations[D];a.addEquation(N)}}a.solve(t,this),c&&(h.solve=Ne.now()-u),a.removeAllEquations();let L=Math.pow;for(x=0;x!==s;x++){let P=o[x];if(P.type&d){let D=L(1-P.linearDamping,t),F=P.velocity;F.scale(D,F);let N=P.angularVelocity;if(N){let $=L(1-P.angularDamping,t);N.scale($,N)}}}this.dispatchEvent(N_),c&&(u=Ne.now());let v=this.stepnumber%(this.quatNormalizeSkip+1)===0,b=this.quatNormalizeFast;for(x=0;x!==s;x++)o[x].integrate(t,v,b);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ne.now()-u),this.stepnumber+=1,this.dispatchEvent(L_);let B=!0;if(this.allowSleep)for(B=!1,x=0;x!==s;x++){let P=o[x];P.sleepTick(this.time),P.sleepState!==It.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Qn,ti),t){for(let s=0,o=Qn.length;s<o;s+=2)lr.bodyA=this.getBodyById(Qn[s]),lr.bodyB=this.getBodyById(Qn[s+1]),this.dispatchEvent(lr);lr.bodyA=lr.bodyB=null}if(e){for(let s=0,o=ti.length;s<o;s+=2)cr.bodyA=this.getBodyById(ti[s]),cr.bodyB=this.getBodyById(ti[s+1]),this.dispatchEvent(cr);cr.bodyA=cr.bodyB=null}Qn.length=ti.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Qn,ti),n){for(let s=0,o=Qn.length;s<o;s+=2){let a=this.getShapeById(Qn[s]),l=this.getShapeById(Qn[s+1]);ei.shapeA=a,ei.shapeB=l,a&&(ei.bodyA=a.body),l&&(ei.bodyB=l.body),this.dispatchEvent(ei)}ei.bodyA=ei.bodyB=ei.shapeA=ei.shapeB=null}if(i){for(let s=0,o=ti.length;s<o;s+=2){let a=this.getShapeById(ti[s]),l=this.getShapeById(ti[s+1]);ni.shapeA=a,ni.shapeB=l,a&&(ni.bodyA=a.body),l&&(ni.bodyB=l.body),this.dispatchEvent(ni)}ni.bodyA=ni.bodyB=ni.shapeA=ni.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new dn;var Vc=new yn,Ne=globalThis.performance||{};if(!Ne.now){let r=Date.now();Ne.timing&&Ne.timing.navigationStart&&(r=Ne.timing.navigationStart),Ne.now=()=>Date.now()-r}new M;var L_={type:"postStep"},N_={type:"preStep"},ar={type:It.COLLIDE_EVENT_NAME,body:null,contact:null},D_=[],B_=[],U_=[],F_=[],Qn=[],ti=[],lr={type:"beginContact",bodyA:null,bodyB:null},cr={type:"endContact",bodyA:null,bodyB:null},ei={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ni={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var kt=(r,t,e)=>Math.min(e,Math.max(t,r)),ve=(r,t,e)=>r+(t-r)*e,Ae=(r,t,e,n)=>ve(r,t,1-Math.exp(-e*n));var xn=Math.PI*2;function ur(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Su=ur(20261125),te=(r=0,t=1)=>r+(t-r)*Su();var ih=r=>r[Math.floor(Su()*r.length)];function Ko(r,t,e=1){let n=document.createElement("canvas");n.width=n.height=r;let i=n.getContext("2d");t(i,r);let s=new _o(n);return s.colorSpace=Je,s.wrapS=s.wrapT=Zs,s.repeat.set(e,e),s.anisotropy=4,s}function jo(r,t,e,n,i,s){for(let o=0;o<e;o++){let a=s()*t,l=s()*t,c=.5+s()*3.5;r.globalAlpha=n*(.35+s()*.65),r.fillStyle=i[Math.floor(s()*i.length)],r.fillRect(a,l,c,c*(.5+s()))}r.globalAlpha=1}function z_(){let r=ur(7);return Ko(256,(t,e)=>{t.fillStyle="#6a4632",t.fillRect(0,0,e,e);for(let n=0;n<40;n++){let i=r()*e,s=r()*e,o=6+r()*34,a=t.createRadialGradient(i,s,0,i,s,o),l=["#7c5334","#4e3324","#8a5f3c","#3d2a20"][Math.floor(r()*4)];a.addColorStop(0,l),a.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,s,o,0,xn),t.fill()}for(let n=0;n<60;n++)t.globalAlpha=.05+r()*.12,t.fillStyle=r()>.5?"#3a2419":"#a5744a",t.fillRect(r()*e,r()*e,1+r()*2,8+r()*40);t.globalAlpha=1,jo(t,e,2200,.35,["#2e1f17","#b07c4e","#5a3c2a","#8a6040"],r)})}function O_(){let r=ur(19);return Ko(256,(t,e)=>{t.fillStyle="#c9a273",t.fillRect(0,0,e,e);for(let n=0;n<26;n++){let i=r()*e,s=r()*e,o=18+r()*50,a=t.createRadialGradient(i,s,0,i,s,o);a.addColorStop(0,r()>.5?"rgba(224,190,142,0.5)":"rgba(163,124,84,0.4)"),a.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,s,o,0,xn),t.fill()}for(let n=0;n<90;n++){t.globalAlpha=.05+r()*.07,t.strokeStyle=r()>.5?"#e8cf9f":"#a9825a",t.lineWidth=1+r()*1.5,t.beginPath();let i=r()*e;for(let s=0;s<=e;s+=8)t.lineTo(s,i+Math.sin(s*.06+r())*2.5);t.stroke()}t.globalAlpha=1,jo(t,e,3e3,.25,["#e2c493","#a87f54","#d3ae7c"],r)})}function k_(){let r=ur(31);return Ko(256,(t,e)=>{t.fillStyle="#8b8478",t.fillRect(0,0,e,e),jo(t,e,5200,.3,["#9a9387","#736c60","#a49c8f","#635d53"],r);for(let n=0;n<14;n++){t.globalAlpha=.25+r()*.3,t.strokeStyle="#4a463d",t.lineWidth=1+r()*2,t.beginPath();let i=r()*e,s=r()*e;t.moveTo(i,s);for(let o=0;o<4;o++)i+=(r()-.5)*40,s+=(r()-.5)*40,t.lineTo(i,s);t.stroke()}t.globalAlpha=1},1)}function H_(){let r=ur(53);return Ko(256,(t,e)=>{t.fillStyle="#8d8f92",t.fillRect(0,0,e,e),jo(t,e,3e3,.3,["#b6b9bc","#6c6e71","#9a9da1","#55585c"],r);for(let n=0;n<50;n++)t.globalAlpha=.15,t.strokeStyle="#d7dadd",t.lineWidth=1,t.beginPath(),t.moveTo(r()*e,r()*e),t.lineTo(r()*e,r()*e),t.stroke();t.globalAlpha=1})}function Eu(){let r=z_(),t=O_(),e=k_(),n=H_();return r.repeat.set(2,2),t.repeat.set(90,90),e.repeat.set(3,260),n.repeat.set(2,2),{rust:new Tt({map:r,color:11111026,roughness:.86,metalness:.42}),rustDark:new Tt({map:r,color:7164740,roughness:.9,metalness:.4}),paint:new Tt({map:r,color:8228730,roughness:.7,metalness:.5}),metal:new Tt({map:n,color:12172480,roughness:.42,metalness:.85}),metalDark:new Tt({color:4869458,roughness:.5,metalness:.8}),chrome:new Tt({color:14278114,roughness:.18,metalness:1}),rubber:new Tt({color:1776413,roughness:.95,metalness:.05}),glass:new Tt({color:10467003,roughness:.12,metalness:.2,transparent:!0,opacity:.34}),seat:new Tt({color:5980210,roughness:.95,metalness:0}),glove:new Tt({color:4143667,roughness:.95,metalness:0}),gloveLight:new Tt({color:7037011,roughness:.92,metalness:0}),skin:new Tt({color:11697240,roughness:.74,metalness:0}),skinDark:new Tt({color:9264191,roughness:.8,metalness:0}),nail:new Tt({color:14730416,roughness:.4,metalness:0}),sleeve:new Tt({color:7832428,roughness:.96,metalness:0}),cuff:new Tt({color:5200457,roughness:.95,metalness:0}),cloth:new Tt({color:7043690,roughness:.95,metalness:0}),trouser:new Tt({color:4015958,roughness:.97,metalness:0}),boot:new Tt({color:2762017,roughness:.86,metalness:.04}),belt:new Tt({color:4930090,roughness:.9,metalness:.02}),concrete:new Tt({color:10261898,roughness:.96,metalness:0}),concreteDark:new Tt({color:8090730,roughness:.97,metalness:0}),wall:new Tt({color:12759190,roughness:.94,metalness:0}),wallTrim:new Tt({color:9141091,roughness:.95,metalness:0}),roofTile:new Tt({color:9067076,roughness:.92,metalness:.05}),timber:new Tt({color:7162933,roughness:.95,metalness:0}),bulbGlow:new Oe({color:16773836}),sand:new Tt({map:t,color:14268813,roughness:1,metalness:0}),road:new Tt({map:e,color:13222838,roughness:.95,metalness:.05}),fuelCan:new Tt({color:11811370,roughness:.6,metalness:.4}),oilCan:new Tt({color:3092273,roughness:.6,metalness:.5}),coolantCan:new Tt({color:2780840,roughness:.6,metalness:.4}),waterBottle:new Tt({color:9425896,roughness:.2,metalness:.1,transparent:!0,opacity:.75}),food:new Tt({color:12614202,roughness:.9,metalness:0}),wood:new Tt({color:9071172,roughness:.95,metalness:0}),rock:new Tt({color:9270103,roughness:.98,metalness:.02,flatShading:!0}),cactus:new Tt({color:5204805,roughness:.9,metalness:0}),glassDark:new Tt({color:2765880,roughness:.25,metalness:.3}),seam:new Oe({color:16747068,transparent:!0,opacity:.9,blending:ms,depthWrite:!1}),orangeGlow:new Oe({color:16753210}),blueGlow:new Oe({color:7327999}),redLight:new Tt({color:9051930,emissive:6689036,emissiveIntensity:.6,roughness:.4}),glassLight:new Tt({color:15918784,emissive:3813144,emissiveIntensity:.4,roughness:.2,metalness:.4}),zombieSkin:new Tt({color:8819578,roughness:.92,metalness:0}),zombieSkinB:new Tt({color:8028011,roughness:.94,metalness:0}),zombieShirt:new Tt({color:4932664,roughness:.97,metalness:0}),zombieShirtB:new Tt({color:5786175,roughness:.97,metalness:0}),zombiePants:new Tt({color:3355182,roughness:.98,metalness:0}),ghost:new Oe({color:6086848,transparent:!0,opacity:.32,depthWrite:!1,side:Qe}),highlight:new Oe({color:16762726,transparent:!0,opacity:.22,depthWrite:!1,side:Qe})}}function Y(r,t,e,n,i=0,s=0,o=0){let a=new at(new Se(r,t,e),n);return a.position.set(i,s,o),a.castShadow=!0,a.receiveShadow=!0,a}function Dt(r,t,e,n,i,s=0,o=0,a=0){let l=new at(new Ee(r,t,e,n),i);return l.position.set(s,o,a),l.castShadow=!0,l.receiveShadow=!0,l}var Jo=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null,this.noiseBuffer=null,this.engine=null,this.weld=null,this.pour=null,this.wind=null,this.lastCrackle=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t){this.enabled=!1;return}let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.55,this.master.connect(e.destination);let n=e.sampleRate,i=e.createBuffer(1,n,e.sampleRate),s=i.getChannelData(0);for(let o=0;o<n;o++)s[o]=Math.random()*2-1;this.noiseBuffer=i,this.buildWind()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.enabled=!t,this.master&&(this.master.gain.value=t?0:.55)}noiseSource(){let t=this.ctx.createBufferSource();return t.buffer=this.noiseBuffer,t.loop=!0,t}buildWind(){let t=this.ctx,e=this.noiseSource(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.6;let i=t.createGain();i.gain.value=.035,e.connect(n).connect(i).connect(this.master),e.start(),this.wind={src:e,lp:n,g:i}}burst({dur:t=.12,freq:e=800,q:n=1,gain:i=.4,type:s="bandpass",sweepTo:o=null,attack:a=.005}){if(!this.ctx||!this.enabled)return;let l=this.ctx,c=l.currentTime,h=l.createBufferSource();h.buffer=this.noiseBuffer,h.playbackRate.value=.8+Math.random()*.6;let d=l.createBiquadFilter();d.type=s,d.frequency.value=e,d.Q.value=n,o&&d.frequency.exponentialRampToValueAtTime(Math.max(40,o),c+t);let u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(i,c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(d).connect(u).connect(this.master),h.start(c),h.stop(c+t+.02)}tone({freq:t=220,dur:e=.2,gain:n=.2,type:i="sine",slideTo:s=null,attack:o=.005}){if(!this.ctx||!this.enabled)return;let a=this.ctx,l=a.currentTime,c=a.createOscillator();c.type=i,c.frequency.value=t,s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s),l+e);let h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(n,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.02)}sfx(t,e=1){if(!(!this.ctx||!this.enabled))switch(t){case"clank":this.burst({dur:.22,freq:1700,q:3,gain:.5*e,sweepTo:500}),this.tone({freq:420,dur:.18,gain:.16*e,type:"triangle",slideTo:190});break;case"thud":this.burst({dur:.18,freq:200,q:.9,gain:.45*e,type:"lowpass"}),this.tone({freq:90,dur:.16,gain:.3*e,slideTo:45});break;case"pickup":this.burst({dur:.09,freq:900,q:1.4,gain:.22*e}),this.tone({freq:660,dur:.08,gain:.08*e,type:"triangle",slideTo:880});break;case"step":this.burst({dur:.11,freq:500+Math.random()*200,q:1.2,gain:.12*e,type:"lowpass"});break;case"ui":this.tone({freq:880,dur:.06,gain:.08*e,type:"square"});break;case"weldDone":this.burst({dur:.3,freq:2400,q:2,gain:.4*e,sweepTo:700}),this.tone({freq:330,dur:.25,gain:.18*e,type:"triangle",slideTo:660});break;case"spark":this.burst({dur:.06,freq:3200+Math.random()*2e3,q:4,gain:.16*e});break;case"unweld":this.burst({dur:.25,freq:1200,q:2.5,gain:.35*e,sweepTo:300}),this.tone({freq:220,dur:.2,gain:.12,type:"sawtooth",slideTo:110});break;case"pour":this.glug();break;case"slosh":this.burst({dur:.25,freq:420,q:1.5,gain:.16*e,type:"lowpass",sweepTo:700});break;case"error":this.tone({freq:180,dur:.18,gain:.16*e,type:"square",slideTo:120});break;case"start":this.burst({dur:.7,freq:160,q:.7,gain:.35,type:"lowpass"}),this.tone({freq:60,dur:.6,gain:.25,type:"sawtooth",slideTo:140});break;case"stall":this.tone({freq:140,dur:.5,gain:.2,type:"sawtooth",slideTo:40});break;case"growl":this.tone({freq:92,dur:.85,gain:.16*e,type:"sawtooth",slideTo:54,attack:.12}),this.burst({dur:.8,freq:260,q:1.1,gain:.14*e,type:"lowpass",sweepTo:150,attack:.15});break;case"bite":this.burst({dur:.13,freq:1100,q:1.6,gain:.4*e,sweepTo:300}),this.tone({freq:130,dur:.2,gain:.22*e,type:"sawtooth",slideTo:55});break;case"bark":this.tone({freq:300,dur:.1,gain:.3*e,type:"sawtooth",slideTo:190}),this.burst({dur:.12,freq:900,q:1.2,gain:.16*e,sweepTo:420}),setTimeout(()=>{this.tone({freq:340,dur:.09,gain:.24*e,type:"sawtooth",slideTo:210})},130);break;case"whine":this.tone({freq:620,dur:.34,gain:.1*e,type:"sine",slideTo:880,attack:.06});break;case"upgrade":[523,659,784].forEach((n,i)=>setTimeout(()=>this.tone({freq:n,dur:.12,gain:.1*e,type:"triangle"}),i*90));break;default:break}}glug(){let t=this.ctx.currentTime;for(let e=0;e<2;e++){let n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine";let s=t+e*.09;n.frequency.setValueAtTime(150+Math.random()*90,s),n.frequency.exponentialRampToValueAtTime(70,s+.12),i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(.14,s+.015),i.gain.exponentialRampToValueAtTime(1e-4,s+.14),n.connect(i).connect(this.master),n.start(s),n.stop(s+.16)}}startEngine(){if(!this.ctx||this.engine)return;let t=this.ctx,e=t.createGain();e.gain.value=0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=700,n.Q.value=2;let i=t.createOscillator();i.type="sawtooth",i.frequency.value=50;let s=t.createOscillator();s.type="square",s.frequency.value=25;let o=t.createGain();o.gain.value=.35;let a=this.noiseSource(),l=t.createGain();l.gain.value=.25;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=180,a.connect(c).connect(l).connect(n),i.connect(n),s.connect(o).connect(n),n.connect(e).connect(this.master),i.start(),s.start(),a.start(),this.engine={out:e,lp:n,o1:i,o2:s,rg:l,rumble:a}}setEngine(t,e,n){if(!this.engine)return;let i=this.ctx.currentTime,s=this.engine,o=n?.1+e*.16:0;s.out.gain.setTargetAtTime(o,i,.12);let a=42+t*118;s.o1.frequency.setTargetAtTime(a,i,.08),s.o2.frequency.setTargetAtTime(a*.5,i,.08),s.lp.frequency.setTargetAtTime(500+t*1900,i,.1),s.rg.gain.setTargetAtTime(.12+e*.3,i,.15)}stopEngineSound(){this.engine&&this.engine.out.gain.setTargetAtTime(0,this.ctx.currentTime,.2)}startWeld(){if(!this.ctx||this.weld)return;let t=this.ctx,e=this.noiseSource(),n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=2600,n.Q.value=1.1;let i=t.createGain();i.gain.value=1e-4,e.connect(n).connect(i).connect(this.master),e.start();let s=t.createOscillator();s.type="sawtooth",s.frequency.value=120;let o=t.createGain();o.gain.value=.02,s.connect(o).connect(this.master),s.start(),i.gain.linearRampToValueAtTime(.14,t.currentTime+.15),this.weld={src:e,bp:n,g:i,buzz:s,bg:o},this.lastCrackle=0}updateWeld(t,e){this.weld&&(this.lastCrackle-=t,this.lastCrackle<=0&&(this.lastCrackle=.03+Math.random()*.16,this.burst({dur:.05,freq:2400+Math.random()*3200,q:5,gain:.1+Math.random()*.12})),this.weld.bp.frequency.setTargetAtTime(2200+e*1800,this.ctx.currentTime,.05))}stopWeld(){if(!this.weld)return;let{g:t,buzz:e,bg:n,src:i}=this.weld,s=this.ctx.currentTime;t.gain.setTargetAtTime(1e-4,s,.05),n.gain.setTargetAtTime(1e-4,s,.05),setTimeout(()=>{try{i.stop(),e.stop()}catch{}},260),this.weld=null}startPour(){if(!this.ctx||this.pour)return;let t=this.noiseSource(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=900;let n=this.ctx.createGain();n.gain.value=1e-4,t.connect(e).connect(n).connect(this.master),t.start(),n.gain.linearRampToValueAtTime(.09,this.ctx.currentTime+.12),this.pour={src:t,g:n,lp:e,nextGlug:0}}updatePour(t){this.pour&&(this.pour.nextGlug-=t,this.pour.nextGlug<=0&&(this.pour.nextGlug=.22+Math.random()*.2,this.glug()))}stopPour(){if(!this.pour)return;let{g:t,src:e}=this.pour;t.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.06),setTimeout(()=>{try{e.stop()}catch{}},250),this.pour=null}setWind(t){this.wind&&(this.wind.g.gain.setTargetAtTime(.02+t*.05,this.ctx.currentTime,.5),this.wind.lp.frequency.setTargetAtTime(320+t*500,this.ctx.currentTime,.5))}};function V_(r){let t=new wt,e=new at(new Ee(.4,.4,.3,20),r.rubber);e.rotation.z=Math.PI/2,e.castShadow=!0,e.receiveShadow=!0,t.add(e);for(let s=0;s<14;s++){let o=s/14*xn,a=Y(.31,.07,.12,r.rubber,0,Math.cos(o)*.385,Math.sin(o)*.385);a.rotation.x=-o,t.add(a)}let n=new at(new Ee(.24,.24,.315,16),r.metalDark);n.rotation.z=Math.PI/2,n.castShadow=!0,t.add(n);for(let s=0;s<5;s++){let o=s/5*xn,a=Y(.33,.05,.2,r.metal,0,Math.cos(o)*.11,Math.sin(o)*.11);a.rotation.x=-o,t.add(a)}let i=Dt(.09,.09,.34,10,r.chrome,0,0,0);return i.rotation.z=Math.PI/2,t.add(i),t}function Tu(r,t){let e=new wt,n=t==="L"?-1:1,i=Y(.07,.66,1.06,r.paint,0,0,0);e.add(i),e.add(Y(.07,.06,1.06,r.paint,0,.34,0)),e.add(Y(.07,.5,.06,r.paint,0,.1,-.5)),e.add(Y(.07,.5,.06,r.paint,0,.1,.5));let s=Y(.02,.44,.9,r.glass,0,.1,0);e.add(s);let o=Y(.06,.05,.16,r.chrome,-n*.05,-.08,.16);return e.add(o),e.add(Y(.09,.05,.9,r.rustDark,0,-.31,0)),e}function G_(r){let t=new wt,e=Y(1.72,.07,1.3,r.paint,0,0,0);e.rotation.x=.02,t.add(e),t.add(Y(.5,.05,1.1,r.rustDark,0,.05,.02)),t.add(Y(1.6,.03,.06,r.rustDark,0,.05,-.62)),t.add(Y(1.6,.03,.06,r.rustDark,0,.05,.62));for(let n=0;n<4;n++)t.add(Y(.06,.03,.5,r.rustDark,-.42+n*.28,.06,.28));return t}function W_(r){let t=new wt;return t.add(Y(1.66,.07,.92,r.paint,0,0,0)),t.add(Y(1.5,.03,.06,r.rustDark,0,.05,-.4)),t.add(Y(.34,.04,.1,r.chrome,0,.05,.42)),t}function q_(r){let t=new wt,e=Y(.72,.46,.7,r.metalDark,0,0,0);t.add(e),t.add(Y(.5,.16,.6,r.metal,0,.3,0));for(let s=0;s<4;s++)t.add(Dt(.045,.045,.14,8,r.chrome,-.18+s*.12,.42,0));let n=Dt(.16,.16,.1,12,r.chrome,.05,.44,.16);t.add(n);for(let s=0;s<3;s++){let o=Dt(.035,.035,.55,8,r.metal,-.3,.1,-.3+s*.12);o.rotation.z=Math.PI/2,t.add(o)}let i=Dt(.09,.09,.06,10,r.metal,0,.02,-.38);return i.rotation.x=Math.PI/2,t.add(i),t.add(Y(.2,.12,.2,r.metalDark,.3,.2,.22)),t}function X_(r){let t=new wt;t.add(Y(.95,.48,.06,r.metalDark,0,0,0));for(let n=0;n<11;n++)t.add(Y(.8,.02,.09,r.metal,0,-.2+n*.04,0));t.add(Dt(.04,.04,.22,8,r.metal,.34,.28,0));let e=Dt(.06,.06,.06,8,r.chrome,.34,.4,0);return t.add(e),t.add(Y(.9,.04,.06,r.chrome,0,.25,.02)),t}function Y_(r){let t=new wt;return t.add(Y(.32,.22,.2,new Tt({color:2830134,roughness:.7}),0,0,0)),t.add(Y(.28,.02,.16,r.rustDark,0,.12,0)),t.add(Dt(.025,.025,.06,8,r.chrome,-.09,.16,.04)),t.add(Dt(.025,.025,.06,8,r.redLight,.09,.16,.04)),t.add(Y(.12,.06,.01,r.chrome,0,.01,.101)),t}function Z_(r){let t=new wt;t.add(Y(.56,.14,.52,r.seat,0,0,0));let e=Y(.56,.62,.12,r.seat,0,.36,.22);return e.rotation.x=-.14,t.add(e),t.add(Y(.5,.08,.1,r.seat,0,.62,.25)),t.add(Y(.3,.1,.3,r.metalDark,0,-.14,0)),t}function $_(r){let t=new wt,e=new at(new Jn(.19,.024,8,20),r.rubber);e.castShadow=!0,t.add(e);for(let i=0;i<3;i++){let s=i/3*xn+Math.PI/2,o=Y(.03,.03,.17,r.metal,Math.cos(s)*.09,Math.sin(s)*.09,0);o.rotation.z=s-Math.PI/2,t.add(o)}let n=Dt(.04,.04,.3,8,r.metalDark,0,0,.2);return n.rotation.x=Math.PI/2,t.add(n),t.add(Dt(.06,.06,.05,10,r.chrome,0,0,.02)),t}function Au(r){let t=new wt,e=Dt(.12,.13,.1,14,r.metalDark,0,0,0);e.rotation.x=Math.PI/2,t.add(e);let n=Dt(.1,.1,.03,14,r.glassLight,0,0,-.06);return n.rotation.x=Math.PI/2,t.add(n),t.add(Y(.24,.05,.04,r.metal,0,-.13,.02)),t}function sh(r,t,e){let n=new wt,i=Dt(.14,.14,.34,14,t,0,0,0);n.add(i),n.add(Dt(.145,.145,.03,14,r.metal,0,.17,0)),n.add(Dt(.145,.145,.03,14,r.metal,0,-.17,0)),n.add(Dt(.04,.04,.07,8,r.metal,.06,.2,0));let s=new at(new Jn(.1,.014,6,12,Math.PI),r.metal);return s.position.set(0,.19,0),s.rotation.y=Math.PI/2,n.add(s),n.userData.canLabel=e,n}function K_(r){let t=new wt;return t.add(Dt(.055,.06,.24,12,r.waterBottle,0,0,0)),t.add(Dt(.025,.025,.05,8,r.metal,0,.14,0)),t.add(Dt(.058,.058,.06,12,r.chrome,0,-.06,0)),t}function j_(r){let t=new wt;return t.add(Y(.14,.05,.2,r.food,0,0,0)),t.add(Y(.1,.02,.14,r.wood,0,.03,0)),t}function J_(r){let t=new wt;t.add(Y(.3,.05,.2,r.metal,0,0,0));let e=Y(.12,.14,.06,r.rustDark,.05,.08,.03);e.rotation.z=.5,t.add(e);let n=Y(.08,.18,.05,r.metalDark,-.1,.06,-.04);return n.rotation.x=.7,t.add(n),t}var vn={wheel:{label:"Wheel",mass:17,shape:"cyl",size:[.4,.15],mount:"wheel",build:V_,slot:"wheel"},doorL:{label:"Left Door",mass:20,shape:"box",size:[.06,.36,.55],mount:"doorL",build:r=>Tu(r,"L"),slot:"doorL"},doorR:{label:"Right Door",mass:20,shape:"box",size:[.06,.36,.55],mount:"doorR",build:r=>Tu(r,"R"),slot:"doorR"},hood:{label:"Hood",mass:16,shape:"box",size:[.88,.06,.66],mount:"hood",build:G_,slot:"hood"},trunk:{label:"Trunk Lid",mass:14,shape:"box",size:[.85,.06,.48],mount:"trunk",build:W_,slot:"trunk"},engine:{label:"Engine",mass:88,shape:"box",size:[.38,.3,.36],mount:"engine",build:q_,slot:"engine"},radiator:{label:"Radiator",mass:12,shape:"box",size:[.48,.25,.06],mount:"radiator",build:X_,slot:"radiator"},battery:{label:"Battery",mass:15,shape:"box",size:[.17,.13,.11],mount:"battery",build:Y_,slot:"battery"},seat:{label:"Seat",mass:12,shape:"box",size:[.29,.34,.3],mount:"seat",build:Z_,slot:"seat"},steering:{label:"Steering Wheel",mass:6,shape:"box",size:[.21,.21,.12],mount:"steering",build:$_,slot:"steering"},headlightL:{label:"Headlight",mass:4,shape:"box",size:[.13,.13,.08],mount:"headlightL",build:Au,slot:"headlightL"},headlightR:{label:"Headlight",mass:4,shape:"box",size:[.13,.13,.08],mount:"headlightR",build:Au,slot:"headlightR"},fuelCan:{label:"Fuel Can",mass:18,shape:"cyl",size:[.15,.19],mount:null,build:r=>sh(r,r.fuelCan,"fuel"),slot:null},oilCan:{label:"Oil Can",mass:12,shape:"cyl",size:[.15,.19],mount:null,build:r=>sh(r,r.oilCan,"oil"),slot:null},coolantCan:{label:"Coolant Can",mass:14,shape:"cyl",size:[.15,.19],mount:null,build:r=>sh(r,r.coolantCan,"coolant"),slot:null},water:{label:"Water Bottle",mass:1.4,shape:"cyl",size:[.07,.14],mount:null,build:K_,slot:null},food:{label:"Food Pack",mass:.5,shape:"box",size:[.08,.04,.11],mount:null,build:j_,slot:null},scrap:{label:"Scrap Metal",mass:8,shape:"box",size:[.16,.1,.12],mount:null,build:J_,slot:null}};function Qo(r,t){let n=vn[r].build(t);return n.userData.partType=r,n.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)}),n}var ye={back:-15.3,front:-6,z0:4.4,z1:13.6,height:3.1,doorZ:9,doorW:4.6,spawn:{x:-9.4,y:.45,z:9,yaw:-Math.PI/2,pitch:-.06}};function Ru({scene:r,mats:t,addBoxCollider:e,addItem:n}){let{back:i,front:s,z0:o,z1:a,height:l}=ye,c=.24,h=(i+s)/2,d=(o+a)/2,u=s-i,f=a-o,g=ye.doorW/2,y=ye.doorZ-g,p=ye.doorZ+g,m=new wt,x=new at(new Xe(u,f),t.concrete);x.rotation.x=-Math.PI/2,x.position.set(h,.022,d),x.receiveShadow=!0,m.add(x);let _=new at(new Xe(1.6,ye.doorW+1.4),t.concreteDark);_.rotation.x=-Math.PI/2,_.position.set(s+.78,.018,ye.doorZ),_.receiveShadow=!0,m.add(_);let w=(q,tt,dt,ct,Bt,Pt)=>{let qt=Y(q,tt,dt,t.wall,ct,Bt,Pt);return m.add(qt),e(q,tt,dt,ct,Bt,Pt),qt};w(c,l,f,i,l/2,d),w(u,l,c,h,l/2,a);let R=h+2.2,S=1.7,T=1.05,L=2.25,O=R-S/2-i,v=s-(R+S/2);w(O,l,c,i+O/2,l/2,o),w(v,l,c,s-v/2,l/2,o),w(S,T,c,R,T/2,o),w(S,l-L,c,R,(l+L)/2,o),e(u,l,c,h,l/2,o);let b=y-o;w(c,l,b,s,l/2,(o+y)/2),w(c,l,b,s,l/2,(p+a)/2);let B=(2.45+l)/2;w(c,l-2.45,ye.doorW,s,B,ye.doorZ),m.add(Y(.05,.5,f-.1,t.wallTrim,i+.16,.25,d)),m.add(Y(u-.1,.5,.05,t.wallTrim,h,.25,a-.16)),m.add(Y(u+.9,.24,f+.9,t.roofTile,h,l+.12,d));for(let q of[-1,1])m.add(Y(u+1,.14,.12,t.wallTrim,h,l+.28,d+q*(f/2+.44)));m.add(Dt(.09,.09,ye.doorW+.9,8,t.metalDark,s+.34,l-.02,ye.doorZ).rotateX(Math.PI/2));let P=Dt(.3,.3,ye.doorW-.1,14,t.metalDark,s+.05,2.62,ye.doorZ);P.rotation.x=Math.PI/2,m.add(P);for(let q=0;q<5;q++){let tt=q*1.15;m.add(Y(.1,.07,ye.doorW-.2,t.metal,s+.05+Math.cos(tt)*.31,2.62+Math.sin(tt)*.31,ye.doorZ))}for(let q of[-1,1])m.add(Y(.1,2.4,.1,t.metalDark,s-.12,1.25,ye.doorZ+q*g));let D=o,F=Y(S-.12,L-T,.04,t.glass,R,(T+L)/2,D);F.castShadow=!1,m.add(F),m.add(Y(S+.1,.08,.1,t.wallTrim,R,L+.04,o-.05)),m.add(Y(S+.1,.08,.1,t.wallTrim,R,T-.04,o-.05)),m.add(Y(.06,L-T,.09,t.wallTrim,R,(T+L)/2,o-.05));let N=Dt(.02,.2,.12,12,t.metalDark,h-.6,2.72,d);m.add(N);let $=new at(new He(.06,10,8),t.bulbGlow);$.position.set(h-.6,2.62,d),m.add($),m.add(Dt(.012,.012,.35,5,t.metalDark,h-.6,2.92,d));let k=new Rn(16766880,22,16,2);k.position.set(h-.6,2.5,d),r.add(k);let K=i+.62,nt=.95;m.add(Y(1,.1,5.6,t.timber,K,nt,8)),m.add(Y(1,.08,5.6,t.timber,K,.32,8));for(let q of[5.4,10.6])for(let tt of[-.42,.42])m.add(Y(.08,.9,.08,t.timber,K+tt,.45,q));e(1,nt,5.6,K,nt/2,8),m.add(Y(.06,1.1,4.4,t.wood,i+.16,1.95,8));for(let q=0;q<7;q++){let tt=6.2+q*.6;m.add(Y(.05,.34,.07,q%2?t.metal:t.metalDark,i+.2,2.1,tt))}let rt=1.58;m.add(Y(5.9,.08,.45,t.metal,-10.95,rt,a-.34)),m.add(Y(5.9,.06,.45,t.metal,-10.95,2.2,a-.34));for(let q of[-13.7,-10.95,-8.2])m.add(Y(.07,.66,.07,t.metalDark,q,rt-.33,a-.4));e(5.9,.08,.45,-10.95,rt,a-.34),m.add(Dt(.32,.32,.9,14,t.rustDark,-13.3,.45,12.5)),e(.66,.9,.66,-13.3,.45,12.5);for(let q=0;q<3;q++)m.add(Dt(.42,.42,.16,14,t.rubber,-7.35,.09+q*.17,5.2));m.add(Y(.5,.24,.3,t.rust,K,nt+.17,10.3));let ot=new Rn(16763274,8,10,2);ot.position.set(s+.3,2.3,ye.doorZ),r.add(ot),m.add(Y(.16,.1,.24,t.bulbGlow,s+.14,2.3,ye.doorZ)),m.add(Dt(.06,.07,1.1,8,t.timber,-5.5,.55,12.4)),m.add(Y(.26,.22,.4,t.rust,-5.5,1.2,12.4)),m.add(Dt(.09,.11,5.4,8,t.metalDark,5.4,2.7,4)),m.add(Y(.9,.12,.3,t.metalDark,5,5.3,4)),m.add(Y(.5,.16,.24,t.glassLight,4.9,5.15,4)),e(.3,5.4,.3,5.4,2.7,4),r.add(m);let bt=(q,tt,dt,ct=0)=>n(q,tt,ct+vn[q].size[1]+.04,dt);bt("wheel",-7.5,11.7),bt("wheel",-8.8,11.5),bt("wheel",-7.4,6.4),bt("wheel",-8.9,5.5),bt("engine",-11.7,12.3),bt("doorL",-10.2,12.7),bt("doorR",-12.5,12.6),bt("hood",-9.9,10.9),bt("trunk",-9.9,9.9),bt("seat",-12.4,10.6),bt("radiator",K,6.4,nt+.05),bt("battery",K,7.5,nt+.05),bt("steering",K,8.7,nt+.05),bt("headlightL",-12.2,a-.34,rt+.04),bt("headlightR",-11.4,a-.34,rt+.04),bt("fuelCan",-13.7,5.1),bt("oilCan",-13.1,5),bt("coolantCan",-12.5,5.05),bt("water",-14.3,4.95),bt("food",K,9.9,nt+.05),bt("scrap",-9.2,8.3),bt("scrap",-9.5,7.5)}var Pe=8,Me=7,Ue=3,Cs=.22;function Q_({scene:r,mats:t,addBoxCollider:e,addItem:n,x:i,z:s,rotY:o,index:a}){let l=new wt;l.position.set(i,0,s),l.rotation.y=o;let c=Math.cos(o),h=Math.sin(o),d=(B,P)=>({x:i+B*c+P*h,z:s-B*h+P*c}),u=(B,P,D,F,N,$)=>{let k=Y(B,P,D,t.wall,F,N,$);k.material=a%2?t.wall:t.concrete,l.add(k);let K=d(F,$);return e(B,P,D,K.x,N,K.z,o),k},f=new at(new Xe(Pe-.3,Me-.3),t.concreteDark);f.rotation.x=-Math.PI/2,f.position.y=.022,f.receiveShadow=!0,l.add(f),l.add(Y(Pe+1.2,.12,1.6,t.concrete,0,.06,Me/2+.7));let g=d(0,Me/2+.7);e(Pe+1.2,.2,1.6,g.x,.1,g.z,o),u(Pe,Ue,Cs,0,Ue/2,-Me/2),u(Cs,Ue,Me,-Pe/2,Ue/2,0),u(Cs,Ue,Me,Pe/2,Ue/2,0);let y=1.3,p=1.6,m=y-p/2+Pe/2,x=Pe/2-(y+p/2);u(m,Ue,Cs,-Pe/2+m/2,Ue/2,Me/2),u(x,Ue,Cs,Pe/2-x/2,Ue/2,Me/2),u(p,Ue-2.15,Cs,y,(Ue+2.15)/2,Me/2),l.add(Y(.1,2.15,.1,t.timber,y-p/2,1.07,Me/2+.02)),l.add(Y(.1,2.15,.1,t.timber,y+p/2,1.07,Me/2+.02));let _=Y(p*.92,2,.06,t.timber,y-p/2+.2,1,Me/2+.45);_.rotation.y=1.15,l.add(_);let w=(B,P,D,F)=>{let N=new wt;if(N.position.set(B,1.65,P),N.rotation.y=D,N.add(Y(1.3,.1,.08,t.timber,0,.6,0)),N.add(Y(1.3,.1,.08,t.timber,0,-.6,0)),N.add(Y(.1,1.3,.08,t.timber,-.6,0,0)),N.add(Y(.1,1.3,.08,t.timber,.6,0,0)),N.add(Y(1.1,1.1,.03,t.glassDark,0,0,0)),F)for(let $=0;$<3;$++){let k=Y(1.4,.16,.05,t.wood,0,-.35+$*.35,.05);k.rotation.z=($-1)*.12,N.add(k)}l.add(N)};w(-Pe/2+.06,-.6,Math.PI/2,!0),w(Pe/2-.06,.8,Math.PI/2,!1),w(-2.2,Me/2+.02,0,!1),l.add(Y(Pe+.8,.22,Me+.8,t.roofTile,0,Ue+.11,0)),l.add(Y(Pe+.9,.1,.1,t.wallTrim,0,Ue+.26,Me/2+.4)),l.add(Dt(.42,.42,1,12,t.metalDark,-2.4,Ue+.72,-1.4)),l.add(Y(Pe+.4,.14,1.4,t.roofTile,0,Ue-.5,-Me/2-.55));for(let B of[-1,1]){let P=d(y+B*1.5,Me/2+1.1);l.add(Y(.14,2.5,.14,t.timber,y+B*1.5,1.25,Me/2+1.1)),e(.2,2.5,.2,P.x,1.25,P.z,o)}l.add(Y(3.6,.16,1.5,t.roofTile,y,2.5,Me/2+.7)),l.add(Y(1.2,.14,2,t.wood,-Pe/2+1,.42,-1.6));for(let B of[-.45,.45])for(let P of[-.8,.8])l.add(Y(.1,.4,.1,t.timber,-Pe/2+1+B,.2,-1.6+P));l.add(Y(1.5,.08,.9,t.wood,.4,.76,-.9));for(let B of[-.6,.6])for(let P of[-.35,.35])l.add(Y(.08,.76,.08,t.timber,.4+B,.38,-.9+P));l.add(Y(1.1,1.7,.5,t.timber,Pe/2-.8,.85,-2.2));let R=new at(new Xe(2.4,1.8),t.seat);R.rotation.x=-Math.PI/2,R.position.set(.2,.03,.6),R.receiveShadow=!0,l.add(R),l.add(Dt(.02,.02,.7,6,t.metalDark,.4,Ue-.35,-.9));let S=new at(new He(.07,8,6),t.bulbGlow);S.position.set(.4,Ue-.72,-.9),l.add(S);let T=new at(new Xe(1.6,1.6),t.highlight);T.rotation.x=-Math.PI/2,T.position.set(.4,.04,-.6),l.add(T);let L=d(-Pe/2+1,-1.6);e(1.3,.9,2.1,L.x,.45,L.z,o);let O=d(.4,-.9);e(1.5,1,.9,O.x,.5,O.z,o);let v=d(Pe/2-.8,-2.2);e(1.1,1.7,.6,v.x,.85,v.z,o),r.add(l);let b=[["scrap",-2.6,.9],["scrap",2.4,2],["scrap",.2,2.4],[a%2?"water":"food",.9,-1.5],[a%3===0?"fuelCan":a%3===1?"oilCan":"coolantCan",-1.6,2.2]];a%2===0&&b.push(["wheel",2.9,-.4]),a%3===1&&b.push(["battery",-2.9,-2.4]),a%4===2&&b.push(["headlightL",1.9,-2.4]);for(let[B,P,D]of b){let F=vn[B],N=d(P,D),$=(F.shape==="cyl",F.size[1]+.03);n(B,N.x,$,N.z)}return{index:a,x:i,z:s,rotY:o,door:d(y,Me/2+1.2),inside:d(.4,-.4),spawns:[{x:d(-2.2,-.4).x,z:d(-2.2,-.4).z,yaw:o+Math.PI},{x:d(2,-2).x,z:d(2,-2).z,yaw:o+Math.PI}],outside:{x:d(2.2,Me/2+2.4).x,z:d(2.2,Me/2+2.4).z},z0:Math.min(s-6,s+6),z1:Math.max(s-6,s+6)}}var tw=[[-21,-120,1],[-22,-350,-1],[21,-520,1],[-20,-700,-1],[22,-880,1],[-21,-1050,-1],[20,-1230,1],[-22,-1420,-1],[21,-1620,1],[-20,-1900,-1],[22,-2200,1]];function Cu(r){let t=[];return tw.forEach(([e,n,i],s)=>{let o=i>0?-Math.PI/2:Math.PI/2;t.push(Q_({...r,x:e,z:n,rotY:o,index:s}))}),t}var fr=4.6,si=40,Ti=-2400;function ri(r,t,e,n,i,s=null){let o=vn[r],a=Qo(r,e);a.position.copy(t),s&&a.quaternion.copy(s),i.add(a);let[l,c,h]=o.shape==="cyl"?[o.size[0],o.size[1],o.size[0]]:o.size,d=new It({mass:o.mass,shape:new In(new M(l,c,h)),position:new M(t.x,t.y,t.z),linearDamping:.12,angularDamping:.35,material:e.physPart});s&&d.quaternion.set(s.x,s.y,s.z,s.w),d.collisionFilterGroup=4,d.allowSleep=!0,d.sleepSpeedLimit=.12,d.sleepTimeLimit=.7,n.addBody(d);let u={type:r,def:o,mesh:a,body:d,welded:!1,mount:null,home:t.clone(),contents:0};return a.userData.item=u,u}function ew(r,t,e,n,i,s){let o=new He(1,14,8,0,xn,0,Math.PI/2),a=new at(o,r.sand);return a.scale.set(n,i,s),a.position.set(t,0,e),a.receiveShadow=!0,a}function nw(r){let t=new wt,e=Dt(.19,.24,2.6,8,r.cactus,0,1.3,0);t.add(e);for(let n=0;n<2;n++){let i=n===0?-1:1,s=1.1+n*.5,o=Dt(.12,.13,.7,7,r.cactus,i*.32,s,0);o.rotation.z=i*Math.PI/2.2,t.add(o),t.add(Dt(.11,.12,.55,7,r.cactus,i*.55,s+.3,0))}return t}function iw(r){let t=new wt;t.add(Dt(.13,.16,7.2,7,r.wood,0,3.6,0)),t.add(Y(2.2,.12,.12,r.wood,0,6.6,0));for(let e=-1;e<=1;e+=2)t.add(Dt(.05,.05,.24,6,r.glassDark,e*.85,6.78,0));return t}var ta=class{constructor(t,e,n){this.scene=t,this.world=e,this.mats=n,this.items=[],this.colliders=[],this.build()}addStatic(t,e,n=null){let i=new It({mass:0,shape:t,position:new M(e.x,e.y,e.z)});return i.material=this.world.defaultMaterial,n&&i.quaternion.copy(n),this.world.addBody(i),this.colliders.push(i),i}addBoxCollider(t,e,n,i,s,o,a=0){let l=new Te;return l.setFromEuler(0,a,0),this.addStatic(new In(new M(t/2,e/2,n/2)),{x:i,y:s,z:o},l)}build(){let{scene:t,mats:e}=this;t.background=new Wt(13610626),t.fog=new mo(14203279,90,520);let n=(si+Ti)/2,i=new at(new Xe(4e3,5600),e.sand);i.rotation.x=-Math.PI/2,i.position.z=n,i.receiveShadow=!0,t.add(i),this.addStatic(new In(new M(2e3,.5,2800)),{x:0,y:-.5,z:n});let s=si-Ti,o=new at(new Xe(fr*2,s),e.road);o.rotation.x=-Math.PI/2,o.position.set(0,.012,(si+Ti)/2),o.receiveShadow=!0,t.add(o);let a=new Tt({color:12433062,roughness:.9});for(let p of[-1,1]){let m=new at(new Xe(.16,s),a);m.rotation.x=-Math.PI/2,m.position.set(p*(fr-.35),.02,(si+Ti)/2),t.add(m)}let l=new Tt({color:14207374,roughness:.85}),c=new Xe(.16,3.2),h=new Ms(c,l,Math.floor(s/11)),d=new Qt,u=new we().setFromEuler(new mn(-Math.PI/2,0,0));for(let p=0;p<h.count;p++)d.compose(new I(0,.02,si-p*11-4),u,new I(1,1,1)),h.setMatrixAt(p,d);h.instanceMatrix.needsUpdate=!0,t.add(h);for(let p=0;p<46;p++){let m=p%2?1:-1,x=te(16,60),_=te(2.2,9),w=te(14,50),R=m*(x+te(10,220)),S=te(Ti,si+60);t.add(ew(e,R,S,x,_,w))}let f=new Eo(1,0);for(let p=0;p<78;p++){let x=(Math.random()>.5?1:-1)*te(8,120),_=te(Ti,si),w=te(.4,2.1),R=new at(f,p%3?e.rock:e.rustDark);R.scale.set(w*te(.8,1.6),w*te(.5,1.1),w*te(.8,1.6)),R.position.set(x,w*.35,_),R.rotation.set(te(0,1),te(0,xn),te(0,1)),R.castShadow=!0,R.receiveShadow=!0,t.add(R),w>.7&&this.addBoxCollider(w*1.7,w*1.2,w*1.7,x,w*.4,_)}for(let p=0;p<52;p++){let x=(Math.random()>.5?1:-1)*te(11,150),_=te(Ti,si),w=nw(e),R=te(.75,1.35);w.scale.setScalar(R),w.position.set(x,0,_),w.rotation.y=te(0,xn),t.add(w),this.addBoxCollider(.5*R,2.6*R,.5*R,x,1.3*R,_)}let g=new bs({color:2827808,transparent:!0,opacity:.55}),y=null;for(let p=si;p>Ti;p-=46){let m=iw(e);m.position.set(fr+3.4,0,p),m.rotation.y=te(-.06,.06),t.add(m),this.addBoxCollider(.34,7.2,.34,fr+3.4,3.6,p);let x=new I(fr+3.4,6.6,p);if(y){let _=y.clone().lerp(x,.5);_.y-=1.1;let w=new er(y,_,x),R=new ke().setFromPoints(w.getPoints(10));t.add(new Qs(R,g))}y=x}this.buildStartArea(),this.buildPOIs(),this.buildRoadHouses()}buildRoadHouses(){this.houses=Cu({scene:this.scene,mats:this.mats,addBoxCollider:(t,e,n,i,s,o,a)=>this.addBoxCollider(t,e,n,i,s,o,a),addItem:(t,e,n,i)=>{this.items.push(ri(t,new I(e,n,i),this.mats,this.world,this.scene))}}),this.houseLight=new Rn(16761466,0,16,2),this.houseLight.position.set(0,2.2,0),this.scene.add(this.houseLight)}nearestHouse(t,e){let n=null,i=1/0;for(let s of this.houses){let o=Math.hypot(s.inside.x-t,s.inside.z-e);o<i&&(i=o,n=s)}return n?{house:n,dist:i}:null}buildStartArea(){Ru({scene:this.scene,mats:this.mats,addBoxCollider:(t,e,n,i,s,o)=>this.addBoxCollider(t,e,n,i,s,o),addItem:(t,e,n,i)=>{this.items.push(ri(t,new I(e,n,i),this.mats,this.world,this.scene))}}),this.house=ye}garage(t,e,n){let{scene:i,mats:s}=this,o=new wt;o.position.set(t,0,e),o.rotation.y=n;let a=7,l=6,c=3.4;o.add(Y(a,.12,l,s.rustDark,0,.06,0)),o.add(Y(a,c,.2,s.rust,0,c/2,-l/2)),o.add(Y(.2,c,l,s.rust,-a/2,c/2,0)),o.add(Y(.2,c,l,s.rust,a/2,c/2,0));let h=Y(a+.6,.16,l+.6,s.metalDark,0,c,0);h.rotation.z=.02,o.add(h),o.add(Y(.18,c,.18,s.rust,-a/2+.4,c/2,l/2)),o.add(Y(.18,c,.18,s.rust,a/2-.4,c/2,l/2)),o.add(Y(2.6,.12,.8,s.wood,-1.8,1,-2.2));for(let p of[-1,1])o.add(Y(.1,1,.1,s.metalDark,-1.8+p*1.2,.5,-2.2));o.add(Y(1.9,.1,.5,s.metal,2.1,1.7,-2.4)),o.add(Y(1.9,.1,.5,s.metal,2.1,1,-2.4)),o.add(Dt(.32,.32,.9,12,s.rustDark,2.4,.45,1.4)),i.add(o),this.addBoxCollider(a,.2,l,t,.1,e,n);let d=Math.cos(n),u=Math.sin(n),f=(p,m)=>({x:t+p*d+m*u,z:e-p*u+m*d}),g=f(0,-l/2);this.addBoxCollider(a,c,.3,g.x,c/2,g.z,n),g=f(-a/2,0),this.addBoxCollider(.3,c,l,g.x,c/2,g.z,n),g=f(a/2,0),this.addBoxCollider(.3,c,l,g.x,c/2,g.z,n),g=f(-1.8,-2.2),this.addBoxCollider(2.6,1.1,.8,g.x,.55,g.z,n),g=f(2.4,1.4),this.addBoxCollider(.7,.9,.7,g.x,.45,g.z,n);let y=[["wheel",-2.2,1.6],["wheel",1.4,2],["engine",.6,-1.4],["battery",-2.6,-1.9],["radiator",1.9,-1.8],["scrap",.2,.6],["oilCan",2.8,-1.4],["fuelCan",-2.9,1],["water",-2.2,-2]];for(let[p,m,x]of y){let _=vn[p],w=f(m,x),R=(_.shape==="cyl",_.size[1]+.03);this.items.push(ri(p,new I(w.x,R,w.z),s,this.world,i))}}gasStation(t,e,n){let{scene:i,mats:s}=this,o=new wt;o.position.set(t,0,e),o.rotation.y=n,o.add(Y(10,.4,7,s.metalDark,0,4.6,0)),o.add(Y(10.2,.18,7.2,s.rust,0,4.9,0));for(let u of[-1,1])for(let f of[-1,1])o.add(Dt(.16,.16,4.6,8,s.metal,u*4.2,2.3,f*2.8));for(let u of[-1,1])o.add(Y(.8,1.7,.55,s.rust,u*2.2,.85,0)),o.add(Y(.62,.36,.06,s.glassLight,u*2.2,1.35,.29)),o.add(Y(.08,.5,.08,s.metalDark,u*2.2+.55,1.1,.1));o.add(Y(5,3,4,s.rust,8.4,1.5,-1.5)),o.add(Y(2.2,2.2,.12,s.metalDark,7,1.1,.55)),o.add(Y(5.6,.2,4.6,s.metalDark,8.4,3.1,-1.5)),o.add(Dt(.16,.2,5.6,8,s.metal,-5.6,2.8,-3.4)),o.add(Y(2.4,1.1,.16,s.rust,-5.6,5.4,-3.4)),i.add(o);let a=Math.cos(n),l=Math.sin(n),c=(u,f)=>({x:t+u*a+f*l,z:e-u*l+f*a});for(let u of[-1,1])for(let f of[-1,1]){let g=c(u*4.2,f*2.8);this.addBoxCollider(.4,4.6,.4,g.x,2.3,g.z,n)}for(let u of[-1,1]){let f=c(u*2.2,0);this.addBoxCollider(.9,1.7,.7,f.x,.85,f.z,n)}let h=c(8.4,-1.5);this.addBoxCollider(5,3,4,h.x,1.5,h.z,n);let d=[["fuelCan",-3.6,1.2],["fuelCan",-3.9,1.9],["oilCan",.2,-1.6],["coolantCan",3.9,-1.8],["wheel",5.4,2.4],["battery",-1.2,2.6],["scrap",6,1],["water",7.6,1.2],["food",8.2,1.6],["trunk",4,3.2]];for(let[u,f,g]of d){let y=vn[u],p=c(f,g),m=(y.shape==="cyl",y.size[1]+.03);this.items.push(ri(u,new I(p.x,m,p.z),s,this.world,i))}}wreck(t,e,n,i){let{scene:s,mats:o}=this,a=new wt;a.position.set(t,0,e),a.rotation.y=n,a.add(Y(1.8,.7,4.2,o.rust,0,.55,0)),a.add(Y(1.6,.55,1.9,o.rustDark,0,1.1,.2));let l=Y(1.7,.1,1.3,o.rust,0,.95,-1.4);l.rotation.x=-.35,a.add(l);for(let d=0;d<3;d++)a.add(Y(1.86,.12,.5,o.rustDark,0,.3+d*.18,1.2));s.add(a),this.addBoxCollider(1.9,1.3,4.3,t,.65,e,n);let c=Math.cos(n),h=Math.sin(n);for(let[d,u,f]of i){let g=vn[d],y={x:t+u*c+f*h,z:e-u*h+f*c},p=(g.shape==="cyl",g.size[1]+.03);this.items.push(ri(d,new I(y.x,p,y.z),o,this.world,s))}}buildPOIs(){this.garage(-26,-180,.2),this.garage(30,-760,-2.9),this.garage(-34,-1480,.5),this.gasStation(24,-430,-.15),this.gasStation(-27,-1120,3),this.wreck(9.5,-260,.5,[["doorL",-2.2,0],["wheel",2.4,-1.2],["hood",-2.6,1.8],["fuelCan",2.2,2]]),this.wreck(-11,-610,-.8,[["engine",-2.4,.6],["scrap",2.2,-1.4],["radiator",2.6,1],["water",-2,-1.8]]),this.wreck(12,-980,1.1,[["trunk",-2.4,.4],["seat",2.4,.8],["oilCan",2,-1.6],["wheel",-2.2,1.8]]),this.wreck(-13,-1310,.3,[["steering",2.2,.6],["headlightL",-2.2,-1.2],["headlightR",-2.6,.8],["coolantCan",2.4,1.9]]),this.wreck(8,-1740,-.6,[["battery",-2.4,1],["wheel",2.6,1.2],["doorR",-2.4,-1.4],["food",2.2,-1.9]]),this.wreck(-9,-2080,.9,[["fuelCan",2.4,1.2],["fuelCan",-2.4,1.4],["scrap",2.2,-1.6],["water",-2,-1.2]]);for(let t=0;t<14;t++){let e=-80-t*150+te(-30,30),i=(Math.random()>.5?1:-1)*te(9,22),s=[ih(["scrap","scrap","wheel","water","fuelCan","oilCan","battery","radiator"])];Math.random()>.55&&s.push(ih(["scrap","water","food","hood","trunk","headlightL"]));let o=vn[s[0]];if(this.items.push(ri(s[0],new I(i,o.size[1]+.03,e),this.mats,this.world,this.scene)),s[1]){let a=vn[s[1]];this.items.push(ri(s[1],new I(i+.9,a.size[1]+.03,e+.7),this.mats,this.world,this.scene))}}}};var Iu=new I(0,1,0),Ps=new I,rh=new I,ea=new I,Pu=new I,sw=new I;function na(r,t,e,n){Ps.subVectors(e,t);let i=Ps.length();i<1e-4||(r.position.copy(t).addScaledVector(Ps,.5),rh.copy(t).add(Ps),r.quaternion.setFromUnitVectors(Iu,Ps.normalize()),r.scale.set(1,i/n,1))}function rw(r,t,e,n,i,s){let o=Math.min(r.distanceTo(t),e+n-.002),a=sw.subVectors(t,r);a.lengthSq()<1e-6&&a.set(0,0,-1),a.normalize();let l=kt((e*e+o*o-n*n)/(2*e*o),-1,1),c=Math.sqrt(1-l*l);return s.copy(r).addScaledVector(a,e*l).addScaledVector(i,e*c),s}var oh=class{constructor(t){this.count=80,this.mesh=new Ms(new Se(.012,.012,.05),new Oe({color:16760944,blending:ms,transparent:!0,depthWrite:!1}),this.count),this.mesh.instanceMatrix.setUsage(Wd),this.mesh.frustumCulled=!1,this.parts=[];for(let e=0;e<this.count;e++)this.parts.push({life:0,pos:new I,vel:new I,spin:te(0,xn)});this.cursor=0,this.m4=new Qt,this.q=new we,this.scale=new I,this.light=new Rn(16752720,0,9,2),t.add(this.light),t.add(this.mesh),this.flicker=0}emit(t,e=3,n=2.6,i=null){for(let s=0;s<e;s++){let o=this.parts[this.cursor];this.cursor=(this.cursor+1)%this.count,o.life=te(.18,.55),o.maxLife=o.life,o.pos.copy(t).add(new I(te(-.02,.02),te(-.02,.02),te(-.02,.02))),o.vel.set(te(-1,1),te(-.4,1.2),te(-1,1)).normalize().multiplyScalar(n*te(.4,1.2)),i&&o.vel.addScaledVector(i,n*.7)}this.flicker=1,this.light.position.copy(t)}update(t){this.flicker=Math.max(0,this.flicker-t*6),this.light.intensity=this.flicker*(2.6+Math.sin(performance.now()*.05)*1.6);let e=!1;for(let n=0;n<this.count;n++){let i=this.parts[n];if(i.life<=0){this.m4.makeScale(0,0,0),this.mesh.setMatrixAt(n,this.m4);continue}e=!0,i.life-=t,i.vel.y-=11*t,i.vel.multiplyScalar(1-1.6*t),i.pos.addScaledVector(i.vel,t),i.pos.y<.02&&(i.pos.y=.02,i.vel.y*=-.32,i.vel.x*=.6,i.vel.z*=.6),i.spin+=t*12;let s=kt(i.life/i.maxLife,0,1);this.q.setFromAxisAngle(Iu,i.spin),this.scale.set(s,s,s*(.5+s)),this.m4.compose(i.pos,this.q,this.scale),this.mesh.setMatrixAt(n,this.m4)}this.mesh.instanceMatrix.needsUpdate=!0,e&&(this.mesh.visible=!0)}},ia=class{constructor({camera:t,scene:e,world:n,mats:i,audio:s}){this.camera=t,this.scene=e,this.world=n,this.mats=i,this.audio=s,this.body=new It({mass:78,shape:new Si(.34),position:new M(ye.spawn.x,ye.spawn.y,ye.spawn.z),linearDamping:0,fixedRotation:!0,material:i.physBody}),this.body.updateMassProperties(),this.body.allowSleep=!1,n.addBody(this.body),this.yaw=ye.spawn.yaw,this.pitch=ye.spawn.pitch,this.roll=0,this.bobPhase=0,this.bobAmt=0,this.camSpring=0,this.camSpringVel=0,this.speed=0,this.grounded=!0,this.stepTimer=0,this.state="idle",this.lean=0,this.breath=0,this.armRoot=new wt,t.add(this.armRoot),this.buildArms(),this.buildBody(),this.sparks=new oh(e),this.torchOn=!1,this.heldType=null,this.heldMass=0,this.reachWeight=0,this.weldWeight=0,this.pourWeight=0,this.driveWeight=0,this.gripWeight=0}buildArms(){let t=this.mats;this.arms={};for(let a of["L","R"]){let l=a==="L"?-1:1,c=new wt;c.position.set(.26*l,-.24,-.06),this.armRoot.add(c);let h=new at(new Ee(.064,.056,.32,12),t.sleeve);this.armRoot.add(h);let d=new at(new Ee(.052,.038,.32,12),t.skin);this.armRoot.add(d);let u=new at(new Ee(.063,.058,.15,12),t.sleeve);this.armRoot.add(u);let f=new at(new Ee(.065,.065,.036,12),t.cuff);this.armRoot.add(f);let g=new wt;this.armRoot.add(g);let y=new at(new Ee(.032,.038,.075,12),t.skin);y.rotation.x=Math.PI/2,y.position.z=-.012,g.add(y);let p=new at(new He(1,16,12),t.skin);p.scale.set(.042,.019,.05),p.position.set(0,-.001,-.064),g.add(p);let m=new at(new He(1,14,10),t.skin);m.scale.set(.038,.013,.028),m.position.set(0,.012,-.052),g.add(m);let x=[],_=[.04,.044,.041,.033],w=[.0092,.0098,.0094,.0084];for(let O=0;O<4;O++){let v=new wt;v.position.set(-.0305+O*.0205,0,-.108),g.add(v);let b=new at(new He(w[O]*1.15,8,6),t.skin);b.position.y=.008,v.add(b);let B=[],P=v,D=0;for(let F=0;F<3;F++){let N=_[O]*[.44,.34,.22][F],$=w[O]*(1-F*.1),k=new wt;k.position.z=D,P.add(k);let K=new at(new Hi($,N,3,8),t.skin);if(K.rotation.x=Math.PI/2,K.position.z=-N/2,k.add(K),F===2){let nt=new at(new He(1,8,6),t.nail);nt.scale.set($*.85,.0035,$*1),nt.position.set(0,$*.8,-N*.92),k.add(nt)}B.push(k),P=k,D=-N}x.push({root:v,joints:B})}let R=new wt;R.position.set(-.044*l,-.006,-.036),R.rotation.set(.1,-.85*l,.5*l),g.add(R);let S=[],T=R,L=0;for(let O=0;O<2;O++){let v=O===0?.034:.028,b=new wt;b.position.z=L,T.add(b);let B=new at(new Hi(.0105-O*.0012,v,3,8),t.skin);B.rotation.x=Math.PI/2,B.position.z=-v/2,b.add(B),S.push(b),T=b,L=-v}this.arms[a]={s:l,shoulder:c,upper:h,fore:d,foreSleeve:u,cuffRing:f,hand:g,palm:p,wrist:y,fingers:x,thumbRoot:R,thumbJoints:S,handTarget:new I,elbow:new I,curHand:new I(.24*l,-.3,-.52),curWeight:0}}let e=new wt,n=new at(new Ee(.026,.03,.18,10),this.mats.metalDark);n.rotation.x=Math.PI/2,e.add(n);let i=new at(new Ee(.014,.02,.14,8),this.mats.metal);i.rotation.x=Math.PI/2,i.position.z=-.15,e.add(i);let s=new at(new Ss(.018,.05,8),this.mats.chrome);s.rotation.x=-Math.PI/2,s.position.z=-.235,e.add(s);let o=new at(new Jn(.06,.012,6,10,Math.PI),this.mats.rubber);o.position.set(0,.03,.02),e.add(o),e.position.set(0,-.012,-.06),e.visible=!1,this.arms.R.hand.add(e),this.torch=e,this.torchTip=new Be,this.torchTip.position.set(0,0,-.26),e.add(this.torchTip),this.armRoot.traverse(a=>{a.frustumCulled=!1})}buildBody(){let t=this.mats,e=new wt;e.name="playerBody",this.scene.add(e),this.bodyRig=e;let n=new wt;n.position.y=.9,e.add(n),this.torso=n;let i=new at(new Se(.3,.2,.21),t.trouser);i.position.y=.02,n.add(i);let s=new at(new Se(.305,.045,.215),t.belt);s.position.y=.115,n.add(s);let o=new at(new Ee(.185,.152,.46,14),t.sleeve);o.position.y=.34,o.scale.z=.72,n.add(o);let a=new at(new Ee(.157,.157,.05,14),t.cuff);a.position.y=.135,a.scale.z=.74,n.add(a);let l=new at(new Ee(.062,.078,.06,10),t.cuff);l.position.y=.59,n.add(l);for(let c of[-1,1]){let h=new at(new He(.082,12,10),t.sleeve);h.position.set(.183*c,.545,0),h.scale.set(1,.9,.85),n.add(h)}this.legs=[];for(let c of[-1,1]){let h=new wt;h.position.set(.085*c,.9,0),e.add(h);let d=new at(new Hi(.075,.26,4,10),t.trouser);d.position.y=-.2,h.add(d);let u=new wt;u.position.y=-.42,h.add(u);let f=new at(new Hi(.058,.24,4,10),t.trouser);f.position.y=-.19,u.add(f);let g=new at(new Se(.112,.1,.245),t.boot);g.position.set(0,-.435,-.035),u.add(g),this.legs.push({s:c,hip:h,knee:u})}e.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),this.updateBody(0,0)}updateBody(t,e){let n=this.bodyRig,i=this.state==="drive";if(n.visible=!i,i)return;n.position.set(this.body.position.x,this.body.position.y-.32,this.body.position.z),n.rotation.y=this.yaw;let s=this.bobAmt,o=this.bobPhase,a=Math.sin(o)*.5*s;this.torso.rotation.x=-.04-kt(e/6,0,1)*.07,this.torso.rotation.z=-this.lean*.05;for(let l of this.legs){let c=l.s>0?1:-1;l.hip.rotation.x=a*c,l.knee.rotation.x=Math.max(0,-Math.sin(o)*c)*.85*s}}get eye(){return rh.set(this.body.position.x,this.body.position.y+1.32,this.body.position.z)}forward(t=new I){return t.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize()}addLook(t,e){this.yaw-=t*.0022,this.pitch=kt(this.pitch-e*.0022,-1.45,1.35)}bump(t){this.camSpringVel-=t}update(t,e,n=!0){let i=this.body,s=0,o=0;n&&(e.keys.has("KeyW")&&(o-=1),e.keys.has("KeyS")&&(o+=1),e.keys.has("KeyA")&&(s-=1),e.keys.has("KeyD")&&(s+=1));let a=Math.hypot(s,o),c=(e.keys.has("ShiftLeft")||e.keys.has("ShiftRight")?5.9:3.5)*(this.heldMass>45?.72:this.heldMass>20?.88:1),h=0,d=0;if(a>0){s/=a,o/=a;let p=Math.cos(this.yaw),m=Math.sin(this.yaw);h=(s*p+o*m)*c,d=(o*p-s*m)*c}let u=new M(i.position.x,i.position.y,i.position.z),f=new M(i.position.x,i.position.y-.46,i.position.z),g=new ii;this.world.raycastClosest(u,f,{skipBackfaces:!0,collisionFilterMask:-1,checkCollisionResponse:!0},g),this.grounded=g.hasHit&&g.body!==i&&i.velocity.y<2.4,this.grounded?(i.velocity.x=Ae(i.velocity.x,h,13,t),i.velocity.z=Ae(i.velocity.z,d,13,t),n&&e.keys.has("Space")&&!this.jumped&&(i.velocity.y=4.5,this.jumped=!0,this.audio.sfx("step",.8))):(i.velocity.x=Ae(i.velocity.x,h,2.2,t),i.velocity.z=Ae(i.velocity.z,d,2.2,t)),e.keys.has("Space")||(this.jumped=!1);let y=Math.hypot(i.velocity.x,i.velocity.z);this.speed=y,this.bobAmt=Ae(this.bobAmt,this.grounded?kt(y/4,0,1):0,8,t),this.bobPhase+=t*(5.2+y*.7),this.grounded&&y>.6&&(this.stepTimer-=t*y,this.stepTimer<=0&&(this.stepTimer=1.35,this.audio.sfx("step",.55+y*.08))),this.camSpringVel+=-this.camSpring*90*t,this.camSpringVel*=Math.exp(-9*t),this.camSpring+=this.camSpringVel*t,this.camSpring=kt(this.camSpring,-.16,.12),this.updateCamera(t,y),this.updateArms(t,y),this.updateBody(t,y)}updateCamera(t,e){let n=this.camera,i=Math.sin(this.bobPhase*2)*.026*this.bobAmt,s=Math.cos(this.bobPhase)*.02*this.bobAmt,o=this.eye;n.position.set(o.x+s*.6,o.y+i+this.camSpring,o.z);let a=kt(this.lean*.05,-.09,.09);this.roll=Ae(this.roll,a,7,t),n.rotation.set(0,0,0),n.rotateY(this.yaw),n.rotateX(this.pitch),n.rotateZ(this.roll);let l=72+kt(e-3,0,3)*1.6;Math.abs(n.fov-l)>.05&&(n.fov=Ae(n.fov,l,5,t),n.updateProjectionMatrix())}setHeld(t,e){this.heldType=t,this.heldMass=e||0}setState(t){this.state=t}updateArms(t,e){let n=this.arms.R,i=this.arms.L,s={reach:this.state==="reach"?1:0,grip:this.heldType?this.heldMass>40?2:1:0,weld:this.torchOn&&this.state==="weld"?1:0,pour:this.state==="pour"?1:0,drive:this.state==="drive"?1:0};this.reachWeight=Ae(this.reachWeight,s.reach,10,t),this.gripWeight=Ae(this.gripWeight,s.grip?1:0,9,t),this.weldWeight=Ae(this.weldWeight,s.weld,11,t),this.pourWeight=Ae(this.pourWeight,s.pour,10,t),this.driveWeight=Ae(this.driveWeight,s.drive,9,t);let o=Math.sin(this.bobPhase)*.035*this.bobAmt,a=Math.sin(this.bobPhase*2+1)*.022*this.bobAmt;this.breath+=t*1.4;let l=Math.sin(this.breath)*.008,c=this.heldMass>40?1:this.heldMass>20?.55:0,h=.52+c*.1;for(let d of[i,n]){let u=d.s,f=u>0,g=.26*u+o*u*.4,y=-.27+a+l,p=-.52;if(f&&(g=ve(g,.1,this.reachWeight),y=ve(y,-.16,this.reachWeight),p=ve(p,-.66,this.reachWeight)),this.gripWeight>.001){let v=(.15+c*.07)*u,b=-.2-c*.09,B=-h-.08;g=ve(g,v,this.gripWeight),y=ve(y,b,this.gripWeight),p=ve(p,B,this.gripWeight)}this.weldWeight>.001&&(f?(g=ve(g,.13,this.weldWeight),y=ve(y,-.13,this.weldWeight),p=ve(p,-.62,this.weldWeight)):(g=ve(g,-.19,this.weldWeight),y=ve(y,-.24,this.weldWeight),p=ve(p,-.5,this.weldWeight))),this.pourWeight>.001&&(f?(g=ve(g,.16,this.pourWeight),y=ve(y,-.1,this.pourWeight),p=ve(p,-.5,this.pourWeight)):(g=ve(g,-.12,this.pourWeight),y=ve(y,-.26,this.pourWeight),p=ve(p,-.42,this.pourWeight))),this.driveWeight>.001&&(g=ve(g,.22*u,this.driveWeight),y=ve(y,-.19,this.driveWeight),p=ve(p,-.46,this.driveWeight)),d.handTarget.set(g,y,p);let m=16-c*6;d.curHand.lerp(d.handTarget,1-Math.exp(-m*t));let x=Ps.set(.26*u,-.26,-.02),_=new I(.55*u,-.75,.25).normalize();rw(x,d.curHand,.34,.33,_,d.elbow);let w=x.clone();na(d.upper,w,d.elbow,.32),na(d.fore,d.elbow,d.curHand,.32),ea.copy(d.elbow).lerp(d.curHand,.42),Pu.copy(ea).lerp(d.curHand,.1),na(d.foreSleeve,d.elbow,ea,.15),na(d.cuffRing,ea,Pu,.036);let R=d.hand;R.position.copy(d.curHand);let S=rh.copy(d.curHand).sub(d.elbow).normalize(),T=new we().setFromUnitVectors(new I(0,0,-1),S);R.quaternion.copy(T),R.rotateZ(.2*u),R.rotateX(-.25+this.gripWeight*.55+this.pourWeight*.9);let L=.3+this.gripWeight*.95+this.driveWeight*.78+this.weldWeight*.55+this.pourWeight*.45,O=[.72,1.06,.8];for(let v=0;v<d.fingers.length;v++){let b=d.fingers[v],B=1-Math.abs(v-1.1)*.09,P=Math.sin(this.bobPhase*1.3+v*.9)*.02;for(let D=0;D<b.joints.length;D++){let F=-L*B*O[D]+P;b.joints[D].rotation.x=Ae(b.joints[D].rotation.x,F,18,t)}}for(let v=0;v<d.thumbJoints.length;v++){let b=-L*(v?.5:.35);d.thumbJoints[v].rotation.x=Ae(d.thumbJoints[v].rotation.x,b,16,t)}d.thumbRoot.rotation.z=(-.5-L*.25)*u}this.torch.visible=this.torchOn&&this.driveWeight<.4,this.torch.visible&&this.torch.rotation.set(.1+this.weldWeight*.15,.05,0)}torchTipWorld(t=new I){return this.torchTip.getWorldPosition(t),t}};var Is=new I,ow=new I,Xi=new we,sa=new we,ra=class{constructor({camera:t,scene:e,world:n,audio:i,player:s}){this.camera=t,this.scene=e,this.world=n,this.audio=i,this.player=s,this.held=null,this.holdDist=1.25,this.rotOffset=0,this.tiltOffset=0,this.time=0,this.maxDist=3.2,this.outline=new Io(new pn,16762726),this.outline.material.depthTest=!1,this.outline.material.transparent=!0,this.outline.material.opacity=.85,this.outline.visible=!1,this.outline.renderOrder=5,e.add(this.outline),this._box=new pn}grab(t){return this.held||!t?!1:(this.held=t,t.body.wakeUp(),t.body.allowSleep=!1,t.body.collisionFilterMask=-3,this.holdDist=kt(1.25+t.def.mass*.005,1.25,1.9),this.rotOffset=0,this.tiltOffset=0,this.baseQuat=t.mesh.quaternion.clone(),this.audio.sfx(t.def.mass>40?"thud":"pickup",t.def.mass>40?.7:1),this.player.setHeld(t.type,t.def.mass),!0)}release(t=!1){let e=this.held;if(!e)return null;if(e.body.allowSleep=!0,e.body.collisionFilterMask=-1,t){this.camera.getWorldDirection(Is);let n=e.def.mass,i=Math.min(9,5.5/Math.sqrt(n/10));e.body.applyImpulse(new M(Is.x*n*i,(Is.y+.25)*n*i*.6,Is.z*n*i),new M(0,0,0)),this.audio.sfx("thud",.4)}return this.held=null,this.player.setHeld(null,0),this.outline.visible=!1,e}rotate(t){this.held&&(this.rotOffset+=t,this.audio.sfx("ui",.5))}tilt(t){this.held&&(this.tiltOffset=kt(this.tiltOffset+t,-.9,.9))}holdPoint(t=new I){this.camera.getWorldDirection(Is);let e=this.player.eye;t.set(e.x,e.y,e.z).addScaledVector(Is,this.holdDist);let n=this.held?.def.mass||0;return t.y=kt(t.y,e.y-.62+Math.min(n,90)*.0015,e.y+.05),t}update(t,e=null){if(this.time+=t,this.held){let i=this.held.body;i.wakeUp();let s=this.holdPoint(ow),o=s.x-i.position.x,a=s.y-i.position.y,l=s.z-i.position.z;if(Math.hypot(o,a,l)>this.maxDist*1.6)this.release(!1);else{let h=i.mass,d=h*78,u=h*13.5,f=this.player.body.velocity,g=o*d-(i.velocity.x-f.x)*u,y=a*d-(i.velocity.y-f.y)*u+h*9.82,p=l*d-(i.velocity.z-f.z)*u,m=Math.hypot(g,y,p),x=h*260;if(m>x){let T=x/m;g*=T,y*=T,p*=T}i.force.x+=g,i.force.y+=y,i.force.z+=p,this.camera.getWorldQuaternion(Xi),sa.setFromAxisAngle(new I(0,1,0),this.rotOffset),Xi.multiply(sa),sa.setFromAxisAngle(new I(1,0,0),this.tiltOffset),Xi.multiply(sa);let _=i.quaternion,w=new we(Xi.x,Xi.y,Xi.z,Xi.w).multiply(new we(-_.x,-_.y,-_.z,_.w));w.w<0&&(w.x*=-1,w.y*=-1,w.z*=-1,w.w*=-1);let R=2*Math.acos(kt(w.w,-1,1));if(R>.001){let T=w.x,L=w.y,O=w.z,v=Math.hypot(T,L,O)||1,b=h*(14+Math.min(R,2)*8);i.torque.x+=T/v*b-i.angularVelocity.x*h*3.4,i.torque.y+=L/v*b-i.angularVelocity.y*h*3.4,i.torque.z+=O/v*b-i.angularVelocity.z*h*3.4}let S=Math.hypot(i.velocity.x,i.velocity.y,i.velocity.z);if(S>11){let T=11/S;i.velocity.x*=T,i.velocity.y*=T,i.velocity.z*=T}}}e&&e!==this.held&&e.mesh.visible?(this._box.setFromObject(e.mesh),this.outline.box.copy(this._box),this.outline.visible=!0):this.outline.visible=!1}};var pr=[.92,.34,2.02],aw=.4,ah=950,Yi={x:-3.6,y:.98,z:3.2},lw=[{key:"wheelFL",x:-.86,y:-.28,z:-1.32,front:!0},{key:"wheelFR",x:.86,y:-.28,z:-1.32,front:!0},{key:"wheelRL",x:-.86,y:-.28,z:1.34,front:!1},{key:"wheelRR",x:.86,y:-.28,z:1.34,front:!1}];function Lu(r,t,e=0){let n=new In(new M(...pr)),i=new It({mass:e,shape:n,position:new M(r.x,r.y,r.z),material:new On({friction:.5,restitution:.05})});return t&&i.quaternion.copy(t),i.angularDamping=.35,i.linearDamping=.02,i.allowSleep=!1,i}function Nu(r,t){let e=new Yo({chassisBody:t,indexRightAxis:0,indexUpAxis:1,indexForwardAxis:2}),n={radius:aw,directionLocal:new M(0,-1,0),axleLocal:new M(1,0,0),suspensionStiffness:34,suspensionRestLength:.3,frictionSlip:3.4,dampingRelaxation:2.4,dampingCompression:4.4,maxSuspensionForce:1e5,rollInfluence:.02,customSlidingRotationalSpeed:-30,useCustomSlidingRotationalSpeed:!0,chassisConnectionPointLocal:new M,isFrontWheel:!1};for(let i of lw)n.chassisConnectionPointLocal=new M(i.x,i.y,i.z),n.isFrontWheel=i.front,e.addWheel(n);return e}function lh(r,{throttle:t,brake:e,steer:n,speed:i,maxForce:s=2400,dt:o=1/60,topSpeed:a=27}){let l=r.chassisBody,c=[2,3];for(let y=0;y<4;y++){let p=c.includes(y),m=0;t>0?m=s*t*(p?1:.65):t<0&&(m=s*.55*t*(p?1:.65)),i>a&&m>0&&(m=0),r.applyEngineForce(m,y);let x=e>0?30:Math.abs(t)<.02?8:0;r.setBrake(x,y)}let h=l.velocity,d=Math.hypot(h.x,h.z),u=e>0?9*e:Math.abs(t)<.02?1.1:0;if(d>1e-4&&u>0){let y=Math.min(d,u*o);h.x-=h.x/d*y,h.z-=h.z/d*y}let f=.52/(1+Math.abs(i)*.055),g=n*f;r.setSteeringValue(g,0),r.setSteeringValue(g,1)}function ch(r,t=32e3,e=6500){let i=r.quaternion.vmult(new M(0,1,0)).cross(new M(0,1,0)),s=r.angularVelocity;r.torque.x+=i.x*t-s.x*e,r.torque.z+=i.z*t-s.z*e}var mr=new I,hh=new I,Du=new we,Bu=new we,Uu=new Te,Ls=new M,Ln=new M,cw=new I(1,0,0),_n=[{key:"wheelFL",accepts:"wheel",pos:[-.86,-.28,-1.32],wheel:!0,label:"front left wheel"},{key:"wheelFR",accepts:"wheel",pos:[.86,-.28,-1.32],wheel:!0,label:"front right wheel"},{key:"wheelRL",accepts:"wheel",pos:[-.86,-.28,1.34],wheel:!0,label:"rear left wheel"},{key:"wheelRR",accepts:"wheel",pos:[.86,-.28,1.34],wheel:!0,label:"rear right wheel"},{key:"doorL",accepts:"doorL",pos:[-.93,.3,.16],hinge:[0,0,-.56],axis:"y",dir:-1,label:"left door"},{key:"doorR",accepts:"doorR",pos:[.93,.3,.16],hinge:[0,0,-.56],axis:"y",dir:1,label:"right door"},{key:"hood",accepts:"hood",pos:[0,.5,-1.45],hinge:[0,0,.64],axis:"x",dir:1,label:"hood"},{key:"trunk",accepts:"trunk",pos:[0,.5,1.56],hinge:[0,0,-.45],axis:"x",dir:1,label:"trunk lid"},{key:"engine",accepts:"engine",pos:[0,.12,-1.42],label:"engine"},{key:"radiator",accepts:"radiator",pos:[0,.16,-1.92],label:"radiator"},{key:"battery",accepts:"battery",pos:[.5,.02,-1.16],label:"battery"},{key:"seat",accepts:"seat",pos:[-.42,.02,.3],label:"driver seat"},{key:"steering",accepts:"steering",pos:[-.42,.36,-.42],label:"steering wheel"},{key:"headlightL",accepts:"headlightL",pos:[-.62,.2,-1.98],label:"left headlight"},{key:"headlightR",accepts:"headlightR",pos:[.62,.2,-1.98],label:"right headlight"}],Fu=_n.length,oa=class{constructor({scene:t,world:e,mats:n,audio:i,items:s=[]}){this.scene=t,this.world=e,this.mats=n,this.audio=i,this.items=s,this.chassisBody=Lu(new M(Yi.x,Yi.y,Yi.z),null,ah),this.chassisBody.material=n.physCar,e.addBody(this.chassisBody),this.vehicle=Nu(e,this.chassisBody),this.vehicle.addToWorld(e),this.vehicle.wheelInfos.forEach(o=>{o.suspensionStiffness=0,o.frictionSlip=.02}),this.group=new wt,t.add(this.group),this.buildChassis(),this.slots=new Map,this.mounts=_n,e.addEventListener("preStep",()=>this.pushOutItems()),e.addEventListener("postStep",()=>this.clampSpeed()),this.mountMeshes=new Map,this.buildMountMarkers(),this.upg={engine:0,tyres:0,tank:0,cooling:0},this.fluids={fuel:0,oil:0,coolant:0},this.heat=0,this.running=!1,this.stalled=!1,this.wheelSpin=[0,0,0,0],this.driveSpeed=0,this.throttle=0,this.steer=0,this.brake=0,this.panels={},this.seams=[],this.ghost=null,this.ghostType=null,this.ghostMount=null,this.time=0,this.headlightsOn=!1,this.buildHeadlightGlow()}buildChassis(){let t=this.mats,e=this.group,n=i=>(i.castShadow=!0,i.receiveShadow=!0,e.add(i),i);n(Y(1.74,.1,3.92,t.rustDark,0,-.28,0));for(let i of[-1,1]){n(Y(.11,.18,3.96,t.rust,i*.74,-.35,0)),n(Y(.1,.36,2.86,t.rust,i*.9,.03,.18));let s=n(Y(.32,.44,1.16,t.rust,i*.72,.06,-1.5));s.rotation.z=i*.05,n(Y(.3,.4,1.05,t.rust,i*.78,.08,1.5)),n(Y(.07,.56,.08,t.rust,i*.8,.44,-.6)),n(Y(.07,.56,.08,t.rust,i*.8,.44,1)),n(Y(.09,.09,1.5,t.rust,i*.8,.71,.2)),n(Y(.06,.07,1.1,t.rust,i*.9,-.14,.16))}n(Y(1.7,.08,1.62,t.rust,0,.72,.2)),n(Y(1.82,.52,.1,t.rust,0,.1,2)),n(Y(1.82,.34,.1,t.rustDark,0,-.08,-2)),n(Y(1.66,.14,.34,t.rustDark,0,.3,-.66)),n(Y(.34,.34,.1,t.rustDark,-.42,.3,-.86)),n(Y(.5,.08,.5,t.metalDark,-.42,-.2,.3)),n(Dt(.045,.045,.5,8,t.metalDark,-.42,.06,-.62)),n(Dt(.06,.06,2.4,8,t.metalDark,.6,-.4,.6)),n(Y(.8,.22,.6,t.rustDark,0,-.34,1.55));for(let i of[-1,1])for(let s of[-1.32,1.34]){let o=Dt(.05,.05,1.6,6,t.metalDark,0,-.28,s);o.rotation.z=Math.PI/2,n(o)}e.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)})}buildMountMarkers(){let t=new Jn(.13,.012,6,16),e=new Oe({color:9429952,transparent:!0,opacity:0,depthWrite:!1});for(let n of _n){let i=new at(t,e.clone());i.position.set(...n.pos),i.rotation.x=Math.PI/2,i.visible=!1,i.renderOrder=4,this.group.add(i),this.mountMeshes.set(n.key,i)}}buildHeadlightGlow(){this.headlightLight=new Rn(16769184,0,22,2),this.headlightLight.position.set(0,.2,-3.2),this.group.add(this.headlightLight)}slot(t){return this.slots.get(t)}isWelded(t){let e=this.slots.get(t);return!!(e&&e.welded)}isPlaced(t){return this.slots.has(t)}get weldedCount(){let t=0;for(let e of this.slots.values())e.welded&&t++;return t}get wheelCount(){let t=0;for(let e of["wheelFL","wheelFR","wheelRL","wheelRR"])this.isWelded(e)&&t++;return t}get hasEngine(){return this.isWelded("engine")}get hasBattery(){return this.isWelded("battery")}get hasSteering(){return this.isWelded("steering")}get hasSeat(){return this.isWelded("seat")}get hasRadiator(){return this.isWelded("radiator")}get canStart(){return this.hasEngine&&this.hasBattery&&this.fluids.fuel>2}get canDrive(){return this.wheelCount===4&&this.hasEngine}get powerMul(){return 1+this.upg.engine*.18}get topSpeed(){return 27*(1+this.upg.engine*.1)}get gripMul(){return 1+this.upg.tyres*.28}get burnMul(){return 1-this.upg.tank*.2}get heatMul(){return 1-this.upg.cooling*.16}applyGrip(){for(let[t,e]of this.slots)!e.welded||!t.startsWith("wheel")||(this.vehicle.wheelInfos[e.wheelIndex].frictionSlip=3.4*this.gripMul)}bestMount(t,e,n,i=5.2){let s=null,o=1/0;for(let a of _n){if(this.slots.has(a.key)||a.accepts!==t)continue;this.group.localToWorld(mr.set(...a.pos)),hh.subVectors(mr,e);let l=hh.dot(n);if(l<.2||l>i)continue;let c=Math.sqrt(Math.max(0,hh.lengthSq()-l*l));if(c>.85)continue;let h=c+l*.12;h<o&&(o=h,s=a)}return s}showGhost(t,e){this.ghostType===t&&this.ghostMount===e.key||(this.clearGhost(),e&&(this.ghost=Qo(t,this.mats),this.ghost.traverse(n=>{n.isMesh&&(n.material=this.mats.ghost,n.castShadow=!1)}),this.ghost.position.set(...e.pos),this.ghost.rotation.y=0,this.ghost.renderOrder=3,this.group.add(this.ghost),this.ghostType=t,this.ghostMount=e.key))}clearGhost(){this.ghost&&(this.group.remove(this.ghost),this.ghost=null),this.ghostType=null,this.ghostMount=null}place(t,e){this.world.removeBody(t.body),t.placed=!0,t.mount=e.key,t.welded=!1;let n=t.mesh,i={type:t.type,item:t,welded:!1,progress:0,pivot:null,wheelIndex:-1};if(e.wheel){let s=_n.indexOf(e);i.wheelIndex=s,this.scene.add(n),n.visible=!0,this.wheelSpin[s]=0}else if(e.hinge){let s=new wt;s.position.set(e.pos[0]+e.hinge[0],e.pos[1]+e.hinge[1],e.pos[2]+e.hinge[2]),this.group.add(s),n.position.set(-e.hinge[0],-e.hinge[1],-e.hinge[2]),n.quaternion.identity(),s.add(n),i.pivot=s,this.panels[e.key]={open:!1,angle:0,target:0}}else this.group.add(n),n.position.set(...e.pos),n.quaternion.identity();return n.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0)}),this.slots.set(e.key,i),this.audio.sfx("clank",.8),i}weld(t,e,n=.52){let i=this.slots.get(t);return!i||i.welded?!1:(i.progress=kt(i.progress+e*n,0,1),i.progress>=1?(this.finishWeld(t,i),!0):!1)}finishWeld(t,e){if(e.welded=!0,e.progress=1,e.item.welded=!0,this.chassisBody.mass+=e.item.def.mass,this.chassisBody.updateMassProperties(),this.addSeam(e),this.audio.sfx("weldDone",1),t.startsWith("wheel")){let n=this.vehicle.wheelInfos[e.wheelIndex];n.suspensionStiffness=34,n.frictionSlip=3.4*this.gripMul}}addSeam(t){let e=_n.find(s=>s.key===t.item.mount);if(!e)return;let n=new Se(.5,.02,.5),i=new at(n,this.mats.seam.clone());i.position.set(...e.pos),this.group.add(i),this.seams.push({mesh:i,life:1.6})}detach(t){let e=this.slots.get(t);return!e||e.welded?null:this.removePart(t)}unweld(t){let e=this.slots.get(t);return!e||!e.welded?null:this.removePart(t)}removePart(t){let e=this.slots.get(t),n=_n.find(m=>m.key===t),i=e.item.mesh;i.updateWorldMatrix(!0,!1);let s=new I,o=new we;i.getWorldPosition(s),i.getWorldQuaternion(o),i.parent&&i.parent.remove(i);let a=this.group.worldToLocal(s.clone()),l=.18,c=pr[0]+l,h=pr[1]+l+.3,d=pr[2]+l;if(Math.abs(a.x)<c&&Math.abs(a.y)<h&&Math.abs(a.z)<d){let m=c-Math.abs(a.x),x=d-Math.abs(a.z);m<x?a.x=Math.sign(a.x||1)*c:a.z=Math.sign(a.z||1)*d,this.group.localToWorld(a),s.copy(a),s.y=Math.max(s.y,.5)}e.welded?(this.chassisBody.mass=Math.max(300,this.chassisBody.mass-e.item.def.mass),this.chassisBody.updateMassProperties(),this.audio.sfx("unweld",1)):this.audio.sfx("clank",.6),n.wheel&&(this.vehicle.wheelInfos[e.wheelIndex].suspensionStiffness=0,this.vehicle.wheelInfos[e.wheelIndex].frictionSlip=.02,this.wheelSpin[e.wheelIndex]=0),e.pivot&&(this.group.remove(e.pivot),this.panels[t]={open:!1,angle:0,target:0}),this.slots.delete(t),this.scene.add(i),i.position.copy(s),i.quaternion.copy(o);let u=e.item.def,[f,g,y]=u.shape==="cyl"?[u.size[0],u.size[1],u.size[0]]:u.size,p=new It({mass:u.mass,shape:new In(new M(f,g,y)),position:new M(s.x,s.y,s.z),linearDamping:.12,angularDamping:.35,material:this.mats.physPart});return p.quaternion.set(o.x,o.y,o.z,o.w),p.velocity.set(0,1.4,0),p.collisionFilterGroup=4,p.allowSleep=!0,this.world.addBody(p),e.item.body=p,e.item.placed=!1,e.item.welded=!1,e.item.mount=null,e.item}togglePanel(t){let e=this.panels[t];return e?(e.target=e.target>.5?0:1,e.open=e.target>.5,this.audio.sfx(e.open?"clank":"thud",.7),!0):!1}pour(t,e){return!(t in this.fluids)||this.fluids[t]>=100?!1:(this.fluids[t]=kt(this.fluids[t]+e,0,100),!0)}enterDrive(){return!!this.canDrive}startEngine(){return!this.canStart||this.heat>100?!1:(this.running=!0,this.stalled=!1,this.audio.sfx("start",1),!0)}stopEngine(){this.running=!1,this.audio.stopEngineSound()}updateDriving(t,{throttle:e,steer:n,brake:i}){this.throttle=e,this.steer=n,this.brake=i;let s=this.chassisBody.velocity,o=Math.hypot(s.x,s.z);this.driveSpeed=o;let a=this.running&&!this.stalled&&this.fluids.fuel>0&&this.wheelCount>0&&this.hasEngine;if(a){lh(this.vehicle,{throttle:e,brake:i,steer:n,speed:o,dt:t,maxForce:2400*this.powerMul,topSpeed:this.topSpeed}),ch(this.chassisBody),this.fluids.fuel=Math.max(0,this.fluids.fuel-(.16+Math.abs(e)*.5)*this.burnMul*t),this.fluids.oil=Math.max(0,this.fluids.oil-.03*t),this.fluids.coolant=Math.max(0,this.fluids.coolant-.035*t);let c=this.hasRadiator&&this.fluids.coolant>1?1:.06;this.heat+=(Math.abs(e)*2.4+o*.06)*t*(1.25-c*.55)*this.heatMul-c*(.9+this.heat*.025)*t,this.heat=kt(this.heat,0,130),this.fluids.fuel<=0?(this.stalled=!0,this.audio.sfx("stall",1)):this.heat>112&&(this.stalled=!0,this.audio.sfx("stall",1))}else lh(this.vehicle,{throttle:0,brake:i>0?i:0,steer:0,speed:o,dt:t}),ch(this.chassisBody),this.heat=Math.max(0,this.heat-t*3.2),this.fluids.fuel<=0&&!this.stalled&&(this.stalled=!0,this.running=!1,this.audio.sfx("stall",1),this.audio.stopEngineSound()),this.fluids.fuel>0&&this.heat<96&&(this.stalled=!1);let l=kt(Math.abs(e)*.75+o/30*.6+(a?.18:0),0,1);this.running&&this.audio.setEngine(l,Math.abs(e),!0),this.headlightsOn=this.running&&this.isWelded("headlightL")&&this.isWelded("headlightR")}pushOutItems(){let t=this.chassisBody,e=t.quaternion;e.conjugate(Uu);for(let n of this.items){let i=n.body;if(!i||!i.world||n.placed||n.welded)continue;Ls.set(i.position.x-t.position.x,i.position.y-t.position.y,i.position.z-t.position.z),Uu.vmult(Ls,Ln);let s=1.02-Math.abs(Ln.x),o=.5-Math.abs(Ln.y),a=2.1-Math.abs(Ln.z);s<=0||o<=0||a<=0||(s<=o&&s<=a?Ln.x=Math.sign(Ln.x||1)*1.14:o<=a?Ln.y=Math.sign(Ln.y||1)*.62:Ln.z=Math.sign(Ln.z||1)*2.22,e.vmult(Ln,Ls),i.position.set(t.position.x+Ls.x,t.position.y+Ls.y,t.position.z+Ls.z),i.velocity.set(0,Math.max(0,i.velocity.y),0),i.angularVelocity.set(0,0,0))}}clampSpeed(){let t=this.chassisBody.velocity,e=t.length();e>34&&t.scale(34/e,t),Math.abs(t.y)>12&&(t.y=Math.sign(t.y)*12);for(let n of this.items){let i=n.body;if(!i||!i.world||n.welded)continue;let s=i.velocity.length();s>26&&i.velocity.scale(26/s,i.velocity);let o=i.angularVelocity.length();o>30&&i.angularVelocity.scale(30/o,i.angularVelocity)}}update(t,e){this.time+=t;let n=this.chassisBody;this.group.position.set(n.position.x,n.position.y,n.position.z),this.group.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w);for(let o=0;o<4;o++){let a=_n[o].key,l=this.slots.get(a);if(!l)continue;this.vehicle.updateWheelTransform(o);let c=this.vehicle.wheelInfos[o].worldTransform,h=l.item.mesh;h.position.set(c.position.x,c.position.y,c.position.z);let d=this.chassisBody.velocity,u=this.chassisBody.quaternion.inverse().vmult(d);this.wheelSpin[o]+=u.z/.4*t,Du.set(c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w),Bu.setFromAxisAngle(cw,this.wheelSpin[o]),h.quaternion.copy(Du).multiply(Bu)}for(let[o,a]of Object.entries(this.panels)){let l=this.slots.get(o);if(!l||!l.pivot)continue;a.angle=Ae(a.angle,a.target,7,t);let c=_n.find(d=>d.key===o),h=a.angle*(c.axis==="y"?1.15:1.25)*(c.dir||1);c.axis==="y"?l.pivot.rotation.y=h:l.pivot.rotation.x=h}let i=this.slots.get("steering");i&&!i.pivot&&(i.item.mesh.rotation.z=-this.steer*2.6);for(let o=this.seams.length-1;o>=0;o--){let a=this.seams[o];a.life-=t,a.mesh.material.opacity=Math.max(0,a.life/1.6)*.9,a.mesh.scale.setScalar(1+(1-a.life/1.6)*.5),a.life<=0&&(this.group.remove(a.mesh),a.mesh.material.dispose(),this.seams.splice(o,1))}let s=!!(e&&this.showRingsFor);for(let[o,a]of this.mountMeshes){let l=!this.slots.has(o),c=this.ghostMount===o;a.visible=s&&l,a.visible&&(a.material.opacity=c?.9:.22,a.rotation.z+=t*.7)}if(this.ghost){this.ghost.rotation.y+=t*.6;let o=.28+Math.sin(this.time*5)*.06;this.ghost.traverse(a=>{a.isMesh&&(a.material.opacity=o)})}this.headlightLight.intensity=Ae(this.headlightLight.intensity,this.headlightsOn?1.6:0,4,t)}get driverEye(){return mr.set(-.42,.6,.32).applyMatrix4(this.group.matrixWorld)}get driverEyeLocal(){return new I(-.42,.6,.32)}partDistance(t,e){let n=this.slots.get(t);return n?(n.item.mesh.getWorldPosition(mr),mr.distanceTo(e)):1/0}reset(){for(let t of[...this.slots.keys()]){let n=this.slots.get(t).item.mesh;n.parent&&n.parent.remove(n),this.scene.remove(n),this.slots.delete(t)}this.panels={},this.fluids={fuel:0,oil:0,coolant:0},this.heat=0,this.running=!1,this.stalled=!1,this.chassisBody.mass=ah,this.applyGrip(),this.chassisBody.updateMassProperties(),this.chassisBody.position.set(Yi.x,Yi.y,Yi.z),this.chassisBody.quaternion.set(0,0,0,1),this.chassisBody.velocity.setZero(),this.chassisBody.angularVelocity.setZero(),this.vehicle.wheelInfos.forEach(t=>{t.suspensionStiffness=0,t.frictionSlip=.02})}};var ee=r=>document.getElementById(r),aa=class{constructor(){this.root=ee("hud"),this.promptEl=ee("prompt"),this.cross=ee("crosshair"),this.weldEl=ee("weld"),this.weldArc=ee("weldArc"),this.weldTxt=ee("weldTxt"),this.toasts=ee("toasts"),this.circ=2*Math.PI*36,this.lastPrompt=null,this.partDots=ee("partDots"),this.dots=[];for(let t=0;t<15;t++){let e=document.createElement("span");this.partDots.appendChild(e),this.dots.push(e)}}show(){this.root.classList.remove("hidden")}setPrompt(t,e=""){if(t!==this.lastPrompt){if(this.lastPrompt=t,!t){this.promptEl.classList.remove("show");return}this.promptEl.innerHTML=t,this.promptEl.className="show "+e}}setCrosshair(t){this.cross.className=t||""}showWeld(t,e){if(t===null){this.weldEl.classList.remove("show");return}this.weldEl.classList.add("show"),this.weldArc.style.strokeDashoffset=String(this.circ*(1-kt(t,0,1))),this.weldTxt.textContent=e}toast(t,e=""){let n=document.createElement("div");for(n.className="toast "+e,n.textContent=t,this.toasts.appendChild(n),setTimeout(()=>{n.style.transition="opacity .4s, transform .4s",n.style.opacity="0",n.style.transform="translateY(-6px)",setTimeout(()=>n.remove(),420)},2400);this.toasts.children.length>4;)this.toasts.firstChild.remove()}bar(t,e,n=100){let i=ee(t);i&&(i.firstElementChild.style.width=kt(e/n*100,0,100)+"%")}hurt(t){let e=ee("hurt");e&&e.classList.toggle("on",t>0)}update(t){ee("distVal").textContent=Math.round(t.distance)+" m",ee("mileVal").textContent=String(t.miles||0),ee("scrapVal").textContent=String(t.scrap||0);let e=t.upg||{};for(let[i,s]of[["engine","upgEngine"],["tyres","upgTyres"],["tank","upgTank"],["cooling","upgCooling"]]){let o=ee(s);if(!o)continue;let a=e[i]||0;o.className="u"+(a?" l"+a:"")}ee("partsVal").textContent=`${t.weldedCount}/${t.totalMounts}`,ee("hintVal").textContent=t.hint,ee("vHealth").textContent=Math.round(t.health),ee("vHunger").textContent=Math.round(t.hunger),ee("vThirst").textContent=Math.round(t.thirst),this.bar("hHealth",t.health),this.bar("hHunger",t.hunger),this.bar("hThirst",t.thirst),ee("vFuel").textContent=Math.round(t.fuel)+"%",ee("vOil").textContent=Math.round(t.oil)+"%",ee("vCoolant").textContent=Math.round(t.coolant)+"%",ee("vHeat").textContent=Math.round(t.heat)+"%",this.bar("hFuel",t.fuel),this.bar("hOil",t.oil),this.bar("hCoolant",t.coolant),this.bar("hHeat",t.heat),ee("carState").textContent=t.carState;for(let i=0;i<this.dots.length;i++)this.dots[i].classList.toggle("on",i<t.weldedCount);let n=ee("speedo");t.driving?(n.classList.add("show"),ee("spdVal").textContent=Math.round(t.speedKmh),ee("gearVal").textContent=t.gear):n.classList.remove("show")}screen(t){let e=ee("screens");ee("titleCard").classList.toggle("hidden",t!=="title"),ee("pauseCard").classList.toggle("hidden",t!=="pause"),e.classList.toggle("hidden",t==="none")}hideLoading(){let t=ee("loading");t&&t.remove()}error(t){let e=ee("err");e.classList.remove("hidden"),e.textContent=t}};var hw=15,dw=28,uw=1.35,fw=1.55;function pw(r,t){let e=new wt,n=t?r.zombieShirtB:r.zombieShirt,i=t?r.zombieSkinB:r.zombieSkin,s=Y(.5,.62,.28,n,0,1.16,0);s.rotation.x=.12,e.add(s),e.add(Y(.18,.1,.02,r.rustDark,.05,1.1,.145));let o=new wt;o.position.set(0,1.55,.02),o.add(Y(.26,.28,.26,i,0,.12,0)),o.add(Y(.2,.07,.06,r.rustDark,0,.02,.14)),o.add(Y(.06,.05,.02,r.orangeGlow,-.06,.15,.135)),o.add(Y(.06,.05,.02,r.orangeGlow,.06,.15,.135)),e.add(o);let a=[];for(let c of[-1,1]){let h=new wt;h.position.set(c*.31,1.4,0),h.add(Y(.13,.4,.13,n,0,-.2,0));let d=new wt;d.position.set(0,-.4,0),d.add(Y(.11,.4,.11,i,0,-.2,0)),d.add(Y(.12,.12,.1,i,0,-.44,0)),h.add(d),h.rotation.x=-1.25,e.add(h),a.push({shoulder:h,elbow:d})}let l=[];for(let c of[-1,1]){let h=new wt;h.position.set(c*.15,.85,0),h.add(Y(.17,.44,.18,r.zombiePants,0,-.22,0));let d=new wt;d.position.set(0,-.44,0),d.add(Y(.15,.4,.16,r.zombiePants,0,-.2,0)),d.add(Y(.16,.09,.26,r.boot,0,-.42,.04)),h.add(d),e.add(h),l.push({hip:h,knee:d})}return e.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),{group:e,arms:a,legs:l,head:o,torso:s}}var dh=class{constructor(t,e,n,i,s,o,a){this.home=new I(i.x,0,i.z),this.rig=pw(n,a),this.mesh=this.rig.group,this.mesh.position.set(s.x,0,s.z),this.mesh.rotation.y=o,t.add(this.mesh),this.body=new It({mass:70,shape:new Si(.4),position:new M(s.x,.45,s.z),linearDamping:.55,fixedRotation:!0,material:n.physBody}),this.body.allowSleep=!0,this.body.sleepSpeedLimit=.1,this.body.sleepTimeLimit=.4,e.addBody(this.body),this.state="sleep",this.biteTimer=0,this.attack=0,this.hp=26,this.hitT=0,this.deadT=0,this.phase=Math.random()*6.28,this.yaw=o,this.body.sleep()}wake(){return this.state!=="sleep"?!1:(this.state="chase",this.body.wakeUp(),!0)}sleep(){this.state="sleep",this.body.velocity.setZero(),this.body.sleep()}hit(t,e){if(this.state==="dead"||this.state==="sleep")return!1;this.hp-=t,this.hitT=.35,this.wake();let n=this.body.position.x-e.x,i=this.body.position.z-e.z,s=Math.hypot(n,i)||1;return this.body.velocity.x+=n/s*2.6,this.body.velocity.z+=i/s*2.6,this.hp<=0&&this.die(),!0}die(){this.state="dead",this.deadT=0,this.body.velocity.setZero(),this.body.sleep(),this.mesh.userData.zombie=null}update(t,e,n,i,s,o){let a=this.body;this.hitT=Math.max(0,this.hitT-t);let l=e.x,c=e.z,h=!1;if(s){let y=Math.hypot(s.x-a.position.x,s.z-a.position.z),p=Math.hypot(e.x-a.position.x,e.z-a.position.z);y<p&&(l=s.x,c=s.z,h=!0)}let d=l-a.position.x,u=c-a.position.z,f=Math.hypot(d,u);if(this.biteTimer=Math.max(0,this.biteTimer-t),this.state==="sleep")if(f<hw)this.wake(),this.justWoke=!0;else return;if(f>dw){this.sleep();return}let g=fw*(1+this.phase%1*.2);if(f>uw){let y=d/(f||1),p=u/(f||1);a.velocity.x=y*g,a.velocity.z=p*g,this.yaw=Math.atan2(y,p)}else a.velocity.x*=.2,a.velocity.z*=.2,this.yaw=Math.atan2(d,u),this.biteTimer<=0&&(!n||h)&&(this.biteTimer=1.8,h?o&&o(2+Math.random()*2):i(this,6+Math.random()*3),this.attack=.35);a.velocity.y=Math.max(a.velocity.y,-6)}sync(t){let e=this.body;if(this.state==="dead"){let a=Math.min(1,this.deadT*2.2);this.mesh.position.set(e.position.x,e.position.y-.42-this.deadT*.02,e.position.z),this.mesh.rotation.z=-a*Math.PI*.5,this.mesh.rotation.x=a*.25;return}this.mesh.position.set(e.position.x,e.position.y-.42,e.position.z);let i=(this.yaw-this.mesh.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;this.mesh.rotation.y+=i*Math.min(1,t*8);let s=this.state==="chase"&&Math.hypot(e.velocity.x,e.velocity.z)>.2;this.phase+=t*(s?4.6:1.2);let o=Math.sin(this.phase);for(let a=0;a<2;a++){let l=this.rig.legs[a],c=a?-1:1;l.hip.rotation.x=o*.42*c*(s?1:.15),l.knee.rotation.x=Math.max(0,-o*c)*.5*(s?1:0)}for(let a=0;a<2;a++){let l=this.rig.arms[a];l.shoulder.rotation.x=-1.25+Math.sin(this.phase*.7+a)*.12,l.elbow.rotation.x=.25+Math.sin(this.phase*1.1+a)*.15}this.rig.torso.rotation.z=Math.sin(this.phase*.9)*.07,this.hitT>0&&(this.rig.torso.rotation.x=-.12*(this.hitT/.35)),this.rig.head.rotation.z=Math.sin(this.phase*.6)*.12,this.attack>0?(this.attack-=t,this.rig.head.position.z=.12):this.rig.head.position.z=.02}},la=class{constructor({scene:t,world:e,mats:n,houses:i,onBite:s,onDogBite:o,onDeath:a,audio:l}){this.scene=t,this.world=e,this.mats=n,this.audio=l,this.onBite=s,this.onDogBite=o,this.onDeath=a,this.list=[];for(let c of i)c.spawns.forEach((h,d)=>{this.list.push(new dh(t,e,n,c.inside,h,h.yaw,(c.index+d)%2))});this.awakeCount=0,this.moanTimer=0}update(t,e,n,i){let s=0;this.moanTimer=Math.max(0,this.moanTimer-t);for(let o of this.list){if(o.state==="dead"){if(o.deadT+=t,!o.reported&&this.onDeath&&(o.reported=!0,this.onDeath(o)),o.deadT>9){o.removed||(o.removed=!0,this.scene.remove(o.mesh),this.world.removeBody(o.body));continue}o.sync(t);continue}o.update(t,e,n,this.onBite,i,this.onDogBite),o.sync(t),o.state!=="sleep"&&s++,o.justWoke&&(o.justWoke=!1,this.moanTimer<=0&&(this.moanTimer=2.4,this.audio&&this.audio.sfx("growl",.8)))}this.awakeCount=s}nearest(t){let e=null,n=1/0;for(let i of this.list){if(i.state==="sleep"||i.state==="dead")continue;let s=Math.hypot(i.body.position.x-t.x,i.body.position.z-t.z);s<n&&(n=s,e=i)}return e?{zombie:e,dist:n}:null}};var Ns=3.4,gr=7.4,mw=1.75,zu=1.9,ca=class{constructor({scene:t,world:e,audio:n,hud:i,mats:s,spawn:o}){this.scene=t,this.world=e,this.audio=n,this.hud=i,this.state="sit",this.phase=0,this.wag=0,this.wagBoost=0,this.barkTimer=2,this.petCooldown=0,this.yaw=0,this.speed=0,this.moving=!1,this.order=null,this.mouth=null,this.riding=!1,this.hp=100,this.hurtT=0,this.scared=0,this.biteTimer=0,this.marker=null,this.plan0={tx:o.x,tz:o.z,speed:0},this.body=new It({mass:18,shape:new Si(.34),position:new M(o.x,.5,o.z),linearDamping:.35,fixedRotation:!0,allowSleep:!1,material:s.physBody}),this.body.collisionFilterGroup=8,this.body.collisionFilterMask=-7,e.addBody(this.body),this.mesh=this.build(),this.mesh.position.copy(this.body.position),t.add(this.mesh)}build(){let t=new Tt({color:11106623,roughness:.94,metalness:0}),e=new Tt({color:8213803,roughness:.95,metalness:0}),n=new Tt({color:12819043,roughness:.92,metalness:0}),i=new Tt({color:2365970,roughness:.7,metalness:.1}),s=new Tt({color:9187106,roughness:.8,metalness:0}),o=new wt,a=(y,p,m,x,_,w,R)=>{let S=new at(new Se(y,p,m),x);return S.position.set(_,w,R),S.castShadow=!0,S.receiveShadow=!0,o.add(S),S};a(.58,.26,.24,t,-.04,.5,0),a(.3,.24,.22,t,.24,.53,0),a(.24,.2,.2,e,-.3,.47,0);let l=a(.16,.2,.16,t,.34,.64,0);l.rotation.z=-.5,this.head=new wt,this.head.position.set(.44,.72,0),o.add(this.head),this.jaws=new wt,this.jaws.position.set(.3,-.04,0),this.head.add(this.jaws);let c=new at(new Se(.2,.18,.18),t);c.castShadow=!0,this.head.add(c);let h=new at(new Se(.17,.11,.12),n);h.position.set(.16,-.03,0),h.castShadow=!0,this.head.add(h);let d=new at(new He(.035,8,6),i);d.position.set(.25,-.01,0),this.head.add(d);for(let y of[-1,1]){let p=new at(new He(.022,8,6),i);p.position.set(.08,.03,y*.085),this.head.add(p);let m=new at(new Ss(.055,.13,4),e);m.position.set(-.02,.13,y*.07),m.rotation.z=y*.2,m.castShadow=!0,this.head.add(m)}let u=new at(new Ee(.1,.1,.06,10),s);u.rotation.z=Math.PI/2,u.position.set(-.12,.02,0),this.head.add(u),this.legs=[];let f=[[.22,.11],[.22,-.11],[-.24,.11],[-.24,-.11]];for(let[y,p]of f){let m=new wt;m.position.set(y,.42,p),o.add(m);let x=new at(new Se(.075,.4,.075),e);x.position.y=-.2,x.castShadow=!0,m.add(x);let _=new at(new Se(.1,.06,.09),n);_.position.set(.02,-.4,0),_.castShadow=!0,m.add(_),this.legs.push(m)}this.tail=new wt,this.tail.position.set(-.38,.56,0),o.add(this.tail);let g=new at(new Se(.06,.28,.06),t);return g.position.y=.14,this.tail.add(g),this.tail.rotation.z=-.7,o.userData.dog=this,o}get position(){return this.mesh.position}update(t,e){if(this.petCooldown=Math.max(0,this.petCooldown-t),this.wagBoost=Math.max(0,this.wagBoost-t),this.barkTimer-=t,this.hurtT=Math.max(0,this.hurtT-t),this.scared=Math.max(0,this.scared-t),this.biteTimer=Math.max(0,this.biteTimer-t),this.attackT=Math.max(0,(this.attackT||0)-t),this.hurtT<=0&&this.hp<100&&(this.hp=Math.min(100,this.hp+t*1.6)),this.marker&&(this.marker.rotation.z+=t*1.4,this.marker.material.opacity=.34+Math.sin(this.phase*2)*.16),this.riding){this.phase+=t*2.2,this.pose(t,e,0);return}let n=this.body,i=this.plan(e),s=i.tx-n.position.x,o=i.tz-n.position.z,a=Math.hypot(s,o);i.speed>.05&&a>.08?(n.wakeUp(),n.velocity.x=s/a*i.speed,n.velocity.z=o/a*i.speed,this.yaw=Math.atan2(-o/a,s/a),this.state=i.speed>Ns?"run":"walk"):(n.velocity.x*=.82,n.velocity.z*=.82,this.state=e.driving&&!this.order?"wait":"sit"),this.attackT>0&&(this.state="bite"),this.speed=i.speed,e.zombiesNear>0&&this.barkTimer<=0&&(this.barkTimer=2.6+Math.random()*1.8,this.audio.sfx("bark",.9),this.wagBoost=Math.max(this.wagBoost,.8)),this.phase+=t*(2.4+(i.speed>.05?i.speed:0)*2.4),this.pose(t,e,i.speed>.05?i.speed:0)}plan(t){let e=this.body,n=this.order;if(n){if(n.kind==="attack"){let i=n.target;if(!i||i.state==="dead"||i.removed)return this.endOrder(t,"He shakes the last of it off");let s=Math.hypot(i.body.position.x-e.position.x,i.body.position.z-e.position.z);return s<1.45?(this.biteTimer<=0&&(this.biteTimer=.85,this.attackT=.3,i.hit(9+Math.random()*4,e.position),this.audio.sfx("bite",.95),this.wagBoost=1.4),{tx:i.body.position.x,tz:i.body.position.z,speed:0}):{tx:i.body.position.x,tz:i.body.position.z,speed:s>8?gr:5.8}}if(n.kind==="fetch"){let i=n.target;if(!i||i.placed||i.dead)return this.endOrder(t,"Nothing left to fetch");if(this.mouth===i){let a=Math.hypot(t.player.x-e.position.x,t.player.z-e.position.z);return a<2.4?(this.dropForPlayer(t),this.endOrder(t,"He drops it at your feet")):{tx:t.player.x,tz:t.player.z,speed:a>7?gr:Ns}}if(this.mouth)return{tx:t.player.x,tz:t.player.z,speed:Ns};let s=i.body?i.body.position:i.mesh.position,o=Math.hypot(s.x-e.position.x,s.z-e.position.z);return o<1.05?(this.biteItem(i),{tx:s.x,tz:s.z,speed:0}):{tx:s.x,tz:s.z,speed:o>7?gr:Ns}}if(n.kind==="goto"){let i=Math.hypot(n.x-e.position.x,n.z-e.position.z);return i<1.1?this.endOrder(t,null,!0):{tx:n.x,tz:n.z,speed:i>8?gr:Ns}}}return this.heelPlan(t)}heelPlan(t){let e=this.body,n=t.player.x,i=t.player.z;if(t.driving){let u=t.car,f=u.x+2.1,g=u.z+.6;return Math.hypot(f-e.position.x,g-e.position.z)>70&&(e.position.set(f,.6,g),e.velocity.setZero()),{tx:f,tz:g,speed:0}}let s,o,a=n-t.car.x,l=i-t.car.z,c=Math.hypot(a,l);if(c<7&&c>.3&&this.scared<=0)s=n+a/c*2.3,o=i+l/c*2.3;else{let u=e.position.x-n,f=e.position.z-i,g=Math.hypot(u,f)||1;s=n+u/g*zu,o=i+f/g*zu}let h=Math.hypot(e.position.x-n,e.position.z-i);h>2.7?this.moving=!0:h<2&&(this.moving=!1);let d=0;return this.moving&&h>mw&&(d=h>9?gr:h>4.5?Ns:1.6),{tx:s,tz:o,speed:d}}pose(t,e,n){let i=this.body,s=this.mesh;if(!this.riding){s.position.set(i.position.x,i.position.y-.34,i.position.z);let c=this.yaw-s.rotation.y;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;s.rotation.y+=c*kt(t*9,0,1)}let o=n>.05?Math.min(.85,.16+n*.12):0;this.legs.forEach((c,h)=>{let d=Math.sin(this.phase+(h===1||h===2?Math.PI:0));c.rotation.z=d*o,c.rotation.x=(h===0||h===3?1:-1)*.04});let a=this.state==="sit";this.riding||(s.position.y+=a?-.03:Math.abs(Math.sin(this.phase))*.02*(n>.05?1:0));let l=this.wagBoost>0?16:5;if(this.wag=Math.sin(this.phase*l*.35),this.tail.rotation.z=-.7+(this.wagBoost>0?this.wag*.5:this.wag*.22),this.tail.rotation.y=this.wag*.25,this.head){let c=e.eye.x-s.position.x,h=e.eye.z-s.position.z,d=Math.atan2(-h,c)-s.rotation.y,u=Math.hypot(c,h)<6,f=u&&this.state!=="bite"?kt(d,-.7,.7):0;this.head.rotation.y+=(f-this.head.rotation.y)*kt(t*5,0,1);let g=u?kt((e.eye.y-.8)*-.25,-.35,.35):0;this.head.rotation.z+=(g-this.head.rotation.z)*kt(t*5,0,1),this.head.position.x=.44+(this.state==="bite"?.09*Math.abs(Math.sin(this.phase*9)):0)}}endOrder(t,e,n){return this.order=null,this.clearMarker(),n&&(this.audio.sfx("bark",.5),this.wagBoost=1.2),e&&this.hud&&this.hud.toast(e,"good"),this.heelPlan(t)}command(t,e={}){return this.riding&&t!=="heel"?null:t==="heel"?(this.order=null,this.clearMarker(),this.audio.sfx("bark",.6),"heel"):t==="goto"?(this.order={kind:"goto",x:e.x,z:e.z},this.placeMarker(e.x,e.z),this.audio.sfx("bark",.7),this.wagBoost=1.5,"goto"):t==="attack"?(this.order={kind:"attack",target:e.target},this.clearMarker(),this.audio.sfx("growl",.9),"attack"):t==="fetch"?(this.order={kind:"fetch",target:e.target},this.clearMarker(),this.audio.sfx("bark",.8),"fetch"):null}placeMarker(t,e){if(!this.marker){let n=new To(.42,.58,20),i=new Oe({color:16761466,transparent:!0,opacity:.5,depthWrite:!1,side:Qe});this.marker=new at(n,i),this.marker.rotation.x=-Math.PI/2}this.marker.position.set(t,.06,e),this.marker.parent||this.scene.add(this.marker)}clearMarker(){this.marker&&this.marker.parent&&this.marker.parent.remove(this.marker)}biteItem(t){if(!t||this.mouth)return!1;this.audio.sfx("bite",.9),this.wagBoost=1.2,t.body&&(this.world.bodies.includes(t.body)&&this.world.removeBody(t.body),t.carriedBody=t.body,t.body=null),t.mesh.parent&&t.mesh.parent.remove(t.mesh),t.carried="dog";let e=Math.max(...t.def.size)*2,n=Math.min(1,.46/Math.max(.1,e));return t.mesh.scale.setScalar(n),t.mesh.position.set(.14,0,0),t.mesh.quaternion.set(0,0,0,1),this.jaws.add(t.mesh),this.mouth=t,this.hud&&this.hud.toast(`${t.def.label} in his mouth`,"good"),!0}dropForPlayer(t){let e=this.mouth;if(!e)return;let n=this.mesh.position,i=t.player.x,s=t.player.z,o=n.x-i,a=n.z-s,l=Math.hypot(o,a)||1,c=n.x-o/l*.4,h=n.z-a/l*.4;e.mesh.parent&&e.mesh.parent.remove(e.mesh),this.scene.add(e.mesh),e.mesh.scale.setScalar(1),e.mesh.position.set(c,.5,h),e.mesh.quaternion.set(0,0,0,1);let d=e.carriedBody;d&&(d.position.set(c,.5,h),d.velocity.setZero(),d.angularVelocity.setZero(),d.quaternion.set(0,0,0,1),d.wakeUp(),this.world.bodies.includes(d)||this.world.addBody(d),e.body=d,e.carriedBody=null),e.carried=null,this.mouth=null,this.audio.sfx("thud",.55)}ride(t){return this.riding?!1:(this.order=null,this.clearMarker(),this.riding=!0,this.world.bodies.includes(this.body)&&this.world.removeBody(this.body),this.mesh.parent&&this.mesh.parent.remove(this.mesh),t.add(this.mesh),this.mesh.position.set(.42,.34,.62),this.mesh.rotation.set(0,Math.PI/2,0),this.state="sit",this.audio.sfx("bark",.65),!0)}hopOut(t){if(!this.riding)return;this.riding=!1,this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.scene.add(this.mesh),t.updateMatrixWorld();let e=this._p||(this._p=new I);e.set(-1.7,.6,.8).applyMatrix4(t.matrixWorld),this.body.position.set(e.x,Math.max(.6,e.y),e.z),this.body.velocity.setZero(),this.world.bodies.includes(this.body)||this.world.addBody(this.body),this.mesh.position.copy(this.body.position),this.mesh.rotation.set(0,this.yaw,0),this.state="sit"}hurt(t){this.hp=Math.max(0,this.hp-t),this.hurtT=.45,this.audio.sfx("whine",.9),this.hp<25&&this.order&&this.order.kind==="attack"&&(this.order=null,this.scared=6)}pet(){return this.petCooldown>0?!1:(this.petCooldown=5,this.wagBoost=3,this.audio.sfx("bark",.55),!0)}feed(){this.wagBoost=5,this.audio.sfx("bark",.8),this.audio.sfx("pickup",.7)}};var Ou="dusty.leaderboard.v1";function ha(){try{let r=localStorage.getItem(Ou),t=r?JSON.parse(r):[];return Array.isArray(t)?t.filter(e=>e&&typeof e.mile=="number"):[]}catch{return[]}}function ku(r){let t=ha();t.push(r),t.sort((n,i)=>i.mile-n.mile||n.secs-i.secs);let e=t.slice(0,12);try{localStorage.setItem(Ou,JSON.stringify(e))}catch{}return e}function Hu(){let r=ha();return r.length?r[0].mile:0}function uh(r){let t=Math.max(0,Math.round(r||0));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function fh(r,t){if(r){if(!t.length){r.innerHTML='<li class="empty">No miles logged yet \u2014 drive south.</li>';return}r.innerHTML=t.map((e,n)=>`<li><span class="rank">${n+1}</span><span class="mile">Mile ${e.mile}</span><span class="time">${uh(e.secs)}</span><span class="parts">${e.parts||0} parts</span></li>`).join("")}}var gw=1609.34,yw=[{key:"engine",label:"Engine tune",cost:3},{key:"tyres",label:"Off-road tyres",cost:3},{key:"cooling",label:"Cooling fan",cost:4},{key:"tank",label:"Lean-burn carb",cost:4}],xw=["I","II"],yr=document.getElementById("view"),kn=new po({canvas:yr,antialias:!0,powerPreference:"high-performance"});kn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));kn.setSize(window.innerWidth,window.innerHeight);kn.shadowMap.enabled=!0;kn.shadowMap.type=Lo;kn.toneMapping=Sc;kn.toneMappingExposure=1.25;kn.outputColorSpace=Je;var Ze=new go,le=new qe(72,window.innerWidth/window.innerHeight,.03,1200);Ze.add(le);var vw=new Ro(16769720,8217664,.95);Ze.add(vw);var Ve=new ir(16773586,2.6);Ve.position.set(48,74,26);Ve.castShadow=!0;Ve.shadow.mapSize.set(2048,2048);Ve.shadow.camera.near=1;Ve.shadow.camera.far=220;Ve.shadow.camera.left=-48;Ve.shadow.camera.right=48;Ve.shadow.camera.top=48;Ve.shadow.camera.bottom=-48;Ve.shadow.bias=-6e-4;Ve.shadow.normalBias=.02;Ve.shadow.radius=1.5;Ze.add(Ve);Ze.add(Ve.target);var Vu=new ir(11060448,.32);Vu.position.set(-40,30,-50);Ze.add(Vu);var Et=new aa,Zt=new Jo,ph=class{constructor(){this.mats=Eu(),this.world=new $o({gravity:new M(0,-9.82,0)}),this.world.broadphase=new Wo(this.world),this.world.allowSleep=!0,this.world.solver.iterations=10,this.world.defaultContactMaterial.friction=.4,this.world.defaultContactMaterial.restitution=.05;let t=this.mats;t.physBody=new On("body"),t.physPart=new On("part"),t.physCar=new On("car"),this.world.addContactMaterial(new bi(t.physBody,this.world.defaultMaterial,{friction:0,restitution:0})),this.world.addContactMaterial(new bi(t.physPart,this.world.defaultMaterial,{friction:.55,restitution:.08})),this.world.addContactMaterial(new bi(t.physPart,t.physCar,{friction:.5,restitution:.05})),this.scene=Ze,this.camera=le,this.renderer=kn,this.desert=new ta(Ze,this.world,t),this.items=this.desert.items;for(let e of this.items)e.type.endsWith("Can")&&(e.contents=42);this.itemMeshes=this.items.map(e=>e.mesh),this.car=new oa({scene:Ze,world:this.world,mats:t,audio:Zt,items:this.items}),this.player=new ia({camera:le,scene:Ze,world:this.world,mats:t,audio:Zt}),this.player.body.collisionFilterGroup=2,this.grab=new ra({camera:le,scene:Ze,world:this.world,audio:Zt,player:this.player}),this.zombies=new la({scene:Ze,world:this.world,mats:t,houses:this.desert.houses||[],audio:Zt,onBite:(e,n)=>this.takeBite(e,n),onDogBite:e=>this.dog.hurt(e),onDeath:e=>this.dropScrapFrom(e)}),this.dog=new ca({scene:Ze,world:this.world,audio:Zt,hud:Et,mats:t,spawn:{x:this.car.group.position.x+2.8,z:this.car.group.position.z+2.4}}),this.mode="title",this.torch=!1,this.driving=!1,this.welding=!1,this.pouring=!1,this.hudAcc=0,this.showRingsFor=!1,this.health=100,this.hunger=100,this.thirst=100,this.distance=0,this.scrap=0,this.miles=0,this.board=ha(),this.best=Hu(),this.hurtT=0,this.startZ=this.car.chassisBody.position.z,this.lookYaw=0,this.lookPitch=0,this.target=null,this.mountTarget=null,this.weldKey=null,this.weldTime=0,this.unweldKey=null,this.unweldTime=0,this.pourKind=null,this.pourTime=0,this.time=0,this.acc=0,this.lastT=performance.now(),this.muted=!1,this.shakeT=0,this.hintTimer=0,this.hint="The bay has every part \u2014 the shell is out on the street",this.ray=new Po,this.ray.far=3.6,this.center=new gt(0,0),this._v=new I,this._v2=new I,this._fwd=new I,this.keys=new Set,this.mouseL=!1,this.mouseR=!1,this.pointerLocked=!1,this.hadLock=!1,this.lockBlocked=!1,this.input={keys:this.keys},this.wireUI(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),Et.hideLoading()}wireUI(){document.getElementById("startBtn").addEventListener("click",()=>this.begin()),document.getElementById("resumeBtn").addEventListener("click",()=>this.resume()),document.getElementById("restartBtn").addEventListener("click",()=>this.restart()),yr.addEventListener("click",()=>{(this.mode==="play"||this.mode==="drive")&&this.lockPointer()}),window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("mousemove",t=>{this.mode!=="play"&&this.mode!=="drive"||!this.pointerLocked&&this.hadLock||(this.mode==="drive"?(this.lookYaw=kt(this.lookYaw-t.movementX*.0022,-1.45,1.45),this.lookPitch=kt(this.lookPitch-t.movementY*.0022,-.9,.8)):this.player.addLook(t.movementX,t.movementY))}),window.addEventListener("mousedown",t=>{this.mode!=="play"&&this.mode!=="drive"||(t.button===0&&(this.mouseL=!0,this.onPrimary()),t.button===2&&(this.mouseR=!0,this.onSecondary()))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.mouseL=!1,this.endPrimary()),t.button===2&&(this.mouseR=!1,this.endSecondary())}),window.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("wheel",t=>{this.mode==="play"&&this.grab.held&&this.grab.tilt(t.deltaY>0?.12:-.12)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===yr,this.pointerLocked?this.hadLock=!0:this.hadLock&&(this.mode==="play"||this.mode==="drive")&&this.pause()}),document.addEventListener("pointerlockerror",()=>this.onLockBlocked()),window.addEventListener("resize",()=>{le.aspect=window.innerWidth/window.innerHeight,le.updateProjectionMatrix(),kn.setSize(window.innerWidth,window.innerHeight)})}lockPointer(){if(document.pointerLockElement!==yr)try{let t=yr.requestPointerLock();t&&t.catch&&t.catch(()=>this.onLockBlocked())}catch{this.onLockBlocked()}}onLockBlocked(){this.lockBlocked||(this.lockBlocked=!0,Et.toast("Mouse look is free \u2014 move to aim, Esc to pause","warn"))}begin(){Zt.init(),Zt.resume(),Et.screen("none"),Et.show(),this.mode="play",this.lockPointer(),this.hint="Grab a part, take it out to the shell on the street",Et.toast("Every part is in the garage. The shell waits on the street.","good"),this.renderBoards()}pause(){this.mode!=="title"&&(this.mode="pause",this.keys.clear(),this.mouseL=!1,this.mouseR=!1,Et.screen("pause"),this.renderBoards())}resume(){Et.screen("none"),this.mode=this.driving?"drive":"play",this.lockPointer(),Zt.resume()}restart(){location.reload()}onKeyDown(t){if(t.code==="KeyK"&&this.mode==="pause"){this.restart();return}if(t.code==="Escape"){this.mode==="pause"?this.resume():(this.mode==="play"||this.mode==="drive")&&this.pause();return}if(t.code==="KeyM"){this.muted=!this.muted,Zt.setMuted(this.muted),Et.toast(this.muted?"Sound muted":"Sound on");return}this.mode!=="play"&&this.mode!=="drive"||(this.keys.add(t.code),!t.repeat&&(t.code==="KeyE"&&this.interact(),t.code==="KeyQ"&&this.toggleTorch(),t.code==="KeyR"&&this.mode==="play"&&this.grab.rotate(Math.PI/4),t.code==="KeyF"&&this.toggleNearestPanel(),t.code==="KeyU"&&this.unstuck(),t.code==="KeyG"&&this.upgrade(),t.code==="KeyK"&&this.restart(),t.code==="KeyT"&&this.dogOrder(),t.code==="KeyC"&&this.toggleDogRide()))}toggleTorch(){this.driving||(this.torch=!this.torch,this.player.torchOn=this.torch,Zt.sfx("ui"),Et.toast(this.torch?"Welding torch lit":"Torch stowed"))}loop(t){requestAnimationFrame(this.loop);let e=Math.min(.06,(t-this.lastT)/1e3);if(this.lastT=t,this.mode==="play"||this.mode==="drive"){this.acc+=e;let n=1/60,i=0;for(;this.acc>=n&&i<4;)this.tick(n),this.acc-=n,i++;i===4&&(this.acc=0),this.frame(e)}else this.time+=e,this.car.update(e,le),this.player.updateCamera(e,0);this.updateSun(),kn.render(Ze,le)}updateHouseLight(t){let e=this.desert.houseLight;if(!e)return;let n=this.driving?this.car.group.position:this.player.eye,i=this.desert.nearestHouse(n.x,n.z),s=i&&i.dist<7.5;s&&e.position.set(i.house.inside.x,2.3,i.house.inside.z),e.intensity=Ae(e.intensity,s?26:0,6,t)}updateSun(){let t=this.driving?this.car.group.position:this.player.eye;Ve.target.position.set(t.x,0,t.z),Ve.position.set(t.x+48,74,t.z+26),Ve.target.updateMatrixWorld()}tick(t){this.time+=t;let e=this.player;this.driving?this.driveTick(t):(e.update(t,this.input,!this.pouring),this.grab.update(t,this.hoverItem),this.car.updateDriving(t,{throttle:0,brake:0,steer:0})),this.world.step(t),this.updateZombies(t),this.updateDog(t),this.syncItems()}syncItems(){for(let t of this.items){if(t.placed||!t.body)continue;let e=t.body;t.mesh.position.set(e.position.x,e.position.y,e.position.z),t.mesh.quaternion.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w)}}frame(t){if(this.player.sparks.update(t),this.car.update(t,le),this.driving&&this.driveCamera(t),this.findTarget(),this.updateHeld(t),this.updateWeld(t),this.updatePour(t),this.updatePrompts(),this.updateSurvival(t),this.updateHouseLight(t),this.hurtT>0){let e=this.hurtT*.05;le.position.x+=(Math.random()-.5)*e,le.position.y+=(Math.random()-.5)*e,le.rotation.z+=(Math.random()-.5)*e*.5}this.hudTick(t)}findTarget(){if(Ze.updateMatrixWorld(),this.ray.setFromCamera(this.center,le),this.ray.far=30,this.orderTarget=null,this.orderItem=null,this.groundAim=null,!this.driving){for(let o of this.zombies.list){if(o.state==="dead"||o.removed||!o.mesh.parent)continue;let a=this.ray.intersectObject(o.mesh,!0)[0];if(a&&a.distance>2){this.orderTarget={zombie:o,dist:a.distance};break}}if(!this.orderTarget)for(let o of this.ray.intersectObjects(this.itemMeshes,!0)){let a=o.object;for(;a&&!a.userData.item;)a=a.parent;if(!a)continue;let l=a.userData.item;if(!(l.placed||l.carried||l===this.grab.held)){this.orderItem=l;break}}!this.orderTarget&&!this.orderItem&&(this.groundAim=this.groundPoint(26))}this.ray.setFromCamera(this.center,le),this.ray.far=3.6,this.target=null,this.hoverItem=null;let t=1/0,e=[],n=new Map;for(let[o,a]of this.car.slots)e.push(a.item.mesh),n.set(a.item.mesh,o);if(e.length){let o=this.ray.intersectObjects(e,!0);if(o.length){let a=o[0].object;for(;a&&!n.has(a);)a=a.parent;if(a){let l=n.get(a);this.target={kind:"carPart",key:l,dist:o[0].distance},t=o[0].distance}}}let i=this.player.pitch<-.3?this.ray.intersectObject(this.dog.mesh,!0)[0]:null,s=this.ray.intersectObjects(this.itemMeshes,!0);for(let o of s){let a=o.object;for(;a&&!a.userData.item;)a=a.parent;if(!a)continue;let l=a.userData.item;if(!(l.placed||l.carried||l===this.grab.held)){if(o.distance>3.4)break;o.distance<t&&(t=o.distance,this.target={kind:"item",item:l,dist:o.distance},this.hoverItem=l);break}}i&&i.distance<3.4&&i.distance<t-.05&&(this.target={kind:"dog",dist:i.distance},this.hoverItem=null)}groundPoint(t){let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.15)return null;let i=-e.y/n.y;return i<1.2||i>t?null:{x:e.x+n.x*i,z:e.z+n.z*i}}dogOrder(){if(this.driving){Et.toast("Let him out of the car first","warn");return}if(this.dog.riding){Et.toast("He is riding beside you","warn");return}if(this.orderTarget){this.dog.command("attack",{target:this.orderTarget.zombie}),Et.toast("Dog \u2014 get him!","warn");return}let t=this.target&&this.target.kind==="item"?this.target.item:this.orderItem;if(t){let e=t;if(e.def.mass>24){Et.toast("Too heavy for his jaws","warn"),Zt.sfx("error");return}this.dog.command("fetch",{target:e}),Et.toast(`Dog \u2014 fetch the ${e.def.label.toLowerCase()}`,"good");return}if(this.target&&this.target.kind==="dog"){this.dog.command("heel"),Et.toast("He trots back to you","good");return}if(this.groundAim){this.dog.command("goto",this.groundAim),Et.toast("He lopes off to the marker","good");return}Et.toast("Point at the sand, a part, or a zombie","warn")}toggleDogRide(){let t=this.dog;if(t.riding){t.hopOut(this.car.group),Et.toast("He hops out and shakes himself","good");return}if(t.mouth){Et.toast("He has his mouth full \u2014 take it from him first","warn"),Zt.sfx("error");return}if(!this.driving&&Math.hypot(t.body.position.x-this.car.group.position.x,t.body.position.z-this.car.group.position.z)>7){Et.toast("Call him closer to the car","warn"),Zt.sfx("error");return}t.ride(this.car.group),Et.toast("He hops in beside you","good")}dropScrapFrom(t){let e=t.body.position,n=ri("scrap",new I(e.x+.5,.45,e.z+.4),this.mats,this.world,Ze);this.items.push(n),this.itemMeshes.push(n.mesh),Et.toast("Scrap fell out of its coat","good")}updateHeld(t){let e=this.grab.held;if(this.car.showRingsFor=!!e,!e){this.mountTarget=null,this.car.clearGhost();return}if(this.canKind(e)){this.mountTarget=null,this.car.clearGhost();return}if(e.def.mount){le.getWorldDirection(this._fwd);let n=this.car.bestMount(e.type,le.position,this._fwd);this.mountTarget=n,n?this.car.showGhost(e.type,n):this.car.clearGhost()}else this.mountTarget=null,this.car.clearGhost();this.welding||this.player.setState(this.mountTarget?"reach":"carry")}updatePrompts(){let t=this.target,e=this.grab.held,n="",i="";if(this.driving){let s=this.dog.riding?"<kbd>C</kbd> Dog out":"<kbd>C</kbd> Dog in";n=this.car.running?`<kbd>E</kbd> Exit \xB7 ${s}`:`<kbd>E</kbd> Exit \xB7 engine off \xB7 ${s}`,i="active"}else if(this.pouring)n="<kbd>Release</kbd> Stop pouring",i="hot";else if(e){let s=this.canKind(e);s&&this.pourAim()?(n=`<kbd>Hold LMB</kbd> Pour ${s==="fuel"?"fuel":s==="oil"?"oil":"coolant"} \xB7 ${Math.round(e.contents||0)}% left`,i="hot"):this.mountTarget?(n=`<kbd>E</kbd> Place ${e.def.label} \xB7 <kbd>R</kbd> Rotate`,i="active"):e.type==="scrap"&&this.nearCar(4.4)?(n=`<kbd>E</kbd> Salvage scrap \xB7 ${this.scrap} in the pile`,i="active"):e.type==="water"||e.type==="food"?n=`<kbd>LMB</kbd> Consume ${e.def.label} \xB7 <kbd>E</kbd> Drop`:n="<kbd>E</kbd> Drop \xB7 <kbd>R</kbd> Rotate \xB7 <kbd>Wheel</kbd> Tilt"}else if(this.orderTarget)n="<kbd>T</kbd> Send the dog after it",i="hot";else if(this.orderItem&&!this.dog.riding)n="<kbd>T</kbd> Send the dog to fetch it",i="hot";else if(t&&t.kind==="carPart"){let s=this.car.slots.get(t.key),o=_n.find(a=>a.key===t.key);i="active",s.welded?s.pivot?n=`<kbd>F</kbd> ${this.car.panels[t.key]&&this.car.panels[t.key].open?"Close":"Open"} ${o.label} \xB7 <kbd>Hold RMB</kbd> Cut weld`:n="<kbd>Hold RMB</kbd> Cut weld \xB7 <kbd>F</kbd> Open panel":(n=this.torch?`<kbd>Hold LMB</kbd> Weld ${o.label} \xB7 <kbd>E</kbd> Take off`:`<kbd>Q</kbd> Light the torch to weld ${o.label}`,this.torch&&(i="hot"))}else if(t&&t.kind==="dog"){let s=e&&(e.type==="food"||e.type==="water"),o=this.dog.mouth;o?n=`<kbd>E</kbd> Take the ${o.def.label.toLowerCase()} \xB7 <kbd>T</kbd> Recall`:s?n=`<kbd>E</kbd> Give ${e.def.label} to the dog \xB7 <kbd>T</kbd> Recall`:n="<kbd>E</kbd> Pet the dog \xB7 <kbd>T</kbd> Recall",i="active"}else t&&t.kind==="item"?(n=!this.dog.riding&&!this.dog.mouth&&t.item.def.mass<=24?`<kbd>E</kbd> Grab ${t.item.def.label} \xB7 <kbd>T</kbd> Dog fetch`:`<kbd>E</kbd> Grab ${t.item.def.label}`,i="active"):!this.driving&&this.nearCar(3.4)&&this.car.hasSeat?(n="<kbd>E</kbd> Get in the car",i="active"):this.groundAim&&!this.dog.riding&&(n="<kbd>T</kbd> Send the dog there");Et.setPrompt(n),Et.setCrosshair(i)}nearCar(t){return this.car.group.getWorldPosition(this._v),le.position.distanceTo(this._v)<t+1.4}interact(){if(this.driving){this.exitCar();return}let t=this.grab.held;if(this.target&&this.target.kind==="dog"){if(this.dog.mouth){let n=this.dog.mouth.def.label;this.dog.dropForPlayer({player:{x:this.player.eye.x,z:this.player.eye.z}}),Et.toast(`You take the ${n.toLowerCase()}`,"good");return}t&&(t.type==="food"||t.type==="water")?(this.dog.feed(),this.removeItem(t),this.health=kt(this.health+2,0,100),Et.toast("The dog wolfs it down \u2014 good company","good")):this.dog.pet()&&(this.health=kt(this.health+2,0,100),Et.toast("Good dog","good"));return}if(t){if(this.mountTarget){let n=this.mountTarget,i=this.grab.release(!1);this.car.place(i,n),this.car.clearGhost(),this.mountTarget=null,Et.toast(`${i.def.label} fitted \u2014 weld it to lock it in`,"good")}else t.type==="scrap"&&this.nearCar(4.4)?(this.scrap+=1,this.removeItem(t),Zt.sfx("clank",.8),Et.toast(`Scrap salvaged \u2014 ${this.scrap} in the pile`,"good")):this.grab.release(!0);return}let e=this.target;if(e&&e.kind==="item"){this.grab.grab(e.item)&&this.player.setState("carry");return}if(e&&e.kind==="carPart"){let n=this.car.slots.get(e.key);if(n.welded)n.pivot?this.car.togglePanel(e.key):Et.toast("Hold RMB to cut this weld","warn");else{let i=this.car.detach(e.key);i&&this.grab.grab(i)}return}this.nearCar(3.2)&&(this.car.hasSeat?this.enterCar():(Et.toast("Weld a seat in before you can drive","warn"),Zt.sfx("error")))}onPrimary(){if(this.driving)return;let t=this.grab.held;if(t){if(t.type==="water"||t.type==="food"){this.consume(t);return}this.canKind(t)&&this.pourAim()&&this.beginPour()}}endPrimary(){this.pouring&&this.stopPour()}onSecondary(){}endSecondary(){}warnTorch(){this.hintTimer>0||(this.hintTimer=2.2,Et.toast("Light the torch first (Q)","warn"),Zt.sfx("error",.7))}consume(t){t.type==="water"?(this.thirst=kt(this.thirst+34,0,100),Zt.sfx("slosh",1),Et.toast("Water \u2014 thirst restored","good")):(this.hunger=kt(this.hunger+38,0,100),Zt.sfx("pickup",1),Et.toast("Food \u2014 hunger restored","good")),this.removeItem(t)}removeItem(t){this.grab.held===t&&this.grab.release(!1),t.body&&this.world.removeBody(t.body),t.mesh.parent&&t.mesh.parent.remove(t.mesh),t.body=null,t.placed=!0,t.dead=!0;let e=this.items.indexOf(t);e>=0&&this.items.splice(e,1);let n=this.itemMeshes.indexOf(t.mesh);n>=0&&this.itemMeshes.splice(n,1)}updateWeld(t){let e=null,n=null;if(!this.grab.held&&!this.driving){let s=this.target;if(s&&s.kind==="carPart"){let o=this.car.slots.get(s.key);if(!o)return;this.mouseL&&!o.welded?this.torch?(e=s.key,n="weld"):this.warnTorch():this.mouseR&&o.welded&&(e=s.key,n="cut")}}if(!e){this.weldKey&&this.stopWeldFx();return}(e!==this.weldKey||n!==this.weldMode)&&(this.weldKey=e,this.weldMode=n,this.weldTime=0,Zt.startWeld()),this.welding=!0,this.weldTime+=t,this.player.setState("weld"),le.getWorldDirection(this._fwd);let i=this.player.torchTipWorld(this._v);if(Math.random()<.9&&this.player.sparks.emit(i,1,n==="weld"?3.8:2.6,this._fwd),Zt.updateWeld(t,1),n==="weld"){let s=this.car.weld(e,t,.55),o=this.car.slots.get(e);if(Et.showWeld(o?o.progress:0,"Welding"),s){let a=_n.find(l=>l.key===e);this.player.sparks.emit(i,10,5.5,this._fwd),this.stopWeldFx(),Et.toast(`${a.label} welded in place`,"good")}}else{let s=kt(this.weldTime/1.7,0,1);if(Et.showWeld(s,"Cutting weld"),s>=1){let o=this.car.unweld(e);this.stopWeldFx(),o&&this.grab.grab(o),Et.toast("Weld cut \u2014 part in hand","good")}}}stopWeldFx(){Zt.stopWeld(),this.weldKey=null,this.weldMode=null,this.weldTime=0,this.welding=!1,Et.showWeld(null)}canKind(t){return t?t.type==="fuelCan"?"fuel":t.type==="oilCan"?"oil":t.type==="coolantCan"?"coolant":null:null}pourAim(){return this.car.group.getWorldPosition(this._v),le.position.distanceTo(this._v)>5.4?!1:(le.getWorldDirection(this._fwd),this._v2.copy(this._v).sub(le.position).normalize(),this._fwd.dot(this._v2)>.3)}beginPour(){this.pouring||(this.pouring=!0,this.pourKind=this.canKind(this.grab.held),this.player.setState("pour"),Zt.startPour())}stopPour(){this.pouring&&(this.pouring=!1,this.pourKind=null,Zt.stopPour())}updatePour(t){if(!this.pouring)return;let e=this.grab.held;if(!e||!this.canKind(e)||!this.pourAim()||(e.contents||0)<=0){this.stopPour();return}let n=this.canKind(e);if(!this.car.pour(n,26*t)){this.stopPour(),Et.toast("That tank is already full","warn");return}e.contents=Math.max(0,e.contents-22*t),this.player.setState("pour"),Zt.updatePour(t),e.contents<=0&&(this.stopPour(),Et.toast("The can runs dry","warn"))}enterCar(){if(!this.car.hasSeat){Et.toast("Weld a seat in first","warn"),Zt.sfx("error");return}this.grab.held&&this.grab.release(!1),this.car.clearGhost(),this.car.showRingsFor=!1,this.driving=!0,this.mode="drive",this.world.removeBody(this.player.body),this.lookYaw=0,this.lookPitch=0,this.player.setState("drive"),this.player.setHeld(null,0);let t=Math.hypot(this.dog.body.position.x-this.car.group.position.x,this.dog.body.position.z-this.car.group.position.z);!this.dog.riding&&!this.dog.mouth&&t<9&&(this.dog.ride(this.car.group),Et.toast("The dog hops in beside you","good")),Zt.startEngine(),this.car.canStart?this.car.startEngine():this.car.hasEngine?this.car.hasBattery?Et.toast("Out of fuel \u2014 pour some from a red can","warn"):Et.toast("No battery \u2014 the engine will not turn over","warn"):Et.toast("Nothing to start \u2014 weld an engine in","warn"),Zt.setWind(.12)}exitCar(){this.driving=!1,this.mode="play",this.dog.riding&&this.dog.hopOut(this.car.group),this.car.stopEngine(),this.car.running=!1,Zt.stopEngineSound();let t=this.car;t.group.updateMatrixWorld();let e=this._v.set(-2.5,0,.3).applyMatrix4(t.group.matrixWorld),n=this.player.body;n.position.set(e.x,Math.max(.9,e.y+.9),e.z),n.velocity.setZero(),n.angularVelocity.setZero(),this.world.bodies.includes(n)||this.world.addBody(n);let i=t.group.position.x-n.position.x,s=t.group.position.z-n.position.z;this.player.yaw=Math.atan2(-i,-s),this.player.pitch=-.06,this.player.setState("idle"),Zt.setWind(.35),Et.toast("Out of the car")}driveTick(t){let e=this.keys,n=this.car,i=0,s=0,o=0;e.has("KeyW")&&(i+=1),e.has("KeyA")&&(o+=1),e.has("KeyD")&&(o-=1),e.has("Space")&&(s=1),e.has("KeyS")&&(n.driveSpeed>1.4?s=Math.max(s,1):i-=1),n.hasSteering||(o=0),n.updateDriving(t,{throttle:i,steer:o,brake:s}),this.player.setState("drive"),this.player.updateArms(t,0)}driveCamera(t){let e=this.car;e.group.updateMatrixWorld();let n=this._v.set(-.42,.58,.34).applyMatrix4(e.group.matrixWorld);le.position.copy(n);let i=e.group.quaternion;this._fwd.set(0,0,-1).applyQuaternion(i);let s=Math.atan2(-this._fwd.x,-this._fwd.z);this._v2.set(1,0,0).applyQuaternion(i);let o=Math.asin(kt(this._v2.y,-1,1))*.55,a=Math.asin(kt(this._fwd.y,-1,1))*.4;le.rotation.set(0,0,0),le.rotateY(s+this.lookYaw),le.rotateX(a+this.lookPitch),le.rotateZ(o),le.fov=Ae(le.fov,74+kt(e.driveSpeed-8,0,20)*.35,3,t),le.updateProjectionMatrix()}updateDog(t){let e=this.player.eye,n=this.driving?this.car.group.position:e,i=this.dog.body.position,s=0;for(let o of this.zombies.list)o.state==="chase"&&Math.hypot(o.body.position.x-i.x,o.body.position.z-i.z)<16&&s++;this.dog.update(t,{player:{x:n.x,z:n.z},eye:{x:e.x,y:e.y,z:e.z},driving:this.driving,car:{x:this.car.group.position.x,z:this.car.group.position.z},zombiesNear:this.driving?0:s})}updateZombies(t){let e=this.driving?this.car.group.position:this.player.eye,n=this.dog.order,i=n&&n.kind==="attack"&&!this.dog.riding?this.dog.body.position:null;this.zombies.update(t,e,this.driving,i),this.hurtT>0&&(this.hurtT=Math.max(0,this.hurtT-t),this.hurtT===0&&Et.hurt(0))}takeBite(t,e){this.mode==="play"&&(this.health=kt(this.health-e,0,100),this.hurtT=.5,this.shakeT=.3,Et.hurt(1),Zt.sfx("bite",1),this.health<=0&&this.blackout())}nextUpgrade(){for(let t of yw){let e=this.car.upg[t.key]||0;if(e<2)return{...t,level:e,cost:t.cost+e*2}}return null}upgrade(){if(this.driving)return;if(!this.nearCar(4.6)){Et.toast("Bring the scrap to the car","warn");return}let t=this.nextUpgrade();if(!t){Et.toast("The car is fully kitted","good");return}if(this.scrap<t.cost){Et.toast(`${t.label} needs ${t.cost} scrap \u2014 you have ${this.scrap}`,"warn"),Zt.sfx("error",.6);return}this.scrap-=t.cost,this.car.upg[t.key]=t.level+1,this.car.applyGrip(),Zt.sfx("upgrade",1),Et.toast(`${t.label} ${xw[t.level]} fitted`,"good")}logMile(t){this.board=ku({mile:t,secs:this.time,parts:this.car.weldedCount,at:Date.now()}),this.best=this.board.length?this.board[0].mile:t,Et.toast(`Mile ${t} logged to the leaderboard \u2014 ${uh(this.time)}`,"good"),Zt.sfx("ui"),this.renderBoards()}renderBoards(){fh(document.getElementById("boardTitle"),this.board),fh(document.getElementById("boardPause"),this.board);for(let t of["bestVal","bestValPause"]){let e=document.getElementById(t);e&&(e.textContent=this.best?`Mile ${this.best}`:"\u2014")}}updateSurvival(t){this.hintTimer=Math.max(0,this.hintTimer-t),this.hunger=kt(this.hunger-t*.11,0,100),this.thirst=kt(this.thirst-t*.17,0,100);let e=0;this.hunger<=0&&(e+=.8),this.thirst<=0&&(e+=1.4),this.driving&&this.car.heat>112&&(e+=.8),e>0?this.health=kt(this.health-e*t,0,100):this.health=kt(this.health+t*.12,0,100),this.distance=Math.max(this.distance,this.startZ-this.car.chassisBody.position.z);let n=Math.floor(this.distance/gw);n>this.miles&&(this.miles=n,this.logMile(n)),this.health<=0&&this.blackout()}blackout(){this.health=45,this.hunger=Math.max(this.hunger,30),this.thirst=Math.max(this.thirst,30),this.driving&&this.exitCar();let t=this.car.group.position,e=this.player.body;this.world.bodies.includes(e)||this.world.addBody(e),e.position.set(t.x-2.6,1,t.z+.4),e.velocity.setZero(),Et.toast("You blacked out. Someone dragged you back to the car.","warn"),Zt.sfx("thud",1)}unstuck(){this.driving&&this.exitCar();let t=this.car.group.position,e=this.player.body;this.world.bodies.includes(e)||this.world.addBody(e),e.position.set(t.x-3,1.1,t.z+.6),e.velocity.setZero(),e.angularVelocity.setZero(),Et.toast("Unstuck \u2014 back beside the car","good")}toggleNearestPanel(){if(this.driving){this.car.togglePanel("doorL");return}let t=null,e=4.2;for(let n of["doorL","doorR","hood","trunk"]){let i=this.car.slots.get(n);if(!i||!i.welded||!i.pivot)continue;i.item.mesh.getWorldPosition(this._v);let s=le.position.distanceTo(this._v);s<e&&(e=s,t=n)}t?this.car.togglePanel(t):Et.toast("No panel within reach","warn")}hudTick(t){if(this.hudAcc=(this.hudAcc||0)+t,this.hudAcc<.1)return;this.hudAcc=0;let e=this.car,n="Weld the parts onto the chassis";if(this.driving?n=e.running?"W/S drive \xB7 A/D steer \xB7 Space brake":"Engine off \u2014 E to get out":e.weldedCount===0?n="Parts are scattered in the sand around the shell":e.wheelCount<4?n=`Wheels welded: ${e.wheelCount}/4`:e.hasEngine?e.fluids.fuel<5?n="Pour fuel from a red can":e.hasSeat?n="E to get in \xB7 follow the road south":n="Weld a seat in to drive":n="Weld the engine into the bay",!this.driving&&this.nearCar(4.6)){let o=this.nextUpgrade();o&&this.scrap>=o.cost&&(n=`G fit ${o.label} (${o.cost} scrap)`)}if(this.driving){let o=this.desert.nearestHouse(e.group.position.x,e.group.position.z);o&&o.dist<34&&(n="House ahead \u2014 stop for scrap")}this.zombies.awakeCount>0&&!this.driving&&(n="They are awake \u2014 get clear");let i=this.dog.order;i&&!this.driving&&(n=i.kind==="attack"?"Dog is on him":i.kind==="fetch"?"Dog is fetching":"Dog is off to the marker");let s="Bare shell";e.wheelCount===4&&e.hasEngine?s=e.running?"Running":"Ready":(e.wheelCount>0||e.weldedCount>0)&&(s="In progress"),e.stalled&&(s="Stalled"),e.heat>100&&(s="Overheating"),Et.update({distance:this.distance,weldedCount:e.weldedCount,totalMounts:Fu,hint:n,health:this.health,hunger:this.hunger,thirst:this.thirst,fuel:e.fluids.fuel,oil:e.fluids.oil,coolant:e.fluids.coolant,heat:e.heat,carState:s,driving:this.driving,speedKmh:e.driveSpeed*3.6,gear:this.keys.has("KeyS")&&e.driveSpeed<1.4?"R":e.driveSpeed<.4?"N":"D",scrap:this.scrap,miles:this.miles,best:this.best,upg:e.upg,zombies:this.zombies.awakeCount})}},_w=new ph;window.game=_w;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
