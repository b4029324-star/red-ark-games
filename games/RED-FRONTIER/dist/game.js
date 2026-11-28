(()=>{var Jt=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(n){throw e=[n],n}};var qf=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Fn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ke(s,t,e){return Math.max(t,Math.min(e,s))}function ch(s,t){return(s%t+t)%t}function Dp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Np(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function Up(s,t,e,n){return sr(s,t,1-Math.exp(-e*n))}function Op(s,t=1){return t-Math.abs(ch(s,t*2)-t)}function zp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Fp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Hp(s,t){return s+Math.random()*(t-s)}function kp(s){return s*(.5-Math.random())}function Gp(s){s!==void 0&&(td=s);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vp(s){return s*ir}function Wp(s){return s*hr}function Xp(s){return(s&s-1)===0&&s!==0}function Yp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $p(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*l,c*u,c*d,a*h);break;case"YZY":s.set(c*d,a*l,c*u,a*h);break;case"ZXZ":s.set(c*u,c*d,a*l,a*h);break;case"XZX":s.set(a*l,c*m,c*f,a*h);break;case"YXY":s.set(c*f,a*l,c*m,a*h);break;case"ZYZ":s.set(c*m,c*f,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function mu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kp(){let s=Mo("canvas");return s.style.display="block",s}function mo(s){s in ed||(ed[s]=!0,console.warn(s))}function Zp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function xs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ya(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function qa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ka(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){bi.fromArray(s,r);let a=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),c=t.dot(bi),h=e.dot(bi),l=n.dot(bi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}function cc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function dm(s,t,e,n,i,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===mi,a),c===null)return null;Xr.copy(a),Xr.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Xr);return h<e.near||h>e.far?null:{distance:h,point:Xr.clone(),object:s}}function Yr(s,t,e,n,i,r,o,a,c,h){s.getVertexPosition(a,kr),s.getVertexPosition(c,Gr),s.getVertexPosition(h,Vr);let l=dm(s,t,e,n,kr,Gr,Vr,md);if(l){let u=new S;di.getBarycoord(md,kr,Gr,Vr,u),i&&(l.uv=di.getInterpolatedAttribute(i,a,c,h,u,new it)),r&&(l.uv1=di.getInterpolatedAttribute(r,a,c,h,u,new it)),o&&(l.normal=di.getInterpolatedAttribute(o,a,c,h,u,new S),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new S,materialIndex:0};di.getNormal(kr,Gr,Vr,d.normal),l.face=d,l.barycoord=u}return l}function bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let n=bs(s[e]);for(let i in n)t[i]=n[i]}return t}function um(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}function yu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ym(s){let t=new WeakMap;function e(a,c){let h=a.array,l=a.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,l),a.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){let l=c.array,u=c.updateRanges;if(s.bindBuffer(h,a),u.length===0)s.bufferSubData(h,0,l);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(h,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:i,remove:r,update:o}}function Qg(s,t,e,n,i,r,o){let a=new pt(0),c=r===!0?0:1,h,l,u=null,d=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,M=m(v);M===null?g(a,c):M&&M.isColor&&(g(M,1),_=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===ta)?(l===void 0&&(l=new st(new Bt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:bs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Ai.copy(_.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(Ai)),l.material.toneMapped=ce.getTransfer(M.colorSpace)!==ge,(u!==M||d!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new st(new ve(2,2),new yn({name:"BackgroundMaterial",uniforms:bs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ce.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function g(v,_){v.getRGB($r,xu(s)),n.buffers.color.setClear($r.r,$r.g,$r.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:x,addToRenderList:p}}function tx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,E,H,k,z){let P=!1,C=u(k,H,E);r!==C&&(r=C,h(r.object)),P=f(y,k,H,z),P&&m(y,k,H,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(y,E,H,k),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function l(y){return s.deleteVertexArray(y)}function u(y,E,H){let k=H.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let P=z[E.id];P===void 0&&(P={},z[E.id]=P);let C=P[k];return C===void 0&&(C=d(c()),P[k]=C),C}function d(y){let E=[],H=[],k=[];for(let z=0;z<e;z++)E[z]=0,H[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:H,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,E,H,k){let z=r.attributes,P=E.attributes,C=0,V=H.getAttributes();for(let B in V)if(V[B].location>=0){let K=z[B],at=P[B];if(at===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),K===void 0||K.attribute!==at||at&&K.data!==at.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function m(y,E,H,k){let z={},P=E.attributes,C=0,V=H.getAttributes();for(let B in V)if(V[B].location>=0){let K=P[B];K===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let at={};at.attribute=K,K&&K.data&&(at.data=K.data),z[B]=at,C++}r.attributes=z,r.attributesNum=C,r.index=k}function x(){let y=r.newAttributes;for(let E=0,H=y.length;E<H;E++)y[E]=0}function p(y){g(y,0)}function g(y,E){let H=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;H[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),z[y]!==E&&(s.vertexAttribDivisor(y,E),z[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let H=0,k=E.length;H<k;H++)E[H]!==y[H]&&(s.disableVertexAttribArray(H),E[H]=0)}function _(y,E,H,k,z,P,C){C===!0?s.vertexAttribIPointer(y,E,H,z,P):s.vertexAttribPointer(y,E,H,k,z,P)}function M(y,E,H,k){x();let z=k.attributes,P=H.getAttributes(),C=E.defaultAttributeValues;for(let V in P){let B=P[V];if(B.location>=0){let j=z[V];if(j===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let K=j.normalized,at=j.itemSize,Q=t.get(j);if(Q===void 0)continue;let Vt=Q.buffer,q=Q.type,rt=Q.bytesPerElement,Rt=q===s.INT||q===s.UNSIGNED_INT||j.gpuType===Ql;if(j.isInterleavedBufferAttribute){let _t=j.data,Ht=_t.stride,Ft=j.offset;if(_t.isInstancedInterleavedBuffer){for(let Yt=0;Yt<B.locationSize;Yt++)g(B.location+Yt,_t.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Yt=0;Yt<B.locationSize;Yt++)p(B.location+Yt);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let Yt=0;Yt<B.locationSize;Yt++)_(B.location+Yt,at/B.locationSize,q,K,Ht*rt,(Ft+at/B.locationSize*Yt)*rt,Rt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<B.locationSize;_t++)g(B.location+_t,j.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let _t=0;_t<B.locationSize;_t++)_(B.location+_t,at/B.locationSize,q,K,at*rt,at/B.locationSize*_t*rt,Rt)}}else if(C!==void 0){let K=C[V];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(B.location,K);break;case 3:s.vertexAttrib3fv(B.location,K);break;case 4:s.vertexAttrib4fv(B.location,K);break;default:s.vertexAttrib1fv(B.location,K)}}}}v()}function L(){D();for(let y in n){let E=n[y];for(let H in E){let k=E[H];for(let z in k)l(k[z].object),delete k[z];delete E[H]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let H in E){let k=E[H];for(let z in k)l(k[z].object),delete k[z];delete E[H]}delete n[y.id]}function R(y){for(let E in n){let H=n[E];if(H[y.id]===void 0)continue;let k=H[y.id];for(let z in k)l(k[z].object),delete k[z];delete H[y.id]}}function D(){W(),o=!0,r!==i&&(r=i,h(r.object))}function W(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:W,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function ex(s,t,e){let n;function i(h){n=h}function r(h,l){s.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,u){u!==0&&(s.drawArraysInstanced(n,h,l,u),e.update(l,n,u))}function a(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];e.update(f,n,1)}function c(h,l,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)o(h[m],l[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,l,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=l[x];for(let x=0;x<d.length;x++)e.update(m,n,d[x])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==In&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==jn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==zn&&!D)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let R=t.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:L,maxSamples:I}}function ix(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Kn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?l(null):h();else{let v=r?0:n,_=v*4,M=g.clippingState||null;c.value=M,M=l(m,d,_,f);for(let L=0;L!==_;++L)M[L]=e[L];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,M=f;_!==x;++_,M+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function sx(s){let t=new WeakMap;function e(o,a){return a===Nc?o.mapping=vs:a===Uc&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Uc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new ml(c.height);return h.fromEquirectangularTexture(s,o),t.set(o,h),o.addEventListener("dispose",i),e(h.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function rx(s){let t=[],e=[],n=[],i=s,r=s-ps+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ps?c=yd[o-s+ps-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,u=1+h,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,m=6,x=3,p=2,g=1,v=new Float32Array(x*m*f),_=new Float32Array(p*m*f),M=new Float32Array(g*m*f);for(let I=0;I<f;I++){let R=I%3*2/3-1,D=I>2?0:-1,W=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];v.set(W,x*m*I),_.set(d,p*m*I);let y=[I,I,I,I,I,I];M.set(y,g*m*I)}let L=new Ce;L.setAttribute("position",new De(v,x)),L.setAttribute("uv",new De(_,p)),L.setAttribute("faceIndex",new De(M,g)),t.push(L),i>ps&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Md(s,t,e){let n=new Qn(s,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ox(s,t,e){let n=new Float32Array(Pi),i=new S(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:lh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function wd(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ed(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function ax(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Nc||c===Uc,l=c===vs||c===Ms;if(h||l){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Io(s)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||l&&f&&i(f)?(e===null&&(e=new Io(s)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function lx(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],s.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,M=v.length;_<M;_+=3){let L=v[_+0],I=v[_+1],R=v[_+2];d.push(L,I,I,R,R,L)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,M=v.length/3-1;_<M;_+=3){let L=_+0,I=_+1,R=_+2;d.push(L,I,I,R,R,L)}}else return;let p=new(mu(d)?To:So)(d,1);p.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function l(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function hx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function h(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function l(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,n,1)}function u(d,f,m,x){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)h(d[g]/o,f[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let g=0;for(let v=0;v<m;v++)g+=f[v];for(let v=0;v<x.length;v++)e.update(g,n,x[v])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function dx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ux(s,t,e){let n=new WeakMap,i=new ue;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==u){let W=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",W)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,L=1;M>t.maxTextureSize&&(L=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let I=new Float32Array(M*L*4*u),R=new Eo(I,M,L,u);R.type=zn,R.needsUpdate=!0;let D=_*4;for(let y=0;y<u;y++){let E=p[y],H=g[y],k=v[y],z=M*L*4*y;for(let P=0;P<E.count;P++){let C=P*D;f===!0&&(i.fromBufferAttribute(E,P),I[z+C+0]=i.x,I[z+C+1]=i.y,I[z+C+2]=i.z,I[z+C+3]=0),m===!0&&(i.fromBufferAttribute(H,P),I[z+C+4]=i.x,I[z+C+5]=i.y,I[z+C+6]=i.z,I[z+C+7]=0),x===!0&&(i.fromBufferAttribute(k,P),I[z+C+8]=i.x,I[z+C+9]=i.y,I[z+C+10]=i.z,I[z+C+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new it(M,L)},n.set(a,d),a.addEventListener("dispose",W)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function fx(s,t,e,n){let i=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,u=t.get(c,l);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return u}function o(){i=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}function Ps(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sd[i];if(r===void 0&&(r=new Float32Array(i),Sd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function na(s,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function px(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function yx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Cd.set(n),s.uniformMatrix2fv(this.addr,!1,Cd),Oe(e,n)}}function _x(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Rd.set(n),s.uniformMatrix3fv(this.addr,!1,Rd),Oe(e,n)}}function vx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Ad.set(n),s.uniformMatrix4fv(this.addr,!1,Ad),Oe(e,n)}}function Mx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Sx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Cx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bd.compareFunction=pu,r=bd):r=_u,e.setTexture2D(t||r,i)}function Ix(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mu,i)}function Px(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wu,i)}function Lx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vu,i)}function Dx(s){switch(s){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return yx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return Mx;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return bx;case 5125:return Sx;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}function Nx(s,t){s.uniform1fv(this.addr,t)}function Ux(s,t){let e=Ps(t,this.size,2);s.uniform2fv(this.addr,e)}function Ox(s,t){let e=Ps(t,this.size,3);s.uniform3fv(this.addr,e)}function zx(s,t){let e=Ps(t,this.size,4);s.uniform4fv(this.addr,e)}function Fx(s,t){let e=Ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Bx(s,t){let e=Ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Hx(s,t){let e=Ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kx(s,t){s.uniform1iv(this.addr,t)}function Gx(s,t){s.uniform2iv(this.addr,t)}function Vx(s,t){s.uniform3iv(this.addr,t)}function Wx(s,t){s.uniform4iv(this.addr,t)}function Xx(s,t){s.uniform1uiv(this.addr,t)}function Yx(s,t){s.uniform2uiv(this.addr,t)}function qx(s,t){s.uniform3uiv(this.addr,t)}function $x(s,t){s.uniform4uiv(this.addr,t)}function Kx(s,t,e){let n=this.cache,i=t.length,r=na(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||_u,r[o])}function Zx(s,t,e){let n=this.cache,i=t.length,r=na(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Mu,r[o])}function Jx(s,t,e){let n=this.cache,i=t.length,r=na(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||wu,r[o])}function jx(s,t,e){let n=this.cache,i=t.length,r=na(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||vu,r[o])}function Qx(s){switch(s){case 5126:return Nx;case 35664:return Ux;case 35665:return Ox;case 35666:return zx;case 35674:return Fx;case 35675:return Bx;case 35676:return Hx;case 5124:case 35670:return kx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return Yx;case 36295:return qx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return jx}}function Id(s,t){s.seq.push(t),s.map[t.id]=t}function ty(s,t,e){let n=s.name,i=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),o=xc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===i){Id(e,h===void 0?new gl(a,s,t):new xl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new yl(a),Id(e,u)),e=u}}}function Pd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function iy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function sy(s){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(s),n;switch(t===e?n="":t===_o&&e===yo?n="LinearDisplayP3ToLinearSRGB":t===yo&&e===_o&&(n="LinearSRGBToLinearDisplayP3"),s){case xi:case ea:return[n,"LinearTransferOETF"];case _e:case ah:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ld(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+iy(s.getShaderSource(t),o)}else return i}function ry(s,t){let e=sy(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function oy(s,t){let e;switch(t){case gp:e="Linear";break;case xp:e="Reinhard";break;case yp:e="Cineon";break;case jl:e="ACESFilmic";break;case vp:e="AgX";break;case Mp:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ay(){ce.getLuminanceCoefficients(Zr);let s=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function ly(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function nr(s){return s!==""}function Dd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function _l(s){return s.replace(dy,fy)}function fy(s,t){let e=$t[t];if(e===void 0){let n=uy.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}function Ud(s){return s.replace(py,my)}function my(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Od(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function xy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vs:case Ms:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yy(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function _y(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jl:t="ENVMAP_BLENDING_MULTIPLY";break;case pp:t="ENVMAP_BLENDING_MIX";break;case mp:t="ENVMAP_BLENDING_ADD";break}return t}function vy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function My(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=gy(e),h=xy(e),l=yy(e),u=_y(e),d=vy(e),f=cy(e),m=ly(r),x=i.createProgram(),p,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`)):(p=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),g=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?$t.tonemapping_pars_fragment:"",e.toneMapping!==pi?oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,ry("linearToOutputTexel",e.outputColorSpace),ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=_l(o),o=Dd(o,e),o=Nd(o,e),a=_l(a),a=Dd(a,e),a=Nd(a,e),o=Ud(o),a=Ud(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=v+p+o,M=v+g+a,L=Pd(i,i.VERTEX_SHADER,_),I=Pd(i,i.FRAGMENT_SHADER,M);i.attachShader(x,L),i.attachShader(x,I),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(E){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(L).trim(),z=i.getShaderInfoLog(I).trim(),P=!0,C=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,L,I);else{let V=Ld(i,L,"vertex"),B=Ld(i,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+V+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||z==="")&&(C=!1);C&&(E.diagnostics={runnable:P,programLog:H,vertexShader:{log:k,prefix:p},fragmentShader:{log:z,prefix:g}})}i.deleteShader(L),i.deleteShader(I),D=new ys(i,x),W=hy(i,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let W;this.getAttributes=function(){return W===void 0&&R(this),W};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,ey)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ny++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=I,this}function Ey(s,t,e,n,i,r,o){let a=new bo,c=new vl,h=new Set,l=[],u=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,f=i.vertexTextures,m=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,E,H,k,z){let P=k.fog,C=z.geometry,V=y.isMeshStandardMaterial?k.environment:null,B=(y.isMeshStandardMaterial?e:t).get(y.envMap||V),j=B&&B.mapping===ta?B.image.height:null,K=x[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let at=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=at!==void 0?at.length:0,Vt=0;C.morphAttributes.position!==void 0&&(Vt=1),C.morphAttributes.normal!==void 0&&(Vt=2),C.morphAttributes.color!==void 0&&(Vt=3);let q,rt,Rt,_t;if(K){let Qe=On[K];q=Qe.vertexShader,rt=Qe.fragmentShader}else q=y.vertexShader,rt=y.fragmentShader,c.update(y),Rt=c.getVertexShaderID(y),_t=c.getFragmentShaderID(y);let Ht=s.getRenderTarget(),Ft=z.isInstancedMesh===!0,Yt=z.isBatchedMesh===!0,Zt=!!y.map,tt=!!y.matcap,A=!!B,mt=!!y.aoMap,ft=!!y.lightMap,ot=!!y.bumpMap,gt=!!y.normalMap,Nt=!!y.displacementMap,wt=!!y.emissiveMap,T=!!y.metalnessMap,w=!!y.roughnessMap,G=y.anisotropy>0,Z=y.clearcoat>0,et=y.dispersion>0,J=y.iridescence>0,Pt=y.sheen>0,xt=y.transmission>0,Tt=G&&!!y.anisotropyMap,ee=Z&&!!y.clearcoatMap,ct=Z&&!!y.clearcoatNormalMap,At=Z&&!!y.clearcoatRoughnessMap,Wt=J&&!!y.iridescenceMap,Xt=J&&!!y.iridescenceThicknessMap,Ct=Pt&&!!y.sheenColorMap,ne=Pt&&!!y.sheenRoughnessMap,qt=!!y.specularMap,pe=!!y.specularColorMap,U=!!y.specularIntensityMap,Et=xt&&!!y.transmissionMap,$=xt&&!!y.thicknessMap,nt=!!y.gradientMap,vt=!!y.alphaMap,bt=y.alphaTest>0,ie=!!y.alphaHash,Pe=!!y.extensions,je=pi;y.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(je=s.toneMapping);let se={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:rt,defines:y.defines,customVertexShaderID:Rt,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Yt,batchingColor:Yt&&z._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&z.instanceColor!==null,instancingMorph:Ft&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ht===null?s.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:xi,alphaToCoverage:!!y.alphaToCoverage,map:Zt,matcap:tt,envMap:A,envMapMode:A&&B.mapping,envMapCubeUVHeight:j,aoMap:mt,lightMap:ft,bumpMap:ot,normalMap:gt,displacementMap:f&&Nt,emissiveMap:wt,normalMapObjectSpace:gt&&y.normalMapType===Sp,normalMapTangentSpace:gt&&y.normalMapType===oh,metalnessMap:T,roughnessMap:w,anisotropy:G,anisotropyMap:Tt,clearcoat:Z,clearcoatMap:ee,clearcoatNormalMap:ct,clearcoatRoughnessMap:At,dispersion:et,iridescence:J,iridescenceMap:Wt,iridescenceThicknessMap:Xt,sheen:Pt,sheenColorMap:Ct,sheenRoughnessMap:ne,specularMap:qt,specularColorMap:pe,specularIntensityMap:U,transmission:xt,transmissionMap:Et,thicknessMap:$,gradientMap:nt,opaque:y.transparent===!1&&y.blending===fi&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:bt,alphaHash:ie,combine:y.combine,mapUv:Zt&&p(y.map.channel),aoMapUv:mt&&p(y.aoMap.channel),lightMapUv:ft&&p(y.lightMap.channel),bumpMapUv:ot&&p(y.bumpMap.channel),normalMapUv:gt&&p(y.normalMap.channel),displacementMapUv:Nt&&p(y.displacementMap.channel),emissiveMapUv:wt&&p(y.emissiveMap.channel),metalnessMapUv:T&&p(y.metalnessMap.channel),roughnessMapUv:w&&p(y.roughnessMap.channel),anisotropyMapUv:Tt&&p(y.anisotropyMap.channel),clearcoatMapUv:ee&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(y.sheenRoughnessMap.channel),specularMapUv:qt&&p(y.specularMap.channel),specularColorMapUv:pe&&p(y.specularColorMap.channel),specularIntensityMapUv:U&&p(y.specularIntensityMap.channel),transmissionMapUv:Et&&p(y.transmissionMap.channel),thicknessMapUv:$&&p(y.thicknessMap.channel),alphaMapUv:vt&&p(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||G),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!C.attributes.uv&&(Zt||vt),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:z.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Vt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:je,decodeVideoTexture:Zt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===fe,flipSided:y.side===Ye,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=h.has(1),se.vertexUv2s=h.has(2),se.vertexUv3s=h.has(3),h.clear(),se}function v(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let H in y.defines)E.push(H),E.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(_(E,y),M(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function M(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),y.push(a.mask)}function L(y){let E=x[y.type],H;if(E){let k=On[E];H=fm.clone(k.uniforms)}else H=y.uniforms;return H}function I(y,E){let H;for(let k=0,z=l.length;k<z;k++){let P=l[k];if(P.cacheKey===E){H=P,++H.usedTimes;break}}return H===void 0&&(H=new My(s,E,y,r),l.push(H)),H}function R(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),y.destroy()}}function D(y){c.remove(y)}function W(){c.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:L,acquireProgram:I,releaseProgram:R,releaseShaderCache:D,programs:l,dispose:W}}function by(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Sy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function zd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function a(u,d,f,m,x,p){let g=o(u,d,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function c(u,d,f,m,x,p){let g=o(u,d,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function h(u,d){e.length>1&&e.sort(u||Sy),n.length>1&&n.sort(d||zd),i.length>1&&i.sort(d||zd)}function l(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:l,sort:h}}function Ty(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Fd,s.set(n,[o])):i>=r.length?(o=new Fd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ay(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new pt};break;case"SpotLight":e={position:new S,direction:new S,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new S,halfWidth:new S,halfHeight:new S};break}return s[t.id]=e,e}}}function Ry(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Iy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Py(s){let t=new Ay,e=Ry(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new S);let i=new S,r=new re,o=new re;function a(h){let l=0,u=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,v=0,_=0,M=0,L=0,I=0,R=0;h.sort(Iy);for(let W=0,y=h.length;W<y;W++){let E=h[W],H=E.color,k=E.intensity,z=E.distance,P=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)l+=H.r*k,u+=H.g*k,d+=H.b*k;else if(E.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(E.sh.coefficients[C],k);R++}else if(E.isDirectionalLight){let C=t.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,B=e.get(E);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=E.shadow.matrix,v++}n.directional[f]=C,f++}else if(E.isSpotLight){let C=t.get(E);C.position.setFromMatrixPosition(E.matrixWorld),C.color.copy(H).multiplyScalar(k),C.distance=z,C.coneCos=Math.cos(E.angle),C.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),C.decay=E.decay,n.spot[x]=C;let V=E.shadow;if(E.map&&(n.spotLightMap[L]=E.map,L++,V.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[x]=V.matrix,E.castShadow){let B=e.get(E);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=P,M++}x++}else if(E.isRectAreaLight){let C=t.get(E);C.color.copy(H).multiplyScalar(k),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=C,p++}else if(E.isPointLight){let C=t.get(E);if(C.color.copy(E.color).multiplyScalar(E.intensity),C.distance=E.distance,C.decay=E.decay,E.castShadow){let V=E.shadow,B=e.get(E);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=C,m++}else if(E.isHemisphereLight){let C=t.get(E);C.skyColor.copy(E.color).multiplyScalar(k),C.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[g]=C,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==p||D.hemiLength!==g||D.numDirectionalShadows!==v||D.numPointShadows!==_||D.numSpotShadows!==M||D.numSpotMaps!==L||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,D.directionalLength=f,D.pointLength=m,D.spotLength=x,D.rectAreaLength=p,D.hemiLength=g,D.numDirectionalShadows=v,D.numPointShadows=_,D.numSpotShadows=M,D.numSpotMaps=L,D.numLightProbes=R,n.version=Cy++)}function c(h,l){let u=0,d=0,f=0,m=0,x=0,p=l.matrixWorldInverse;for(let g=0,v=h.length;g<v;g++){let _=h[g];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(_.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Bd(s){let t=new Py(s),e=[],n=[];function i(l){h.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ly(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Bd(s),t.set(i,[a])):r>=o.length?(a=new Bd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Uy(s,t,e){let n=new ur,i=new it,r=new it,o=new ue,a=new wl({depthPacking:bp}),c=new El,h={},l=e.maxTextureSize,u={[mi]:Ye,[Ye]:mi,[fe]:fe},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let g=this.type;this.render=function(I,R,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let W=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),H=s.state;H.setBlending(ui),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let k=g!==$n&&this.type===$n,z=g===$n&&this.type!==$n;for(let P=0,C=I.length;P<C;P++){let V=I[P],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let j=B.getFrameExtents();if(i.multiply(j),r.copy(B.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/j.x),i.x=r.x*j.x,B.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/j.y),i.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||k===!0||z===!0){let at=this.type!==$n?{minFilter:tn,magFilter:tn}:{};B.map!==null&&B.map.dispose(),B.map=new Qn(i.x,i.y,at),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let K=B.getViewportCount();for(let at=0;at<K;at++){let Q=B.getViewport(at);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),H.viewport(o),B.updateMatrices(V,at),n=B.getFrustum(),M(R,D,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===$n&&v(B,D),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(W,y,E)};function v(I,R){let D=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Qn(i.x,i.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(R,null,D,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(R,null,D,f,x,null)}function _(I,R,D,W){let y=null,E=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(E!==void 0)y=E;else if(y=D.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=y.uuid,k=R.uuid,z=h[H];z===void 0&&(z={},h[H]=z);let P=z[k];P===void 0&&(P=y.clone(),z[k]=P,R.addEventListener("dispose",L)),y=P}if(y.visible=R.visible,y.wireframe=R.wireframe,W===$n?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=s.properties.get(y);H.light=D}return y}function M(I,R,D,W,y){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===$n)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);let k=t.update(I),z=I.material;if(Array.isArray(z)){let P=k.groups;for(let C=0,V=P.length;C<V;C++){let B=P[C],j=z[B.materialIndex];if(j&&j.visible){let K=_(I,j,W,y);I.onBeforeShadow(s,I,R,D,k,K,B),s.renderBufferDirect(D,null,k,K,I,B),I.onAfterShadow(s,I,R,D,k,K,B)}}}else if(z.visible){let P=_(I,z,W,y);I.onBeforeShadow(s,I,R,D,k,P,null),s.renderBufferDirect(D,null,k,P,I,null),I.onAfterShadow(s,I,R,D,k,P,null)}}let H=I.children;for(let k=0,z=H.length;k<z;k++)M(H[k],R,D,W,y)}function L(I){I.target.removeEventListener("dispose",L);for(let D in h){let W=h[D],y=I.target.uuid;y in W&&(W[y].dispose(),delete W[y])}}}function zy(s){function t(){let U=!1,Et=new ue,$=null,nt=new ue(0,0,0,0);return{setMask:function(vt){$!==vt&&!U&&(s.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){U=vt},setClear:function(vt,bt,ie,Pe,je){je===!0&&(vt*=Pe,bt*=Pe,ie*=Pe),Et.set(vt,bt,ie,Pe),nt.equals(Et)===!1&&(s.clearColor(vt,bt,ie,Pe),nt.copy(Et))},reset:function(){U=!1,$=null,nt.set(-1,0,0,0)}}}function e(){let U=!1,Et=!1,$=null,nt=null,vt=null;return{setReversed:function(bt){Et=bt},setTest:function(bt){bt?Rt(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(bt){$!==bt&&!U&&(s.depthMask(bt),$=bt)},setFunc:function(bt){if(Et&&(bt=Oy[bt]),nt!==bt){switch(bt){case Ac:s.depthFunc(s.NEVER);break;case Rc:s.depthFunc(s.ALWAYS);break;case Cc:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case Ic:s.depthFunc(s.EQUAL);break;case Pc:s.depthFunc(s.GEQUAL);break;case Lc:s.depthFunc(s.GREATER);break;case Dc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=bt}},setLocked:function(bt){U=bt},setClear:function(bt){vt!==bt&&(s.clearDepth(bt),vt=bt)},reset:function(){U=!1,$=null,nt=null,vt=null}}}function n(){let U=!1,Et=null,$=null,nt=null,vt=null,bt=null,ie=null,Pe=null,je=null;return{setTest:function(se){U||(se?Rt(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(se){Et!==se&&!U&&(s.stencilMask(se),Et=se)},setFunc:function(se,Qe,Gn){($!==se||nt!==Qe||vt!==Gn)&&(s.stencilFunc(se,Qe,Gn),$=se,nt=Qe,vt=Gn)},setOp:function(se,Qe,Gn){(bt!==se||ie!==Qe||Pe!==Gn)&&(s.stencilOp(se,Qe,Gn),bt=se,ie=Qe,Pe=Gn)},setLocked:function(se){U=se},setClear:function(se){je!==se&&(s.clearStencil(se),je=se)},reset:function(){U=!1,Et=null,$=null,nt=null,vt=null,bt=null,ie=null,Pe=null,je=null}}}let i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,h={},l={},u=new WeakMap,d=[],f=null,m=!1,x=null,p=null,g=null,v=null,_=null,M=null,L=null,I=new pt(0,0,0),R=0,D=!1,W=null,y=null,E=null,H=null,k=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,C=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=C>=1):V.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=C>=2);let B=null,j={},K=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),Q=new ue().fromArray(K),Vt=new ue().fromArray(at);function q(U,Et,$,nt){let vt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(U,bt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<$;ie++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Et,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(Et+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return bt}let rt={};rt[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Rt(s.DEPTH_TEST),r.setFunc(_s),ft(!1),ot(Yh),Rt(s.CULL_FACE),A(ui);function Rt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function _t(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ht(U,Et){return l[U]!==Et?(s.bindFramebuffer(U,Et),l[U]=Et,U===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=Et),U===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=Et),!0):!1}function Ft(U,Et){let $=d,nt=!1;if(U){$=u.get(Et),$===void 0&&($=[],u.set(Et,$));let vt=U.textures;if($.length!==vt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,ie=vt.length;bt<ie;bt++)$[bt]=s.COLOR_ATTACHMENT0+bt;$.length=vt.length,nt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,nt=!0);nt&&s.drawBuffers($)}function Yt(U){return f!==U?(s.useProgram(U),f=U,!0):!1}let Zt={[Ii]:s.FUNC_ADD,[Jf]:s.FUNC_SUBTRACT,[jf]:s.FUNC_REVERSE_SUBTRACT};Zt[Qf]=s.MIN,Zt[tp]=s.MAX;let tt={[ep]:s.ZERO,[np]:s.ONE,[ip]:s.SRC_COLOR,[Sc]:s.SRC_ALPHA,[lp]:s.SRC_ALPHA_SATURATE,[ap]:s.DST_COLOR,[rp]:s.DST_ALPHA,[sp]:s.ONE_MINUS_SRC_COLOR,[Tc]:s.ONE_MINUS_SRC_ALPHA,[cp]:s.ONE_MINUS_DST_COLOR,[op]:s.ONE_MINUS_DST_ALPHA,[hp]:s.CONSTANT_COLOR,[dp]:s.ONE_MINUS_CONSTANT_COLOR,[up]:s.CONSTANT_ALPHA,[fp]:s.ONE_MINUS_CONSTANT_ALPHA};function A(U,Et,$,nt,vt,bt,ie,Pe,je,se){if(U===ui){m===!0&&(_t(s.BLEND),m=!1);return}if(m===!1&&(Rt(s.BLEND),m=!0),U!==Zf){if(U!==x||se!==D){if((p!==Ii||_!==Ii)&&(s.blendEquation(s.FUNC_ADD),p=Ii,_=Ii),se)switch(U){case fi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFunc(s.ONE,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}g=null,v=null,M=null,L=null,I.set(0,0,0),R=0,x=U,D=se}return}vt=vt||Et,bt=bt||$,ie=ie||nt,(Et!==p||vt!==_)&&(s.blendEquationSeparate(Zt[Et],Zt[vt]),p=Et,_=vt),($!==g||nt!==v||bt!==M||ie!==L)&&(s.blendFuncSeparate(tt[$],tt[nt],tt[bt],tt[ie]),g=$,v=nt,M=bt,L=ie),(Pe.equals(I)===!1||je!==R)&&(s.blendColor(Pe.r,Pe.g,Pe.b,je),I.copy(Pe),R=je),x=U,D=!1}function mt(U,Et){U.side===fe?_t(s.CULL_FACE):Rt(s.CULL_FACE);let $=U.side===Ye;Et&&($=!$),ft($),U.blending===fi&&U.transparent===!1?A(ui):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),i.setMask(U.colorWrite);let nt=U.stencilWrite;o.setTest(nt),nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Rt(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(U){W!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),W=U)}function ot(U){U!==$f?(Rt(s.CULL_FACE),U!==y&&(U===Yh?s.cullFace(s.BACK):U===Kf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),y=U}function gt(U){U!==E&&(P&&s.lineWidth(U),E=U)}function Nt(U,Et,$){U?(Rt(s.POLYGON_OFFSET_FILL),(H!==Et||k!==$)&&(s.polygonOffset(Et,$),H=Et,k=$)):_t(s.POLYGON_OFFSET_FILL)}function wt(U){U?Rt(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function T(U){U===void 0&&(U=s.TEXTURE0+z-1),B!==U&&(s.activeTexture(U),B=U)}function w(U,Et,$){$===void 0&&(B===null?$=s.TEXTURE0+z-1:$=B);let nt=j[$];nt===void 0&&(nt={type:void 0,texture:void 0},j[$]=nt),(nt.type!==U||nt.texture!==Et)&&(B!==$&&(s.activeTexture($),B=$),s.bindTexture(U,Et||rt[U]),nt.type=U,nt.texture=Et)}function G(){let U=j[B];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(U){Q.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function Ct(U){Vt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Vt.copy(U))}function ne(U,Et){let $=c.get(Et);$===void 0&&($=new WeakMap,c.set(Et,$));let nt=$.get(U);nt===void 0&&(nt=s.getUniformBlockIndex(Et,U.name),$.set(U,nt))}function qt(U,Et){let nt=c.get(Et).get(U);a.get(Et)!==nt&&(s.uniformBlockBinding(Et,nt,U.__bindingPointIndex),a.set(Et,nt))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},B=null,j={},l={},u=new WeakMap,d=[],f=null,m=!1,x=null,p=null,g=null,v=null,_=null,M=null,L=null,I=new pt(0,0,0),R=0,D=!1,W=null,y=null,E=null,H=null,k=null,Q.set(0,0,s.canvas.width,s.canvas.height),Vt.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:Rt,disable:_t,bindFramebuffer:Ht,drawBuffers:Ft,useProgram:Yt,setBlending:A,setMaterial:mt,setFlipSided:ft,setCullFace:ot,setLineWidth:gt,setPolygonOffset:Nt,setScissorTest:wt,activeTexture:T,bindTexture:w,unbindTexture:G,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:At,texImage3D:Wt,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:ee,texStorage3D:ct,texSubImage2D:J,texSubImage3D:Pt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Tt,scissor:Xt,viewport:Ct,reset:pe}}function Hd(s,t,e,n){let i=Fy(n);switch(e){case cu:return s*t;case hu:return s*t;case du:return s*t*2;case nh:return s*t/i.components*i.byteLength;case ih:return s*t/i.components*i.byteLength;case uu:return s*t*2/i.components*i.byteLength;case sh:return s*t*2/i.components*i.byteLength;case lu:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case rh:return s*t*4/i.components*i.byteLength;case lo:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Hc:return Math.max(s,16)*Math.max(t,8)/4;case zc:case Bc:return Math.max(s,8)*Math.max(t,8)/2;case kc:case Gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case po:case sl:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fu:case ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case al:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fy(s){switch(s){case jn:case ru:return{byteLength:1,components:1};case lr:case ou:case wr:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Ni:case Ql:case zn:return{byteLength:4,components:1};case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function By(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,l=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return f?new OffscreenCanvas(T,w):Mo("canvas")}function x(T,w,G){let Z=1,et=wt(T);if((et.width>G||et.height>G)&&(Z=G/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(Z*et.width),Pt=Math.floor(Z*et.height);u===void 0&&(u=m(J,Pt));let xt=w?m(J,Pt):u;return xt.width=J,xt.height=Pt,xt.getContext("2d").drawImage(T,0,0,J,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Pt+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function p(T){return T.generateMipmaps&&T.minFilter!==tn&&T.minFilter!==Rn}function g(T){s.generateMipmap(T)}function v(T,w,G,Z,et=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=w;if(w===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),w===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),w===s.RGBA){let Pt=et?xo:ce.getTransfer(Z);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Pt===ge?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(T,w){let G;return T?w===null||w===Ni||w===ws?G=s.DEPTH24_STENCIL8:w===zn?G=s.DEPTH32F_STENCIL8:w===lr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===ws?G=s.DEPTH_COMPONENT24:w===zn?G=s.DEPTH_COMPONENT32F:w===lr&&(G=s.DEPTH_COMPONENT16),G}function M(T,w){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==tn&&T.minFilter!==Rn?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function L(T){let w=T.target;w.removeEventListener("dispose",L),R(w),w.isVideoTexture&&l.delete(w)}function I(T){let w=T.target;w.removeEventListener("dispose",I),W(w)}function R(T){let w=n.get(T);if(w.__webglInit===void 0)return;let G=T.source,Z=d.get(G);if(Z){let et=Z[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&D(T),Object.keys(Z).length===0&&d.delete(G)}n.remove(T)}function D(T){let w=n.get(T);s.deleteTexture(w.__webglTexture);let G=T.source,Z=d.get(G);delete Z[w.__cacheKey],o.memory.textures--}function W(T){let w=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let et=0;et<w.__webglFramebuffer[Z].length;et++)s.deleteFramebuffer(w.__webglFramebuffer[Z][et]);else s.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)s.deleteFramebuffer(w.__webglFramebuffer[Z]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=T.textures;for(let Z=0,et=G.length;Z<et;Z++){let J=n.get(G[Z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[Z])}n.remove(T)}let y=0;function E(){y=0}function H(){let T=y;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),y+=1,T}function k(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function z(T,w){let G=n.get(T);if(T.isVideoTexture&&gt(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){let Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(G,T,w);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function P(T,w){let G=n.get(T);if(T.version>0&&G.__version!==T.version){Vt(G,T,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function C(T,w){let G=n.get(T);if(T.version>0&&G.__version!==T.version){Vt(G,T,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function V(T,w){let G=n.get(T);if(T.version>0&&G.__version!==T.version){q(G,T,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let B={[Jn]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[Oc]:s.MIRRORED_REPEAT},j={[tn]:s.NEAREST,[wp]:s.NEAREST_MIPMAP_NEAREST,[Ir]:s.NEAREST_MIPMAP_LINEAR,[Rn]:s.LINEAR,[Va]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},K={[Tp]:s.NEVER,[Lp]:s.ALWAYS,[Ap]:s.LESS,[pu]:s.LEQUAL,[Rp]:s.EQUAL,[Pp]:s.GEQUAL,[Cp]:s.GREATER,[Ip]:s.NOTEQUAL};function at(T,w){if(w.type===zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Rn||w.magFilter===Va||w.magFilter===Ir||w.magFilter===Di||w.minFilter===Rn||w.minFilter===Va||w.minFilter===Ir||w.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,B[w.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,B[w.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,B[w.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,j[w.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==Ir&&w.minFilter!==Di||w.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Q(T,w){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",L));let Z=w.source,et=d.get(Z);et===void 0&&(et={},d.set(Z,et));let J=k(w);if(J!==T.__cacheKey){et[J]===void 0&&(et[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[J].usedTimes++;let Pt=et[T.__cacheKey];Pt!==void 0&&(et[T.__cacheKey].usedTimes--,Pt.usedTimes===0&&D(w)),T.__cacheKey=J,T.__webglTexture=et[J].texture}return G}function Vt(T,w,G){let Z=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=s.TEXTURE_3D);let et=Q(T,w),J=w.source;e.bindTexture(Z,T.__webglTexture,s.TEXTURE0+G);let Pt=n.get(J);if(J.version!==Pt.__version||et===!0){e.activeTexture(s.TEXTURE0+G);let xt=ce.getPrimaries(ce.workingColorSpace),Tt=w.colorSpace===hi?null:ce.getPrimaries(w.colorSpace),ee=w.colorSpace===hi||xt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ct=x(w.image,!1,i.maxTextureSize);ct=Nt(w,ct);let At=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type),Xt=v(w.internalFormat,At,Wt,w.colorSpace,w.isVideoTexture);at(Z,w);let Ct,ne=w.mipmaps,qt=w.isVideoTexture!==!0,pe=Pt.__version===void 0||et===!0,U=J.dataReady,Et=M(w,ct);if(w.isDepthTexture)Xt=_(w.format===Es,w.type),pe&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Xt,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Xt,ct.width,ct.height,0,At,Wt,null));else if(w.isDataTexture)if(ne.length>0){qt&&pe&&e.texStorage2D(s.TEXTURE_2D,Et,Xt,ne[0].width,ne[0].height);for(let $=0,nt=ne.length;$<nt;$++)Ct=ne[$],qt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Ct.width,Ct.height,At,Wt,Ct.data):e.texImage2D(s.TEXTURE_2D,$,Xt,Ct.width,Ct.height,0,At,Wt,Ct.data);w.generateMipmaps=!1}else qt?(pe&&e.texStorage2D(s.TEXTURE_2D,Et,Xt,ct.width,ct.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct.width,ct.height,At,Wt,ct.data)):e.texImage2D(s.TEXTURE_2D,0,Xt,ct.width,ct.height,0,At,Wt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){qt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Xt,ne[0].width,ne[0].height,ct.depth);for(let $=0,nt=ne.length;$<nt;$++)if(Ct=ne[$],w.format!==In)if(At!==null)if(qt){if(U)if(w.layerUpdates.size>0){let vt=Hd(Ct.width,Ct.height,w.format,w.type);for(let bt of w.layerUpdates){let ie=Ct.data.subarray(bt*vt/Ct.data.BYTES_PER_ELEMENT,(bt+1)*vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,bt,Ct.width,Ct.height,1,At,ie,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ct.width,Ct.height,ct.depth,At,Ct.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Xt,Ct.width,Ct.height,ct.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ct.width,Ct.height,ct.depth,At,Wt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Xt,Ct.width,Ct.height,ct.depth,0,At,Wt,Ct.data)}else{qt&&pe&&e.texStorage2D(s.TEXTURE_2D,Et,Xt,ne[0].width,ne[0].height);for(let $=0,nt=ne.length;$<nt;$++)Ct=ne[$],w.format!==In?At!==null?qt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,Ct.width,Ct.height,At,Wt,Ct.data):e.texImage2D(s.TEXTURE_2D,$,Xt,Ct.width,Ct.height,0,At,Wt,Ct.data)}else if(w.isDataArrayTexture)if(qt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Xt,ct.width,ct.height,ct.depth),U)if(w.layerUpdates.size>0){let $=Hd(ct.width,ct.height,w.format,w.type);for(let nt of w.layerUpdates){let vt=ct.data.subarray(nt*$/ct.data.BYTES_PER_ELEMENT,(nt+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,At,Wt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Wt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Xt,ct.width,ct.height,ct.depth,0,At,Wt,ct.data);else if(w.isData3DTexture)qt?(pe&&e.texStorage3D(s.TEXTURE_3D,Et,Xt,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Wt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Xt,ct.width,ct.height,ct.depth,0,At,Wt,ct.data);else if(w.isFramebufferTexture){if(pe)if(qt)e.texStorage2D(s.TEXTURE_2D,Et,Xt,ct.width,ct.height);else{let $=ct.width,nt=ct.height;for(let vt=0;vt<Et;vt++)e.texImage2D(s.TEXTURE_2D,vt,Xt,$,nt,0,At,Wt,null),$>>=1,nt>>=1}}else if(ne.length>0){if(qt&&pe){let $=wt(ne[0]);e.texStorage2D(s.TEXTURE_2D,Et,Xt,$.width,$.height)}for(let $=0,nt=ne.length;$<nt;$++)Ct=ne[$],qt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,At,Wt,Ct):e.texImage2D(s.TEXTURE_2D,$,Xt,At,Wt,Ct);w.generateMipmaps=!1}else if(qt){if(pe){let $=wt(ct);e.texStorage2D(s.TEXTURE_2D,Et,Xt,$.width,$.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Wt,ct)}else e.texImage2D(s.TEXTURE_2D,0,Xt,At,Wt,ct);p(w)&&g(Z),Pt.__version=J.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function q(T,w,G){if(w.image.length!==6)return;let Z=Q(T,w),et=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+G);let J=n.get(et);if(et.version!==J.__version||Z===!0){e.activeTexture(s.TEXTURE0+G);let Pt=ce.getPrimaries(ce.workingColorSpace),xt=w.colorSpace===hi?null:ce.getPrimaries(w.colorSpace),Tt=w.colorSpace===hi||Pt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ee=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,At=[];for(let nt=0;nt<6;nt++)!ee&&!ct?At[nt]=x(w.image[nt],!0,i.maxCubemapSize):At[nt]=ct?w.image[nt].image:w.image[nt],At[nt]=Nt(w,At[nt]);let Wt=At[0],Xt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),ne=v(w.internalFormat,Xt,Ct,w.colorSpace),qt=w.isVideoTexture!==!0,pe=J.__version===void 0||Z===!0,U=et.dataReady,Et=M(w,Wt);at(s.TEXTURE_CUBE_MAP,w);let $;if(ee){qt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,ne,Wt.width,Wt.height);for(let nt=0;nt<6;nt++){$=At[nt].mipmaps;for(let vt=0;vt<$.length;vt++){let bt=$[vt];w.format!==In?Xt!==null?qt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt,0,0,bt.width,bt.height,Xt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt,ne,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt,0,0,bt.width,bt.height,Xt,Ct,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt,ne,bt.width,bt.height,0,Xt,Ct,bt.data)}}}else{if($=w.mipmaps,qt&&pe){$.length>0&&Et++;let nt=wt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,ne,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,At[nt].width,At[nt].height,Xt,Ct,At[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ne,At[nt].width,At[nt].height,0,Xt,Ct,At[nt].data);for(let vt=0;vt<$.length;vt++){let ie=$[vt].image[nt].image;qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt+1,0,0,ie.width,ie.height,Xt,Ct,ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt+1,ne,ie.width,ie.height,0,Xt,Ct,ie.data)}}else{qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Xt,Ct,At[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ne,Xt,Ct,At[nt]);for(let vt=0;vt<$.length;vt++){let bt=$[vt];qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt+1,0,0,Xt,Ct,bt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,vt+1,ne,Xt,Ct,bt.image[nt])}}}p(w)&&g(s.TEXTURE_CUBE_MAP),J.__version=et.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function rt(T,w,G,Z,et,J){let Pt=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),Tt=v(G.internalFormat,Pt,xt,G.colorSpace);if(!n.get(w).__hasExternalTextures){let ct=Math.max(1,w.width>>J),At=Math.max(1,w.height>>J);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Tt,ct,At,w.depth,0,Pt,xt,null):e.texImage2D(et,J,Tt,ct,At,0,Pt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ot(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,et,n.get(G).__webglTexture,0,ft(w)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,et,n.get(G).__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(T,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,T),w.depthBuffer){let Z=w.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,J=_(w.stencilBuffer,et),Pt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=ft(w);ot(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,J,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,T)}else{let Z=w.textures;for(let et=0;et<Z.length;et++){let J=Z[et],Pt=r.convert(J.format,J.colorSpace),xt=r.convert(J.type),Tt=v(J.internalFormat,Pt,xt,J.colorSpace),ee=ft(w);G&&ot(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Tt,w.width,w.height):ot(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let Z=n.get(w.depthTexture).__webglTexture,et=ft(w);if(w.depthTexture.format===gs)ot(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(w.depthTexture.format===Es)ot(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ht(T){let w=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let Z=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=Z}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");_t(w.__webglFramebuffer,T)}else if(G){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=s.createRenderbuffer(),Rt(w.__webglDepthbuffer[Z],T,!1);else{let et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Rt(w.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(T,w,G){let Z=n.get(T);w!==void 0&&rt(Z.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ht(T)}function Yt(T){let w=T.texture,G=n.get(T),Z=n.get(w);T.addEventListener("dispose",I);let et=T.textures,J=T.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=w.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)G.__webglFramebuffer[xt][Tt]=s.createFramebuffer()}else G.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)G.__webglFramebuffer[xt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let xt=0,Tt=et.length;xt<Tt;xt++){let ee=n.get(et[xt]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ot(T)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<et.length;xt++){let Tt=et[xt];G.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let ee=r.convert(Tt.format,Tt.colorSpace),ct=r.convert(Tt.type),At=v(Tt.internalFormat,ee,ct,Tt.colorSpace,T.isXRRenderTarget===!0),Wt=ft(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,At,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),at(s.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)rt(G.__webglFramebuffer[xt][Tt],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Tt);else rt(G.__webglFramebuffer[xt],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);p(w)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let xt=0,Tt=et.length;xt<Tt;xt++){let ee=et[xt],ct=n.get(ee);e.bindTexture(s.TEXTURE_2D,ct.__webglTexture),at(s.TEXTURE_2D,ee),rt(G.__webglFramebuffer,T,ee,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),p(ee)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,Z.__webglTexture),at(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)rt(G.__webglFramebuffer[Tt],T,w,s.COLOR_ATTACHMENT0,xt,Tt);else rt(G.__webglFramebuffer,T,w,s.COLOR_ATTACHMENT0,xt,0);p(w)&&g(xt),e.unbindTexture()}T.depthBuffer&&Ht(T)}function Zt(T){let w=T.textures;for(let G=0,Z=w.length;G<Z;G++){let et=w[G];if(p(et)){let J=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Pt=n.get(et).__webglTexture;e.bindTexture(J,Pt),g(J),e.unbindTexture()}}}let tt=[],A=[];function mt(T){if(T.samples>0){if(ot(T)===!1){let w=T.textures,G=T.width,Z=T.height,et=s.COLOR_BUFFER_BIT,J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(T),xt=w.length>1;if(xt)for(let Tt=0;Tt<w.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Tt=0;Tt<w.length;Tt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let ee=n.get(w[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,G,Z,0,0,G,Z,et,s.NEAREST),c===!0&&(tt.length=0,A.length=0,tt.push(s.COLOR_ATTACHMENT0+Tt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(tt.push(J),A.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Tt=0;Tt<w.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);let ee=n.get(w[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ft(T){return Math.min(i.maxSamples,T.samples)}function ot(T){let w=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(T){let w=o.render.frame;l.get(T)!==w&&(l.set(T,w),T.update())}function Nt(T,w){let G=T.colorSpace,Z=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==xi&&G!==hi&&(ce.getTransfer(G)===ge?(Z!==In||et!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=E,this.setTexture2D=z,this.setTexture2DArray=P,this.setTexture3D=C,this.setTextureCube=V,this.rebindTextures=Ft,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ot}function Hy(s,t){function e(n,i=hi){let r,o=ce.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===th)return s.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return s.BYTE;if(n===ou)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===wr)return s.HALF_FLOAT;if(n===cu)return s.ALPHA;if(n===lu)return s.RGB;if(n===In)return s.RGBA;if(n===hu)return s.LUMINANCE;if(n===du)return s.LUMINANCE_ALPHA;if(n===gs)return s.DEPTH_COMPONENT;if(n===Es)return s.DEPTH_STENCIL;if(n===nh)return s.RED;if(n===ih)return s.RED_INTEGER;if(n===uu)return s.RG;if(n===sh)return s.RG_INTEGER;if(n===rh)return s.RGBA_INTEGER;if(n===lo||n===ho||n===uo||n===fo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Fc||n===Bc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Gc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===Yc||n===qc||n===$c||n===Kc||n===Zc||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===po)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fu||n===ol||n===al||n===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}function Xy(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,xu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,_):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ye&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ye&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),_=v.envMap,M=v.envMapRotation;_&&(p.envMap.value=_,Ri.copy(M),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),p.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(Ri)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yy(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let M=_.program;n.uniformBlockBinding(v,M)}function h(v,_){let M=i[v.id];M===void 0&&(m(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",p));let L=_.program;n.updateUBOMapping(v,L);let I=t.render.frame;r[v.id]!==I&&(d(v),r[v.id]=I)}function l(v){let _=u();v.__bindingPointIndex=_;let M=s.createBuffer(),L=v.__size,I=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,L,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=i[v.id],M=v.uniforms,L=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let I=0,R=M.length;I<R;I++){let D=Array.isArray(M[I])?M[I]:[M[I]];for(let W=0,y=D.length;W<y;W++){let E=D[W];if(f(E,I,W,L)===!0){let H=E.__offset,k=Array.isArray(E.value)?E.value:[E.value],z=0;for(let P=0;P<k.length;P++){let C=k[P],V=x(C);typeof C=="number"||typeof C=="boolean"?(E.__data[0]=C,s.bufferSubData(s.UNIFORM_BUFFER,H+z,E.__data)):C.isMatrix3?(E.__data[0]=C.elements[0],E.__data[1]=C.elements[1],E.__data[2]=C.elements[2],E.__data[3]=0,E.__data[4]=C.elements[3],E.__data[5]=C.elements[4],E.__data[6]=C.elements[5],E.__data[7]=0,E.__data[8]=C.elements[6],E.__data[9]=C.elements[7],E.__data[10]=C.elements[8],E.__data[11]=0):(C.toArray(E.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,M,L){let I=v.value,R=_+"_"+M;if(L[R]===void 0)return typeof I=="number"||typeof I=="boolean"?L[R]=I:L[R]=I.clone(),!0;{let D=L[R];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return L[R]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function m(v){let _=v.uniforms,M=0,L=16;for(let R=0,D=_.length;R<D;R++){let W=Array.isArray(_[R])?_[R]:[_[R]];for(let y=0,E=W.length;y<E;y++){let H=W[y],k=Array.isArray(H.value)?H.value:[H.value];for(let z=0,P=k.length;z<P;z++){let C=k[z],V=x(C),B=M%L,j=B%V.boundary,K=B+j;M+=j,K!==0&&L-K<V.storage&&(M+=L-K),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=V.storage}}}let I=M%L;return I>0&&(M+=L-I),v.__size=M,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:h,dispose:g}}function Qr(s,t,e,n,i,r){us.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Zs.x=r*us.x-i*us.y,Zs.y=i*us.x+r*us.y):Zs.copy(us),s.copy(t),s.x+=Zs.x,s.y+=Zs.y,s.applyMatrix4(Eu)}function no(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Oo.fromBufferAttribute(o,i),zo.fromBufferAttribute(o,r),e.distanceSqToSegment(Oo,zo,_c,Yd)>n)return;_c.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:Yd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}function $d(s,t,e,n,i,r,o){let a=Rl.distanceSqToPoint(s);if(a<e){let c=new S;Rl.closestPointToPoint(s,c),c.applyMatrix4(n);let h=i.ray.origin.distanceTo(c);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function hh(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){i(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let d=(o-r)/h-(a-r)/(h+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+u)+(c-a)/u;d*=l,f*=l,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}function Kd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function $y(s,t){let e=1-s;return e*e*t}function Ky(s,t){return 2*(1-s)*s*t}function Zy(s,t){return s*s*t}function or(s,t,e,n){return $y(s,t)+Ky(s,e)+Zy(s,n)}function Jy(s,t){let e=1-s;return e*e*e*t}function jy(s,t){let e=1-s;return 3*e*e*s*t}function Qy(s,t){return 3*(1-s)*s*s*t}function t_(s,t){return s*s*s*t}function ar(s,t,e,n,i){return Jy(s,t)+jy(s,e)+Qy(s,n)+t_(s,i)}function bu(s,t,e,n,i){let r,o;if(i===x_(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Zd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Zd(r,s[r],s[r+1],o);return o&&ia(o,o.next)&&(Mr(o),o=o.next),o}function zi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ia(e,e.next)||we(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(s,t,e,n,i,r,o){if(!s)return;!o&&r&&d_(s,n,i,r);let a=s,c,h;for(;s.prev!==s.next;){if(c=s.prev,h=s.next,r?i_(s,n,i,r):n_(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),Mr(s),s=h.next,a=h.next;continue}if(s=h,s===a){o?o===1?(s=s_(zi(s),t,e),_r(s,t,e,n,i,r,2)):o===2&&r_(s,t,e,n,i,r):_r(zi(s),t,e,n,i,r,1);break}}}function n_(s){let t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,l=i<r?i<o?i:o:r<o?r:o,u=a<c?a<h?a:h:c<h?c:h,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>h?a:h:c>h?c:h,m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=d&&m.y>=u&&m.y<=f&&ms(i,a,r,c,o,h,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function i_(s,t,e,n){let i=s.prev,r=s,o=s.next;if(we(i,r,o)>=0)return!1;let a=i.x,c=r.x,h=o.x,l=i.y,u=r.y,d=o.y,f=a<c?a<h?a:h:c<h?c:h,m=l<u?l<d?l:d:u<d?u:d,x=a>c?a>h?a:h:c>h?c:h,p=l>u?l>d?l:d:u>d?u:d,g=Ol(f,m,t,e,n),v=Ol(x,p,t,e,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=g&&M&&M.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==i&&_!==o&&ms(a,l,c,u,h,d,_.x,_.y)&&we(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==i&&M!==o&&ms(a,l,c,u,h,d,M.x,M.y)&&we(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==i&&_!==o&&ms(a,l,c,u,h,d,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==i&&M!==o&&ms(a,l,c,u,h,d,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function s_(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!ia(i,r)&&Su(i,n,n.next,r)&&vr(i,r)&&vr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mr(n),Mr(n.next),n=s=r),n=n.next}while(n!==s);return zi(n)}function r_(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p_(o,a)){let c=Tu(o,a);o=zi(o,o.next),c=zi(c,c.next),_r(o,t,e,n,i,r,0),_r(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function o_(s,t,e,n){let i=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,h=bu(s,a,c,n,!1),h===h.next&&(h.steiner=!0),i.push(f_(h));for(i.sort(a_),r=0;r<i.length;r++)e=c_(i[r],e);return e}function a_(s,t){return s.x-t.x}function c_(s,t){let e=l_(s,t);if(!e)return t;let n=Tu(e,s);return zi(n,n.next),zi(e,e.next)}function l_(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,h=i.y,l=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&ms(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),vr(e,s)&&(u<l||u===l&&(e.x>i.x||e.x===i.x&&h_(i,e)))&&(i=e,l=u)),e=e.next;while(e!==a);return i}function h_(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function d_(s,t,e,n){let i=s;do i.z===0&&(i.z=Ol(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,u_(i)}function u_(s){let t,e,n,i,r,o,a,c,h=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(o>1);return s}function Ol(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function f_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ms(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function p_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!m_(s,t)&&(vr(s,t)&&vr(t,s)&&g_(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||ia(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ia(s,t){return s.x===t.x&&s.y===t.y}function Su(s,t,e,n){let i=ao(we(s,t,e)),r=ao(we(s,t,n)),o=ao(we(e,n,s)),a=ao(we(e,n,t));return!!(i!==r&&o!==a||i===0&&oo(s,e,t)||r===0&&oo(s,n,t)||o===0&&oo(e,s,n)||a===0&&oo(e,t,n))}function oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ao(s){return s>0?1:s<0?-1:0}function m_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function vr(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function g_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Tu(s,t){let e=new zl(s.i,s.x,s.y),n=new zl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zd(s,t,e,n){let i=new zl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function x_(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function Jd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function __(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function co(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function v_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function nu(){return performance.now()}var $f,Yh,Kf,iu,Zl,$n,mi,Ye,fe,ui,fi,Bn,qh,$h,Zf,Ii,Jf,jf,Qf,tp,ep,np,ip,sp,Sc,Tc,rp,op,ap,cp,lp,hp,dp,up,fp,Ac,Rc,Cc,_s,Ic,Pc,Lc,Dc,Jl,pp,mp,pi,gp,xp,yp,jl,_p,vp,Mp,su,vs,Ms,Nc,Uc,ta,Jn,Li,Oc,tn,wp,Ir,Rn,Va,Di,jn,ru,ou,lr,Ql,Ni,zn,wr,th,eh,ws,au,cu,lu,In,hu,du,gs,Es,nh,ih,uu,sh,rh,lo,ho,uo,fo,zc,Fc,Bc,Hc,kc,Gc,Vc,Wc,Xc,Yc,qc,$c,Kc,Zc,Jc,jc,Qc,tl,el,nl,il,po,sl,rl,fu,ol,al,cl,go,ll,Wa,Kh,Zh,Jh,Ep,bp,oh,Sp,hi,_e,xi,ah,ea,xo,ge,yo,_o,Ki,jh,Tp,Ap,Rp,pu,Cp,Ip,Pp,Lp,hl,Qh,Zn,vo,gi,Ve,td,ir,hr,yi,it,Kt,Xa,ed,nd,id,Ws,Qp,ce,Zi,dl,tm,wo,em,en,ue,ul,Qn,Eo,fl,Hn,S,$a,sd,ti,Vn,Sn,Pr,Ji,ji,Qi,si,ri,Ei,Xs,Lr,Dr,bi,nm,Ys,Za,ei,Wn,Ja,Nr,oi,ja,Ur,Qa,dr,re,ts,Tn,im,sm,ai,Or,cn,rd,od,hn,bo,rm,ad,es,Xn,zr,qs,om,am,cd,ld,hd,dd,cm,ns,tc,Ne,An,Yn,ec,qn,is,ss,ud,nc,ic,sc,rc,oc,ac,di,gu,ci,Fr,pt,We,lm,Pn,nn,Le,Br,De,So,To,xe,hm,xn,lc,rs,ln,$s,Fe,Ce,fd,Si,Hr,pd,kr,Gr,Vr,hc,Wr,md,Xr,st,Bt,fm,pm,mm,yn,Ao,li,gd,xd,Xe,os,as,pl,Ro,ml,dc,gm,xm,Kn,Ti,qr,ur,ve,_m,vm,Mm,wm,Em,bm,Sm,Tm,Am,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Om,zm,Fm,Bm,Hm,km,Gm,Vm,Wm,Xm,Ym,qm,$m,Km,Zm,Jm,jm,Qm,t0,e0,n0,i0,s0,r0,o0,a0,c0,l0,h0,d0,u0,f0,p0,m0,g0,x0,y0,_0,v0,M0,w0,E0,b0,S0,T0,A0,R0,C0,I0,P0,L0,D0,N0,U0,O0,z0,F0,B0,H0,k0,G0,V0,W0,X0,Y0,q0,$0,K0,Z0,J0,j0,Q0,tg,eg,ng,ig,sg,rg,og,ag,cg,lg,hg,dg,ug,fg,pg,mg,gg,xg,yg,_g,vg,Mg,wg,Eg,bg,Sg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Og,zg,Fg,Bg,Hg,kg,Gg,Vg,Wg,Xg,Yg,qg,$g,Kg,Zg,Jg,$t,yt,On,$r,Ai,jg,Co,ps,yd,Pi,uc,_d,fc,pc,mc,gc,Ci,cs,vd,Io,Po,_u,bd,vu,Mu,wu,Sd,Td,Ad,Rd,Cd,gl,xl,yl,xc,ys,ey,ny,Zr,dy,uy,py,wy,vl,Ml,Cy,wl,El,Dy,Ny,Oy,bl,dt,ky,rr,Gy,Vy,Sl,Tl,Ri,Wy,Lo,Do,No,Uo,Ke,fr,Ui,ls,Ks,hs,ds,us,Zs,Eu,Jr,Js,jr,kd,yc,Gd,Ss,Al,pr,fs,Vd,to,Wd,qy,js,Qs,Oi,mr,Oo,zo,Xd,tr,eo,_c,Yd,Fo,gr,qd,Rl,io,so,Bo,qe,_n,xr,Cl,ro,vc,Mc,wc,Il,Ho,Pl,ko,Ll,Go,Dl,Vo,Nl,Ul,Wo,jt,sn,Xo,Ts,yr,e_,cr,Yo,y_,As,Fi,Ln,St,qo,Rs,Fl,Bl,Hl,Dn,Bi,kl,Gl,Vl,$o,Hi,Wl,Xl,M_,Yl,Cs,Ko,Ec,Qd,tu,Zo,eu,er,bc,ql,Is,$l,Jo,jo,Qo,dh,w_,uh,E_,b_,S_,T_,A_,R_,C_,Kl,ye,Pv,Me=Jt(()=>{$f=0,Yh=1,Kf=2,iu=1,Zl=2,$n=3,mi=0,Ye=1,fe=2,ui=0,fi=1,Bn=2,qh=3,$h=4,Zf=5,Ii=100,Jf=101,jf=102,Qf=103,tp=104,ep=200,np=201,ip=202,sp=203,Sc=204,Tc=205,rp=206,op=207,ap=208,cp=209,lp=210,hp=211,dp=212,up=213,fp=214,Ac=0,Rc=1,Cc=2,_s=3,Ic=4,Pc=5,Lc=6,Dc=7,Jl=0,pp=1,mp=2,pi=0,gp=1,xp=2,yp=3,jl=4,_p=5,vp=6,Mp=7,su=300,vs=301,Ms=302,Nc=303,Uc=304,ta=306,Jn=1e3,Li=1001,Oc=1002,tn=1003,wp=1004,Ir=1005,Rn=1006,Va=1007,Di=1008,jn=1009,ru=1010,ou=1011,lr=1012,Ql=1013,Ni=1014,zn=1015,wr=1016,th=1017,eh=1018,ws=1020,au=35902,cu=1021,lu=1022,In=1023,hu=1024,du=1025,gs=1026,Es=1027,nh=1028,ih=1029,uu=1030,sh=1031,rh=1033,lo=33776,ho=33777,uo=33778,fo=33779,zc=35840,Fc=35841,Bc=35842,Hc=35843,kc=36196,Gc=37492,Vc=37496,Wc=37808,Xc=37809,Yc=37810,qc=37811,$c=37812,Kc=37813,Zc=37814,Jc=37815,jc=37816,Qc=37817,tl=37818,el=37819,nl=37820,il=37821,po=36492,sl=36494,rl=36495,fu=36283,ol=36284,al=36285,cl=36286,go=2300,ll=2301,Wa=2302,Kh=2400,Zh=2401,Jh=2402,Ep=3200,bp=3201,oh=0,Sp=1,hi="",_e="srgb",xi="srgb-linear",ah="display-p3",ea="display-p3-linear",xo="linear",ge="srgb",yo="rec709",_o="p3",Ki=7680,jh=519,Tp=512,Ap=513,Rp=514,pu=515,Cp=516,Ip=517,Pp=518,Lp=519,hl=35044,Qh="300 es",Zn=2e3,vo=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,ir=Math.PI/180,hr=180/Math.PI;yi={DEG2RAD:ir,RAD2DEG:hr,generateUUID:Fn,clamp:ke,euclideanModulo:ch,mapLinear:Dp,inverseLerp:Np,lerp:sr,damp:Up,pingpong:Op,smoothstep:zp,smootherstep:Fp,randInt:Bp,randFloat:Hp,randFloatSpread:kp,seededRandom:Gp,degToRad:Vp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:Yp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:$p,normalize:de,denormalize:Cn},it=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class s{constructor(t,e,n,i,r,o,a,c,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,h)}set(t,e,n,i,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],v=i[1],_=i[4],M=i[7],L=i[2],I=i[5],R=i[8];return r[0]=o*x+a*v+c*L,r[3]=o*p+a*_+c*I,r[6]=o*g+a*M+c*R,r[1]=h*x+l*v+u*L,r[4]=h*p+l*_+u*I,r[7]=h*g+l*M+u*R,r[2]=d*x+f*v+m*L,r[5]=d*p+f*_+m*I,r[8]=d*g+f*M+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+i*r*h-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=l*o-a*h,d=a*c-l*r,f=h*r-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*h-l*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(l*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-i*h,i*c,-i*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xa.makeScale(t,e)),this}rotate(t){return this.premultiply(Xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new Kt;ed={};nd=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),id=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ws={[xi]:{transfer:xo,primaries:yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[_e]:{transfer:ge,primaries:yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ea]:{transfer:xo,primaries:_o,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(id),fromReference:s=>s.applyMatrix3(nd)},[ah]:{transfer:ge,primaries:_o,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(id),fromReference:s=>s.applyMatrix3(nd).convertLinearToSRGB()}},Qp=new Set([xi,ea]),ce={enabled:!0,_workingColorSpace:xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Qp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Ws[t].toReference,i=Ws[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Ws[s].primaries},getTransfer:function(s){return s===hi?xo:Ws[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Ws[t].luminanceCoefficients)}};dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=Mo("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(qa(i[o].image)):r.push(qa(i[o]))}else r=qa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};em=0,en=class s extends gi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Li,i=Li,r=Rn,o=Di,a=In,c=jn,h=s.DEFAULT_ANISOTROPY,l=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Fn(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=su;en.DEFAULT_ANISOTROPY=1;ue=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,h=c[0],l=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,M=(f+1)/2,L=(g+1)/2,I=(l+d)/4,R=(u+x)/4,D=(m+p)/4;return _>M&&_>L?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=I/n,r=R/n):M>L?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=I/i,r=D/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=R/r,i=D/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-l)*(d-l));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(d-l)/v,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},fl=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],h=n[i+1],l=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||h!==f||l!==m){let p=1-a,g=c*d+h*f+l*m+u*x,v=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let L=Math.sqrt(_),I=Math.atan2(L,g*v);p=Math.sin(p*I)/L,a=Math.sin(a*I)/L}let M=a*v;if(c=c*p+d*M,h=h*p+f*M,l=l*p+m*M,u=u*p+x*M,p===1-a){let L=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=L,h*=L,l*=L,u*=L}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],h=n[i+2],l=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+l*u+c*f-h*d,t[e+1]=c*m+l*d+h*u-a*f,t[e+2]=h*m+l*f+a*d-c*u,t[e+3]=l*m-a*u-c*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*l*u+h*f*m,this._y=h*f*u-d*l*m,this._z=h*l*m+d*f*u,this._w=h*l*u-d*f*m;break;case"YXZ":this._x=d*l*u+h*f*m,this._y=h*f*u-d*l*m,this._z=h*l*m-d*f*u,this._w=h*l*u+d*f*m;break;case"ZXY":this._x=d*l*u-h*f*m,this._y=h*f*u+d*l*m,this._z=h*l*m+d*f*u,this._w=h*l*u-d*f*m;break;case"ZYX":this._x=d*l*u-h*f*m,this._y=h*f*u+d*l*m,this._z=h*l*m-d*f*u,this._w=h*l*u+d*f*m;break;case"YZX":this._x=d*l*u+h*f*m,this._y=h*f*u+d*l*m,this._z=h*l*m-d*f*u,this._w=h*l*u-d*f*m;break;case"XZY":this._x=d*l*u-h*f*m,this._y=h*f*u-d*l*m,this._z=h*l*m+d*f*u,this._w=h*l*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(l-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+i*h-r*c,this._y=i*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-i*a,this._w=o*l-n*a-i*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-e)*l)/h,d=Math.sin(e*l)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*i-a*n),l=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*h+o*u-a*l,this.y=n+c*l+a*h-r*u,this.z=i+c*u+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$a=new S,sd=new Hn,ti=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Lr.subVectors(this.max,Xs),Ji.subVectors(t.a,Xs),ji.subVectors(t.b,Xs),Qi.subVectors(t.c,Xs),si.subVectors(ji,Ji),ri.subVectors(Qi,ji),Ei.subVectors(Ji,Qi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ri.z,0,-ri.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ei.y,Ei.x,0];return!Ka(e,Ji,ji,Qi,Lr)||(e=[1,0,0,0,1,0,0,0,1],!Ka(e,Ji,ji,Qi,Lr))?!1:(Dr.crossVectors(si,ri),e=[Dr.x,Dr.y,Dr.z],Ka(e,Ji,ji,Qi,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new S,new S,new S,new S,new S,new S,new S,new S],Sn=new S,Pr=new ti,Ji=new S,ji=new S,Qi=new S,si=new S,ri=new S,Ei=new S,Xs=new S,Lr=new S,Dr=new S,bi=new S;nm=new ti,Ys=new S,Za=new S,ei=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Za)),this.expandByPoint(Ys.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new S,Ja=new S,Nr=new S,oi=new S,ja=new S,Ur=new S,Qa=new S,dr=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ja.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=oi.dot(this.direction),c=-oi.dot(Nr),h=oi.lengthSq(),l=Math.abs(1-o*o),u,d,f,m;if(l>0)if(u=o*c-a,d=o*a-c,m=r*l,u>=0)if(d>=-m)if(d<=m){let x=1/l;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+h;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ja).addScaledVector(Nr,d),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,r){ja.subVectors(e,t),Ur.subVectors(n,t),Qa.crossVectors(ja,Ur);let o=this.direction.dot(Qa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,t);let c=a*this.direction.dot(Ur.crossVectors(oi,Ur));if(c<0)return null;let h=a*this.direction.dot(ja.cross(oi));if(h<0||c+h>o)return null;let l=-a*oi.dot(Qa);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class s{constructor(t,e,n,i,r,o,a,c,h,l,u,d,f,m,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,h,l,u,d,f,m,x,p)}set(t,e,n,i,r,o,a,c,h,l,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=h,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*l,f=o*u,m=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=f+m*h,e[5]=d-x*h,e[9]=-a*c,e[2]=x-d*h,e[6]=m+f*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,f=c*u,m=h*l,x=h*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,f=c*u,m=h*l,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*l,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,f=o*u,m=a*l,x=a*u;e[0]=c*l,e[4]=m*h-f,e[8]=d*h+x,e[1]=c*u,e[5]=x*h+d,e[9]=f*h-m,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*h,m=a*c,x=a*h;e[0]=c*l,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*h,m=a*c,x=a*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=d*u+x,e[5]=o*l,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*l,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ai.crossVectors(n,cn)),ai.normalize(),Or.crossVectors(cn,ai),i[0]=ai.x,i[4]=Or.x,i[8]=cn.x,i[1]=ai.y,i[5]=Or.y,i[9]=cn.y,i[2]=ai.z,i[6]=Or.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],_=n[7],M=n[11],L=n[15],I=i[0],R=i[4],D=i[8],W=i[12],y=i[1],E=i[5],H=i[9],k=i[13],z=i[2],P=i[6],C=i[10],V=i[14],B=i[3],j=i[7],K=i[11],at=i[15];return r[0]=o*I+a*y+c*z+h*B,r[4]=o*R+a*E+c*P+h*j,r[8]=o*D+a*H+c*C+h*K,r[12]=o*W+a*k+c*V+h*at,r[1]=l*I+u*y+d*z+f*B,r[5]=l*R+u*E+d*P+f*j,r[9]=l*D+u*H+d*C+f*K,r[13]=l*W+u*k+d*V+f*at,r[2]=m*I+x*y+p*z+g*B,r[6]=m*R+x*E+p*P+g*j,r[10]=m*D+x*H+p*C+g*K,r[14]=m*W+x*k+p*V+g*at,r[3]=v*I+_*y+M*z+L*B,r[7]=v*R+_*E+M*P+L*j,r[11]=v*D+_*H+M*C+L*K,r[15]=v*W+_*k+M*V+L*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*c*u-i*h*u-r*a*d+n*h*d+i*a*f-n*c*f)+x*(+e*c*f-e*h*d+r*o*d-i*o*f+i*h*l-r*c*l)+p*(+e*h*u-e*a*f-r*o*u+n*o*f+r*a*l-n*h*l)+g*(-i*a*l-e*c*u+e*a*d+i*o*u-n*o*d+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=u*p*h-x*d*h+x*c*f-a*p*f-u*c*g+a*d*g,_=m*d*h-l*p*h-m*c*f+o*p*f+l*c*g-o*d*g,M=l*x*h-m*u*h+m*a*f-o*x*f-l*a*g+o*u*g,L=m*u*c-l*x*c-m*a*d+o*x*d+l*a*p-o*u*p,I=e*v+n*_+i*M+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return t[0]=v*R,t[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*g-n*d*g)*R,t[2]=(a*p*r-x*c*r+x*i*h-n*p*h-a*i*g+n*c*g)*R,t[3]=(u*c*r-a*d*r-u*i*h+n*d*h+a*i*f-n*c*f)*R,t[4]=_*R,t[5]=(l*p*r-m*d*r+m*i*f-e*p*f-l*i*g+e*d*g)*R,t[6]=(m*c*r-o*p*r-m*i*h+e*p*h+o*i*g-e*c*g)*R,t[7]=(o*d*r-l*c*r+l*i*h-e*d*h-o*i*f+e*c*f)*R,t[8]=M*R,t[9]=(m*u*r-l*x*r-m*n*f+e*x*f+l*n*g-e*u*g)*R,t[10]=(o*x*r-m*a*r+m*n*h-e*x*h-o*n*g+e*a*g)*R,t[11]=(l*a*r-o*u*r-l*n*h+e*u*h+o*n*f-e*a*f)*R,t[12]=L*R,t[13]=(l*x*i-m*u*i+m*n*d-e*x*d-l*n*p+e*u*p)*R,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*p-e*a*p)*R,t[15]=(o*u*i-l*a*i+l*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-i*c,h*c+i*a,0,h*a+i*c,l*a+n,l*c-i*o,0,h*c-i*a,l*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,u=a+a,d=r*h,f=r*l,m=r*u,x=o*l,p=o*u,g=a*u,v=c*h,_=c*l,M=c*u,L=n.x,I=n.y,R=n.z;return i[0]=(1-(x+g))*L,i[1]=(f+M)*L,i[2]=(m-_)*L,i[3]=0,i[4]=(f-M)*I,i[5]=(1-(d+g))*I,i[6]=(p+v)*I,i[7]=0,i[8]=(m+_)*R,i[9]=(p-v)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ts.set(i[0],i[1],i[2]).length(),o=ts.set(i[4],i[5],i[6]).length(),a=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let h=1/r,l=1/o,u=1/a;return Tn.elements[0]*=h,Tn.elements[1]*=h,Tn.elements[2]*=h,Tn.elements[4]*=l,Tn.elements[5]*=l,Tn.elements[6]*=l,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Zn){let c=this.elements,h=2*r/(e-t),l=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===Zn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===vo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Zn){let c=this.elements,h=1/(e-t),l=1/(n-i),u=1/(o-r),d=(e+t)*h,f=(n+i)*l,m,x;if(a===Zn)m=(o+r)*u,x=-2*u;else if(a===vo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new S,Tn=new re,im=new S(0,0,0),sm=new S(1,1,1),ai=new S,Or=new S,cn=new S,rd=new re,od=new Hn,hn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],h=i[5],l=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return od.setFromEuler(this),this.setFromQuaternion(od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,ad=new S,es=new Hn,Xn=new re,zr=new S,qs=new S,om=new S,am=new Hn,cd=new S(1,0,0),ld=new S(0,1,0),hd=new S(0,0,1),dd={type:"added"},cm={type:"removed"},ns={type:"childadded",child:null},tc={type:"childremoved",child:null},Ne=class s extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new S,e=new hn,n=new Hn,i=new S(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(cd,t)}rotateY(t){return this.rotateOnAxis(ld,t)}rotateZ(t){return this.rotateOnAxis(hd,t)}translateOnAxis(t,e){return ad.copy(t).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cd,t)}translateY(t){return this.translateOnAxis(ld,t)}translateZ(t){return this.translateOnAxis(hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(qs,zr,this.up):Xn.lookAt(zr,qs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(Xn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ne.DEFAULT_UP=new S(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;An=new S,Yn=new S,ec=new S,qn=new S,is=new S,ss=new S,ud=new S,nc=new S,ic=new S,sc=new S,rc=new ue,oc=new ue,ac=new ue,di=class s{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){An.subVectors(i,e),Yn.subVectors(n,e),ec.subVectors(t,e);let o=An.dot(An),a=An.dot(Yn),c=An.dot(ec),h=Yn.dot(Yn),l=Yn.dot(ec),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*c-a*l)*d,m=(o*l-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),Yn.subVectors(t,e),An.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),An.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;is.subVectors(i,n),ss.subVectors(r,n),nc.subVectors(t,n);let c=is.dot(nc),h=ss.dot(nc);if(c<=0&&h<=0)return e.copy(n);ic.subVectors(t,i);let l=is.dot(ic),u=ss.dot(ic);if(l>=0&&u<=l)return e.copy(i);let d=c*u-l*h;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(is,o);sc.subVectors(t,r);let f=is.dot(sc),m=ss.dot(sc);if(m>=0&&f<=m)return e.copy(r);let x=f*h-c*m;if(x<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(n).addScaledVector(ss,a);let p=l*m-f*u;if(p<=0&&u-l>=0&&f-m>=0)return ud.subVectors(r,i),a=(u-l)/(u-l+(f-m)),e.copy(i).addScaledVector(ud,a);let g=1/(p+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Fr={h:0,s:0,l:0};pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=ch(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cc(o,r,t+1/3),this.g=cc(o,r,t),this.b=cc(o,r,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Ya(t.r),this.g=Ya(t.g),this.b=Ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ce.fromWorkingColorSpace(We.copy(this),t),Math.round(ke(We.r*255,0,255))*65536+Math.round(ke(We.g*255,0,255))*256+Math.round(ke(We.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=_e){ce.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Fr);let n=sr(ci.h,Fr.h,e),i=sr(ci.s,Fr.s,e),r=sr(ci.l,Fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new pt;pt.NAMES=gu;lm=0,Pn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=fi,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Tc,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sc&&(n.blendSrc=this.blendSrc),this.blendDst!==Tc&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nn=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Le=new S,Br=new it,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}},So=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}},To=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}},xe=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=0,xn=new re,lc=new Ne,rs=new S,ln=new ti,$s=new ti,Fe=new S,Ce=class s extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mu(t)?To:So)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(ln.min,$s.min),ln.expandByPoint(Fe),Fe.addVectors(ln.max,$s.max),ln.expandByPoint(Fe)):(ln.expandByPoint($s.min),ln.expandByPoint($s.max))}ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Fe.fromBufferAttribute(a,h),c&&(rs.fromBufferAttribute(t,h),Fe.add(rs)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new S,c[D]=new S;let h=new S,l=new S,u=new S,d=new it,f=new it,m=new it,x=new S,p=new S;function g(D,W,y){h.fromBufferAttribute(n,D),l.fromBufferAttribute(n,W),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,W),m.fromBufferAttribute(r,y),l.sub(h),u.sub(h),f.sub(d),m.sub(d);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(x.copy(l).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(E),a[D].add(x),a[W].add(x),a[y].add(x),c[D].add(p),c[W].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,W=v.length;D<W;++D){let y=v[D],E=y.start,H=y.count;for(let k=E,z=E+H;k<z;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new S,M=new S,L=new S,I=new S;function R(D){L.fromBufferAttribute(i,D),I.copy(L);let W=a[D];_.copy(W),_.sub(L.multiplyScalar(L.dot(W))).normalize(),M.crossVectors(I,W);let E=M.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,E)}for(let D=0,W=v.length;D<W;++D){let y=v[D],E=y.start,H=y.count;for(let k=E,z=E+H;k<z;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new S,r=new S,o=new S,a=new S,c=new S,h=new S,l=new S,u=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),l.subVectors(o,r),u.subVectors(i,r),l.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(l),c.add(l),h.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),u.subVectors(i,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,u=a.normalized,d=new h.constructor(c.length*l),f=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*l;for(let g=0;g<l;g++)d[m++]=h[f++]}return new De(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let d=h[l],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];l.push(f.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let h in i){let l=i[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=new re,Si=new dr,Hr=new ei,pd=new S,kr=new S,Gr=new S,Vr=new S,hc=new S,Wr=new S,md=new S,Xr=new S,st=class extends Ne{constructor(t=new Ce,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(hc.fromBufferAttribute(u,t),o?Wr.addScaledVector(hc,l):Wr.addScaledVector(hc.sub(e),l))}e.add(Wr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Hr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Hr,pd)===null||Si.origin.distanceToSquared(pd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Si.copy(t.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,L=_;M<L;M+=3){let I=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);i=Yr(this,g,t,n,h,l,u,I,R,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=a.getX(p),_=a.getX(p+1),M=a.getX(p+2);i=Yr(this,o,t,n,h,l,u,v,_,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,L=_;M<L;M+=3){let I=M,R=M+1,D=M+2;i=Yr(this,g,t,n,h,l,u,I,R,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=p,_=p+1,M=p+2;i=Yr(this,o,t,n,h,l,u,v,_,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};Bt=class s extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(u,2));function m(x,p,g,v,_,M,L,I,R,D,W){let y=M/R,E=L/D,H=M/2,k=L/2,z=I/2,P=R+1,C=D+1,V=0,B=0,j=new S;for(let K=0;K<C;K++){let at=K*E-k;for(let Q=0;Q<P;Q++){let Vt=Q*y-H;j[x]=Vt*v,j[p]=at*_,j[g]=z,h.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[g]=I>0?1:-1,l.push(j.x,j.y,j.z),u.push(Q/R),u.push(1-K/D),V+=1}}for(let K=0;K<D;K++)for(let at=0;at<R;at++){let Q=d+at+P*K,Vt=d+at+P*(K+1),q=d+(at+1)+P*(K+1),rt=d+(at+1)+P*K;c.push(Q,Vt,rt),c.push(Vt,q,rt),B+=6}a.addGroup(f,B,W),f+=B,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};fm={clone:bs,merge:Ze},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ao=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new S,gd=new it,xd=new it,Xe=class extends Ao{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/h,i*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,pl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(os,as,t,e);i.layers=this.layers,this.add(i);let r=new Xe(os,as,t,e);r.layers=this.layers,this.add(r);let o=new Xe(os,as,t,e);o.layers=this.layers,this.add(o);let a=new Xe(os,as,t,e);a.layers=this.layers,this.add(a);let c=new Xe(os,as,t,e);c.layers=this.layers,this.add(c);let h=new Xe(os,as,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ro=class extends en{constructor(t,e,n,i,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,i,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ml=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ro(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ui});r.uniforms.tEquirect.value=e;let o=new st(i,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Rn),new pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},dc=new S,gm=new S,xm=new Kt,Kn=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=dc.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(dc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xm.getNormalMatrix(t),i=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new ei,qr=new S,ur=class{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],h=i[4],l=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],p=i[11],g=i[12],v=i[13],_=i[14],M=i[15];if(n[0].setComponents(c-r,d-h,p-f,M-g).normalize(),n[1].setComponents(c+r,d+h,p+f,M+g).normalize(),n[2].setComponents(c+o,d+l,p+m,M+v).normalize(),n[3].setComponents(c-o,d-l,p-m,M-v).normalize(),n[4].setComponents(c-a,d-u,p-x,M-_).normalize(),e===Zn)n[5].setComponents(c+a,d+u,p+x,M+_).normalize();else if(e===vo)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(qr.x=i.normal.x>0?t.max.x:t.min.x,qr.y=i.normal.y>0?t.max.y:t.min.y,qr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ve=class s extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),h=a+1,l=c+1,u=t/a,d=e/c,f=[],m=[],x=[],p=[];for(let g=0;g<l;g++){let v=g*d-o;for(let _=0;_<h;_++){let M=_*u-r;m.push(M,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let _=v+h*g,M=v+h*(g+1),L=v+1+h*(g+1),I=v+1+h*g;f.push(_,M,I),f.push(M,L,I)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},_m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`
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
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`struct PhysicalMaterial {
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
}`,y0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:_m,alphahash_pars_fragment:vm,alphamap_fragment:Mm,alphamap_pars_fragment:wm,alphatest_fragment:Em,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Im,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Om,clipping_planes_vertex:zm,color_fragment:Fm,color_pars_fragment:Bm,color_pars_vertex:Hm,color_vertex:km,common:Gm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:Ym,emissivemap_fragment:qm,emissivemap_pars_fragment:$m,colorspace_fragment:Km,colorspace_pars_fragment:Zm,envmap_fragment:Jm,envmap_common_pars_fragment:jm,envmap_pars_fragment:Qm,envmap_pars_vertex:t0,envmap_physical_pars_fragment:d0,envmap_vertex:e0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:l0,lights_pars_begin:h0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:y0,lights_fragment_maps:_0,lights_fragment_end:v0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:I0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:O0,normal_fragment_maps:z0,normal_pars_fragment:F0,normal_pars_vertex:B0,normal_vertex:H0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:Y0,packing:q0,premultiplied_alpha_fragment:$0,project_vertex:K0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:og,skinnormal_vertex:ag,specularmap_fragment:cg,specularmap_pars_fragment:lg,tonemapping_fragment:hg,tonemapping_pars_fragment:dg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:yg,background_frag:_g,backgroundCube_vert:vg,backgroundCube_frag:Mg,cube_vert:wg,cube_frag:Eg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:Tg,distanceRGBA_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Ig,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ug,meshmatcap_vert:Og,meshmatcap_frag:zg,meshnormal_vert:Fg,meshnormal_frag:Bg,meshphong_vert:Hg,meshphong_frag:kg,meshphysical_vert:Gg,meshphysical_frag:Vg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:Yg,points_frag:qg,shadow_vert:$g,shadow_frag:Kg,sprite_vert:Zg,sprite_frag:Jg},yt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},On={basic:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new pt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new pt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([yt.points,yt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([yt.common,yt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([yt.sprite,yt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([yt.common,yt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([yt.lights,yt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};On.physical={uniforms:Ze([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};$r={r:0,b:0,g:0},Ai=new hn,jg=new re;Co=class extends Ao{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,yd=[.125,.215,.35,.446,.526,.582],Pi=20,uc=new Co,_d=new pt,fc=null,pc=0,mc=0,gc=!1,Ci=(1+Math.sqrt(5))/2,cs=1/Ci,vd=[new S(-Ci,cs,0),new S(Ci,cs,0),new S(-cs,0,Ci),new S(cs,0,Ci),new S(0,Ci,-cs),new S(0,Ci,cs),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Io=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fc,pc,mc),this._renderer.xr.enabled=gc,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:wr,format:In,colorSpace:xi,depthBuffer:!1},i=Md(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rx(r)),this._blurMaterial=ox(r,t,e)}return i}_compileMaterial(t){let e=new st(this._lodPlanes[0],t);this._renderer.compile(e,uc)}_sceneToCubeUV(t,e,n,i){let a=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(_d),l.toneMapping=pi,l.autoClear=!1;let f=new nn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new st(new Bt,f),x=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(_d),x=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,c[g],0),a.lookAt(h[g],0,0)):v===1?(a.up.set(0,0,c[g]),a.lookAt(0,h[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,h[g]));let _=this._cubeSize;Kr(i,v*_,g>2?_:0,_,_),l.setRenderTarget(i),x&&l.render(m,a),l.render(t,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=d,l.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===vs||t.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Kr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vd[(i-r-1)%vd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new st(this._lodPlanes[i],h),d=h.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),x=r/m,p=isFinite(r)?1+Math.floor(l*x):Pi;p>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);let g=[],v=0;for(let R=0;R<Pi;++R){let D=R/x,W=Math.exp(-D*D/2);g.push(W),R===0?v+=W:R<p&&(v+=2*W)}for(let R=0;R<g.length;R++)g[R]=g[R]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let M=this._sizeLods[i],L=3*M*(i>_-ps?i-_+ps:0),I=4*(this._cubeSize-M);Kr(e,L,I,3*M,2*M),c.setRenderTarget(e),c.render(u,uc)}};Po=class extends en{constructor(t,e,n,i,r,o,a,c,h,l=gs){if(l!==gs&&l!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===gs&&(n=Ni),n===void 0&&l===Es&&(n=ws),super(null,i,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_u=new en,bd=new Po(1,1),vu=new Eo,Mu=new fl,wu=new Ro,Sd=[],Td=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}},xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}},yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ty(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};ey=37297,ny=0;Zr=new S;dy=/^[ \t]*#include +<([\w\d./]+)>/gm;uy=new Map;py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;wy=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ml(t),e.set(t,n)),n}},Ml=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};Cy=0;wl=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`;Oy={[Ac]:Rc,[Cc]:Lc,[Ic]:Dc,[_s]:Pc,[Rc]:Ac,[Lc]:Cc,[Dc]:Ic,[Pc]:_s};bl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dt=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},ky={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(h,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,m=.005;h.inputState.pinching&&d>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new en,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:Gy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends gi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,d=null,f=null,m=null,x=new Sl,p=e.getContextAttributes(),g=null,v=null,_=[],M=[],L=new it,I=null,R=new Xe;R.layers.enable(1),R.viewport=new ue;let D=new Xe;D.layers.enable(2),D.viewport=new ue;let W=[R,D],y=new bl;y.layers.enable(1),y.layers.enable(2);let E=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=_[q];return rt===void 0&&(rt=new rr,_[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=_[q];return rt===void 0&&(rt=new rr,_[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=_[q];return rt===void 0&&(rt=new rr,_[q]=rt),rt.getHandSpace()};function k(q){let rt=M.indexOf(q.inputSource);if(rt===-1)return;let Rt=_[rt];Rt!==void 0&&(Rt.update(q.inputSource,q.frame,h||o),Rt.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",P);for(let q=0;q<_.length;q++){let rt=M[q];rt!==null&&(M[q]=null,_[q].disconnect(rt))}E=null,H=null,x.reset(),t.setRenderTarget(g),f=null,d=null,u=null,i=null,v=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",P),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){let rt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qn(f.framebufferWidth,f.framebufferHeight,{format:In,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let rt=null,Rt=null,_t=null;p.depth&&(_t=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=p.stencil?Es:gs,Rt=p.stencil?ws:Ni);let Ht={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Qn(d.textureWidth,d.textureHeight,{format:In,type:jn,depthTexture:new Po(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(q){for(let rt=0;rt<q.removed.length;rt++){let Rt=q.removed[rt],_t=M.indexOf(Rt);_t>=0&&(M[_t]=null,_[_t].disconnect(Rt))}for(let rt=0;rt<q.added.length;rt++){let Rt=q.added[rt],_t=M.indexOf(Rt);if(_t===-1){for(let Ft=0;Ft<_.length;Ft++)if(Ft>=M.length){M.push(Rt),_t=Ft;break}else if(M[Ft]===null){M[Ft]=Rt,_t=Ft;break}if(_t===-1)break}let Ht=_[_t];Ht&&Ht.connect(Rt)}}let C=new S,V=new S;function B(q,rt,Rt){C.setFromMatrixPosition(rt.matrixWorld),V.setFromMatrixPosition(Rt.matrixWorld);let _t=C.distanceTo(V),Ht=rt.projectionMatrix.elements,Ft=Rt.projectionMatrix.elements,Yt=Ht[14]/(Ht[10]-1),Zt=Ht[14]/(Ht[10]+1),tt=(Ht[9]+1)/Ht[5],A=(Ht[9]-1)/Ht[5],mt=(Ht[8]-1)/Ht[0],ft=(Ft[8]+1)/Ft[0],ot=Yt*mt,gt=Yt*ft,Nt=_t/(-mt+ft),wt=Nt*-mt;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(wt),q.translateZ(Nt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ht[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let T=Yt+Nt,w=Zt+Nt,G=ot-wt,Z=gt+(_t-wt),et=tt*Zt/w*T,J=A*Zt/w*T;q.projectionMatrix.makePerspective(G,Z,et,J,T,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function j(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let rt=q.near,Rt=q.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),y.near=D.near=R.near=rt,y.far=D.far=R.far=Rt,(E!==y.near||H!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,H=y.far);let _t=q.parent,Ht=y.cameras;j(y,_t);for(let Ft=0;Ft<Ht.length;Ft++)j(Ht[Ft],_t);Ht.length===2?B(y,R,D):y.projectionMatrix.copy(R.projectionMatrix),K(q,y,_t)};function K(q,rt,Rt){Rt===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(Rt.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let at=null;function Q(q,rt){if(l=rt.getViewerPose(h||o),m=rt,l!==null){let Rt=l.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let _t=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,_t=!0);for(let Ft=0;Ft<Rt.length;Ft++){let Yt=Rt[Ft],Zt=null;if(f!==null)Zt=f.getViewport(Yt);else{let A=u.getViewSubImage(d,Yt);Zt=A.viewport,Ft===0&&(t.setRenderTargetTextures(v,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(v))}let tt=W[Ft];tt===void 0&&(tt=new Xe,tt.layers.enable(Ft),tt.viewport=new ue,W[Ft]=tt),tt.matrix.fromArray(Yt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Yt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ft===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),_t===!0&&y.cameras.push(tt)}let Ht=i.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let Ft=u.getDepthInformation(Rt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,i.renderState)}}for(let Rt=0;Rt<_.length;Rt++){let _t=M[Rt],Ht=_[Rt];_t!==null&&Ht!==void 0&&Ht.update(_t,rt,h||o)}at&&at(q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Vt=new yu;Vt.setAnimationLoop(Q),this.setAnimationLoop=function(q){at=q},this.dispose=function(){}}},Ri=new hn,Wy=new re;Lo=class{constructor(t={}){let{canvas:e=Kp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),m=new Int32Array(4),x=null,p=null,g=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=pi,this.toneMappingExposure=1;let _=this,M=!1,L=0,I=0,R=null,D=-1,W=null,y=new ue,E=new ue,H=null,k=new pt(0),z=0,P=e.width,C=e.height,V=1,B=null,j=null,K=new ue(0,0,P,C),at=new ue(0,0,P,C),Q=!1,Vt=new ur,q=!1,rt=!1,Rt=new re,_t=new re,Ht=new S,Ft=new ue,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function tt(){return R===null?V:1}let A=n;function mt(b,O){return e.getContext(b,O)}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),A===null){let O="webgl2";if(A=mt(O,b),A===null)throw mt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ft,ot,gt,Nt,wt,T,w,G,Z,et,J,Pt,xt,Tt,ee,ct,At,Wt,Xt,Ct,ne,qt,pe,U;function Et(){ft=new cx(A),ft.init(),qt=new Hy(A,ft),ot=new nx(A,ft,t,qt),gt=new zy(A),ot.reverseDepthBuffer&&gt.buffers.depth.setReversed(!0),Nt=new dx(A),wt=new by,T=new By(A,ft,gt,wt,ot,qt,Nt),w=new sx(_),G=new ax(_),Z=new ym(A),pe=new tx(A,Z),et=new lx(A,Z,Nt,pe),J=new fx(A,et,Z,Nt),Xt=new ux(A,ot,T),ct=new ix(wt),Pt=new Ey(_,w,G,ft,ot,pe,ct),xt=new Xy(_,wt),Tt=new Ty,ee=new Ly(ft),Wt=new Qg(_,w,G,gt,J,d,c),At=new Uy(_,J,ot),U=new Yy(A,Nt,ot,gt),Ct=new ex(A,ft,Nt),ne=new hx(A,ft,Nt),Nt.programs=Pt.programs,_.capabilities=ot,_.extensions=ft,_.properties=wt,_.renderLists=Tt,_.shadowMap=At,_.state=gt,_.info=Nt}Et();let $=new Tl(_,A);this.xr=$,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(P,C,!1))},this.getSize=function(b){return b.set(P,C)},this.setSize=function(b,O,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=b,C=O,e.width=Math.floor(b*V),e.height=Math.floor(O*V),X===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(P*V,C*V).floor()},this.setDrawingBufferSize=function(b,O,X){P=b,C=O,V=X,e.width=Math.floor(b*X),e.height=Math.floor(O*X),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(y)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,O,X,Y){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,O,X,Y),gt.viewport(y.copy(K).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(at)},this.setScissor=function(b,O,X,Y){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,O,X,Y),gt.scissor(E.copy(at).multiplyScalar(V).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(b){gt.setScissorTest(Q=b)},this.setOpaqueSort=function(b){B=b},this.setTransparentSort=function(b){j=b},this.getClearColor=function(b){return b.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(b=!0,O=!0,X=!0){let Y=0;if(b){let F=!1;if(R!==null){let ht=R.texture.format;F=ht===rh||ht===sh||ht===ih}if(F){let ht=R.texture.type,Mt=ht===jn||ht===Ni||ht===lr||ht===ws||ht===th||ht===eh,It=Wt.getClearColor(),Lt=Wt.getClearAlpha(),kt=It.r,Gt=It.g,Dt=It.b;Mt?(f[0]=kt,f[1]=Gt,f[2]=Dt,f[3]=Lt,A.clearBufferuiv(A.COLOR,0,f)):(m[0]=kt,m[1]=Gt,m[2]=Dt,m[3]=Lt,A.clearBufferiv(A.COLOR,0,m))}else Y|=A.COLOR_BUFFER_BIT}O&&(Y|=A.DEPTH_BUFFER_BIT,A.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(Y|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Tt.dispose(),ee.dispose(),wt.dispose(),w.dispose(),G.dispose(),J.dispose(),pe.dispose(),U.dispose(),Pt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Fh),$.removeEventListener("sessionend",Bh),wi.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=Nt.autoReset,O=At.enabled,X=At.autoUpdate,Y=At.needsUpdate,F=At.type;Et(),Nt.autoReset=b,At.enabled=O,At.autoUpdate=X,At.needsUpdate=Y,At.type=F}function bt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ie(b){let O=b.target;O.removeEventListener("dispose",ie),Pe(O)}function Pe(b){je(b),wt.remove(b)}function je(b){let O=wt.get(b).programs;O!==void 0&&(O.forEach(function(X){Pt.releaseProgram(X)}),b.isShaderMaterial&&Pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,X,Y,F,ht){O===null&&(O=Yt);let Mt=F.isMesh&&F.matrixWorld.determinant()<0,It=Vf(b,O,X,Y,F);gt.setMaterial(Y,Mt);let Lt=X.index,kt=1;if(Y.wireframe===!0){if(Lt=et.getWireframeAttribute(X),Lt===void 0)return;kt=2}let Gt=X.drawRange,Dt=X.attributes.position,he=Gt.start*kt,me=(Gt.start+Gt.count)*kt;ht!==null&&(he=Math.max(he,ht.start*kt),me=Math.min(me,(ht.start+ht.count)*kt)),Lt!==null?(he=Math.max(he,0),me=Math.min(me,Lt.count)):Dt!=null&&(he=Math.max(he,0),me=Math.min(me,Dt.count));let be=me-he;if(be<0||be===1/0)return;pe.setup(F,Y,It,X,Lt);let on,oe=Ct;if(Lt!==null&&(on=Z.get(Lt),oe=ne,oe.setIndex(on)),F.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*tt()),oe.setMode(A.LINES)):oe.setMode(A.TRIANGLES);else if(F.isLine){let Ut=Y.linewidth;Ut===void 0&&(Ut=1),gt.setLineWidth(Ut*tt()),F.isLineSegments?oe.setMode(A.LINES):F.isLineLoop?oe.setMode(A.LINE_LOOP):oe.setMode(A.LINE_STRIP)}else F.isPoints?oe.setMode(A.POINTS):F.isSprite&&oe.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)oe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))oe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ut=F._multiDrawStarts,He=F._multiDrawCounts,ae=F._multiDrawCount,bn=Lt?Z.get(Lt).bytesPerElement:1,$i=wt.get(Y).currentProgram.getUniforms();for(let an=0;an<ae;an++)$i.setValue(A,"_gl_DrawID",an),oe.render(Ut[an]/bn,He[an])}else if(F.isInstancedMesh)oe.renderInstances(he,be,F.count);else if(X.isInstancedBufferGeometry){let Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,He=Math.min(X.instanceCount,Ut);oe.renderInstances(he,be,He)}else oe.render(he,be)};function se(b,O,X){b.transparent===!0&&b.side===fe&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,Cr(b,O,X),b.side=mi,b.needsUpdate=!0,Cr(b,O,X),b.side=fe):Cr(b,O,X)}this.compile=function(b,O,X=null){X===null&&(X=b),p=ee.get(X),p.init(O),v.push(p),X.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==X&&b.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let Y=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ht=F.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){let It=ht[Mt];se(It,X,F),Y.add(It)}else se(ht,X,F),Y.add(ht)}),v.pop(),p=null,Y},this.compileAsync=function(b,O,X=null){let Y=this.compile(b,O,X);return new Promise(F=>{function ht(){if(Y.forEach(function(Mt){wt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){F(b);return}setTimeout(ht,10)}ft.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Qe=null;function Gn(b){Qe&&Qe(b)}function Fh(){wi.stop()}function Bh(){wi.start()}let wi=new yu;wi.setAnimationLoop(Gn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(b){Qe=b,$.setAnimationLoop(b),b===null?wi.stop():wi.start()},$.addEventListener("sessionstart",Fh),$.addEventListener("sessionend",Bh),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,O,R),p=ee.get(b,v.length),p.init(O),v.push(p),_t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Vt.setFromProjectionMatrix(_t),rt=this.localClippingEnabled,q=ct.init(this.clippingPlanes,rt),x=Tt.get(b,g.length),x.init(),g.push(x),$.enabled===!0&&$.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&Ba(ht,O,-1/0,_.sortObjects)}Ba(b,O,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(B,j),Zt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Zt&&Wt.addToRenderList(x,b),this.info.render.frame++,q===!0&&ct.beginShadows();let X=p.state.shadowsArray;At.render(X,b,O),q===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=x.opaque,F=x.transmissive;if(p.setupLights(),O.isArrayCamera){let ht=O.cameras;if(F.length>0)for(let Mt=0,It=ht.length;Mt<It;Mt++){let Lt=ht[Mt];kh(Y,F,b,Lt)}Zt&&Wt.render(b);for(let Mt=0,It=ht.length;Mt<It;Mt++){let Lt=ht[Mt];Hh(x,b,Lt,Lt.viewport)}}else F.length>0&&kh(Y,F,b,O),Zt&&Wt.render(b),Hh(x,b,O);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(_,b,O),pe.resetDefaultState(),D=-1,W=null,v.pop(),v.length>0?(p=v[v.length-1],q===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function Ba(b,O,X,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Vt.intersectsSprite(b)){Y&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let Mt=J.update(b),It=b.material;It.visible&&x.push(b,Mt,It,X,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Vt.intersectsObject(b))){let Mt=J.update(b),It=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ft.copy(Mt.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){let Lt=Mt.groups;for(let kt=0,Gt=Lt.length;kt<Gt;kt++){let Dt=Lt[kt],he=It[Dt.materialIndex];he&&he.visible&&x.push(b,Mt,he,X,Ft.z,Dt)}}else It.visible&&x.push(b,Mt,It,X,Ft.z,null)}}let ht=b.children;for(let Mt=0,It=ht.length;Mt<It;Mt++)Ba(ht[Mt],O,X,Y)}function Hh(b,O,X,Y){let F=b.opaque,ht=b.transmissive,Mt=b.transparent;p.setupLightsView(X),q===!0&&ct.setGlobalState(_.clippingPlanes,X),Y&&gt.viewport(y.copy(Y)),F.length>0&&Rr(F,O,X),ht.length>0&&Rr(ht,O,X),Mt.length>0&&Rr(Mt,O,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function kh(b,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Qn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?wr:jn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ht=p.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||y;ht.setSize(Mt.z,Mt.w);let It=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(k),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&Wt.render(X);let Lt=_.toneMapping;_.toneMapping=pi;let kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),q===!0&&ct.setGlobalState(_.clippingPlanes,Y),Rr(b,X,Y),T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Dt=0,he=O.length;Dt<he;Dt++){let me=O[Dt],be=me.object,on=me.geometry,oe=me.material,Ut=me.group;if(oe.side===fe&&be.layers.test(Y.layers)){let He=oe.side;oe.side=Ye,oe.needsUpdate=!0,Gh(be,X,Y,on,oe,Ut),oe.side=He,oe.needsUpdate=!0,Gt=!0}}Gt===!0&&(T.updateMultisampleRenderTarget(ht),T.updateRenderTargetMipmap(ht))}_.setRenderTarget(It),_.setClearColor(k,z),kt!==void 0&&(Y.viewport=kt),_.toneMapping=Lt}function Rr(b,O,X){let Y=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ht=b.length;F<ht;F++){let Mt=b[F],It=Mt.object,Lt=Mt.geometry,kt=Y===null?Mt.material:Y,Gt=Mt.group;It.layers.test(X.layers)&&Gh(It,O,X,Lt,kt,Gt)}}function Gh(b,O,X,Y,F,ht){b.onBeforeRender(_,O,X,Y,F,ht),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(_,O,X,Y,b,ht),F.transparent===!0&&F.side===fe&&F.forceSinglePass===!1?(F.side=Ye,F.needsUpdate=!0,_.renderBufferDirect(X,O,Y,F,b,ht),F.side=mi,F.needsUpdate=!0,_.renderBufferDirect(X,O,Y,F,b,ht),F.side=fe):_.renderBufferDirect(X,O,Y,F,b,ht),b.onAfterRender(_,O,X,Y,F,ht)}function Cr(b,O,X){O.isScene!==!0&&(O=Yt);let Y=wt.get(b),F=p.state.lights,ht=p.state.shadowsArray,Mt=F.state.version,It=Pt.getParameters(b,F.state,ht,O,X),Lt=Pt.getProgramCacheKey(It),kt=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?G:w).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",ie),kt=new Map,Y.programs=kt);let Gt=kt.get(Lt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===Mt)return Wh(b,It),Gt}else It.uniforms=Pt.getUniforms(b),b.onBeforeCompile(It,_),Gt=Pt.acquireProgram(It,Lt),kt.set(Lt,Gt),Y.uniforms=It.uniforms;let Dt=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=ct.uniform),Wh(b,It),Y.needsLights=Xf(b),Y.lightsStateVersion=Mt,Y.needsLights&&(Dt.ambientLightColor.value=F.state.ambient,Dt.lightProbe.value=F.state.probe,Dt.directionalLights.value=F.state.directional,Dt.directionalLightShadows.value=F.state.directionalShadow,Dt.spotLights.value=F.state.spot,Dt.spotLightShadows.value=F.state.spotShadow,Dt.rectAreaLights.value=F.state.rectArea,Dt.ltc_1.value=F.state.rectAreaLTC1,Dt.ltc_2.value=F.state.rectAreaLTC2,Dt.pointLights.value=F.state.point,Dt.pointLightShadows.value=F.state.pointShadow,Dt.hemisphereLights.value=F.state.hemi,Dt.directionalShadowMap.value=F.state.directionalShadowMap,Dt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Dt.spotShadowMap.value=F.state.spotShadowMap,Dt.spotLightMatrix.value=F.state.spotLightMatrix,Dt.spotLightMap.value=F.state.spotLightMap,Dt.pointShadowMap.value=F.state.pointShadowMap,Dt.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function Vh(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=ys.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Wh(b,O){let X=wt.get(b);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Vf(b,O,X,Y,F){O.isScene!==!0&&(O=Yt),T.resetTextureUnits();let ht=O.fog,Mt=Y.isMeshStandardMaterial?O.environment:null,It=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xi,Lt=(Y.isMeshStandardMaterial?G:w).get(Y.envMap||Mt),kt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Dt=!!X.morphAttributes.position,he=!!X.morphAttributes.normal,me=!!X.morphAttributes.color,be=pi;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=_.toneMapping);let on=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oe=on!==void 0?on.length:0,Ut=wt.get(Y),He=p.state.lights;if(q===!0&&(rt===!0||b!==W)){let gn=b===W&&Y.id===D;ct.setState(Y,b,gn)}let ae=!1;Y.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==He.state.version||Ut.outputColorSpace!==It||F.isBatchedMesh&&Ut.batching===!1||!F.isBatchedMesh&&Ut.batching===!0||F.isBatchedMesh&&Ut.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ut.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ut.instancing===!1||!F.isInstancedMesh&&Ut.instancing===!0||F.isSkinnedMesh&&Ut.skinning===!1||!F.isSkinnedMesh&&Ut.skinning===!0||F.isInstancedMesh&&Ut.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ut.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ut.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ut.instancingMorph===!1&&F.morphTexture!==null||Ut.envMap!==Lt||Y.fog===!0&&Ut.fog!==ht||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==kt||Ut.vertexTangents!==Gt||Ut.morphTargets!==Dt||Ut.morphNormals!==he||Ut.morphColors!==me||Ut.toneMapping!==be||Ut.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Ut.__version=Y.version);let bn=Ut.currentProgram;ae===!0&&(bn=Cr(Y,O,F));let $i=!1,an=!1,Ha=!1,Re=bn.getUniforms(),ii=Ut.uniforms;if(gt.useProgram(bn.program)&&($i=!0,an=!0,Ha=!0),Y.id!==D&&(D=Y.id,an=!0),$i||W!==b){ot.reverseDepthBuffer?(Rt.copy(b.projectionMatrix),Jp(Rt),jp(Rt),Re.setValue(A,"projectionMatrix",Rt)):Re.setValue(A,"projectionMatrix",b.projectionMatrix),Re.setValue(A,"viewMatrix",b.matrixWorldInverse);let gn=Re.map.cameraPosition;gn!==void 0&&gn.setValue(A,Ht.setFromMatrixPosition(b.matrixWorld)),ot.logarithmicDepthBuffer&&Re.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,an=!0,Ha=!0)}if(F.isSkinnedMesh){Re.setOptional(A,F,"bindMatrix"),Re.setOptional(A,F,"bindMatrixInverse");let gn=F.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Re.setValue(A,"boneTexture",gn.boneTexture,T))}F.isBatchedMesh&&(Re.setOptional(A,F,"batchingTexture"),Re.setValue(A,"batchingTexture",F._matricesTexture,T),Re.setOptional(A,F,"batchingIdTexture"),Re.setValue(A,"batchingIdTexture",F._indirectTexture,T),Re.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&Re.setValue(A,"batchingColorTexture",F._colorsTexture,T));let ka=X.morphAttributes;if((ka.position!==void 0||ka.normal!==void 0||ka.color!==void 0)&&Xt.update(F,X,bn),(an||Ut.receiveShadow!==F.receiveShadow)&&(Ut.receiveShadow=F.receiveShadow,Re.setValue(A,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ii.envMap.value=Lt,ii.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(ii.envMapIntensity.value=O.environmentIntensity),an&&(Re.setValue(A,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Wf(ii,Ha),ht&&Y.fog===!0&&xt.refreshFogUniforms(ii,ht),xt.refreshMaterialUniforms(ii,Y,V,C,p.state.transmissionRenderTarget[b.id]),ys.upload(A,Vh(Ut),ii,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ys.upload(A,Vh(Ut),ii,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(A,"center",F.center),Re.setValue(A,"modelViewMatrix",F.modelViewMatrix),Re.setValue(A,"normalMatrix",F.normalMatrix),Re.setValue(A,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let Ga=0,Yf=gn.length;Ga<Yf;Ga++){let Xh=gn[Ga];U.update(Xh,bn),U.bind(Xh,bn)}}return bn}function Wf(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Xf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,O,X){wt.get(b.texture).__webglTexture=O,wt.get(b.depthTexture).__webglTexture=X;let Y=wt.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){let X=wt.get(b);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,X=0){R=b,L=O,I=X;let Y=!0,F=null,ht=!1,Mt=!1;if(b){let Lt=wt.get(b);if(Lt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(A.FRAMEBUFFER,null),Y=!1;else if(Lt.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Lt.__hasExternalTextures)T.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Dt=b.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&wt.has(Dt)&&(b.width!==Dt.image.width||b.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Mt=!0);let Gt=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?F=Gt[O][X]:F=Gt[O],ht=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?F=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?F=Gt[X]:F=Gt,y.copy(b.viewport),E.copy(b.scissor),H=b.scissorTest}else y.copy(K).multiplyScalar(V).floor(),E.copy(at).multiplyScalar(V).floor(),H=Q;if(gt.bindFramebuffer(A.FRAMEBUFFER,F)&&Y&&gt.drawBuffers(b,F),gt.viewport(y),gt.scissor(E),gt.setScissorTest(H),ht){let Lt=wt.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,X)}else if(Mt){let Lt=wt.get(b.texture),kt=O||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Lt.__webglTexture,X||0,kt)}D=-1},this.readRenderTargetPixels=function(b,O,X,Y,F,ht,Mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){gt.bindFramebuffer(A.FRAMEBUFFER,It);try{let Lt=b.texture,kt=Lt.format,Gt=Lt.type;if(!ot.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&X>=0&&X<=b.height-F&&A.readPixels(O,X,Y,F,qt.convert(kt),qt.convert(Gt),ht)}finally{let Lt=R!==null?wt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(A.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,O,X,Y,F,ht,Mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){let Lt=b.texture,kt=Lt.format,Gt=Lt.type;if(!ot.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-Y&&X>=0&&X<=b.height-F){gt.bindFramebuffer(A.FRAMEBUFFER,It);let Dt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Dt),A.bufferData(A.PIXEL_PACK_BUFFER,ht.byteLength,A.STREAM_READ),A.readPixels(O,X,Y,F,qt.convert(kt),qt.convert(Gt),0);let he=R!==null?wt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(A.FRAMEBUFFER,he);let me=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Zp(A,me,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Dt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ht),A.deleteBuffer(Dt),A.deleteSync(me),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,X=0){b.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);let Y=Math.pow(2,-X),F=Math.floor(b.image.width*Y),ht=Math.floor(b.image.height*Y),Mt=O!==null?O.x:0,It=O!==null?O.y:0;T.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,X,0,0,Mt,It,F,ht),gt.unbindTexture()},this.copyTextureToTexture=function(b,O,X=null,Y=null,F=0){b.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],O=arguments[2],F=arguments[3]||0,X=null);let ht,Mt,It,Lt,kt,Gt;X!==null?(ht=X.max.x-X.min.x,Mt=X.max.y-X.min.y,It=X.min.x,Lt=X.min.y):(ht=b.image.width,Mt=b.image.height,It=0,Lt=0),Y!==null?(kt=Y.x,Gt=Y.y):(kt=0,Gt=0);let Dt=qt.convert(O.format),he=qt.convert(O.type);T.setTexture2D(O,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,O.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,O.unpackAlignment);let me=A.getParameter(A.UNPACK_ROW_LENGTH),be=A.getParameter(A.UNPACK_IMAGE_HEIGHT),on=A.getParameter(A.UNPACK_SKIP_PIXELS),oe=A.getParameter(A.UNPACK_SKIP_ROWS),Ut=A.getParameter(A.UNPACK_SKIP_IMAGES),He=b.isCompressedTexture?b.mipmaps[F]:b.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,He.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,He.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,It),A.pixelStorei(A.UNPACK_SKIP_ROWS,Lt),b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,F,kt,Gt,ht,Mt,Dt,he,He.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,F,kt,Gt,He.width,He.height,Dt,He.data):A.texSubImage2D(A.TEXTURE_2D,F,kt,Gt,ht,Mt,Dt,he,He),A.pixelStorei(A.UNPACK_ROW_LENGTH,me),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be),A.pixelStorei(A.UNPACK_SKIP_PIXELS,on),A.pixelStorei(A.UNPACK_SKIP_ROWS,oe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ut),F===0&&O.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),gt.unbindTexture()},this.copyTextureToTexture3D=function(b,O,X=null,Y=null,F=0){b.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],O=arguments[3],F=arguments[4]||0);let ht,Mt,It,Lt,kt,Gt,Dt,he,me,be=b.isCompressedTexture?b.mipmaps[F]:b.image;X!==null?(ht=X.max.x-X.min.x,Mt=X.max.y-X.min.y,It=X.max.z-X.min.z,Lt=X.min.x,kt=X.min.y,Gt=X.min.z):(ht=be.width,Mt=be.height,It=be.depth,Lt=0,kt=0,Gt=0),Y!==null?(Dt=Y.x,he=Y.y,me=Y.z):(Dt=0,he=0,me=0);let on=qt.convert(O.format),oe=qt.convert(O.type),Ut;if(O.isData3DTexture)T.setTexture3D(O,0),Ut=A.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)T.setTexture2DArray(O,0),Ut=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,O.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,O.unpackAlignment);let He=A.getParameter(A.UNPACK_ROW_LENGTH),ae=A.getParameter(A.UNPACK_IMAGE_HEIGHT),bn=A.getParameter(A.UNPACK_SKIP_PIXELS),$i=A.getParameter(A.UNPACK_SKIP_ROWS),an=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Lt),A.pixelStorei(A.UNPACK_SKIP_ROWS,kt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Gt),b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Ut,F,Dt,he,me,ht,Mt,It,on,oe,be.data):O.isCompressedArrayTexture?A.compressedTexSubImage3D(Ut,F,Dt,he,me,ht,Mt,It,on,be.data):A.texSubImage3D(Ut,F,Dt,he,me,ht,Mt,It,on,oe,be),A.pixelStorei(A.UNPACK_ROW_LENGTH,He),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ae),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bn),A.pixelStorei(A.UNPACK_SKIP_ROWS,$i),A.pixelStorei(A.UNPACK_SKIP_IMAGES,an),F===0&&O.generateMipmaps&&A.generateMipmap(Ut),gt.unbindTexture()},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){L=0,I=0,R=null,gt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ah?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===ea?"display-p3":"srgb"}},Do=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},No=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hl,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new S,fr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ui=class extends Pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks=new S,hs=new S,ds=new S,us=new it,Zs=new it,Eu=new re,Jr=new S,Js=new S,jr=new S,kd=new it,yc=new it,Gd=new it,Ss=class extends Ne{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uo(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new fr(n,3,0,!1)),ls.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=ls,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),Eu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-ds.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Qr(Jr.set(-.5,-.5,0),ds,o,hs,i,r),Qr(Js.set(.5,-.5,0),ds,o,hs,i,r),Qr(jr.set(.5,.5,0),ds,o,hs,i,r),kd.set(0,0),yc.set(1,0),Gd.set(1,1);let a=t.ray.intersectTriangle(Jr,Js,jr,!1,Ks);if(a===null&&(Qr(Js.set(-.5,.5,0),ds,o,hs,i,r),yc.set(0,1),a=t.ray.intersectTriangle(Jr,jr,Js,!1,Ks),a===null))return;let c=t.ray.origin.distanceTo(Ks);c<t.near||c>t.far||e.push({distance:c,point:Ks.clone(),uv:di.getInterpolation(Ks,Jr,Js,jr,kd,yc,Gd,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Al=class extends en{constructor(t=null,e=1,n=1,i,r,o,a,c,h=tn,l=tn,u,d){super(null,o,a,c,h,l,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pr=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new re,Vd=new re,to=[],Wd=new ti,qy=new re,js=new st,Qs=new ei,Oi=class extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Wd.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Qs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fs),Vd.multiplyMatrices(n,fs),js.matrixWorld=Vd,js.raycast(t,to);for(let o=0,a=to.length;o<a;o++){let c=to[o];c.instanceId=r,c.object=this,e.push(c)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Al(new Float32Array(i*this.count),i,this.count,nh,zn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},mr=class extends Pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oo=new S,zo=new S,Xd=new re,tr=new dr,eo=new ei,_c=new S,Yd=new S,Fo=class extends Ne{constructor(t=new Ce,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Oo.fromBufferAttribute(e,i-1),zo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oo.distanceTo(zo);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Xd.copy(i).invert(),tr.copy(t.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=h){let g=l.getX(x),v=l.getX(x+1),_=no(this,t,tr,c,g,v);_&&e.push(_)}if(this.isLineLoop){let x=l.getX(m-1),p=l.getX(f),g=no(this,t,tr,c,x,p);g&&e.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=h){let g=no(this,t,tr,c,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=no(this,t,tr,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};gr=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qd=new re,Rl=new dr,io=new ei,so=new S,Bo=class extends Ne{constructor(t=new Ce,e=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;qd.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let p=h.getX(m);so.fromBufferAttribute(u,p),$d(so,p,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)so.fromBufferAttribute(u,m),$d(so,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};qe=class extends en{constructor(t,e,n,i,r,o,a,c,h){super(t,e,n,i,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let l=n[i],d=n[i+1]-l,f=(o-l)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new it:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new S,i=[],r=[],o=[],a=new S,c=new re;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new S)}r[0]=new S,o[0]=new S;let h=Number.MAX_VALUE,l=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ke(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ke(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xr=class extends _n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=h-this.aY;c=d*l-f*u+this.aX,h=d*u+f*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends xr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ro=new S,vc=new hh,Mc=new hh,wc=new hh,Il=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=i[(a-1)%r]:(ro.subVectors(i[0],i[1]).add(i[0]),h=ro);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(ro.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(l),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),vc.initNonuniformCatmullRom(h.x,u.x,d.x,l.x,m,x,p),Mc.initNonuniformCatmullRom(h.y,u.y,d.y,l.y,m,x,p),wc.initNonuniformCatmullRom(h.z,u.z,d.z,l.z,m,x,p)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(h.x,u.x,d.x,l.x,this.tension),Mc.initCatmullRom(h.y,u.y,d.y,l.y,this.tension),wc.initCatmullRom(h.z,u.z,d.z,l.z,this.tension));return n.set(vc.calc(c),Mc.calc(c),wc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ho=class extends _n{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,i.x,r.x,o.x,a.x),ar(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends _n{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(t,i.x,r.x,o.x,a.x),ar(t,i.y,r.y,o.y,a.y),ar(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends _n{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends _n{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends _n{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(or(t,i.x,r.x,o.x),or(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends _n{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(or(t,i.x,r.x,o.x),or(t,i.y,r.y,o.y),or(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],h=i[o],l=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Kd(a,c.x,h.x,l.x,u.x),Kd(a,c.y,h.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new it().fromArray(i))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Il,CubicBezierCurve:Ho,CubicBezierCurve3:Pl,EllipseCurve:xr,LineCurve:ko,LineCurve3:Ll,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Dl,SplineCurve:Vo}),Ul=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Nl[i.type]().fromJSON(i))}return this}},Wo=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ko(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Go(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ho(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let h=new xr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jt=class s extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;i=Math.floor(i),r=Math.floor(r);let l=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function v(){let M=new S,L=new S,I=0,R=(e-t)/n;for(let D=0;D<=r;D++){let W=[],y=D/r,E=y*(e-t)+t;for(let H=0;H<=i;H++){let k=H/i,z=k*c+a,P=Math.sin(z),C=Math.cos(z);L.x=E*P,L.y=-y*n+p,L.z=E*C,u.push(L.x,L.y,L.z),M.set(P,R,C).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-y),W.push(m++)}x.push(W)}for(let D=0;D<i;D++)for(let W=0;W<r;W++){let y=x[W][D],E=x[W+1][D],H=x[W+1][D+1],k=x[W][D+1];t>0&&(l.push(y,E,k),I+=3),e>0&&(l.push(E,H,k),I+=3)}h.addGroup(g,I,0),g+=I}function _(M){let L=m,I=new it,R=new S,D=0,W=M===!0?t:e,y=M===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,p*y,0),d.push(0,y,0),f.push(.5,.5),m++;let E=m;for(let H=0;H<=i;H++){let z=H/i*c+a,P=Math.cos(z),C=Math.sin(z);R.x=W*C,R.y=p*y,R.z=W*P,u.push(R.x,R.y,R.z),d.push(0,y,0),I.x=P*.5+.5,I.y=C*.5*y+.5,f.push(I.x,I.y),m++}for(let H=0;H<i;H++){let k=L+H,z=E+H;M===!0?l.push(z,z+1,k):l.push(z+1,z,k),D+=3}h.addGroup(g,D,M===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sn=class s extends jt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xo=class s extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),h(n),l(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new S,M=new S,L=new S;for(let I=0;I<e.length;I+=3)f(e[I+0],_),f(e[I+1],M),f(e[I+2],L),c(_,M,L,v)}function c(v,_,M,L){let I=L+1,R=[];for(let D=0;D<=I;D++){R[D]=[];let W=v.clone().lerp(M,D/I),y=_.clone().lerp(M,D/I),E=I-D;for(let H=0;H<=E;H++)H===0&&D===I?R[D][H]=W:R[D][H]=W.clone().lerp(y,H/E)}for(let D=0;D<I;D++)for(let W=0;W<2*(I-D)-1;W++){let y=Math.floor(W/2);W%2===0?(d(R[D][y+1]),d(R[D+1][y]),d(R[D][y])):(d(R[D][y+1]),d(R[D+1][y+1]),d(R[D+1][y]))}}function h(v){let _=new S;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function l(){let v=new S;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=p(v)/2/Math.PI+.5,L=g(v)/Math.PI+.5;o.push(M,1-L)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],M=o[v+2],L=o[v+4],I=Math.max(_,M,L),R=Math.min(_,M,L);I>.9&&R<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),L<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let v=new S,_=new S,M=new S,L=new S,I=new it,R=new it,D=new it;for(let W=0,y=0;W<r.length;W+=9,y+=6){v.set(r[W+0],r[W+1],r[W+2]),_.set(r[W+3],r[W+4],r[W+5]),M.set(r[W+6],r[W+7],r[W+8]),I.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),L.copy(v).add(_).add(M).divideScalar(3);let E=p(L);x(I,y+0,v,E),x(R,y+2,_,E),x(D,y+4,M,E)}}function x(v,_,M,L){L<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=L/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ts=class s extends Xo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},yr=class extends Wo{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Wo().fromJSON(i))}return this}},e_={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=bu(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,u,d,f;if(n&&(r=o_(s,t,r,e)),s.length>80*e){a=h=s[0],c=l=s[1];for(let m=e;m<i;m+=e)u=s[m],d=s[m+1],u<a&&(a=u),d<c&&(c=d),u>h&&(h=u),d>l&&(l=d);f=Math.max(h-a,l-c),f=f!==0?32767/f:0}return _r(r,o,e,a,c,f,0),o}};cr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Jd(t),jd(n,t);let o=t.length;e.forEach(Jd);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,jd(n,e[c]);let a=e_.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Yo=class s extends Ce{constructor(t=new yr([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:y_,_,M=!1,L,I,R,D;g&&(_=g.getSpacedPoints(l),M=!0,d=!1,L=g.computeFrenetFrames(l,!1),I=new S,R=new S,D=new S),d||(p=0,f=0,m=0,x=0);let W=a.extractPoints(h),y=W.shape,E=W.holes;if(!cr.isClockWise(y)){y=y.reverse();for(let tt=0,A=E.length;tt<A;tt++){let mt=E[tt];cr.isClockWise(mt)&&(E[tt]=mt.reverse())}}let k=cr.triangulateShape(y,E),z=y;for(let tt=0,A=E.length;tt<A;tt++){let mt=E[tt];y=y.concat(mt)}function P(tt,A,mt){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(A,mt)}let C=y.length,V=k.length;function B(tt,A,mt){let ft,ot,gt,Nt=tt.x-A.x,wt=tt.y-A.y,T=mt.x-tt.x,w=mt.y-tt.y,G=Nt*Nt+wt*wt,Z=Nt*w-wt*T;if(Math.abs(Z)>Number.EPSILON){let et=Math.sqrt(G),J=Math.sqrt(T*T+w*w),Pt=A.x-wt/et,xt=A.y+Nt/et,Tt=mt.x-w/J,ee=mt.y+T/J,ct=((Tt-Pt)*w-(ee-xt)*T)/(Nt*w-wt*T);ft=Pt+Nt*ct-tt.x,ot=xt+wt*ct-tt.y;let At=ft*ft+ot*ot;if(At<=2)return new it(ft,ot);gt=Math.sqrt(At/2)}else{let et=!1;Nt>Number.EPSILON?T>Number.EPSILON&&(et=!0):Nt<-Number.EPSILON?T<-Number.EPSILON&&(et=!0):Math.sign(wt)===Math.sign(w)&&(et=!0),et?(ft=-wt,ot=Nt,gt=Math.sqrt(G)):(ft=Nt,ot=wt,gt=Math.sqrt(G/2))}return new it(ft/gt,ot/gt)}let j=[];for(let tt=0,A=z.length,mt=A-1,ft=tt+1;tt<A;tt++,mt++,ft++)mt===A&&(mt=0),ft===A&&(ft=0),j[tt]=B(z[tt],z[mt],z[ft]);let K=[],at,Q=j.concat();for(let tt=0,A=E.length;tt<A;tt++){let mt=E[tt];at=[];for(let ft=0,ot=mt.length,gt=ot-1,Nt=ft+1;ft<ot;ft++,gt++,Nt++)gt===ot&&(gt=0),Nt===ot&&(Nt=0),at[ft]=B(mt[ft],mt[gt],mt[Nt]);K.push(at),Q=Q.concat(at)}for(let tt=0;tt<p;tt++){let A=tt/p,mt=f*Math.cos(A*Math.PI/2),ft=m*Math.sin(A*Math.PI/2)+x;for(let ot=0,gt=z.length;ot<gt;ot++){let Nt=P(z[ot],j[ot],ft);_t(Nt.x,Nt.y,-mt)}for(let ot=0,gt=E.length;ot<gt;ot++){let Nt=E[ot];at=K[ot];for(let wt=0,T=Nt.length;wt<T;wt++){let w=P(Nt[wt],at[wt],ft);_t(w.x,w.y,-mt)}}}let Vt=m+x;for(let tt=0;tt<C;tt++){let A=d?P(y[tt],Q[tt],Vt):y[tt];M?(R.copy(L.normals[0]).multiplyScalar(A.x),I.copy(L.binormals[0]).multiplyScalar(A.y),D.copy(_[0]).add(R).add(I),_t(D.x,D.y,D.z)):_t(A.x,A.y,0)}for(let tt=1;tt<=l;tt++)for(let A=0;A<C;A++){let mt=d?P(y[A],Q[A],Vt):y[A];M?(R.copy(L.normals[tt]).multiplyScalar(mt.x),I.copy(L.binormals[tt]).multiplyScalar(mt.y),D.copy(_[tt]).add(R).add(I),_t(D.x,D.y,D.z)):_t(mt.x,mt.y,u/l*tt)}for(let tt=p-1;tt>=0;tt--){let A=tt/p,mt=f*Math.cos(A*Math.PI/2),ft=m*Math.sin(A*Math.PI/2)+x;for(let ot=0,gt=z.length;ot<gt;ot++){let Nt=P(z[ot],j[ot],ft);_t(Nt.x,Nt.y,u+mt)}for(let ot=0,gt=E.length;ot<gt;ot++){let Nt=E[ot];at=K[ot];for(let wt=0,T=Nt.length;wt<T;wt++){let w=P(Nt[wt],at[wt],ft);M?_t(w.x,w.y+_[l-1].y,_[l-1].x+mt):_t(w.x,w.y,u+mt)}}}q(),rt();function q(){let tt=i.length/3;if(d){let A=0,mt=C*A;for(let ft=0;ft<V;ft++){let ot=k[ft];Ht(ot[2]+mt,ot[1]+mt,ot[0]+mt)}A=l+p*2,mt=C*A;for(let ft=0;ft<V;ft++){let ot=k[ft];Ht(ot[0]+mt,ot[1]+mt,ot[2]+mt)}}else{for(let A=0;A<V;A++){let mt=k[A];Ht(mt[2],mt[1],mt[0])}for(let A=0;A<V;A++){let mt=k[A];Ht(mt[0]+C*l,mt[1]+C*l,mt[2]+C*l)}}n.addGroup(tt,i.length/3-tt,0)}function rt(){let tt=i.length/3,A=0;Rt(z,A),A+=z.length;for(let mt=0,ft=E.length;mt<ft;mt++){let ot=E[mt];Rt(ot,A),A+=ot.length}n.addGroup(tt,i.length/3-tt,1)}function Rt(tt,A){let mt=tt.length;for(;--mt>=0;){let ft=mt,ot=mt-1;ot<0&&(ot=tt.length-1);for(let gt=0,Nt=l+p*2;gt<Nt;gt++){let wt=C*gt,T=C*(gt+1),w=A+ft+wt,G=A+ot+wt,Z=A+ot+T,et=A+ft+T;Ft(w,G,Z,et)}}}function _t(tt,A,mt){c.push(tt),c.push(A),c.push(mt)}function Ht(tt,A,mt){Yt(tt),Yt(A),Yt(mt);let ft=i.length/3,ot=v.generateTopUV(n,i,ft-3,ft-2,ft-1);Zt(ot[0]),Zt(ot[1]),Zt(ot[2])}function Ft(tt,A,mt,ft){Yt(tt),Yt(A),Yt(ft),Yt(A),Yt(mt),Yt(ft);let ot=i.length/3,gt=v.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);Zt(gt[0]),Zt(gt[1]),Zt(gt[3]),Zt(gt[1]),Zt(gt[2]),Zt(gt[3])}function Yt(tt){i.push(c[tt*3+0]),i.push(c[tt*3+1]),i.push(c[tt*3+2])}function Zt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return __(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Nl[i.type]().fromJSON(i)),new s(n,t.options)}},y_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[i*3],l=t[i*3+1];return[new it(r,o),new it(a,c),new it(h,l)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],l=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-l)<Math.abs(o-h)?[new it(o,1-c),new it(h,1-u),new it(d,1-m),new it(x,1-g)]:[new it(a,1-c),new it(l,1-u),new it(f,1-m),new it(p,1-g)]}};As=class s extends Xo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fi=class s extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new S,d=new S,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=0;g===0&&o===0?M=.5/e:g===n&&c===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){let I=L/e;u.x=-t*Math.cos(i+I*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+I*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(I+M,1-_),v.push(h++)}l.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let _=l[g][v+1],M=l[g][v],L=l[g+1][v],I=l[g+1][v+1];(g!==0||o>0)&&f.push(_,M,I),(g!==n-1||c<Math.PI)&&f.push(M,L,I)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ln=class s extends Ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],h=[],l=new S,u=new S,d=new S;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),l.x=t*Math.cos(x),l.y=t*Math.sin(x),d.subVectors(u,l).normalize(),c.push(d.x,d.y,d.z),h.push(m/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,p=(i+1)*(f-1)+m-1,g=(i+1)*(f-1)+m,v=(i+1)*f+m;o.push(x,p,v),o.push(p,g,v)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},St=class extends Pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qo=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-n;break;case Jh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,c=2*n-e;break;case Jh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*p+(1.5+f)*x+.5*m,M=f*p-f*x;for(let L=0;L!==a;++L)r[L]=g*o[l+L]+v*o[h+L]+_*o[c+L]+M*o[u+L];return r}},Bl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(n-e)/(i-e),u=1-l;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[c+d]*l;return r}},Hl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=co(e,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:co(t.times,Array),values:co(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&v_(i))for(let a=0,c=i.length;a!==c;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ll;Bi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=go;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;kl=class extends Dn{};kl.prototype.ValueTypeName="color";Gl=class extends Dn{};Gl.prototype.ValueTypeName="number";Vl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),h=t*a;for(let l=h+a;h!==l;h+=4)Hn.slerpFlat(r,0,o,h-a,o,h,c);return r}},$o=class extends Dn{InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;Hi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=go;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;Wl=class extends Dn{};Wl.prototype.ValueTypeName="vector";Xl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],m=h[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}},M_=new Xl,Yl=class{constructor(t){this.manager=t!==void 0?t:M_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";Cs=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ko=class extends Cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new re,Qd=new S,tu=new S,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qd),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eu=new re,er=new S,bc=new S,ql=class extends Zo{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(t.matrixWorld),n.position.copy(er),bc.copy(n.position),bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bc),n.updateMatrixWorld(),i.makeTranslation(-er.x,-er.y,-er.z),eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu)}},Is=class extends Cs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$l=class extends Zo{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends Cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},jo=class extends Cs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Qo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=nu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};dh="\\[\\]\\.:\\/",w_=new RegExp("["+dh+"]","g"),uh="[^"+dh+"]",E_="[^"+dh.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",uh),S_=/(WCOD+)?/.source.replace("WCOD",E_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),A_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),R_=new RegExp("^"+b_+S_+T_+A_+"$"),C_=["material","materials","bones","map"],Kl=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w_,"")}static parseTrackName(t){let e=R_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);C_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Kl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Pv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169")});function _i(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function sa(s,t){let e=s*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967296}function ra(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),c=sa(e,n),h=sa(e+1,n),l=sa(e,n+1),u=sa(e+1,n+1);return dn(dn(c,h,o),dn(l,u,o),a)*2-1}function ki(s,t,e=4){let n=0,i=.5,r=1;for(let o=0;o<e;o++)n+=ra(s*r,t*r)*i,r*=2.03,i*=.5;return n}function oa(s){return s.toFixed(2)}var Te,dn,I_,un,fn,le,te,Je=Jt(()=>{Te=(s,t,e)=>s<t?t:s>e?e:s,dn=(s,t,e)=>s+(t-s)*e,I_=(s,t,e)=>t===s?0:(e-s)/(t-s),un=(s,t,e)=>{let n=Te(I_(s,t,e),0,1);return n*n*(3-2*n)},fn=(s,t,e,n)=>dn(s,t,1-Math.exp(-e*n)),le=(s,t,e,n)=>{let i=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),s+i*(1-Math.exp(-e*n))},te=(s=0,t=1)=>s+Math.random()*(t-s)});function aa(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ce,h=0;for(let l=0;l<s.length;++l){let u=s[l],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,f,l),h+=f}}if(e){let l=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+l);l+=s[d].attributes.position.count}c.setIndex(u)}for(let l in r){let u=Au(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[l].length;++x)f.push(o[l][x][d]);let m=Au(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(m)}}return c}function Au(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let l=s[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new De(o,e,n),c=0;for(let h=0;h<s.length;++h){let l=s[h];if(l.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=l.count;d<f;d++)for(let m=0;m<e;m++){let x=l.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(l.array,c);c+=l.count*e}return i!==void 0&&(a.gpuType=i),a}var fh=Jt(()=>{Me()});function ut(s,t){let e=ki(s*.0032,t*.0032,4)*21;e+=ki(s*.011+40,t*.011-12,3)*5.2,e+=ra(s*.05,t*.05)*.55;let n=un(96,190,s)*un(-260,-40,t)*un(120,-60,t);if(n>.001){let l=Math.floor((1-Math.abs(ra(s*.006+9,t*.006-4)))*4)/4;e+=n*(l*34+4)}let i=un(60,240,-t)*.7;e+=i*(ki(s*.008,t*.008,3)+.5)*20;let r=Math.sin(t*.014)*34+Math.sin(t*.052)*7+12,o=s-r;e-=Math.exp(-(o*o)/162)*4.2;let a=Math.hypot(s,t),c=un(lt.radius-60,lt.radius+50,a);e+=c*(46+ki(s*.01,t*.01,3)*34);for(let l of lt.towns){let u=Math.hypot(s-l.x,t-l.z),d=1-un(l.radius,l.radius+42,u);d>0&&(e=e*(1-d)+l.pad*d)}let h=1-un(26,60,Math.hypot(s-lt.camp.x,t-lt.camp.y));return e=e*(1-h)+6.5*h,e}function P_(s,t,e=new S){let i=ut(s-.7,t),r=ut(s+.7,t),o=ut(s,t-.7),a=ut(s,t+.7);return e.set(i-r,2*.7,o-a).normalize()}function L_(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.fillStyle="#b9a582",t.fillRect(0,0,256,256);for(let n=0;n<14e3;n++){let i=Math.random()*256,r=Math.random()*256,o=120+Math.random()*90;t.fillStyle=`rgba(${o},${o*.92},${o*.74},${.1+Math.random()*.3})`,t.fillRect(i,r,1+Math.random()*1.6,1+Math.random()*1.6)}t.globalAlpha=.09;for(let n=0;n<26;n++){t.strokeStyle=n%2?"#efe2c4":"#7d6a4c",t.lineWidth=1.4,t.beginPath();let i=n*10;for(let r=0;r<=256;r+=16)t.lineTo(r,i+Math.sin(r*.06+n)*3.2);t.stroke()}let e=new qe(s);return e.wrapS=e.wrapT=Jn,e.repeat.set(90,90),e.anisotropy=8,e.colorSpace=_e,e}function Ru(){let t=new ve(lt.size,lt.size,256,256);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=new Float32Array(e.count*3),i=new pt;for(let a=0;a<e.count;a++){let c=e.getX(a),h=e.getZ(a),l=ut(c,h);e.setY(a,l);let d=1-P_(c,h,B_).y,f=ki(c*.02,h*.02,3)*.5+.5;i.copy(D_).lerp(N_,Te(f*1.2-.1,0,1)),i.lerp(U_,Te((f-.55)*2.2,0,1)*.7),i.lerp(O_,Te(d*2.6,0,1)),i.lerp(z_,Te((l-26)/34,0,1)*.65),i.lerp(F_,Te((l-58)/40,0,1)*.5),i.multiplyScalar(.94+f*.12),n[a*3]=i.r,n[a*3+1]=i.g,n[a*3+2]=i.b}t.setAttribute("color",new De(n,3)),t.computeVertexNormals();let r=new St({vertexColors:!0,map:L_(),roughness:.96,metalness:0}),o=new st(t,r);return o.receiveShadow=!0,o.name="terrain",o}function Cu(s,t,e){let n=new dt;n.name="scatter";let i=[],r=(z,P,C)=>{for(let V of lt.towns)if(Math.hypot(z-V.x,P-V.z)<V.radius+8)return!1;for(let V of i)if((V.x-z)**2+(V.z-P)**2<(V.r+C)**2)return!1;return i.push({x:z,z:P,r:C}),!0},o=(z,P)=>Math.hypot(z,P)<lt.radius+20,a=new Ts(1,0),c=new St({color:10127990,roughness:.95,flatShading:!0}),h=new Oi(a,c,800);h.castShadow=!0,h.receiveShadow=!0;let l=new re,u=new Hn,d=new hn,f=new S,m=new S,x=0;for(let z=0;z<4400&&x<800;z++){let P=e()*Math.PI*2,C=Math.sqrt(e())*(lt.radius+10),V=Math.cos(P)*C,B=Math.sin(P)*C;if(!o(V,B)||!r(V,B,2.4))continue;let j=ut(V,B),K=.5+e()*2.6;m.set(V,j+K*.35,B),d.set(e()*3,e()*3,e()*3),u.setFromEuler(d),f.set(K*(.8+e()*.7),K*(.55+e()*.5),K*(.8+e()*.7)),l.compose(m,u,f),h.setMatrixAt(x,l),h.setColorAt(x,new pt().setHSL(.09,.12+e()*.1,.36+e()*.16)),K>1.6&&t.push({x:V,z:B,r:K*.85}),x++}h.count=x,h.instanceMatrix.needsUpdate=!0,n.add(h);let p=H_(),g=new ve(1,1),v=new qo({map:p,transparent:!0,alphaTest:.4,side:fe,depthWrite:!0}),_=2700,M=new Oi(g,v,_*2),L=0;for(let z=0;z<11e3&&L<_;z++){let P=e()*Math.PI*2,C=Math.sqrt(e())*(lt.radius+6),V=Math.cos(P)*C,B=Math.sin(P)*C,j=!1;for(let Q of lt.towns)Math.hypot(V-Q.x,B-Q.z)<Q.radius-4&&(j=!0);if(j||!o(V,B))continue;let K=ut(V,B),at=.7+e()*1.5;for(let Q=0;Q<2;Q++)m.set(V,K+at*.36,B),d.set(0,Q*Math.PI/2+e()*.7,0),u.setFromEuler(d),f.set(at,at*(.7+e()*.5),at),l.compose(m,u,f),M.setMatrixAt(L,l),M.setColorAt(L,new pt().setHSL(.16+e()*.06,.16+e()*.12,.36+e()*.14)),L++}M.count=L,M.instanceMatrix.needsUpdate=!0,n.add(M);let I=k_(),R=new St({color:6126152,roughness:.85,flatShading:!0}),D=new Oi(I,R,240);D.castShadow=!0;let W=0;for(let z=0;z<2400&&W<240;z++){let P=e()*Math.PI*2,C=40+Math.sqrt(e())*(lt.radius-30),V=Math.cos(P)*C,B=Math.sin(P)*C;if(!o(V,B)||!r(V,B,3)||ki(V*.012,B*.012,2)<-.05)continue;let j=ut(V,B),K=1.1+e()*1.5;m.set(V,j,B),d.set(0,e()*Math.PI*2,0),u.setFromEuler(d),f.set(K,K*(.85+e()*.5),K),l.compose(m,u,f),D.setMatrixAt(W,l),K>1.3&&t.push({x:V,z:B,r:.5}),W++}D.count=W,D.instanceMatrix.needsUpdate=!0,n.add(D);let y=G_(e),E=new St({color:7035460,roughness:.95,flatShading:!0}),H=new Oi(y,E,70);H.castShadow=!0;let k=0;for(let z=0;z<800&&k<70;z++){let P=-240+e()*480,V=Math.sin(P*.014)*34+Math.sin(P*.052)*7+12+(e()-.5)*16;if(!o(V,P)||!r(V,P,3.5))continue;let B=ut(V,P),j=1.1+e()*.8;m.set(V,B,P),d.set(0,e()*6.28,0),u.setFromEuler(d),f.set(j,j*(.9+e()*.4),j),l.compose(m,u,f),H.setMatrixAt(k,l),t.push({x:V,z:P,r:.8}),k++}return H.count=k,H.instanceMatrix.needsUpdate=!0,n.add(H),s.add(n),n}function H_(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.clearRect(0,0,128,128);for(let n=0;n<46;n++){let i=64+(Math.random()-.5)*100,r=122-Math.random()*100,o=18+Math.random()*44;t.strokeStyle=`hsl(${58+Math.random()*26},${18+Math.random()*22}%,${26+Math.random()*22}%)`,t.lineWidth=1.6+Math.random()*2.4,t.beginPath(),t.moveTo(64+(Math.random()-.5)*18,126),t.quadraticCurveTo(i,r+o*.5,i,r),t.stroke()}let e=new qe(s);return e.colorSpace=_e,e}function k_(){let s=[],t=new jt(.34,.42,4.4,7);t.translate(0,2.2,0),s.push(t);let e=new jt(.2,.24,1.5,6);e.rotateZ(Math.PI/2.1),e.translate(-.75,2.5,0);let n=new jt(.2,.24,1.9,6);n.translate(-1.15,3.35,0),s.push(e,n);let i=new jt(.18,.22,1.4,6);i.rotateZ(-Math.PI/2.2),i.translate(.7,3.05,0);let r=new jt(.18,.22,1.7,6);return r.translate(1.05,3.85,0),s.push(i,r),Iu(s)}function G_(s){let t=[],e=new jt(.18,.42,5.2,6);e.translate(0,2.6,0),t.push(e);for(let n=0;n<3;n++){let i=new jt(.06,.16,2.4,5);i.translate(0,1.2,0),i.rotateZ((n%2?1:-1)*(.5+s()*.5)),i.rotateY(s()*6.28),i.translate(0,3.2+n*.55,0),t.push(i)}return Iu(t)}function Iu(s){return aa(s.map(t=>t.index?t.toNonIndexed():t),!1)}var lt,D_,N_,U_,O_,z_,F_,B_,Ae=Jt(()=>{Me();Je();fh();lt={size:900,radius:430,town:new it(0,10),townRadius:54,towns:[{id:"drygulch",name:"DRY GULCH",x:0,z:10,radius:54,pad:1.6,blurb:"County seat. Saloon, bank and a short rope."},{id:"crowrest",name:"CROW'S REST",x:-250,z:-120,radius:46,pad:2.4,blurb:"A rail stop gone quiet, hunched under the northern ridge."},{id:"copperflat",name:"COPPER FLATS",x:205,z:190,radius:44,pad:3.2,blurb:"Mining camp on the red mesa road. Dust, ore and hard cases."},{id:"redwater",name:"REDWATER",x:-300,z:250,radius:44,pad:2.2,blurb:"A river crossing of rusted roofs and borrowed horses."},{id:"brimstone",name:"BRIMSTONE",x:285,z:-70,radius:40,pad:4.2,blurb:"Sulfur springs, crooked scales and a sheriff who looks away."}],hunting:[{id:"whitetail",name:"WHITETAIL WOODS",x:-120,z:240,radius:86,game:"deer"},{id:"rabbitbrush",name:"RABBIT BRUSH",x:118,z:-214,radius:74,game:"rabbit"},{id:"boargulch",name:"BOAR GULCH",x:-232,z:-34,radius:70,game:"boar"},{id:"wolfrun",name:"WOLF RUN",x:330,z:110,radius:68,game:"wolf"},{id:"bearclaw",name:"BEAR CLAW RIDGE",x:-328,z:24,radius:64,game:"bear"},{id:"elkmeadow",name:"ELK MEADOW",x:-42,z:342,radius:82,game:"elk"},{id:"bisonplain",name:"BISON PLAIN",x:58,z:-330,radius:88,game:"bison"}],camp:new it(74,128),ranch:new it(-148,96),canyon:new it(176,-158),waterTower:new it(-62,-96),playerStart:new it(26,196)};D_=new pt("#c2a983"),N_=new pt("#a2814f"),U_=new pt("#9d9059"),O_=new pt("#8f7c66"),z_=new pt("#a76a45"),F_=new pt("#b3a793");B_=new S});function X_(s){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=_i(s);e.clearRect(0,0,512,256);for(let r=0;r<46;r++){let o=40+n()*432,a=70+n()*120,c=22+n()*58,h=e.createRadialGradient(o,a,0,o,a,c),l=.1+n()*.22;h.addColorStop(0,`rgba(255,250,240,${l})`),h.addColorStop(.55,`rgba(250,240,225,${l*.5})`),h.addColorStop(1,"rgba(250,240,225,0)"),e.fillStyle=h,e.beginPath(),e.arc(o,a,c,0,7),e.fill()}e.globalAlpha=.35;let i=new qe(t);return i.colorSpace=_e,i}var V_,W_,ca,Pu=Jt(()=>{Me();Je();V_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,W_=`
  uniform vec3 uZenith, uHorizon, uHaze, uSunColor, uSunDir;
  uniform float uNight;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float up = clamp(d.y, -1.0, 1.0);
    vec3 col = mix(uHorizon, uZenith, pow(clamp(up, 0.0, 1.0), 0.55));
    col = mix(col, uHaze, smoothstep(0.22, -0.12, up));
    float sd = max(dot(d, uSunDir), 0.0);
    col += uSunColor * pow(sd, 900.0) * 30.0;
    col += uSunColor * pow(sd, 12.0) * 0.32;
    col += uSunColor * pow(sd, 3.0) * 0.08;
    // warm band right at the horizon when the sun is low
    float lowSun = smoothstep(0.35, -0.05, uSunDir.y);
    col += uSunColor * lowSun * pow(max(1.0 - abs(up) * 3.0, 0.0), 3.0) * 0.22;
    gl_FragColor = vec4(col, 1.0);
  }
`;ca=class{constructor(t,e){this.scene=t,this.hour=12.8,this.dayLength=7200,this.autoAdvance=!0,this.uniforms={uZenith:{value:new pt("#3f6ea8")},uHorizon:{value:new pt("#d9a679")},uHaze:{value:new pt("#e8c39a")},uSunColor:{value:new pt("#ffd9a0")},uSunDir:{value:new S(.3,.4,.85)},uNight:{value:0}};let n=new Fi(900,32,20),i=new yn({uniforms:this.uniforms,vertexShader:V_,fragmentShader:W_,side:Ye,depthWrite:!1,fog:!1});this.sky=new st(n,i),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky);let r=new Ce,o=new Float32Array(1400*3),a=_i(99);for(let l=0;l<1400;l++){let u=a()*2-1,d=a()*Math.PI*2,f=Math.sqrt(1-u*u);o[l*3]=Math.cos(d)*f*850,o[l*3+1]=Math.abs(u)*850,o[l*3+2]=Math.sin(d)*f*850}r.setAttribute("position",new De(o,3)),this.starMat=new gr({color:15791359,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.stars=new Bo(r,this.starMat),this.stars.frustumCulled=!1,t.add(this.stars),this.clouds=new dt;let c=X_(7);for(let l=0;l<4;l++){let u=new nn({map:c,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,color:16777215,blending:fi}),d=new ve(900+l*260,300+l*90),f=new st(d,u);f.rotation.x=-Math.PI/2,f.position.set((l-1.5)*260,330+l*40,-260+l*140),f.renderOrder=-5,this.clouds.add(f)}t.add(this.clouds),this.sun=new Jo(16766888,2.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let h=this.sun.shadow.camera;h.near=1,h.far=320,h.left=-85,h.right=85,h.top=85,h.bottom=-85,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,t.add(this.sun),t.add(this.sun.target),this.hemi=new Ko(10338536,7031597,.55),t.add(this.hemi),this.ambient=new jo(4207658,.35),t.add(this.ambient),t.fog=new Do(14267532,.0032),this.fog=t.fog,this._c=new pt,this.update(0)}get sunDir(){return this.uniforms.uSunDir.value}setHour(t){this.hour=(t%24+24)%24}update(t,e=null){this.autoAdvance&&(this.hour=(this.hour+t*24/this.dayLength)%24);let n=(this.hour-6)/24*Math.PI*2,i=Math.sin(n),r=Math.cos(n),o=this.uniforms.uSunDir.value.set(r*.75,i,-.55).normalize(),a=Te(-i*3.2,0,1);this.uniforms.uNight.value=a;let c=un(-.12,.28,i),h=un(.34,.02,i)*un(-.22,.06,i),l=this._c.set(1916779).lerp(new pt(4158644),c).lerp(new pt(2241626),a).clone();this.uniforms.uZenith.value.copy(l);let u=new pt(2896966).lerp(new pt(15254426),c).lerp(new pt(16751693),h*.85).lerp(new pt(3291730),a).clone();this.uniforms.uHorizon.value.copy(u),this.uniforms.uHaze.value.copy(u).lerp(new pt(16764826),h*.5);let d=new pt(16777215).lerp(new pt(16751434),h).lerp(new pt(10466520),a);this.uniforms.uSunColor.value.copy(d);let f=Math.max(i,.42*a),m=this._ldir||(this._ldir=new S);m.set(r*.75,f,-.55).normalize(),this.sun.position.copy(m).multiplyScalar(140),e&&(this.sun.position.add(e),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()),this.sun.color.copy(new pt(16770754).lerp(new pt(16751954),h).lerp(new pt(9677260),a*.9)),this.sun.intensity=dn(1.35,3.35,c)*(1-a*.14),this.hemi.intensity=dn(.58,.95,c),this.hemi.color.set(10338536).lerp(new pt(3358812),a),this.hemi.groundColor.set(7031597).lerp(new pt(1709842),a),this.ambient.intensity=dn(1.08,.42,c),this.ambient.color.set(4207658).lerp(new pt(3820136),a),this.fog.color.copy(u).lerp(new pt(14267532),h*.35),this.fog.density=dn(.0034,.0021,c),this.starMat.opacity=un(.15,.9,a),this.stars.position.copy(this.sky.position),this.clouds.position.x=Math.sin(this.hour*.1)*40,this.clouds.children.forEach((x,p)=>{x.material.color.copy(new pt(16777215)).lerp(new pt(16758903),h*.8).lerp(new pt(2831176),a*.85),x.material.opacity=.42*(1-a*.7)}),this.sky.position.copy(this.camera?this.camera.position:new S)}follow(t){this.camera=t,this.sky.position.copy(t.position),this.stars.position.copy(t.position)}get isNight(){return this.uniforms.uNight.value>.55}}});function Lu(s,t){s.updateMatrixWorld(!0);let e=new Set;for(let r of t.fires)r.group?.traverse(o=>e.add(o));for(let r of t.spinners)r.isObject3D?r.traverse(o=>e.add(o)):e.add(r);let n=new Map;s.traverse(r=>{if(!r.isMesh||r.userData.noMerge||e.has(r))return;let o=r.material;if(Array.isArray(o)||o.transparent||o.depthWrite===!1||o.isShaderMaterial||r.name==="terrain"||!r.geometry?.attributes?.position)return;let a=`${o.uuid}|${Object.keys(r.geometry.attributes).sort().join(",")}|${r.geometry.index?"i":"n"}`,c=n.get(a);c||n.set(a,c={mat:o,list:[]}),c.list.push(r)});let i=0;for(let{mat:r,list:o}of n.values()){if(o.length<2)continue;let a=[];for(let l of o){let u=l.geometry.clone();u.applyMatrix4(l.matrixWorld),a.push(u)}let c=aa(a,!1);if(a.forEach(l=>l.dispose()),!c)continue;c.computeBoundingSphere();let h=new st(c,r);h.castShadow=!0,h.receiveShadow=!0,h.matrixAutoUpdate=!1,s.add(h);for(let l of o)l.parent?.remove(l);i+=o.length-1}return i}var Du=Jt(()=>{Me();fh()});function la(s,t){return ph.has(s)||ph.set(s,t()),ph.get(s)}function Ge(s="#8b6239",t=1,e=1){return la("wood"+s+t+e,()=>{let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d"),r=_i(t);i.fillStyle=s,i.fillRect(0,0,256,256);let o=8,a=256/o;for(let h=0;h<o;h++){let l=.82+r()*.3;i.fillStyle=Y_(s,l),i.fillRect(0,h*a,256,a-1);for(let u=0;u<26;u++){i.strokeStyle=`rgba(0,0,0,${.03+r()*.07})`,i.lineWidth=.7+r(),i.beginPath();let d=h*a+3+r()*(a-6);i.moveTo(0,d),i.bezierCurveTo(64,d+(r()-.5)*6,160,d+(r()-.5)*6,256,d+(r()-.5)*4),i.stroke()}i.fillStyle="rgba(30,22,16,.5)",i.beginPath(),i.arc(10,h*a+a/2,1.6,0,7),i.fill(),i.beginPath(),i.arc(246,h*a+a/2,1.6,0,7),i.fill()}i.fillStyle="rgba(0,0,0,.28)";for(let h=1;h<o;h++)i.fillRect(0,h*a-1,256,1.6);let c=new qe(n);return c.wrapS=c.wrapT=Jn,c.repeat.set(e,e),c.colorSpace=_e,c.anisotropy=4,c})}function Y_(s,t){let e=new pt(s);return e.multiplyScalar(t),"#"+e.getHexString()}function pn(s,{bg:t="#3b2a1b",fg:e="#e8dcc0",sub:n=""}={}){return la("sign"+s+t+e+n,()=>{let i=document.createElement("canvas");i.width=512,i.height=160;let r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,160),r.strokeStyle="rgba(0,0,0,.45)",r.lineWidth=8,r.strokeRect(4,4,504,152),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font=`700 ${s.length>12?48:62}px Georgia, serif`,r.fillText(s,256,n?68:82),n&&(r.font="italic 26px Georgia, serif",r.fillStyle="rgba(232,220,192,.72)",r.fillText(n,256,118));let o=new qe(i);return o.colorSpace=_e,o.anisotropy=4,o})}function Nu(s=5){return la("stone"+s,()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=_i(s);e.fillStyle="#8a7f6c",e.fillRect(0,0,256,256);for(let r=0;r<90;r++){let o=n()*256,a=n()*256,c=18+n()*46,h=12+n()*26;e.fillStyle=`rgba(${90+n()*60|0},${84+n()*55|0},${72+n()*48|0},.85)`,e.beginPath(),e.ellipse(o,a,c/2,h/2,n()*3,0,7),e.fill(),e.strokeStyle="rgba(40,34,26,.35)",e.lineWidth=1.4,e.stroke()}let i=new qe(t);return i.wrapS=i.wrapT=Jn,i.repeat.set(2,2),i.colorSpace=_e,i})}function Ls(s="#7a3b2e"){return la("cloth"+s,()=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle=s,e.fillRect(0,0,128,128);for(let i=0;i<2600;i++)e.fillStyle=`rgba(${Math.random()>.5?255:0},${Math.random()>.5?255:0},0,.03)`,e.fillRect(Math.random()*128,Math.random()*128,2,1);let n=new qe(t);return n.wrapS=n.wrapT=Jn,n.colorSpace=_e,n})}var ph,Gi=Jt(()=>{Me();Je();ph=new Map});function q_(s,t,e){let n=`${s}|${t}|${e}`;return mh.has(n)||mh.set(n,new Bt(s,t,e)),mh.get(n)}function N(s,t,e,n,i=0,r=0,o=0){let a=new st(q_(s,t,e),n);return a.position.set(i,r,o),a.castShadow=!0,a.receiveShadow=!0,a}function Ot(s,t={}){let e=s+JSON.stringify(t);return gh.has(e)||gh.set(e,new St({color:s,roughness:.9,metalness:0,...t})),gh.get(e)}function da(){Uu||(Uu=!0,Ou=new St({map:Ge("#96693c",3,2),roughness:.92}),zu=new St({map:Ge("#5c3d25",7,2),roughness:.94}),Fu=new St({map:Ge("#7c6f5c",11,2),roughness:.95}),Bu=new St({map:Nu(4),roughness:.96}),Hu=new St({color:1448994,roughness:.25,metalness:.35,emissive:16757847,emissiveIntensity:0}),ku=new St({color:4867904,roughness:.6,metalness:.7}),Gu=new St({map:Ge("#4a3524",5,3),roughness:.95,color:9075304}))}function Ee(){return da(),{WOOD:Ou,WOOD_DARK:zu,WOOD_GREY:Fu,STONE:Bu,GLASS:Hu,METAL:ku,ROOF:Gu}}function ua(s,{w:t=9,d:e=12,h:n=4.2,facade:i=5.6,sign:r="",signSub:o="",wallMat:a=null,roofColor:c=null,windows:h=!0,porch:l=!0}={}){da();let{WOOD:u,WOOD_DARK:d,STONE:f,GLASS:m}=Ee(),x=new dt,p=a||u,g=.3,v=2.1,_=2.5,M=(t-v)/2;x.add(N(t+.6,.35,e+.6,f,0,.1,0)),x.add(N(g,n,e,p,-t/2,n/2+.25,0)),x.add(N(g,n,e,p,t/2,n/2+.25,0)),x.add(N(t,n,g,p,0,n/2+.25,-e/2)),x.add(N(M,n,g,p,-(v/2+M/2),n/2+.25,e/2)),x.add(N(M,n,g,p,v/2+M/2,n/2+.25,e/2)),x.add(N(v,n-_,g,p,0,_+(n-_)/2+.25,e/2)),x.add(N(t*.7,1.05,.7,d,0,.75,-e/2+1.6)),x.add(N(t+.7,i,.35,p,0,n+i/2+.2,e/2+.05)),x.add(N(t+.9,.22,.55,d,0,n+i+.3,e/2+.05));let L=Math.min(2.1,e*.16),I=e/2+.55,R=Math.sqrt(I*I+L*L),D=c?Ot(c,{roughness:.92}):Ee().ROOF;for(let W of[-1,1]){let y=N(t+.7,.16,R,D,0,n+.28+L/2,W*I/2);y.rotation.x=W*Math.atan2(L,I),x.add(y)}if(x.add(N(t+.8,.18,.3,d,0,n+.3+L,0)),h){for(let y of[-1,1]){let E=y*(M*.35+v/2+.2);x.add(N(1.55,1.35,.14,d,E,2.35,e/2+.1));let H=N(1.22,1.03,.08,m.clone(),E,2.35,e/2+.17);x.add(H),s.windows.push(H.material),x.add(N(.06,1.05,.05,d,E,2.35,e/2+.2)),x.add(N(1.24,.06,.05,d,E,2.35,e/2+.2))}x.add(N(.12,_-.1,v-.15,d,-v/2+.06,_/2+.25,e/2))}if(l){x.add(N(t+.9,.16,2.7,u,0,.32,e/2+2.7/2)),x.add(N(t+.9,.16,2.7,d,0,3.05,e/2+2.7/2)),x.add(N(t+.9,.3,.14,d,0,3.2,e/2+2.7));for(let y of[-1,1]){for(let E of[.35,.78])x.add(N(.16,3,.16,d,y*(t/2+.25),1.55,e/2+2.7*E));x.add(N(.1,.1,2.7*.42,d,y*(t/2+.25),1.1,e/2+2.7*.56))}x.add(N(2.4,.18,.6,u,0,.18,e/2+2.7+.3))}if(r){let W=pn(r,{sub:o}),y=new St({map:W,roughness:.85}),E=new st(new ve(5.2,1.62),y);E.position.set(0,n+1.5,e/2+.28),x.add(E),x.add(N(5.4,1.8,.1,d,0,n+1.5,e/2+.2))}for(let W of[-1,1]){let y=new st(new Bt(.24,.34,.24),new St({color:16764794,emissive:16754236,emissiveIntensity:2.2,roughness:.6}));y.position.set(W*1.5,2.9,e/2+.3),x.add(y),s.windows.push(y.material)}return x.userData.box={minX:-t/2-.15,maxX:t/2+.15,minZ:-e/2-.15,maxZ:e/2+.15,maxY:n+i},x}function vn(s,t,e,n=1){let{WOOD_DARK:i,METAL:r}=Ee(),o=new dt,a=new st(new jt(.34*n,.3*n,.95*n,10),i);a.position.y=.48*n,a.castShadow=!0,a.receiveShadow=!0,o.add(a);for(let c of[.2,.75]){let h=new st(new Ln(.335*n,.026,4,12),r);h.rotation.x=Math.PI/2,h.position.y=c*n+.03,o.add(h)}return o.position.set(t,ut(t,e),e),s.scene.add(o),s.colliders.push({x:t,z:e,r:.4*n,h:1}),o}function rn(s,t,e,n=1){let{WOOD:i}=Ee(),r=N(.85*n,.85*n,.85*n,i);r.position.set(t,ut(t,e)+.42*n,e),r.rotation.y=Math.random()*.8,s.scene.add(r),s.colliders.push({x:t,z:e,r:.5*n,h:.9})}function Ds(s,t,e,n=0){let{WOOD_DARK:i}=Ee(),r=new dt;for(let o of[-1.1,1.1])r.add(N(.16,1.25,.16,i,o,.62,0));r.add(N(2.4,.14,.14,i,0,1.15,0)),r.add(N(2.6,.1,.1,i,0,.55,0)),r.position.set(t,ut(t,e),e),r.rotation.y=n,s.scene.add(r),s.colliders.push({x:t,z:e,r:.55,h:1.2})}function xh(s,t,e,n=0){let{WOOD_DARK:i}=Ee(),r=new dt;r.add(N(2.6,.5,.8,i,0,.35,0));let o=new St({color:3099218,roughness:.12,metalness:.4});r.add(N(2.3,.06,.55,o,0,.58,0)),r.position.set(t,ut(t,e),e),r.rotation.y=n,s.scene.add(r),s.colliders.push({x:t,z:e,r:1,h:.6})}function $_(){if(ha)return ha;let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ha=new qe(s),ha}function Vi(s,t,e){let{STONE:n,WOOD_DARK:i}=Ee(),r=new dt;for(let l=0;l<9;l++){let u=l/9*Math.PI*2,d=N(.3,.18,.26,n,Math.cos(u)*.85,.09,Math.sin(u)*.85);d.rotation.y=u,r.add(d)}for(let l=0;l<5;l++){let u=N(.11,1,.11,i,0,.16,0);u.rotation.z=Math.PI/2-.5+l*.25,u.rotation.y=l*1.25,r.add(u)}let o=[];for(let l=0;l<5;l++){let u=new st(new sn(.18+l*.03,.55+l*.12,5),new nn({color:l%2?16763482:16742946,transparent:!0,opacity:.85,depthWrite:!1,blending:Bn}));u.position.set((l-2)*.1,.3,l%2?.1:-.1),o.push(u),r.add(u)}let a=new Is(16751164,6,20,2);a.position.set(0,1,0),r.add(a);let c=[];for(let l=0;l<6;l++){let u=new Ss(new Ui({map:$_(),transparent:!0,opacity:.1,depthWrite:!1,color:10132116}));u.position.set(0,1.2+l*.8,0),u.scale.setScalar(1.2+l*.5),r.add(u),c.push(u)}let h=ut(t,e);return r.position.set(t,h,e),s.scene.add(r),s.fires.push({group:r,light:a,flames:o,smoke:c,pos:new S(t,h+1,e)}),s.colliders.push({x:t,z:e,r:.85,h:.8}),r}function yh(s,t,e,n=0,i="#c9b48a"){let{WOOD_DARK:r}=Ee(),o=new dt,a=new St({map:Ls(i),roughness:.95,side:fe}),c=new yr;c.moveTo(-1.6,0),c.lineTo(1.6,0),c.lineTo(0,2.1),c.lineTo(-1.6,0);let h=new Yo(c,{depth:3.2,bevelEnabled:!1});h.translate(0,0,-1.6);let l=new st(h,a);return l.castShadow=!0,l.receiveShadow=!0,o.add(l),o.add(N(.09,2.3,.09,r,0,1.15,-1.5)),o.position.set(t,ut(t,e),e),o.rotation.y=n,s.scene.add(o),s.colliders.push({x:t,z:e,r:1.7,h:2}),o}function Ns(s,t,e,n=1){let{WOOD_GREY:i,METAL:r}=Ee(),o=new dt;for(let l=0;l<4;l++){let u=l/4*Math.PI*2+Math.PI/4,d=N(.16,7*n,.16,i,Math.cos(u)*.9*n,3.5*n,Math.sin(u)*.9*n);d.rotation.x=Math.sin(u)*.09,d.rotation.z=-Math.cos(u)*.09,o.add(d)}o.add(N(2.6*n,.14,2.6*n,i,0,3.4*n,0));let a=new st(new jt(.16,.16,.5,8),r);a.rotation.x=Math.PI/2,a.position.set(0,7.2*n,.3),o.add(a);let c=new dt;c.position.set(0,7.2*n,.55);let h=new St({color:11051150,roughness:.9,metalness:.3});for(let l=0;l<10;l++){let u=new dt;u.rotation.z=l/10*Math.PI*2;let d=N(.32,2*n,.04,h,0,1.1*n,0);d.rotation.y=.25,u.add(d),c.add(u)}return o.add(c),o.add(N(.08,.08,1.6,r,0,7.2*n,-1.1)),o.position.set(t,ut(t,e),e),o.rotation.y=(t*.37+e*.11)%6.28,s.scene.add(o),s.spinners.push(c),s.colliders.push({x:t,z:e,r:1.3,h:7}),o}function fa(s,t,e){let{WOOD_GREY:n,WOOD_DARK:i,METAL:r}=Ee(),o=new dt,a=2.6;for(let l=0;l<4;l++){let u=l/4*Math.PI*2+Math.PI/4,d=N(.22,8.2,.22,n,Math.cos(u)*a*.55,4.1,Math.sin(u)*a*.55);d.rotation.z=-Math.cos(u)*.07,d.rotation.x=Math.sin(u)*.07,o.add(d)}for(let l of[2.4,5.4]){let u=new st(new Ln(a*.66,.06,4,12),i);u.rotation.x=Math.PI/2,u.position.y=l,o.add(u)}let c=new st(new jt(3,3,3.2,16),new St({map:Ge("#6b5334",9,3),roughness:.95}));c.position.y=9.4,c.castShadow=!0,c.receiveShadow=!0,o.add(c);let h=new st(new sn(3.4,1.5,16),Ot(4864554,{roughness:.9}));h.position.y=11.7,h.castShadow=!0,o.add(h);for(let l of[8.2,9.4,10.6]){let u=new st(new Ln(3.04,.07,4,20),r);u.rotation.x=Math.PI/2,u.position.y=l,o.add(u)}for(let l of[-.3,.3])o.add(N(.07,9,.07,i,l,4.5,2.55));for(let l=0;l<12;l++)o.add(N(.7,.06,.06,i,0,.6+l*.72,2.55));o.position.set(t,ut(t,e),e),o.rotation.y=.4,s.scene.add(o);for(let l=0;l<4;l++){let u=l/4*Math.PI*2+Math.PI/4;s.colliders.push({x:t+Math.cos(u+.4)*a*.55,z:e+Math.sin(u+.4)*a*.55,r:.5,h:8})}return o}function mn(s,t,e,n,i,r=-1){let{WOOD_GREY:o}=Ee(),a=new dt,c=n-t,h=i-e,l=Math.hypot(c,h),u=Math.max(2,Math.round(l/3));for(let f=0;f<=u;f++){let m=f/u;if(r>0&&Math.abs(m-r)<.09)continue;let x=t+c*m,p=e+h*m,g=ut(x,p);if(a.add(N(.14,1.3,.14,o,x,g+.65,p)),f<u){let v=(f+1)/u;if(r>0&&Math.abs((f+.5)/u-r)<.12)continue;let _=t+c*v,M=e+h*v,L=ut(_,M);for(let I of[.55,1]){let R=N(.08,.1,Math.hypot(_-x,M-p),o,(x+_)/2,(g+L)/2+I,(p+M)/2);R.rotation.y=Math.atan2(_-x,M-p),a.add(R)}}}s.scene.add(a);let d=Math.ceil(l/2.2);for(let f=0;f<=d;f++){let m=f/d;r>0&&Math.abs(m-r)<.1||s.colliders.push({x:t+c*m,z:e+h*m,r:.45,h:1.2})}return a}function vi(s,t,e,n=0,i=1){let{WOOD:r,WOOD_DARK:o}=Ee(),a=new dt;a.add(N(3.4,.2,1.7,r,0,1,0));for(let u of[-1,1])a.add(N(.16,.75,1.7,o,u*1.65,1.35,0));for(let u of[-1,1])a.add(N(3.4,.6,.14,o,0,1.3,u*.82));let c=new St({map:Ls("#d8cdb2"),roughness:.95,side:fe}),h=new st(new jt(.88,.88,3.3,10,1,!0,0,Math.PI),c);h.rotation.z=Math.PI/2,h.position.y=1.5,h.castShadow=!0,a.add(h);let l=new jt(.62,.62,.14,12);for(let u of[-1,1])for(let d of[-1,1]){let f=new st(l,o);f.rotation.x=Math.PI/2,f.position.set(u*1.2,.62,d*.95),f.castShadow=!0,a.add(f)}return a.position.set(t,ut(t,e),e),a.rotation.y=n,a.scale.setScalar(i),s.scene.add(a),s.colliders.push({x:t,z:e,r:1.7*i,h:2.2}),a}var mh,gh,Ou,zu,Fu,Bu,Hu,ku,Gu,Uu,ha,Us=Jt(()=>{Me();Gi();Ae();mh=new Map;gh=new Map;Uu=!1;ha=null});function Os(s,t,e,n,i,r,o){let a=Math.cos(o),c=Math.sin(o),h=[[e,i],[n,i],[e,r],[n,r]].map(([d,f])=>[s+d*a+f*c,t-d*c+f*a]),l=h.map(d=>d[0]),u=h.map(d=>d[1]);return{minX:Math.min(...l),maxX:Math.max(...l),minZ:Math.min(...u),maxZ:Math.max(...u)}}function _h(s,t,e,n,i,r){let o=t.position.x,a=t.position.z,c=t.position.y,h=.34,l=2.1,u=c+i+.35,d=f=>s.boxes.push({...f,minY:c,maxY:u,building:!0});d(Os(o,a,-e/2-h/2,-e/2+h/2,-n/2,n/2,r)),d(Os(o,a,e/2-h/2,e/2+h/2,-n/2,n/2,r)),d(Os(o,a,-e/2,e/2,-n/2-h/2,-n/2+h/2,r)),d(Os(o,a,-e/2,-l/2,n/2-h/2,n/2+h/2,r)),d(Os(o,a,l/2,e/2,n/2-h/2,n/2+h/2,r))}function K_(s,t,e,n){let i=Math.cos(n),r=Math.sin(n),o=e/2+1.4;return{x:s+o*r,z:t+o*i}}function vh(s,t,e){let{WOOD:n,WOOD_DARK:i,STONE:r,METAL:o}=Ee(),a=e.w,c=e.d,h=e.h,l=g=>t.add(g),u=-a/2+.55,d=a/2-.55,f=-c/2+.55,m=e.interior,x=new st(new Bt(.32,.18,.32),new St({color:16767392,emissive:16755268,emissiveIntensity:3.2,roughness:.5}));if(x.position.set(0,h-.55,0),l(x),m==="saloon"){l(N(.9,1.1,c*.55,i,u+.45,.55,-.8)),l(N(.5,2.3,c*.6,i,u-.25,1.15,-.8));for(let g=0;g<7;g++){let v=new st(new jt(.05,.06,.3,6),Ot(g%3?4877114:7031338,{roughness:.35}));v.position.set(u-.24,1.55+g%2*.34,-2.6+g*.62),l(v)}for(let[g,v]of[[1.6,2.2],[2.4,-2.4],[-.4,3.6]]){l(N(1.35,.12,1.35,n,g,.78,v)),l(N(.16,.78,.16,i,g,.39,v));for(let[_,M]of[[-1,0],[1,0],[0,-1],[0,1]])l(N(.42,.09,.42,i,g+_,.5,v+M)),l(N(.42,.55,.08,i,g+_,.72,v+M+(M===0?Math.sign(_)*.18:Math.sign(M)*.18)))}l(N(1.7,1.15,1,Ot(2759186),d-1.2,.58,f+1)),l(N(.22,.1,.9,Ot(14209731),d-1.2,1,f+1.4))}else if(m==="store"){l(N(a-2.2,2.4,.55,i,0,1.2,f));for(let g=0;g<3;g++){l(N(a-2.4,.12,.62,n,0,.65+g*.72,f+.18));for(let v=0;v<6;v++)l(N(.34,.34,.34,Ot([9071170,10193506,7035450][v%3]),-a/2+1.5+v*1.05,.9+g*.72,f+.2))}l(N(2.4,1.05,.8,i,1.4,.53,.3)),l(N(1,.5,1.2,Ot(9075290),-a/2+1.2,.25,1)),l(N(.8,.8,.8,Ot(8018490),-a/2+1,.4,2.4))}else if(m==="sheriff"){l(N(2.1,.1,1,n,.4,.8,.8)),l(N(.16,.8,.16,i,-.4,.4,.8)),l(N(.16,.8,.16,i,1.2,.4,.8)),l(N(.9,.5,.5,i,2,.3,.8)),l(N(.42,.05,1.2,i,u+.4,2.2,f+1.4));for(let g of[-.3,.3])l(N(.07,1.1,.09,o,u+.4+g,1.6,f+1.4));for(let g of[-2.6,-.6]){l(N(.1,2.4,.1,o,d-1.6,1.2,g)),l(N(.1,2.4,.1,o,d-.4,1.2,g));for(let v=0;v<5;v++)l(N(.06,2.2,.06,o,d-1.55+v*.26,1.2,g))}}else if(m==="undertaker"){for(let[g,v]of[[-1.8,-c/2+2.2],[1.2,-c/2+2.2]])l(N(.9,.45,2.1,Ot(5915176),g,.5,v)),l(N(.78,.1,1.95,Ot(8019002),g,.76,v));l(N(2,.9,.9,i,2,.45,1.8)),l(N(.6,.5,.6,Ot(3811866),2,.28,1.8))}else if(m==="hotel"){l(N(2.2,1.05,.8,i,0,.53,1.6)),l(N(.6,.75,.6,n,-.8,1.5,1.6));for(let g=0;g<2;g++){let v=-c/2+3-g*3.8;l(N(1.35,.5,2.2,i,u+1,.55,v)),l(N(1.2,.22,2,Ot(14207922,{roughness:.95}),u+1,.8,v)),l(N(1,.3,.5,Ot(15130058),u+1,1,v-.7)),l(N(1.35,.5,2.2,i,d-1,.55,v+1.4)),l(N(1.2,.22,2,Ot(14207922,{roughness:.95}),d-1,.8,v+1.4))}}else if(m==="bank"){l(N(a-2,1.1,.8,i,0,.55,f+.5));for(let g=0;g<5;g++)l(N(.07,1.4,.08,o,-a/2+1.4+g*.9,2,f+.45));l(N(1.2,1.8,1,o,d-1.1,.9,f+.8)),l(N(.9,.9,.5,Ot(2763306,{metalness:.6}),d-1.1,.95,f+1.32)),l(N(2,.1,.8,n,1,.8,.8))}else if(m==="barber")l(N(.9,.55,.9,Ot(5910310),0,.32,.6)),l(N(.9,1.5,.2,Ot(5910310),0,1.1,.18)),l(N(1,.16,.7,i,0,.04,.6)),l(N(1.6,.1,.7,n,u+1.2,1,.2)),l(N(.5,.8,.5,Ot(9079434,{metalness:.4}),u+1.2,1.4,.2)),l(N(.9,1.6,.08,Ot(9079434,{metalness:.6}),0,1.9,f)),l(N(1.5,.75,.7,i,d-1,.37,1.4));else if(m==="gunsmith"){l(N(2.4,1.05,.8,i,0,.53,.9)),l(N(a-2,2.2,.5,i,0,1.1,f));for(let g=0;g<4;g++)l(N(.09,.09,1.1,o,-a/2+1.5+g*1,1.3,f+.32));l(N(1.1,.8,.8,Ot(5917238),-1.8,.4,-1.4)),l(N(1,.7,1,Ot(7035458),1.8,.35,-1.8))}else if(m==="tailor"){l(N(2.2,1.05,.8,i,0,.53,.9));for(let g=0;g<4;g++)l(N(.34,.8,.34,Ot([8010290,3820138,7035450,3095087][g]),-a/2+1.3+g*.8,1,f+.4));l(N(.9,1.8,.08,Ot(9079434,{metalness:.6}),0,1.8,f)),l(N(1,1.7,.35,Ot(3811870),d-.8,.85,-1))}else if(m==="home"){l(N(1.4,.45,2.2,i,u+.9,.5,-c/2+2.2)),l(N(1.25,.24,2,Ot(14207922,{roughness:.95}),u+.9,.78,-c/2+2.2)),l(N(1,.32,.55,Ot(15130058),u+.9,1,-c/2+1.6)),l(N(1.6,.12,1.6,n,.8,.78,.8)),l(N(.2,.78,.2,i,.8,.39,.8));for(let[g,v]of[[-.2,.8],[1.8,.8],[.8,-.1],[.8,1.7]])l(N(.42,.09,.42,i,g,.5,v));l(N(.9,1.9,.6,Ot(4862756),d-.8,.95,.4)),l(N(1.6,2.2,.7,r,0,1.1,f-.1)),l(N(1,.7,.2,new St({color:16742960,emissive:16734750,emissiveIntensity:1.6}),0,.5,f+.28))}let p=Os(t.position.x,t.position.z,-a/2+.5,a/2-.5,-c/2+.5,c/2-.5,e.rot||0);s.interiors.push({...p,minY:t.position.y,maxY:t.position.y+h,name:e.sign,kind:m,town:e.townId})}function Xu(s){da(),s.townSpecs=Wu;for(let t of lt.towns)Z_(s,t)}function Z_(s,t){let e=Wu[t.id];if(!e)return;let n=t.x,i=t.z;for(let r of e.rows){let o=ua(s,{w:r.w,d:r.d,h:r.h,facade:r.facade,sign:r.sign,signSub:r.signSub,wallMat:new St({map:Ge(r.wall,r.sign.length+3,2),roughness:.93}),porch:r.porch!==!1});o.position.set(n+r.x,ut(n+r.x,i+r.z)-.05,i+r.z),o.rotation.y=r.rot||0,s.scene.add(o),_h(s,o,r.w,r.d,r.h,r.rot||0),vh(s,o,{...r,townId:t.id});let a=K_(o.position.x,o.position.z,r.d,r.rot||0);if(s.buildings.push({name:r.sign,interior:r.interior,town:t.id,townName:t.name,x:o.position.x,z:o.position.z,rot:r.rot||0,w:r.w,d:r.d,doorX:a.x,doorZ:a.z,y:o.position.y,h:r.h}),["saloon","store","sheriff","undertaker","hotel","bank","barber","gunsmith","tailor"].includes(r.interior)){let c=r.rot||0,h=-r.d/2+2;s.shopSpots.push({x:o.position.x+h*Math.sin(c),z:o.position.z+h*Math.cos(c),rot:c,kind:r.interior,name:"SHOPKEEPER",town:t.id})}}e.church&&J_(s,n,i-72),e.plaza&&j_(s,n,i),Q_(s,t,e)}function J_(s,t,e){let{WOOD_DARK:n,GLASS:i,METAL:r}=Ee(),o=new dt,a=13,c=20,h=5.2,l=new St({map:Ge("#c9bda6",21,3),roughness:.92});o.add(N(a,h,c,l,0,h/2,0)),o.add(N(a+.8,.25,c+.8,n,0,h+.1,0));for(let f of[-1,1]){let m=new st(new Bt(8.2,.22,c+1.2),Ot(4667691));m.position.set(f*3.1,h+1.95,0),m.rotation.z=f*.52,m.castShadow=!0,m.receiveShadow=!0,o.add(m)}o.add(N(2.6,5.4,2.6,l,0,h+3.4,-c/2+2.4));let u=new st(new sn(1.9,3.8,4),Ot(3944486));u.position.set(0,h+8,-c/2+2.4),u.rotation.y=Math.PI/4,o.add(u),o.add(N(.12,1.1,.12,r,0,h+10.2,-c/2+2.4)),o.add(N(.66,.12,.12,r,0,h+10.4,-c/2+2.4)),o.add(N(2.8,3.1,.2,n,0,1.8,c/2+.11)),o.add(N(.16,3.3,.24,n,0,1.8,c/2+.2));for(let f of[-1,1])for(let m=0;m<3;m++){let x=N(.1,2,1.2,i.clone(),f*(a/2+.06),2.7,-6+m*6);o.add(x),s.windows.push(x.material)}let d=ut(t,e);o.position.set(t,d-.1,e),s.scene.add(o),s.boxes.push({minX:t-a/2,maxX:t+a/2,minZ:e-c/2,maxZ:e+c/2,minY:d-.1,maxY:d+h,building:!0}),s.buildings.push({name:"CHURCH",interior:"church",town:"drygulch",townName:"DRY GULCH",x:t,z:e,rot:0,w:a,d:c,doorX:t,doorZ:e+c/2+1.4,y:d,h});for(let f=0;f<12;f++){let m=t-12+f%4*3.2+(f>7?.6:0),x=e-16-Math.floor(f/4)*3.4,p=ut(m,x),g=new st(new Bt(.7,1,.14),Ot(10196362,{roughness:.9}));g.position.set(m,p+.5,x),g.rotation.z=(Math.random()-.5)*.1,g.castShadow=!0,s.scene.add(g),s.colliders.push({x:m,z:x,r:.4,h:1})}mn(s,t-16,e-22,t-16,e-6),mn(s,t+16,e-22,t+16,e-6)}function Vu(s,t,e){let{WOOD_DARK:n}=Ee(),i=ut(t,e),r=new dt;r.add(N(.14,3.6,.14,n,0,1.8,0)),r.add(N(.9,.1,.1,n,.35,3.5,0));let o=new st(new Bt(.26,.36,.26),new St({color:16766099,emissive:16754236,emissiveIntensity:1.8,roughness:.5}));return o.position.set(.72,3.28,0),r.add(o),s.windows.push(o.material),r.position.set(t,i,e),s.scene.add(r),s.colliders.push({x:t,z:e,r:.28,h:3.6}),o}function j_(s,t,e){let{STONE:n,WOOD_DARK:i}=Ee(),r=new dt,o=new st(new jt(1.5,1.6,1.1,12),n);o.position.y=.55,o.castShadow=!0,o.receiveShadow=!0,r.add(o);for(let c of[-1.5,1.5])r.add(N(.18,2.6,.18,i,c,1.3,0));r.add(N(3.2,.16,.16,i,0,2.5,0));let a=new st(new sn(2.1,1.1,4),Ot(4864554));a.position.y=3.2,a.rotation.y=Math.PI/4,r.add(a),r.position.set(t+2,ut(t+2,e+6),e+6),s.scene.add(r),s.colliders.push({x:t+2,z:e+6,r:1.8,h:3.4})}function Q_(s,t,e){let n=t.x,i=t.z;vn(s,n-9.5,i-20),vn(s,n-10.2,i-19.2),vn(s,n+9.8,i+13),rn(s,n+9.4,i+2.4),rn(s,n-9.6,i+34),rn(s,n-9.2,i+34.7,.75),xh(s,n-6,i-4,Math.PI/2),xh(s,n+6,i+20,Math.PI/2),Ds(s,n-7,i-26),Ds(s,n+7,i+4),Ds(s,n-7,i+18),vi(s,n+3,i-46,.2),vi(s,n-12,i+40,-1.2,.95);for(let h=0;h<6;h++){let l=i-40+h*16;Vu(s,n-8.2,l),Vu(s,n+8.2,l+8)}Vi(s,n+24,i-4,.9);let{WOOD_DARK:r}=Ee(),o=new dt;o.add(N(.18,3.4,.18,r,0,1.7,0));let a=new st(new ve(3.4,1),new St({map:pn(e.signpost,{bg:"#4a3623"}),roughness:.9,side:fe}));a.position.set(0,2.8,.12),o.add(a),o.position.set(n+2,ut(n+2,i+e.fence),i+e.fence),s.scene.add(o),s.colliders.push({x:n+2,z:i+e.fence,r:.4,h:3}),e.water&&fa(s,n+34,i+44),t.id==="drygulch"?(Ns(s,n-40,i-52,1.1),Ns(s,n+46,i-20,.9)):Ns(s,n-28,i-32,.9);let c=e.fence;mn(s,n-c,i+c,n+c,i+c,.5),mn(s,n-c,i+c,n-c,i+c+28),mn(s,n+c,i+c,n+c,i+c+28)}var Wu,Mh=Jt(()=>{Me();Ae();Gi();Us();Wu={drygulch:{rows:[{x:-16,z:-34,w:11,d:15,h:4.4,facade:2.2,sign:"SALOON",signSub:"whiskey \xB7 cards \xB7 trouble",wall:"#8a5c34",rot:0,interior:"saloon"},{x:-16,z:-13,w:10,d:12,h:4,facade:1.8,sign:"GENERAL STORE",wall:"#7a6a4e",rot:0,interior:"store"},{x:-16,z:8,w:9,d:11,h:3.8,facade:1.4,sign:"SHERIFF",wall:"#6f5b42",rot:0,interior:"sheriff"},{x:-16,z:27,w:10,d:12,h:4,facade:1.6,sign:"UNDERTAKER",wall:"#5d4c3a",rot:0,porch:!1,interior:"undertaker"},{x:16,z:-34,w:11,d:14,h:4.3,facade:2,sign:"HOTEL",signSub:"beds \xB7 baths",wall:"#8d6b42",rot:Math.PI,interior:"hotel"},{x:16,z:-13,w:10,d:12,h:3.9,facade:1.5,sign:"BANK",wall:"#7b6c58",rot:Math.PI,interior:"bank"},{x:16,z:8,w:9,d:11,h:3.7,facade:1.2,sign:"BARBER",wall:"#6c5a46",rot:Math.PI,interior:"barber"},{x:16,z:27,w:10,d:12,h:4.1,facade:1.8,sign:"GUNSMITH",wall:"#5f4a35",rot:Math.PI,interior:"gunsmith"}],church:!0,plaza:!0,water:!0,signpost:"DRY GULCH",fence:56},crowrest:{rows:[{x:-12,z:-20,w:10,d:13,h:4.2,facade:2,sign:"SALOON",signSub:"the crow's nest",wall:"#7a5236",rot:0,interior:"saloon"},{x:-12,z:1,w:9,d:11,h:3.8,facade:1.4,sign:"GENERAL STORE",wall:"#6d6048",rot:0,interior:"store"},{x:13,z:-20,w:10,d:12,h:4,facade:1.6,sign:"HOTEL",wall:"#81633f",rot:Math.PI,interior:"hotel"},{x:13,z:1,w:9,d:11,h:3.7,facade:1.3,sign:"TAILOR",signSub:"suits \xB7 hats \xB7 boots",wall:"#6a5847",rot:Math.PI,interior:"tailor"},{x:-12,z:22,w:9,d:10,h:3.6,facade:1.2,sign:"SHERIFF",wall:"#5f5140",rot:0,interior:"sheriff"}],plaza:!0,signpost:"CROW'S REST",fence:38},copperflat:{rows:[{x:-13,z:-18,w:10,d:13,h:4.2,facade:1.8,sign:"SALOON",signSub:"ore \xB7 cards \xB7 noise",wall:"#8a5a38",rot:0,interior:"saloon"},{x:-13,z:3,w:9,d:11,h:3.8,facade:1.4,sign:"GENERAL STORE",wall:"#77664d",rot:0,interior:"store"},{x:14,z:-18,w:10,d:12,h:3.9,facade:1.5,sign:"ASSAY OFFICE",signSub:"gold bought \xB7 sold",wall:"#6f6452",rot:Math.PI,interior:"bank"},{x:14,z:3,w:10,d:12,h:4.1,facade:1.7,sign:"GUNSMITH",wall:"#5d4832",rot:Math.PI,interior:"gunsmith"},{x:-13,z:24,w:9,d:10,h:3.6,facade:1.2,sign:"HOTEL",wall:"#82653f",rot:0,interior:"hotel"}],plaza:!0,signpost:"COPPER FLATS",fence:36},redwater:{rows:[{x:-13,z:-22,w:11,d:14,h:4.3,facade:2,sign:"RIVER SALOON",signSub:"whiskey \xB7 ferry news",wall:"#7c4f34",rot:0,interior:"saloon"},{x:-13,z:-1,w:10,d:12,h:4,facade:1.6,sign:"GENERAL STORE",wall:"#71634b",rot:0,interior:"store"},{x:13,z:-22,w:10,d:12,h:3.9,facade:1.5,sign:"SHERIFF",wall:"#5e4d3b",rot:Math.PI,interior:"sheriff"},{x:13,z:-1,w:10,d:12,h:4.1,facade:1.7,sign:"HOTEL",signSub:"beds \xB7 river view",wall:"#82623e",rot:Math.PI,interior:"hotel"},{x:-13,z:21,w:9,d:11,h:3.8,facade:1.4,sign:"GUNSMITH",wall:"#57412e",rot:0,interior:"gunsmith"},{x:13,z:21,w:9,d:10,h:3.6,facade:1.2,sign:"BARBER",wall:"#685640",rot:Math.PI,interior:"barber"}],plaza:!0,water:!0,signpost:"REDWATER",fence:44},brimstone:{rows:[{x:-12,z:-18,w:10,d:13,h:4.2,facade:1.9,sign:"SULFUR SALOON",signSub:"cheap whiskey \xB7 rough trade",wall:"#7e5234",rot:0,interior:"saloon"},{x:-12,z:3,w:9,d:11,h:3.8,facade:1.4,sign:"GENERAL STORE",wall:"#6d6048",rot:0,interior:"store"},{x:13,z:-18,w:10,d:12,h:3.9,facade:1.5,sign:"ASSAY OFFICE",signSub:"gold bought \xB7 no questions",wall:"#706553",rot:Math.PI,interior:"bank"},{x:13,z:3,w:9,d:11,h:3.7,facade:1.3,sign:"BARBER",wall:"#67553f",rot:Math.PI,interior:"barber"},{x:-12,z:23,w:9,d:10,h:3.6,facade:1.2,sign:"UNDERTAKER",wall:"#514334",rot:0,interior:"undertaker"},{x:13,z:23,w:9,d:10,h:3.7,facade:1.3,sign:"TAILOR",signSub:"suits \xB7 hats \xB7 boots",wall:"#5e4c3b",rot:Math.PI,interior:"tailor"}],plaza:!0,signpost:"BRIMSTONE",fence:38}}});function pa(s,t,e,n,i){let r=Math.cos(e),o=Math.sin(e);return{x:n+s*r+t*o,z:i-s*o+t*r}}function nv(s,t){let{WOOD:e,WOOD_DARK:n,WOOD_GREY:i,STONE:r,METAL:o}=Ee(),a=new dt,c=ut(t.x,t.z);a.position.set(t.x,c,t.z),a.rotation.y=t.rot,s.scene.add(a),a.add(N(9.4,.35,10.2,r,0,.17,0));for(let d=-1;d<=1;d++)a.add(N(8.8,.16,.18,n,0,.42,d*3.1));for(let d of[-4.3,4.3])for(let f of[-4.8,4.8])a.add(N(.26,3.5,.26,n,d,1.95,f));for(let d of[-4.8,4.8])a.add(N(8.9,.22,.22,n,0,3.55,d)),a.add(N(8.9,.18,.18,e,0,2.35,d));for(let d of[-4.3,4.3])a.add(N(.22,.22,9.8,n,d,3.55,0)),a.add(N(.18,.18,9.8,e,d,2.35,0));for(let d=-3;d<=3;d++)d!==0&&(a.add(N(.14,2.3,.14,e,d*1.15,1.55,-4.8)),a.add(N(7.9,.12,.1,i,0,1.15+d%2*.5,-4.72)));for(let d of[-4.3,4.3])for(let f=-3;f<=3;f++)a.add(N(.13,2.2,.13,e,d,1.5,f*1.35));for(let d=-2;d<=2;d++){let f=N(.18,.18,6.2,n,0,4.15,d*1.75);f.rotation.x=d%2?.12:-.12,a.add(f)}for(let d=0;d<3;d++){let f=N(1,.1,3,i,-3+d*2.6,4.45,-1.4);f.rotation.z=.06*(d-1),a.add(f)}for(let d of[-5.6,5.6]){for(let f of[4,5.7])a.add(N(.18,3.7,.18,e,d,1.85,f));a.add(N(.16,.16,1.9,e,d,2.6,4.85))}a.add(N(11.3,.14,.7,i,0,2.68,4.85)),a.add(N(11.3,.14,.7,i,0,3.55,4.85));for(let d=0;d<7;d++){let f=N(.22,.12,2.6,e,6.4+d%2*.25,.18+d*.11,.7+Math.floor(d/2)*.12);f.rotation.y=.03*d,a.add(f)}for(let d of[3,3.9]){let f=N(.12,1,.12,n,d-.28,.5,6.2),m=N(.12,1,.12,n,d+.28,.5,6.2);f.rotation.z=.28,m.rotation.z=-.28,a.add(f,m)}a.add(N(1.3,.12,.2,e,3.45,.95,6.2)),a.add(N(.9,.05,.05,o,3.45,1.02,6.2));let h=new st(new ve(3.8,1.05),new St({map:pn(`${t.name} \xB7 UNDER CONSTRUCTION`,{bg:"#4a3623"}),roughness:.9,side:fe}));h.position.set(0,1.65,6.05),a.add(h),a.add(N(.18,2.2,.18,n,-1.9,1.1,6.1)),a.add(N(.18,2.2,.18,n,1.9,1.1,6.1));for(let[d,f]of[[3.3,5.3],[5.2,5.4]]){let m=new st(new sn(.55,.3,8),i);m.position.set(d,.15,f),m.castShadow=!0,a.add(m)}for(let[d,f]of[[-4.3,-4.8],[4.3,-4.8],[-5.6,5.7],[5.6,5.7],[6.4,.7]]){let m=pa(d,f,t.rot,t.x,t.z);s.colliders.push({x:m.x,z:m.z,r:.42,h:3.6})}let l=pa(-1.3,5,t.rot,t.x,t.z),u=pa(3.7,5.5,t.rot,t.x,t.z);return{...t,y:c,workerA:{x:l.x,z:l.z,yaw:t.rot+Math.PI},workerB:{x:u.x,z:u.z,yaw:t.rot+Math.PI}}}function iv(s,t){let{WOOD:e,WOOD_DARK:n,METAL:i}=Ee(),r=new dt;r.position.set(t.x,ut(t.x,t.z),t.z),r.rotation.y=t.rot,r.add(N(2.2,.12,.55,e,0,.55,0)),r.add(N(2.2,.5,.1,e,0,.92,-.27));for(let a of[-.85,.85])r.add(N(.12,.55,.12,i,a,.27,.15)),r.add(N(.12,.95,.12,i,a,.47,-.24));r.add(N(2,.07,.07,n,0,.32,.2)),s.scene.add(r),s.colliders.push({x:t.x,z:t.z,r:1,h:1});let o=pa(0,0,t.rot,t.x,t.z);return{...t,seat:o}}function Yu(s){s.constructionSites=tv.map(t=>nv(s,t)),s.benches=ev.map(t=>iv(s,t))}var tv,ev,qu=Jt(()=>{Me();Us();Gi();Ae();tv=[{town:"drygulch",x:-10,z:57,rot:0,name:"THE MILLER HOUSE"},{town:"crowrest",x:-250,z:-155,rot:0,name:"THE HALLORAN HOUSE"},{town:"copperflat",x:205,z:224,rot:0,name:"THE NEW ASSAY OFFICE"}],ev=[{town:"drygulch",x:8.5,z:17,rot:-Math.PI/2},{town:"crowrest",x:-244,z:-110,rot:-2.6},{town:"copperflat",x:211,z:199,rot:-2.55}]});function zs(s,t,e){return ut(t,e)}function $u(s){let t=lt.camp.x,e=lt.camp.y,n=zs(s,t,e),i=new dt,r=N(1,.22,2.1,new St({map:Ls("#6c5b46"),roughness:.95}),2.4,.11,1);i.add(r);let o=N(.8,.2,.5,new St({map:Ls("#a4967c")}),2.4,.2,.05);i.add(o),i.position.set(t,n,e),s.scene.add(i),yh(s,t-4.5,e+1.5,.3,"#b8a887"),yh(s,t+5.5,e-4.5,-.9,"#9a8a6c"),Vi(s,t,e+5),vi(s,t-9,e+8,.7,1.05),vn(s,t+3.6,e+6.2),rn(s,t-2.6,e+7.6),rn(s,t-2,e+8.4,.8),Ds(s,t+9,e+3,Math.PI/2);let a=N(2.2,.12,1.1,Ot(7031854),0,.9,0);a.position.set(t+7.2,n+.9,e+7.2),s.scene.add(a);for(let[u,d]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]]){let f=N(.1,.9,.1,Ot(5914665),t+7.2+u,n+.45,e+7.2+d);s.scene.add(f)}let c=new st(new Bt(.24,.34,.24),new St({color:16766099,emissive:16754236,emissiveIntensity:2}));c.position.set(t+7.6,n+1.16,e+7.2),s.scene.add(c),s.windows.push(c.material),mn(s,t+11,e+14,t+25,e+14);let h=N(.2,2.4,.2,Ot(5060643),t-1.4,n+1.2,e+10.6);s.scene.add(h);let l=new st(new ve(2.8,.9),new St({map:pn("RYLER'S CAMP",{bg:"#3b2a1b"}),side:fe}));l.position.set(t-1.4,n+2.15,e+10.72),s.scene.add(l),s.campPos=new S(t,n,e)}function Ku(s){let t=lt.ranch.x,e=lt.ranch.y,n=zs(s,t,e),i=new dt,r=12,o=18,a=5.2,c=Ot(16777215,{map:Ge("#7a4030",33,3),roughness:.94});i.add(N(r,a,o,c,0,a/2,0));let h=new st(new Bt(8.2,.24,o+1.4),Ot(4930092));h.position.set(-3.6,a+1.5,0),h.rotation.z=.6;let l=h.clone();l.position.x=3.6,l.rotation.z=-.6,i.add(h,l);let u=Ot(16777215,{map:Ge("#5a3325",12,1),roughness:.95});i.add(N(4.6,3.6,.2,u,0,1.9,o/2+.1)),i.add(N(.24,3.8,.24,Ot(3088408),0,1.9,o/2+.24)),i.add(N(2.2,1.8,.2,Ot(1708556),0,4.3,o/2+.11)),i.position.set(t,n-.1,e),s.scene.add(i),s.boxes.push({minX:t-r/2,maxX:t+r/2,minZ:e-o/2,maxZ:e+o/2,minY:0,maxY:n+a});let d=t+26,f=e+6,m=zs(s,d,f),x=Ot(16777215,{map:Ge("#6a5a48",19,2),roughness:.95}),p=new dt;p.add(N(9,3.6,10,x,0,1.8,0)),p.add(N(9.4,.2,10.4,Ot(3944486),0,3.7,0)),p.add(N(2,2.4,.2,Ot(1380362),0,1.2,5.05)),p.position.set(d,m-.05,f),p.rotation.y=-.15,s.scene.add(p),s.boxes.push({minX:d-4.8,maxX:d+4.8,minZ:f-5.2,maxZ:f+5.2,minY:0,maxY:m+4}),mn(s,t-24,e+24,t+18,e+24,.62),mn(s,t-24,e+24,t-24,e+52),mn(s,t+18,e+24,t+18,e+52),mn(s,t-24,e+52,t+18,e+52,.4),Vi(s,t+6,e+14),vi(s,t-14,e-8,1.2,1),vn(s,t-8,e+10),vn(s,t-8.9,e+10.6),rn(s,t+9,e+10),rn(s,t+9.8,e+9.2,.85),rn(s,t+9.2,e+9.6,1.15),s.colliders.push({x:t-30,z:e+20,r:.9})}function Zu(s){let t=lt.canyon.x,e=lt.canyon.y,n=zs(s,t,e),i=new dt,r=Ot(16777215,{map:Ge("#6f5138",41,2),roughness:.96});i.add(N(8,3.2,9,r,0,1.6,0)),i.add(N(8.4,.2,9.4,Ot(3878434),0,3.3,0)),i.add(N(2.2,2.2,.2,Ot(1314570),0,1.1,4.55)),i.position.set(t,n,e),i.rotation.y=.35,s.scene.add(i),s.boxes.push({minX:t-4.6,maxX:t+4.6,minZ:e-4.8,maxZ:e+4.8,minY:0,maxY:n+3.4}),Vi(s,t+8,e+8),rn(s,t-6,e+7),rn(s,t-6.9,e+7.6,.9),vn(s,t+5.4,e-6.4),vn(s,t+4.6,e-7),vn(s,t+5.1,e-7.2,.9),vi(s,t-12,e-9,2.2,.95);for(let o=0;o<8;o++){let a=o/8*Math.PI*2,c=t+Math.cos(a)*17,h=e+Math.sin(a)*17,l=zs(s,c,h),u=new st(new Ts(1.1+Math.random()*.8,0),Ot(9140836,{roughness:.95,flatShading:!0}));u.position.set(c,l+.4,h),u.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),u.castShadow=!0,u.receiveShadow=!0,s.scene.add(u),s.colliders.push({x:c,z:h,r:1.3})}}function Ju(s){let t=lt.waterTower.x,e=lt.waterTower.y,n=zs(s,t,e);fa(s,t,e),Ns(s,t+18,e+12,1.15);let i=N(10,.4,6,Ot(16777215,{map:Ge("#7a6244",55,2)}),t+10,n+.2,e-4);s.scene.add(i),rn(s,t+8,e-6),rn(s,t+8.8,e-6.4,.8),vn(s,t+13,e-3),vi(s,t+4,e+10,.9,1),mn(s,t-18,e-12,t+18,e-12,.5),Vi(s,t+16,e+2)}var ju=Jt(()=>{Me();Ae();Us();Gi()});function $e(s,t,e=0,n=0,i=0){let r=new st(s,t);return r.position.set(e,n,i),r.castShadow=!0,r}function Eh(s,t,e,n=0,i=0,r=0){return $e(new jt(s,s,t,8),e,n,i,r).rotateX(Math.PI/2)}function bh(s,t){let e=new Ne;return e.position.set(0,.02,t),s.add(e),s.userData.muzzle=e,s}function tf(){let s=new dt;s.add(Eh(.02,.2,Bs,0,.03,.15)),s.add($e(new Bt(.045,.07,.13),Bs,0,0,.02));let t=$e(new jt(.043,.043,.075,8),Fs,0,.02,.035);t.rotation.x=Math.PI/2,s.add(t);let e=$e(new Bt(.04,.13,.05),wh,0,-.085,-.055);e.rotation.x=.34,s.add(e),s.add($e(new Bt(.012,.045,.035),Bs,0,.055,-.055));let n=$e(new Ln(.028,.006,5,8),Fs,0,-.055,.005);return n.rotation.y=Math.PI/2,s.add(n),bh(s,.27)}function rv(){let s=new dt;s.add(Eh(.014,.52,Bs,0,.035,.42)),s.add($e(new Bt(.05,.075,.16),Bs,0,.015,.12));let t=$e(new Bt(.05,.11,.34),wh,0,-.03,-.2);t.rotation.x=-.1,s.add(t),s.add($e(new Bt(.042,.14,.08),Qu,0,-.1,-.36));let e=$e(new Ln(.035,.007,4,8,Math.PI),Fs,0,-.055,.06);return e.rotation.set(0,Math.PI/2,Math.PI),s.add(e),s.add($e(new Bt(.026,.026,.08),Fs,0,.072,.16)),s.add($e(new Bt(.014,.03,.02),Fs,0,.085,.24)),bh(s,.7)}function ov(){let s=new dt;for(let e of[-.022,.022])s.add(Eh(.021,.5,Bs,e,.035,.36));s.add($e(new Bt(.065,.065,.13),Fs,0,.02,.1));let t=$e(new Bt(.055,.12,.32),wh,0,-.035,-.2);return t.rotation.x=-.09,s.add(t),s.add($e(new Bt(.075,.026,.22),Qu,0,.005,.23)),s.add($e(new Bt(.04,.05,.05),sv,0,.06,.04)),bh(s,.63)}function ef(s){return(av[s]||tf)()}var Fs,Bs,wh,Qu,sv,av,nf=Jt(()=>{Me();Fs=new St({color:3093046,roughness:.42,metalness:.85}),Bs=new St({color:2237995,roughness:.35,metalness:.9}),wh=new St({color:5913120,roughness:.8,metalness:.02}),Qu=new St({color:4401429,roughness:.72,metalness:.02}),sv=new St({color:11569726,roughness:.35,metalness:.9});av={revolver:tf,rifle:rv,shotgun:ov}});function Mn(s,t=.92,e=!0){return new St({color:s,roughness:t,metalness:0,flatShading:e})}function Be(s,t,e,n){let i=new st(new Bt(s,t,e),n);return i.castShadow=!0,i.receiveShadow=!0,i}var sf,wn,Hs=Jt(()=>{Me();nf();sf=[13212267,11105871,9067067,14199684,7292464];wn=class{constructor(t={}){let{coat:e=7029286,shirt:n=12562060,hat:i=3089432,pants:r=4143664,skin:o=sf[Math.floor(Math.random()*sf.length)],bandana:a=9056036,scale:c=1,gun:h=!0,badge:l=!1,coatTail:u=!0}=t;this.root=new dt,this.root.scale.setScalar(c),this.body=new dt,this.root.add(this.body);let d=Mn(e),f=Mn(n),m=Mn(i),x=Mn(r),p=Mn(o,.85,!1),g=Mn(2826520,.8),v=Mn(a),_=new St({color:3815994,roughness:.45,metalness:.8});this.materials={coatMat:d,shirtMat:f,hatMat:m,pantsMat:x,skinMat:p,bandanaMat:v},this.hipY=.92,this.legs=[];for(let j of[-1,1]){let K=new dt;K.position.set(j*.13,this.hipY,0);let at=Be(.19,.46,.21,x);at.position.y=-.23,K.add(at);let Q=new dt;Q.position.y=-.46;let Vt=Be(.17,.44,.18,x);Vt.position.y=-.22,Q.add(Vt);let q=Be(.2,.22,.32,g);q.position.set(0,-.5,.05),Q.add(q),K.add(Q),this.body.add(K),this.legs.push({hip:K,knee:Q,side:j})}let M=new dt;M.position.y=.94,this.body.add(M),this.torso=M;let L=Be(.44,.5,.26,f);L.position.y=.24,M.add(L);let I=Be(.46,.42,.29,d);I.position.y=.22,M.add(I);let R=Be(.47,.08,.3,Mn(2365970,.7));R.position.y=.02,M.add(R);let D=Be(.1,.1,.03,_);if(D.position.set(0,.02,.16),M.add(D),l){let j=Be(.09,.09,.02,new St({color:14267482,metalness:.9,roughness:.3}));j.position.set(-.12,.33,.15),M.add(j)}let W=Be(.3,.14,.29,v);W.position.y=.5,M.add(W);let y=Be(.12,.16,.06,v);if(y.position.set(0,.44,.17),M.add(y),u){this.tails=[];for(let K of[-1,1]){let at=new st(new ve(.24,.62),d);at.castShadow=!0,at.position.set(K*.14,-.12,-.14),at.rotation.y=Math.PI;let Q=new dt;Q.position.set(K*.13,.06,-.15),at.position.set(0,-.3,0),Q.add(at),M.add(Q),this.tails.push(Q)}let j=new st(new ve(.44,.55),d);j.position.set(0,.2,-.155),j.rotation.y=Math.PI,M.add(j)}this.head=new dt,this.head.position.y=.62,M.add(this.head);let E=Be(.14,.12,.14,p);E.position.y=-.02,this.head.add(E);let H=Be(.26,.3,.27,p);H.position.y=.16,this.head.add(H);let k=Be(.16,.03,.06,Mn(3351578,.9));k.position.set(0,.09,.145),this.head.add(k);for(let j of[-1,1]){let K=Be(.045,.045,.02,Mn(1709072,.5));K.position.set(j*.07,.18,.14),this.head.add(K)}let z=new dt;z.position.y=.32;let P=new st(new jt(.3,.31,.035,12),m);P.castShadow=!0,z.add(P);let C=new st(new jt(.16,.18,.22,10),m);C.position.y=.12,C.castShadow=!0,z.add(C);let V=new st(new Bt(.03,.06,.3),m);V.position.y=.23,z.add(V);let B=new st(new jt(.185,.185,.05,10),Mn(1708816));B.position.y=.04,z.add(B),z.rotation.x=.03,this.head.add(z),this.hat=z,this.arms=[];for(let j of[-1,1]){let K=new dt;K.position.set(j*.27,.42,0);let at=Be(.14,.34,.15,d);at.position.y=-.17,K.add(at);let Q=new dt;Q.position.y=-.34;let Vt=Be(.12,.3,.13,f);Vt.position.y=-.15,Q.add(Vt);let q=Be(.11,.12,.12,p);q.position.y=-.33,Q.add(q),K.add(Q),M.add(K),this.arms.push({shoulder:K,elbow:Q,side:j,hand:q})}if(this.hasGun=h,this.weapons={},h){for(let j of["revolver","rifle","shotgun"]){let K=ef(j);K.position.set(0,-.4,.03),K.rotation.x=1.42,K.visible=!1,this.arms[1].elbow.add(K),this.weapons[j]=K}this.setWeapon(t.weapon||"revolver")}this.holster=Be(.07,.22,.1,Mn(3810326,.8)),this.holster.position.set(.26,-.06,.02),this.holster.rotation.x=.25,M.add(this.holster),this.phase=Math.random()*10,this.aimBlend=0,this.deadT=0,this.aimPitch=0,this.recoil=0,this.sitting=!1}get position(){return this.root.position}setAim(t){this.aiming=t}setWeapon(t){if(this.weapons[t]){this.weaponKind=t;for(let e in this.weapons)this.weapons[e].visible=e===t;this.gun=this.weapons[t]}}muzzleWorld(t=new S){return this.gun?.userData.muzzle?this.gun.userData.muzzle.getWorldPosition(t):this.arms[1].hand.getWorldPosition(t)}update(t,{speed:e=0,aiming:n=!1,aimPitch:i=0,dead:r=!1,mounted:o=!1,hurt:a=0}={}){if(r){this.deadT=Math.min(1,this.deadT+t*2.2);let d=this.deadT,f=1-Math.pow(1-d,3);this.root.rotation.x=-f*Math.PI*.48,this.body.position.y=-f*.12;for(let m of this.legs)m.hip.rotation.x=-f*.3,m.knee.rotation.x=f*.9;for(let m of this.arms)m.shoulder.rotation.x=-f*.6,m.shoulder.rotation.z=m.side*f*.5;return}this.root.rotation.x=0,this.body.position.y=0,this.aimBlend+=((n?1:0)-this.aimBlend)*Math.min(1,t*12),this.aimPitch+=(i-this.aimPitch)*Math.min(1,t*10),this.recoil*=Math.pow(.0015,t);let c=Math.min(1,e/4.2);this.phase+=t*(2.2+e*1.15);let h=Math.sin(this.phase)*(.35+c*.75),l=Math.cos(this.phase)*(.3+c*.5),u=Math.abs(Math.sin(this.phase))*.05*(.3+c);if(this.body.position.y=u+(o?.06:0)+Math.sin(this.phase*2)*.006,this.torso.rotation.z=Math.sin(this.phase)*.02*(.3+c),this.torso.rotation.y=-this.aimBlend*.18,o)for(let d of this.legs)d.hip.rotation.x=-.85,d.hip.rotation.z=d.side*.75,d.knee.rotation.x=1.05;else for(let d of this.legs){let f=d.side;d.hip.rotation.x=h*f,d.knee.rotation.x=Math.max(0,-Math.sin(this.phase+(f>0?0:Math.PI))*(.4+c*.8)),d.hip.rotation.z=0}for(let d of this.arms){let f=d.side===1,m=-h*.7*(d.side>0?1:-1),x=o?-.5:m,p=d.side*(.06+c*.1);if(f&&this.aimBlend>.01){let g=this.aimBlend;d.shoulder.rotation.x=yi.lerp(x,-Math.PI/2-this.aimPitch,g),d.shoulder.rotation.z=yi.lerp(p,.12,g),d.shoulder.rotation.y=yi.lerp(0,-.06,g),d.elbow.rotation.x=yi.lerp(-.15,-.06,g)-this.recoil*.4}else d.shoulder.rotation.x=(f?x*.55-.3:x)+(o?-.35:0),d.shoulder.rotation.z=p,d.shoulder.rotation.y=0,d.elbow.rotation.x=(f?-.78:-.15-c*.5)+(o?-.4:0);if(!f&&this.aimBlend>.01){let g=this.aimBlend;d.shoulder.rotation.x=yi.lerp(x,-1.15-this.aimPitch*.6,g),d.shoulder.rotation.z=yi.lerp(p,-.55,g),d.elbow.rotation.x=-.9*g}}if(this.gun&&(this.gun.rotation.x=yi.lerp(1.42,Math.PI/2,this.aimBlend),this.holster.visible=this.aimBlend<.5),this.head.rotation.x=-this.aimPitch*.4*this.aimBlend,this.head.rotation.y=this.aimBlend*.06,this.tails)for(let d of this.tails)d.rotation.x=.15+c*.7+Math.sin(this.phase*1.4)*.08*c;a>0&&(this.body.position.x=(Math.random()-.5)*a*.06)}applyOutfit(t){let e=this.materials;e.coatMat.color.setHex(t.coat),e.shirtMat.color.setHex(t.shirt),e.hatMat.color.setHex(t.hat),e.pantsMat.color.setHex(t.pants),e.bandanaMat.color.setHex(t.bandana)}}});function Nn(s,t=.9){return new St({color:s,roughness:t,metalness:0,flatShading:!0})}function Ie(s,t,e,n){let i=new st(new Bt(s,t,e),n);return i.castShadow=!0,i.receiveShadow=!0,i}function rf(){let s=[7029286,9067060,3024416,13086860,4863268,10254928];return{coat:s[Math.floor(Math.random()*s.length)],mane:Math.random()>.5?2759956:1709072}}var ma,of=Jt(()=>{Me();ma=class{constructor({coat:t=7029286,mane:e=2759956}={}){this.root=new dt,this.body=new dt,this.root.add(this.body);let n=Nn(t),i=Nn(3811356),r=Nn(e),o=Nn(2234899);this.coatMat=n;let a=Ie(.78,.78,1.85,n);a.position.set(0,1.32,0),a.geometry=new Bt(.78,.78,1.85),this.body.add(a);let c=Ie(.72,.68,.5,n);c.position.set(0,1.34,-.95),this.body.add(c);let h=Ie(.74,.72,.5,n);h.position.set(0,1.32,.95),this.body.add(h),this.neck=new dt,this.neck.position.set(0,1.6,1.05),this.body.add(this.neck);let l=Ie(.38,.9,.44,n);l.position.set(0,.35,.1),l.rotation.x=-.42,this.neck.add(l),this.head=new dt,this.head.position.set(0,.82,.34),this.neck.add(this.head);let u=Ie(.3,.34,.62,n);u.position.set(0,-.05,.14),this.head.add(u);let d=Ie(.24,.24,.34,i);d.position.set(0,-.14,.5),this.head.add(d);for(let W of[-1,1]){let y=Ie(.07,.18,.07,n);y.position.set(W*.1,.16,0),y.rotation.z=W*.12,this.head.add(y);let E=Ie(.05,.06,.05,Nn(1314828,.4));E.position.set(W*.145,.03,.18),this.head.add(E)}let f=Ie(.06,.16,.95,r);f.position.set(0,.78,.12),f.rotation.x=-.42,this.neck.add(f);let m=Ie(.1,.12,.18,r);m.position.set(0,.15,.06),this.head.add(m),this.legs=[];let x=[[.26,.82,1],[-.26,.82,-1],[.26,-.78,1],[-.26,-.78,-1]];for(let[W,y,E]of x){let H=new dt;H.position.set(W,1.12,y);let k=Ie(.17,.55,.22,n);k.position.y=-.27,H.add(k);let z=new dt;z.position.y=-.55;let P=Ie(.13,.5,.16,n);P.position.y=-.25,z.add(P);let C=Ie(.16,.14,.2,o);C.position.y=-.55,z.add(C),H.add(z),this.body.add(H),this.legs.push({hip:H,knee:z,x:W,front:E,side:Math.sign(W)})}this.tail=new dt,this.tail.position.set(0,1.5,-1.16);let p=Ie(.1,.55,.12,r);p.position.y=-.24,this.tail.add(p);let g=Ie(.14,.45,.14,r);g.position.set(0,-.6,.03),this.tail.add(g),this.body.add(this.tail);let v=Nn(4861724,.8),_=Ie(.62,.22,.62,v);_.position.set(0,1.76,-.05),this.body.add(_);let M=Ie(.76,.34,.44,v);M.position.set(0,1.6,-.04),this.body.add(M);let L=Ie(.86,.1,.78,Nn(9056036,.95));L.position.set(0,1.68,-.03),this.body.add(L);for(let W of[-1,1]){let y=Ie(.05,.36,.05,Nn(2760728));y.position.set(W*.46,1.46,.02),this.body.add(y)}let I=Ie(.3,.3,.22,Nn(7033398));I.position.set(.45,1.5,-.62),this.body.add(I);let R=new st(new jt(.13,.13,.9,7),Nn(10127980));R.rotation.z=Math.PI/2,R.position.set(0,1.86,-.42),R.castShadow=!0,this.body.add(R);let D=Ie(.02,.02,.7,Nn(2759956));D.position.set(.12,.62,.42),D.rotation.x=.5,this.head.add(D),this.seat=new S(0,1.86,-.05),this.phase=Math.random()*10,this.alive=!0,this.deadT=0}get position(){return this.root.position}update(t,{speed:e=0,turn:n=0,ridden:i=!1,dead:r=!1}={}){if(r){this.deadT=Math.min(1,this.deadT+t*1.6);let c=1-Math.pow(1-this.deadT,3);this.body.rotation.z=c*1.35,this.body.position.y=-c*.55;for(let h of this.legs)h.hip.rotation.z=c*.9*h.side,h.knee.rotation.x=.2;this.neck.rotation.x=c*.5;return}let o=Math.min(1,Math.abs(e)/9);this.phase+=t*(1.2+Math.abs(e)*.75);let a=this.phase;for(let c of this.legs){let h=c.front?0:Math.PI*.55,l=Math.sin(a+h+(c.side>0?0:.35)),u=Math.max(0,Math.sin(a+h+(c.side>0?0:.35)+Math.PI*.5));c.hip.rotation.x=l*(.25+o*1.05),c.knee.rotation.x=u*(.3+o*1.1)}this.body.position.y=Math.abs(Math.sin(a*1))*.09*o,this.body.rotation.x=Math.sin(a)*.035*o,this.body.rotation.z=n*.12,this.neck.rotation.x=-Math.sin(a*2)*.08*o+(i?.1:0),this.head.rotation.x=Math.sin(a*2+1)*.06*o,this.tail.rotation.x=.25+Math.sin(a*.9)*.12+o*.85,this.tail.rotation.z=Math.sin(a*1.7)*.12,this.maneShift=1,this.idleHead===void 0&&(this.idleHead=0),!i&&Math.abs(e)<.2&&(this.idleHead+=t,this.head.rotation.x+=Math.sin(this.idleHead*1.3)*.05,this.neck.rotation.x+=Math.sin(this.idleHead*.8)*.03)}}});function cv(s,t,e){if(e.boxes)for(let n of e.boxes){if(s.y>n.maxY)continue;let i=Math.max(n.minX,Math.min(s.x,n.maxX)),r=Math.max(n.minZ,Math.min(s.z,n.maxZ)),o=s.x-i,a=s.z-r,c=o*o+a*a;if(c<t*t)if(c>1e-6){let h=Math.sqrt(c);s.x=i+o/h*t,s.z=r+a/h*t}else{let h=s.x-n.minX,l=n.maxX-s.x,u=s.z-n.minZ,d=n.maxZ-s.z,f=Math.min(h,l,u,d);f===h?s.x=n.minX-t:f===l?s.x=n.maxX+t:f===u?s.z=n.minZ-t:s.z=n.maxZ+t}}if(e.colliders)for(let n of e.colliders){if(s.y>(n.h||2)+.4)continue;let i=s.x-n.x,r=s.z-n.z,o=n.r+t,a=i*i+r*r;if(a<o*o&&a>1e-6){let c=Math.sqrt(a);s.x=n.x+i/c*o,s.z=n.z+r/c*o}}return s}function ze(s,t,e,n,i){s.x+=t,s.z+=e,cv(s,n,i);let r=424;return s.x=Math.max(-r,Math.min(r,s.x)),s.z=Math.max(-r,Math.min(r,s.z)),s}function lv(s,t,e,n,i,r,o){let a=0,c=1,h=[n-s,i-t,r-e],l=[s,t,e],u=[o.minX,o.minY??0,o.minZ],d=[o.maxX,o.maxY??10,o.maxZ];for(let f=0;f<3;f++)if(Math.abs(h[f])<1e-8){if(l[f]<u[f]||l[f]>d[f])return null}else{let m=(u[f]-l[f])/h[f],x=(d[f]-l[f])/h[f];if(m>x){let p=m;m=x,x=p}if(a=Math.max(a,m),c=Math.min(c,x),a>c)return null}return a}function ga(s,t,e,n,i,r,o){let a=null;if(o.boxes)for(let c of o.boxes){if(!c.building)continue;let h=lv(s,t,e,n,i,r,c);h!==null&&(a===null||h<a)&&(a=h)}return a}function ks(s,t,e,n,i,r,o){return ga(s,t,e,n,i,r,o)===null}var Gs=Jt(()=>{Ae()});function af(s){return Vs.find(t=>t.id===s)||Vs[0]}var Vs,Sh=Jt(()=>{Vs=[{id:"drifter",name:"DRIFTER",price:0,coat:5913380,shirt:12166531,hat:2365970,pants:3814701,bandana:9186338,desc:"Trail-worn brown coat, dust-coloured shirt. What you rode in on."},{id:"cattleman",name:"CATTLEMAN",price:45,coat:7162412,shirt:14207400,hat:3877917,pants:4866100,bandana:3103306,desc:"Good felt hat and a clean shirt. Looks like money, rides like work."},{id:"townsman",name:"TOWNSMAN",price:70,coat:3095114,shirt:14998988,hat:1974824,pants:2895928,bandana:6958906,desc:"A dark city coat for poker tables and bank business."},{id:"blackhat",name:"BLACKHAT",price:95,coat:1972759,shirt:4864560,hat:920586,pants:1841688,bandana:8003356,desc:"All black and no questions. Folks cross the street."},{id:"hunter",name:"HUNTER",price:80,coat:4872762,shirt:9076832,hat:2764832,pants:3815978,bandana:7035434,desc:"Green canvas and a wide brim. Made for the woods, not the saloon."},{id:"duster",name:"DUSTER",price:110,coat:9075294,shirt:5917240,hat:4864552,pants:4866610,bandana:11040314,desc:"Long trail duster with a tan bandana. Weather-proof and mean."}]});var Th,EM,xa,Ah=Jt(()=>{Me();Hs();of();Ae();Gs();Je();Sh();Th={revolver:{key:"revolver",name:"CATTLEMAN REVOLVER",short:"REVOLVER",mag:6,damage:46,rate:.42,reload:1.55,spreadHip:.03,spreadAim:.0065,range:130,reserve:48,sound:"revolver",recoil:.05,pellets:1},rifle:{key:"rifle",name:"WINCHESTER REPEATER",short:"REPEATER",mag:8,damage:62,rate:.78,reload:2.3,spreadHip:.018,spreadAim:.0028,range:240,reserve:40,sound:"rifle",recoil:.075,pellets:1},shotgun:{key:"shotgun",name:"COACH SCATTERGUN",short:"SCATTERGUN",mag:2,damage:17,rate:.95,reload:2.6,spreadHip:.075,spreadAim:.045,range:42,reserve:20,sound:"rifle",recoil:.11,pellets:8}},EM=new S(0,1,0),xa=class{constructor(t,e,n,i,r){this.world=t,this.camera=e,this.input=n,this.audio=i,this.particles=r,this.char=new wn({coat:5913380,shirt:12166531,hat:2365970,pants:3814701,bandana:9186338,badge:!1,coatTail:!0}),t.scene.add(this.char.root),this.pos=new S(26,ut(26,196),196),this.vel=new S,this.vy=0,this.grounded=!0,this.yaw=Math.PI,this.camYaw=0,this.camPitch=-.12,this.speed=0,this.crouch=0,this.mounted=!1,this.aiming=!1,this.sprinting=!1,this.dead=!1,this.deadT=0,this.health=100,this.maxHealth=100,this.stamina=100,this.deadEye=100,this.deadEyeOn=!1,this.money=30,this.hurtTimer=0,this.shake=0,this.freeLookT=0,this.footTimer=0,this.horseTimer=0,this.lastDamage=-99,this.weapon="revolver",this.owned=new Set(["revolver","rifle"]),this.ammo={revolver:{mag:6,reserve:48},rifle:{mag:8,reserve:40},shotgun:{mag:2,reserve:0}},this.fireCd=0,this.reloadT=0,this.recoilKick=0,this.hitMarker=0,this.kills=0,this.outfit="drifter",this.ownedOutfits=new Set(["drifter"]),this.inside=null;let o=rf();this.horse=new ma(o),this.horse.root.position.set(30,ut(30,191),191),this.horse.root.rotation.y=Math.PI*.8,t.scene.add(this.horse.root),this.horseCalled=!1,this.mountOnArrival=!1,this.horseWhistleCd=0,this.applyPosition(),this.updateCamera(0,!0)}get alive(){return!this.dead}get weaponDef(){return Th[this.weapon]}applyOutfit(t){let e=af(t);return this.outfit=e.id,this.char.applyOutfit(e),e}buyOutfit(t){let e=Vs.find(n=>n.id===t);if(!e)return!1;if(!this.ownedOutfits.has(t)){if(this.money<e.price)return!1;this.money-=e.price,this.ownedOutfits.add(t)}return this.applyOutfit(t),!0}applyPosition(){this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw}eyes(t=new S){return t.set(this.pos.x,this.pos.y+(this.mounted?2.55:1.62-this.crouch*.35),this.pos.z)}forward(t=new S){let e=Math.cos(this.camPitch);return t.set(-Math.sin(this.camYaw)*e,Math.sin(this.camPitch),-Math.cos(this.camYaw)*e)}right(t=new S){return t.set(Math.cos(this.camYaw),0,-Math.sin(this.camYaw))}update(t,e){if(this.game=e,this.dead){this.deadT+=t,this.char.update(t,{dead:!0}),this.char.root.position.copy(this.pos),this.camPitch=dn(this.camPitch,-.35,t*2),this.updateCamera(t);return}let n=this.input;if(n.locked||n.mouse.buttons.has(2)||n.lookTouch){let r=n.mouse.dx,o=n.mouse.dy;if(r||o){let a=n.sensitivity*(this.aiming?.62:1);this.camYaw-=r*a,this.camPitch-=o*a,this.camPitch=Te(this.camPitch,-1.05,.75),this.freeLookT=1.4}}if(this.freeLookT=Math.max(0,this.freeLookT-t),this.aiming=n.down("aim")&&!this.sprinting,this.crouch=fn(this.crouch,n.down("crouch")&&!this.mounted?1:0,10,t),n.hit("weapon1")&&this.switchWeapon("revolver"),n.hit("weapon2")&&this.switchWeapon("rifle"),n.hit("weapon3")&&this.owned.has("shotgun")&&this.switchWeapon("shotgun"),n.mouse.wheel!==0){let r=[...this.owned],o=r.indexOf(this.weapon)-n.mouse.wheel;o=(o%r.length+r.length)%r.length,this.switchWeapon(r[o])}n.down("deadEye")&&this.deadEye>2&&this.aiming?(this.deadEyeOn||this.audio.deadEye(!0),this.deadEyeOn=!0,this.deadEye=Math.max(0,this.deadEye-t*22)):(this.deadEyeOn=!1,this.deadEye=Math.min(100,this.deadEye+t*2.2)),this.mounted?this.updateMounted(t):this.updateOnFoot(t),this.fireCd=Math.max(0,this.fireCd-t),this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0&&this.finishReload()),n.hit("reload")&&this.startReload(),this.hurtTimer=Math.max(0,this.hurtTimer-t),this.hurtTimer<=0&&this.health>0&&(this.health=Math.min(this.maxHealth,this.health+t*3.2)),this.shake=Math.max(0,this.shake-t*3.5),this.hitMarker=Math.max(0,this.hitMarker-t),this.recoilKick=fn(this.recoilKick,0,12,t),this.updateHorse(t,e);let i=this.speed>.2;this.char.root.rotation.y=this.yaw,this.char.update(t,{speed:this.mounted?0:this.speed,aiming:this.aiming&&!this.mounted,aimPitch:this.aiming?-this.camPitch:0,mounted:this.mounted,dead:!1}),this.char.recoil=this.recoilKick,this.updateCamera(t)}updateOnFoot(t){let e=this.input,n=new S,i=this.forward(new S);i.y=0,i.lengthSq()<.001&&i.set(0,0,-1),i.normalize();let r=this.right(new S),o=Te((e.down("forward")?1:0)-(e.down("back")?1:0)+e.move.y,-1,1),a=Te((e.down("right")?1:0)-(e.down("left")?1:0)+e.move.x,-1,1);n.addScaledVector(i,o),n.addScaledVector(r,a);let c=Math.min(1,n.length()),h=c>.02;h&&n.normalize();let l=this.stamina>3&&h&&!this.aiming&&this.crouch<.5;this.sprinting=e.down("sprint")&&l;let u=this.aiming?2.1:this.sprinting?7.2:4.1;this.crouch>.5&&(u=1.7),this.speed=fn(this.speed,h?u*c:0,9,t),this.sprinting?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(this.aiming?6:13)),h&&this.speed>.05&&ze(this.pos,n.x*this.speed*t,n.z*this.speed*t,.4,this.world),e.hit("jump")&&this.grounded&&!this.aiming&&(this.vy=6.6,this.grounded=!1),this.vy-=24*t,this.pos.y+=this.vy*t;let d=ut(this.pos.x,this.pos.z);if(this.pos.y<=d&&(this.pos.y=d,this.vy=0,this.grounded=!0),this.aiming){let f=Math.atan2(-Math.sin(this.camYaw),-Math.cos(this.camYaw));this.yaw=le(this.yaw,f,16,t)}else if(h){let f=Math.atan2(n.x,n.z);this.yaw=le(this.yaw,f,11,t)}this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw,this.speed>.4&&this.grounded&&(this.footTimer-=this.speed*t,this.footTimer<=0&&(this.footTimer=1.55,this.audio.step(),this.speed>5&&this.particles.dust(new S(this.pos.x,this.pos.y,this.pos.z),2,{size:.2,life:.5})))}updateMounted(t){let e=this.input,n=this.horse,i=Te((e.down("forward")?1:0)-(e.down("back")?1:0)+e.move.y,-1,1);this.sprinting=e.down("sprint")&&this.stamina>3&&i>.5;let r=this.sprinting?14.5:6.2,a=(i>0?i:i*.55)*r;this.horseSpeed=fn(this.horseSpeed||0,a,this.sprinting?3.2:4.5,t),this.horseSpeed<.05&&(this.horseSpeed=0),this.sprinting?this.stamina=Math.max(0,this.stamina-t*11):this.stamina=Math.min(100,this.stamina+t*9);let c=Te((e.down("left")?1:0)-(e.down("right")?1:0)-e.move.x,-1,1),h=1.9-Math.min(1.1,Math.abs(this.horseSpeed)*.07);this.aiming?n.root.rotation.y+=c*h*t*.35:n.root.rotation.y+=c*h*t*(this.horseSpeed>.4?1:.55);let l=n.root.rotation.y,u=Math.sin(l),d=Math.cos(l);if(Math.abs(this.horseSpeed)>.02&&ze(n.root.position,u*this.horseSpeed*t,d*this.horseSpeed*t,1.05,this.world),n.root.position.y=ut(n.root.position.x,n.root.position.z),!this.aiming&&this.freeLookT<=0&&Math.abs(this.horseSpeed)>.5){let p=l+Math.PI;this.camYaw=le(this.camYaw,p,Math.min(4.5,1.2+Math.abs(this.horseSpeed)*.22),t)}this.camPitch=Te(this.camPitch,-.8,.55);let f=n.seat,m=n.root.position.x+Math.sin(l)*f.z,x=n.root.position.z+Math.cos(l)*f.z;this.pos.set(m,n.root.position.y,x),this.char.root.position.set(m,n.root.position.y+f.y-this.char.hipY+.02,x),this.char.root.rotation.y=l,this.yaw=l,Math.abs(this.horseSpeed)>.5&&(this.footTimer-=Math.abs(this.horseSpeed)*t,this.footTimer<=0&&(this.footTimer=1.35,this.audio.hoof(Math.min(.2,.07+Math.abs(this.horseSpeed)*.008)),this.particles.dust(n.root.position,2,{size:.26,life:.6,spread:.9}))),this.horse.update(t,{speed:this.horseSpeed,turn:c,ridden:!0})}updateHorse(t,e){let n=this.horse;if(this.mounted)return;let i=n.root.position,r=new S;if(this.horseCalled){let o=this.pos.x-i.x,a=this.pos.z-i.z,c=Math.hypot(o,a);if(c<3.2)this.horseCalled=!1,this.horseSpeed=0,n.update(t,{speed:0}),this.mountOnArrival&&(this.mountOnArrival=!1,this.mounted=!0,this.aiming=!1,this.audio.whinny(),e?.hud?.message("Mounted \u2014 SHIFT to gallop","mount"));else{let h=Math.min(11,3+c*.25),l=Math.atan2(o,a);n.root.rotation.y=le(n.root.rotation.y,l,5,t);let u=n.root.rotation.y;ze(i,Math.sin(u)*h*t,Math.cos(u)*h*t,1,this.world),i.y=ut(i.x,i.z),n.update(t,{speed:h}),Math.random()<t*2.5&&this.particles.dust(i,1,{size:.2,life:.5})}}else n.update(t,{speed:0}),i.y=ut(i.x,i.z)}toggleHorse(t){if(this.mounted){this.mounted=!1;let n=this.horse.root.rotation.y,i=new S(Math.cos(n),0,-Math.sin(n));this.pos.set(this.horse.root.position.x+i.x*1.4,0,this.horse.root.position.z+i.z*1.4),this.pos.y=ut(this.pos.x,this.pos.z),this.horseSpeed=0,this.mountOnArrival=!1,this.yaw=n,this.char.root.position.copy(this.pos),this.audio.hoof(.1),t.hud.message("Dismounted","dismount");return}Math.hypot(this.pos.x-this.horse.root.position.x,this.pos.z-this.horse.root.position.z)<4.2?(this.mounted=!0,this.horseCalled=!1,this.mountOnArrival=!1,this.horseSpeed=0,this.audio.whinny(),t.hud.message("Mounted \u2014 SHIFT to gallop","mount")):(this.horseCalled=!0,this.mountOnArrival=!0,this.audio.whinny(),t.hud.message("You whistle \u2014 your horse is coming. Hold on.","whistle"))}switchWeapon(t){!t||!this.owned.has(t)||this.weapon===t||(this.weapon=t,this.char.setWeapon(t),this.reloadT=0,this.fireCd=.25,this.audio.ui())}startReload(){let t=this.ammo[this.weapon],e=this.weaponDef;this.reloadT>0||t.mag>=e.mag||t.reserve<=0||(this.reloadT=e.reload,this.audio.reload())}finishReload(){let t=this.ammo[this.weapon],n=this.weaponDef.mag-t.mag,i=Math.min(n,t.reserve);t.mag+=i,t.reserve-=i,this.reloadT=0}addAmmo(t,e){t==="shotgun"&&!this.owned.has("shotgun")&&this.owned.add("shotgun"),this.ammo[t].reserve+=e}tryFire(){if(this.fireCd>0||this.reloadT>0||this.dead)return;let t=this.weaponDef,e=this.ammo[this.weapon];if(e.mag<=0){this.audio.dryFire(),this.fireCd=.3,e.reserve>0&&this.startReload();return}e.mag--,this.fireCd=t.rate,this.audio.gunshot(t.sound),this.shake=Math.max(this.shake,t.recoil*5),this.camPitch+=t.recoil*(.5+Math.random()*.5),this.recoilKick=1,this.hurtTimer=Math.max(this.hurtTimer,0);let n=this.char.muzzleWorld(new S);this.particles.flash(n),this.particles.dust(n,2,{size:.16,life:.22,color:14272416});let i=this.camera.position.clone(),a=this.eyes(new S).addScaledVector(this.forward(new S),t.range).sub(i).normalize(),c=this.aiming?1:0,h=dn(t.spreadHip,t.spreadAim,c);this.deadEyeOn&&(h*=.35),this.mounted&&(h*=1.35),this.speed>4&&(h*=1.4);let l=!1,u=!1;for(let d=0;d<t.pellets;d++){let f=a.clone();h>0&&(f.x+=(Math.random()-.5)*h*2,f.y+=(Math.random()-.5)*h*2,f.z+=(Math.random()-.5)*h*2,f.normalize());let m=this.traceShot(i,f,t);this.particles.tracer(n,m.point,this.weapon==="shotgun"?16763274:16769712),m.enemy?(l=!0,u=u||m.head,m.enemy.damage(m.damage,m.head,f,this),this.particles.blood(m.point,f,m.head?12:6)):m.world?(this.particles.dust(m.point,4,{size:.22,life:.6}),this.particles.sparks(m.point,3)):m.ground&&this.particles.dust(m.point,5,{size:.3,life:.8})}l&&(this.hitMarker=.28,u?this.audio.headshot():this.audio.hit())}traceShot(t,e,n){let i=n.range,r=ga(t.x,t.y,t.z,t.x+e.x*i,t.y+e.y*i,t.z+e.z*i,this.world),o=i;r!==null&&(o=Math.max(2,r*i-.05));let a=null,c=this.game?.enemies||[],h=this.game?.extraTargets||[];for(let m of c.concat(h)){if(!m.alive)continue;let x=m.rayTest(t,e,o);x&&(!a||x.t<a.t)&&(a={t:x.t,enemy:m,head:x.head})}let l=o,u=1.2;for(let m=0;m<o;m+=u){let x=t.x+e.x*m,p=t.y+e.y*m,g=t.z+e.z*m;if(p<=ut(x,g)){l=m;break}}if(a&&a.t<=l){let m=t.clone().addScaledVector(e,a.t);return{enemy:a.enemy,head:a.head,point:m,damage:n.damage,world:!1,ground:!1}}let d=Math.min(l,o);return{point:t.clone().addScaledVector(e,d),world:r!==null&&d>=o-.1,ground:l<o}}hurt(t,e){if(!this.dead){if(this.health-=t,this.hurtTimer=7,this.shake=Math.min(1.2,this.shake+.5),this.audio.hurt(),e){let n=this.pos.x-e.x,i=this.pos.z-e.z,r=Math.hypot(n,i)||1;this.pos.x+=n/r*.12,this.pos.z+=i/r*.12}this.health<=0&&(this.health=0,this.dead=!0,this.deadT=0,this.audio.sting("bad"),this.mounted&&(this.mounted=!1,this.horseSpeed=0))}}heal(t){this.health=Math.min(this.maxHealth,this.health+t)}addMoney(t){this.money+=t}updateCamera(t,e=!1){let n=this.camera,i=this.aiming&&!this.dead,r=this.mounted,o=r?i?3:5.8:i?1.9:4.3+this.crouch*.25,a=i?.62:.32,c=this.pos.y+(r?3:1.62-this.crouch*.35)+(i?.06:.12),h=new S(this.pos.x,c,this.pos.z),l=new S(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)),u=new S(Math.cos(this.camYaw),0,-Math.sin(this.camYaw)),d=Math.sin(this.camPitch)*o*.75,f=h.clone().addScaledVector(l,-o).addScaledVector(u,a).add(new S(0,.34+d,0)),m=ga(h.x,h.y,h.z,f.x,f.y,f.z,this.world);if(m!==null&&m<1){let v=Math.max(.15,m-.06);f=h.clone().lerp(f,v)}let x=ut(f.x,f.z)+.45;f.y<x&&(f.y=x),e?n.position.copy(f):n.position.lerp(f,1-Math.exp(-t*(i?20:11)));let p=h.clone().addScaledVector(this.forward(new S),12);if(this.shake>.001){let v=this.shake*.12;n.position.x+=(Math.random()-.5)*v,n.position.y+=(Math.random()-.5)*v,p.x+=(Math.random()-.5)*v*.6,p.y+=(Math.random()-.5)*v*.6}n.lookAt(p);let g=i?this.deadEyeOn?40:48:r&&this.sprinting?78:68;n.fov=dn(n.fov,g,1-Math.exp(-t*8)),n.updateProjectionMatrix()}}});var cf,ya,lf=Jt(()=>{cf={forward:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],sprint:["ShiftLeft","ShiftRight"],crouch:["ControlLeft","ControlRight","KeyC"],jump:["Space"],aim:["Mouse2"],fire:["Mouse0"],reload:["KeyR"],interact:["KeyE"],deadEye:["KeyQ"],horse:["KeyH"],weapon1:["Digit1"],weapon2:["Digit2"],weapon3:["Digit3"],map:["KeyM"],pause:["Escape"],help:["KeyF1"],inventory:["KeyI"],gang:["KeyG"],wardrobe:["KeyO"],job:["KeyJ"]},ya=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.released=new Set,this.mouse={dx:0,dy:0,buttons:new Set,clicked:!1,wheel:0},this.locked=!1,this.enabled=!0,this.onLockChange=null,this.sensitivity=.0022,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.lookId=null,this.lookTouch=!1,this.lastLook={x:0,y:0},this.move={x:0,y:0},window.addEventListener("keydown",e=>{if(e.repeat)return;let n=e.target?.tagName;n==="INPUT"||n==="TEXTAREA"||(["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),this.pressed.add(e.code),e.code==="Escape"&&this.locked&&document.exitPointerLock())}),window.addEventListener("keyup",e=>{let n=e.target?.tagName;n==="INPUT"||n==="TEXTAREA"||(this.keys.delete(e.code),this.released.add(e.code))}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouse.buttons.clear(),this.move.x=0,this.move.y=0}),t.addEventListener("mousedown",e=>{this.isTouch||(this.mouse.buttons.add(e.button),e.button===0&&(this.mouse.clicked=!0),e.button===2&&e.preventDefault(),!this.locked&&this.enabled&&this.lock())}),window.addEventListener("mouseup",e=>this.mouse.buttons.delete(e.button)),window.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{!this.locked&&!this.mouse.buttons.has(2)||(this.mouse.dx+=e.movementX||0,this.mouse.dy+=e.movementY||0)}),window.addEventListener("wheel",e=>{this.mouse.wheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.onLockChange&&this.onLockChange(this.locked)}),this.isTouch&&this.setupTouch()}setupTouch(){this.canvas.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&(this.lookId=l.pointerId,this.lookTouch=!0,this.lastLook.x=l.clientX,this.lastLook.y=l.clientY)}),window.addEventListener("pointermove",l=>{l.pointerId===this.lookId&&(this.mouse.dx+=(l.clientX-this.lastLook.x)*2.2,this.mouse.dy+=(l.clientY-this.lastLook.y)*2.2,this.lastLook.x=l.clientX,this.lastLook.y=l.clientY)},{passive:!0});let t=l=>{l.pointerId===this.lookId&&(this.lookId=null,this.lookTouch=!1)};window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t);let e=document.createElement("div");e.className="touch-controls",e.innerHTML=`
      <div class="touch-stick" aria-label="Movement joystick">
        <div class="touch-stick-knob"></div>
      </div>
      <div class="touch-actions">
        <button class="round" data-hold="Mouse2" aria-label="Aim">AIM</button>
        <button class="fire" data-hold="Mouse0" aria-label="Fire">FIRE</button>
        <div class="touch-mini">
          <button data-tap="KeyE" aria-label="Interact">E</button>
          <button data-tap="KeyM" aria-label="Map">MAP</button>
          <button data-tap="KeyH" aria-label="Horse">HORSE</button>
          <button data-tap="KeyJ" aria-label="Jobs">JOB</button>
          <button data-tap="KeyQ" aria-label="Dead eye">Q</button>
        </div>
      </div>`,document.body.appendChild(e);let n=e.querySelector(".touch-stick"),i=e.querySelector(".touch-stick-knob"),r=null,o=l=>{if(l.pointerId!==r)return;l.preventDefault();let u=n.getBoundingClientRect(),d=u.width*.32,f=l.clientX-(u.left+u.width/2),m=l.clientY-(u.top+u.height/2),x=Math.hypot(f,m);x>d&&(f*=d/x,m*=d/x),i.style.transform=`translate(${f}px, ${m}px)`,this.move.x=Math.abs(f)<d*.12?0:Math.max(-1,Math.min(1,f/d)),this.move.y=Math.abs(m)<d*.12?0:Math.max(-1,Math.min(1,-m/d))},a=l=>{l&&l.pointerId!==r||(r=null,this.move.x=0,this.move.y=0,i.style.transform="translate(0px, 0px)",n.classList.remove("on"))};n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),r=l.pointerId;try{n.setPointerCapture?.(l.pointerId)}catch{}n.classList.add("on"),o(l)}),n.addEventListener("pointermove",o),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("lostpointercapture",a),n.addEventListener("contextmenu",l=>l.preventDefault());let c=(l,u)=>{u.preventDefault(),u.stopPropagation();try{l.setPointerCapture?.(u.pointerId)}catch{}l.classList.add("on");let d=l.dataset.hold||l.dataset.tap;d==="Mouse0"?(this.mouse.buttons.add(0),this.mouse.clicked=!0):d==="Mouse2"?this.mouse.buttons.add(2):d&&(this.keys.add(d),this.pressed.add(d))},h=(l,u)=>{u.preventDefault(),u.stopPropagation(),l.classList.remove("on");let d=l.dataset.hold||l.dataset.tap;d==="Mouse0"?this.mouse.buttons.delete(0):d==="Mouse2"?this.mouse.buttons.delete(2):d&&this.keys.delete(d)};for(let l of e.querySelectorAll("[data-hold]"))l.addEventListener("pointerdown",u=>c(l,u)),l.addEventListener("pointerup",u=>h(l,u)),l.addEventListener("pointercancel",u=>h(l,u)),l.addEventListener("contextmenu",u=>u.preventDefault());for(let l of e.querySelectorAll("[data-tap]"))l.addEventListener("pointerdown",u=>c(l,u)),l.addEventListener("pointerup",u=>h(l,u)),l.addEventListener("pointercancel",u=>h(l,u))}lock(){let t=this.canvas.requestPointerLock?.();t&&t.catch&&t.catch(()=>{})}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(t){let e=cf[t];if(!e)return!1;for(let n of e)if(n.startsWith("Mouse")){if(this.mouse.buttons.has(Number(n.slice(5))))return!0}else if(this.keys.has(n))return!0;return!1}hit(t){let e=cf[t];if(!e)return!1;for(let n of e)if(n.startsWith("Mouse")){if(n==="Mouse0"&&this.mouse.clicked)return!0}else if(this.pressed.has(n))return!0;return!1}held(t){return this.keys.has(t)}tapped(t){return this.pressed.has(t)}endFrame(){this.pressed.clear(),this.released.clear(),this.mouse.dx=0,this.mouse.dy=0,this.mouse.clicked=!1,this.mouse.wheel=0}}});function hv(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,30);i.addColorStop(0,s),i.addColorStop(.45,s.replace(/[\d.]+\)$/,"0.55)")),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,64,64);let r=new qe(e);return r.colorSpace=_e,r}var _a,hf=Jt(()=>{Me();_a=class{constructor(t){this.scene=t,this.tex=hv(),this.pool=[],this.live=[];for(let e=0;e<220;e++){let n=new Ui({map:this.tex,transparent:!0,depthWrite:!1,opacity:0}),i=new Ss(n);i.visible=!1,t.add(i),this.pool.push({sprite:i,life:0,maxLife:1,v:new S,grav:0,spin:0,start:1,fade:1})}this.tracers=[];for(let e=0;e<16;e++){let n=new Ce().setFromPoints([new S,new S]),i=new mr({color:16767392,transparent:!0,opacity:0,depthWrite:!1}),r=new Fo(n,i);r.frustumCulled=!1,t.add(r),this.tracers.push({line:r,life:0})}this.flashLight=new Is(16756823,0,18,2),t.add(this.flashLight),this.flashTimer=0,this.tracerIdx=0,this.tmpA=new S,this.tmpB=new S}get(t,e,n,i,r,o,a,c=-6,h=1.2){let l=this.pool.pop();return l?(l.life=l.maxLife=o,l.start=a,l.grav=c,l.sprite.position.copy(n),l.sprite.material.color.set(e),l.sprite.material.opacity=.85,l.sprite.visible=!0,l.sprite.scale.setScalar(a),l.v.set((Math.random()-.5)*i,Math.random()*h+r*.35,(Math.random()-.5)*i),l.v.y+=r*(.2+Math.random()*.4),this.live.push(l),l):null}dust(t,e=7,{color:n=13153420,spread:i=1.4,size:r=.35,life:o=1.1}={}){for(let a=0;a<e;a++){let c=new S(t.x+(Math.random()-.5)*.4,t.y+.06,t.z+(Math.random()-.5)*.4);this.get(e,n,c,i,.6,o*(.7+Math.random()*.6),r*(.7+Math.random()*.7))}}blood(t,e,n=8){for(let i=0;i<n;i++){let r=this.get(n,8262672,t,2.2,2.4,.65,.14,-9,1.6);r&&e&&(r.v.x+=e.x*2.4,r.v.z+=e.z*2.4)}}sparks(t,e=6){for(let n=0;n<e;n++){let i=this.get(e,16760944,t,3.5,3.5,.28,.1,-8,1.8);i&&(i.sprite.material.blending=Bn)}}tracer(t,e,n=16767392){let i=this.tracers[this.tracerIdx++%this.tracers.length],r=i.line.geometry.attributes.position;r.setXYZ(0,t.x,t.y,t.z),r.setXYZ(1,e.x,e.y,e.z),r.needsUpdate=!0,i.line.material.color.set(n),i.line.material.opacity=.85,i.life=.09,i.line.geometry.computeBoundingSphere()}flash(t){this.flashLight.position.copy(t),this.flashLight.intensity=14,this.flashTimer=.055}update(t){for(let e=this.live.length-1;e>=0;e--){let n=this.live[e];if(n.life-=t,n.life<=0){n.sprite.visible=!1,n.sprite.material.opacity=0,this.live.splice(e,1),this.pool.push(n);continue}n.v.y+=n.grav*t,n.v.multiplyScalar(1-t*1.4),n.sprite.position.addScaledVector(n.v,t);let i=n.life/n.maxLife;n.sprite.material.opacity=i*.85,n.sprite.scale.setScalar(n.start*(1.6-i*.7)),n.grav>-1&&(n.sprite.position.y+=t*.15)}for(let e of this.tracers)e.life>0?(e.life-=t,e.line.material.opacity=Math.max(0,e.life/.09)*.85):e.line.material.opacity>0&&(e.line.material.opacity=0);this.flashTimer>0&&(this.flashTimer-=t,this.flashLight.intensity*=Math.pow(5e-4,t),this.flashTimer<=0&&(this.flashLight.intensity=0))}}});var df,va,uf=Jt(()=>{df=[0,3,5,7,10,12,15,17,19,22],va=class{constructor(){this.ctx=null,this.ready=!1,this.musicTimer=2.5,this.musicOn=!0,this.intensity=0,this.muted=!1,this.windLevel=1}unlock(){if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.7,this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.ratio.value=4,this.master.connect(this.comp).connect(e.destination);let n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0),o=0;for(let d=0;d<n;d++){let f=Math.random()*2-1;o=(o+.02*f)/1.02,r[d]=o*3.5}this.noiseBuf=i;let a=e.createBufferSource();a.buffer=i,a.loop=!0;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=.6;let h=e.createGain();h.gain.value=.05,a.connect(c).connect(h).connect(this.master),a.start(),this.windGain=h,this.windFilter=c;let l=e.createOscillator();l.frequency.value=.07;let u=e.createGain();u.gain.value=.022,l.connect(u).connect(h.gain),l.start(),this.droneGain=e.createGain(),this.droneGain.gain.value=0,this.droneGain.connect(this.master);for(let[d,f]of[[55,0],[82.4,4],[110,-3]]){let m=e.createOscillator();m.type="triangle",m.frequency.value=d,m.detune.value=f;let x=e.createGain();x.gain.value=.3;let p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=300,m.connect(x).connect(p).connect(this.droneGain),m.start()}this.ready=!0}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.7)}noise(t,e,n,i,r,o=0,a=1){if(!this.ready)return;let c=this.ctx,h=c.currentTime+o,l=c.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=.8+Math.random()*.4;let u=c.createBiquadFilter();u.type=e,u.frequency.setValueAtTime(n,h),u.frequency.exponentialRampToValueAtTime(Math.max(40,i),h+t),u.Q.value=a;let d=c.createGain();d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(r,h+.006),d.gain.exponentialRampToValueAtTime(1e-4,h+t),l.connect(u).connect(d).connect(this.master),l.start(h,Math.random()*1.2),l.stop(h+t+.05)}tone(t,e,n=.2,i="sine",r=0,o=null){if(!this.ready)return;let a=this.ctx,c=a.currentTime+r,h=a.createOscillator();h.type=i,h.frequency.setValueAtTime(t,c),o&&h.frequency.exponentialRampToValueAtTime(o,c+e);let l=a.createGain();l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(n,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(l).connect(this.master),h.start(c),h.stop(c+e+.05)}gunshot(t="revolver"){this.ready&&(t==="rifle"?(this.noise(.34,"lowpass",4200,180,.95,0,.7),this.tone(150,.18,.32,"triangle",0,52),this.noise(.6,"highpass",1400,300,.12,.02,.5)):(this.noise(.24,"bandpass",2600,260,.9,0,.8),this.tone(210,.12,.3,"triangle",0,70),this.noise(.42,"highpass",1800,400,.09,.015,.5)))}dryFire(){this.tone(1800,.03,.12,"square")}reload(){this.tone(900,.035,.1,"square"),this.tone(600,.04,.09,"square",.16),this.noise(.06,"highpass",3e3,1600,.14,.34),this.tone(1200,.03,.08,"square",.36)}hit(){this.tone(120,.09,.22,"triangle",0,60),this.noise(.08,"lowpass",900,200,.2)}headshot(){this.tone(2200,.1,.12,"sine"),this.noise(.2,"bandpass",900,300,.25,0,2)}hurt(){this.tone(90,.24,.28,"sawtooth",0,45),this.noise(.16,"lowpass",600,120,.3)}hoof(t=.14){this.tone(72,.07,t,"sine",0,46),this.noise(.06,"lowpass",700,200,t*.6)}step(){this.noise(.09,"lowpass",500,160,.06)}whinny(){if(!this.ready)return;let t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(420,e),n.frequency.linearRampToValueAtTime(680,e+.08),n.frequency.linearRampToValueAtTime(380,e+.4),n.frequency.linearRampToValueAtTime(500,e+.62);let i=t.createOscillator();i.frequency.value=18;let r=t.createGain();r.gain.value=40,i.connect(r).connect(n.frequency);let o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=1100,o.Q.value=2;let a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.16,e+.05),a.gain.exponentialRampToValueAtTime(1e-4,e+.7),n.connect(o).connect(a).connect(this.master),n.start(e),i.start(e),n.stop(e+.75),i.stop(e+.75)}ui(){this.tone(660,.06,.08,"triangle")}coin(){this.tone(880,.07,.1,"triangle"),this.tone(1320,.12,.09,"triangle",.07)}sting(t="good"){this.ready&&(t==="bad"?(this.tone(110,.9,.22,"sawtooth",0,62),this.tone(116,.9,.16,"sawtooth")):t==="mission"?[220,330,440].forEach((e,n)=>this.tone(e,1.4,.1,"triangle",n*.12)):[440,554,659,880].forEach((e,n)=>this.tone(e,.5,.1,"triangle",n*.09)))}deadEye(t){t&&this.tone(55,.6,.14,"sine",0,42)}update(t,{wind:e=1,intensity:n=0,night:i=0}={}){if(!this.ready)return;this.intensity+=(n-this.intensity)*Math.min(1,t*.7);let r=.035+this.intensity*.03+i*.01;if(this.windGain.gain.value+=(r*e-this.windGain.gain.value)*Math.min(1,t),this.droneGain.gain.value+=(.05+this.intensity*.1-this.droneGain.gain.value)*Math.min(1,t*.5),!!this.musicOn&&(this.musicTimer-=t,this.musicTimer<=0)){this.musicTimer=3.2+Math.random()*5-this.intensity*1.4;let o=Math.random()<.35?110:220,a=df[Math.floor(Math.random()*df.length)],c=o*Math.pow(2,a/12);this.pluck(c,.055+this.intensity*.03),Math.random()<.4&&this.pluck(c*1.5,.03)}}pluck(t,e){if(!this.ready)return;let n=this.ctx,i=n.currentTime,r=n.createOscillator();r.type="triangle",r.frequency.value=t;let o=n.createOscillator();o.type="sine",o.frequency.value=t*2.01;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(2400,i),a.frequency.exponentialRampToValueAtTime(400,i+.9);let c=n.createGain();c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(e,i+.01),c.gain.exponentialRampToValueAtTime(1e-4,i+1.1),r.connect(a),o.connect(a),a.connect(c).connect(this.master),r.start(i),o.start(i),r.stop(i+1.2),o.stop(i+1.2)}}});var Ma,dv,zt,wa,ff=Jt(()=>{Je();Ah();Ma=2*Math.PI*18,dv=["N","NE","E","SE","S","SW","W","NW"],zt=s=>document.getElementById(s),wa=class{constructor(){this.el={hud:zt("hud"),menu:zt("menu"),pause:zt("pause"),death:zt("death"),ending:zt("ending"),loading:zt("loading"),questTitle:zt("quest-title"),questObj:zt("quest-obj"),compass:zt("compass-strip"),compassDist:zt("compass-dist"),money:zt("money-val"),weapon:zt("weapon-name"),mag:zt("ammo-mag"),res:zt("ammo-res"),pips:zt("ammo-pips"),crosshair:zt("crosshair"),hint:zt("hint"),hintText:zt("hint-text"),toasts:zt("toast-stack"),subtitle:zt("subtitle"),subSpeaker:zt("sub-speaker"),subLine:zt("sub-line"),subNext:document.querySelector(".sub-next"),chapter:zt("chapter-card"),chapterKicker:zt("chapter-kicker"),chapterTitle:zt("chapter-title"),deadEye:zt("dead-eye-overlay"),damage:zt("damage-flash"),fps:zt("fps"),deathSub:zt("death-sub"),endingText:zt("ending-text"),endingStats:zt("ending-stats"),lbTop:zt("letterbox-top"),lbBottom:zt("letterbox-bottom"),cores:{health:zt("core-health"),stamina:zt("core-stamina"),deadeye:zt("core-deadeye")}},this.rings={};for(let t of["health","stamina","deadeye"]){let e=this.el.cores[t]?.querySelector(".fill");e&&(e.style.strokeDasharray=`${Ma}`,this.rings[t]=e)}this.buildCompass(),this.subQueue=[],this.subT=0,this.chapterT=0,this.toastKeys=new Map,this.hintKey="",this.fpsAcc=0,this.fpsN=0,this.fpsT=0,this.deadEyeT=0,this.damageT=0,this.target=null,this.questTitleText="",this.questObjText=""}renderInventory(t){let e=t.inventory,n=t.player,i=zt("inv-grid"),r=zt("inv-money");if(!i||!e)return;r.textContent=`$${oa(n.money)}`,zt("inv-cap").textContent=`${e.usedSlots} / ${e.capacity} SLOTS`;let o=e.list();o.length?i.innerHTML=o.map(({id:c,count:h,def:l})=>{let u=l.price>0;return`<div class="inv-item">
          <div class="inv-top">
            <span class="inv-glyph">${l.glyph}</span>
            <span class="inv-name">${l.name}<span class="inv-kind">${l.kind}</span></span>
            <span class="inv-count">\xD7${h}</span>
          </div>
          <div class="inv-desc">${l.desc}</div>
          <div class="inv-actions">
            <button class="mini-btn" data-use="${c}" ${l.use?"":"disabled"}>USE</button>
            <button class="mini-btn sell" data-sell="${c}" ${u?"":"disabled"}>SELL $${l.price.toFixed(2)}</button>
          </div>
        </div>`}).join(""):i.innerHTML='<div class="inv-empty">Your satchel is empty. Loot the fallen.</div>';let a=Object.keys(n.ammo).map(c=>{let h=n.ammo[c],l=n.owned.has(c)?"":" (not owned)";return`<span>${Th[c].name.toUpperCase()}${l} <b>${h.mag} / ${h.reserve}</b></span>`}).join("");zt("inv-ammo").innerHTML=a}renderGang(t){let e=t.playerGang,n=zt("gang-body");if(!e||!n)return;let i=`#${e.color.toString(16).padStart(6,"0")}`;if(zt("gang-cash").textContent=`$${oa(t.player.money)}`,!e.founded){zt("gang-kicker").textContent="THE OLD WEST",zt("gang-title").textContent="FOUND A GANG",zt("gang-foot").textContent=`FOUNDING COST $${e.foundCost.toFixed(2)}`,n.innerHTML=`<div class="gang-found">
        <div class="gang-copy">
          <p>Ride with men who answer to your name. Found a gang, pick your colours, then recruit riders to stand beside you in a fight.</p>
          <p><b>Found a gang</b> costs <span class="price">$${e.foundCost.toFixed(2)}</span>. Recruits cost <span class="price">$${e.recruitCost.toFixed(2)}</span> a head and follow you, shooting at anyone who draws on you.</p>
          <p class="gang-note">You can keep up to ${e.maxMembers} riders. Recruits answer wherever you are.</p>
        </div>
        <div class="gang-form">
          <label for="gang-name-input">GANG NAME</label>
          <input id="gang-name-input" maxlength="18" value="THE DUST RIDERS" spellcheck="false" />
          <label>COLOURS</label>
          <div class="swatches">${e.swatches.map((a,c)=>`<button class="swatch${c===e.swatch?" sel":""}" data-color="${c}" style="background:#${a.toString(16).padStart(6,"0")}"></button>`).join("")}</div>
          <button class="btn primary" id="btn-found-gang">FOUND THE GANG</button>
        </div>
      </div>`;return}zt("gang-kicker").textContent=`${e.members.length} / ${e.maxMembers} RIDERS`,zt("gang-title").textContent=e.name,zt("gang-title").style.color=i,zt("gang-foot").textContent=`RECRUIT $${e.recruitCost.toFixed(2)} \xB7 MEMBERS ${e.members.length}/${e.maxMembers}`;let r=e.members.length?e.members.map(a=>`<div class="roster-row" style="--row-color:${i}">
          <span class="roster-name">${a.displayName}</span>
          <span class="roster-hp"><i style="width:${Math.max(0,Math.round(a.health/a.maxHealth*100))}%"></i></span>
          <span class="roster-status">${a.dead?"DOWN":"READY"}</span>
        </div>`).join(""):'<div class="inv-empty">No riders yet. Recruit a hand.</div>',o=t.gangs?t.gangs.list().map(a=>`<div class="rival">
        <span class="dot" style="background:#${a.color.toString(16).padStart(6,"0")}"></span>
        <span style="width:118px">${a.short}</span>
        <span class="bar"><i style="width:${Math.min(100,t.gangs.heatOf(a.id)*12.5)}%"></i></span>
        <span class="tag">${t.gangs.heatOf(a.id)>=4?"HUNTING YOU":`HEAT ${Math.round(t.gangs.heatOf(a.id))}`}</span>
      </div>`).join(""):"";n.innerHTML=`<div class="gang-roster">${r}</div>
      <div class="gang-actions">
        <button class="btn primary" id="btn-recruit">RECRUIT A RIDER \xB7 $${e.recruitCost.toFixed(2)}</button>
        <button class="btn" id="btn-dismiss-gang">DISBAND THE GANG</button>
      </div>
      <div class="gang-rivals"><div class="sheet-kicker" style="margin:6px 0 2px">RIVAL GANGS</div>${o}</div>`}setTerritory(t,e){let n=zt("territory");if(!n)return;if(!t){n.classList.add("hidden"),this.terrId=null,this.terrHeat="";return}this.terrId!==t.id&&(this.terrId=t.id,zt("terr-name").textContent=`${t.short} TERRITORY`,n.querySelector(".terr-dot").style.color=`#${t.color.toString(16).padStart(6,"0")}`);let i=e>=4?"\xB7 HUNTING YOU":e>.5?`\xB7 HEAT ${Math.round(e)}`:"";this.terrHeat!==i&&(this.terrHeat=i,zt("terr-heat").textContent=i),n.classList.remove("hidden")}buildCompass(){if(!this.el.compass)return;let t="";for(let e=0;e<3;e++)for(let n=0;n<360;n+=15){let i=(e*360+n)*2;if(n%45===0){let r=n%90===0?" card":"";t+=`<span class="cmp-lbl${r}" style="left:${i}px">${dv[n/45%8]}</span>`}else t+=`<span class="cmp-tick" style="left:${i}px"></span>`}this.el.compass.innerHTML=t,this.el.compass.style.width=`${3*360*2}px`}showScreen(t){for(let e of["menu","pause","death","ending","loading"])this.el[e]&&this.el[e].classList.toggle("hidden",e!==t);this.el.hud&&this.el.hud.classList.toggle("hidden",!!t)}hideLoading(){this.el.loading&&this.el.loading.classList.add("hidden")}setQuest(t,e,n=null){this.questTitleText=t||"",this.questObjText=e||"",this.el.questTitle&&this.el.questTitle.textContent!==t&&(this.el.questTitle.textContent=t,this.el.questTitle.classList.remove("pop"),this.el.questTitle.offsetWidth,this.el.questTitle.classList.add("pop")),this.el.questObj&&(this.el.questObj.textContent=e||""),this.target=n}message(t,e=t,n=""){let i=performance.now(),r=this.toastKeys.get(e)||0;if(i-r<2e3||(this.toastKeys.set(e,i),!this.el.toasts))return;let o=document.createElement("div");for(o.className=`toast ${n}`,o.textContent=t,this.el.toasts.appendChild(o),setTimeout(()=>{o.classList.add("out")},2600),setTimeout(()=>{o.remove()},3300);this.el.toasts.children.length>5;)this.el.toasts.firstChild.remove()}say(t,e,n=0){this.subQueue.push({speaker:t,line:e,seconds:n}),this.subQueue.length===1&&this.nextSub()}clearSubtitles(){this.subQueue.length=0,this.el.subtitle&&this.el.subtitle.classList.add("hidden")}nextSub(){let t=this.subQueue[0];if(!t){this.el.subtitle&&this.el.subtitle.classList.add("hidden");return}this.el.subtitle&&this.el.subtitle.classList.remove("hidden"),this.el.subSpeaker&&(this.el.subSpeaker.textContent=t.speaker),this.el.subLine&&(this.el.subLine.textContent=t.line),this.el.subNext&&(this.el.subNext.style.visibility=t.seconds?"hidden":"visible"),this.subT=t.seconds||0}advanceSubtitle(){return!this.subQueue.length||this.subT>0?!1:(this.subQueue.shift(),this.nextSub(),!0)}get subtitleActive(){return this.subQueue.length>0}chapter(t,e,n=4.5){this.el.chapter&&(this.el.chapterKicker.textContent=t,this.el.chapterTitle.textContent=e,this.el.chapter.classList.remove("hidden"),this.el.chapter.classList.remove("show"),this.el.chapter.offsetWidth,this.el.chapter.classList.add("show"),this.chapterT=n)}letterbox(t){this.el.lbTop?.classList.toggle("down",t),this.el.lbBottom?.classList.toggle("down",t)}flashDamage(){this.damageT=.55}showDeath(t){this.el.deathSub&&(this.el.deathSub.textContent=t||"The frontier takes another."),this.showScreen("death")}showEnding(t,e){this.el.endingText&&(this.el.endingText.textContent=t),this.el.endingStats&&(this.el.endingStats.innerHTML=e||""),this.showScreen("ending")}hint(t){if(!t){this.hintKey&&(this.el.hint?.classList.add("hidden"),this.hintKey="");return}this.hintKey!==t&&(this.hintKey=t,this.el.hintText&&(this.el.hintText.textContent=t),this.el.hint?.classList.remove("hidden"))}update(t,e){let n=e.player;if(!n)return;this.rings.health&&(this.rings.health.style.strokeDashoffset=`${Ma*(1-n.health/n.maxHealth)}`),this.rings.stamina&&(this.rings.stamina.style.strokeDashoffset=`${Ma*(1-n.stamina/100)}`),this.rings.deadeye&&(this.rings.deadeye.style.strokeDashoffset=`${Ma*(1-n.deadEye/100)}`),this.el.cores.deadeye?.classList.toggle("active",n.deadEyeOn),this.el.money&&(this.el.money.textContent=oa(n.money));let i=n.weaponDef,r=n.ammo[n.weapon];if(this.el.weapon&&(this.el.weapon.textContent=i.name),this.el.mag&&(this.el.mag.textContent=String(r.mag)),this.el.res&&(this.el.res.textContent=String(r.reserve)),this.el.mag&&this.el.mag.classList.toggle("low",r.mag<=Math.ceil(i.mag*.34)),this.el.pips){if(this.el.pips.childElementCount!==i.mag){this.el.pips.innerHTML="";for(let h=0;h<i.mag;h++){let l=document.createElement("i");this.el.pips.appendChild(l)}}let c=this.el.pips.children;for(let h=0;h<c.length;h++)c[h].classList.toggle("spent",h>=r.mag)}let o=n.aiming;this.el.crosshair?.classList.toggle("aim",o),this.el.crosshair?.classList.toggle("hit",n.hitMarker>0),this.el.crosshair?.classList.toggle("reload",n.reloadT>0),this.el.deadEye&&this.el.deadEye.classList.toggle("on",n.deadEyeOn),this.deadEyeT=n.deadEyeOn?this.deadEyeT+t:0,this.damageT>0?(this.damageT-=t,this.el.damage&&(this.el.damage.style.opacity=String(Te(this.damageT*1.6,0,.85)))):this.el.damage&&(this.el.damage.style.opacity="0"),this.chapterT>0&&(this.chapterT-=t,this.chapterT<=0&&this.el.chapter?.classList.add("hidden")),this.subQueue.length&&this.subT>0&&(this.subT-=t,this.subT<=0&&(this.subQueue.shift(),this.nextSub()));let a=(-n.camYaw*180/Math.PI%360+360)%360;if(this.el.compass){let h=a*2+720;this.el.compass.style.transform=`translateX(${120-h}px)`}if(this.el.compassDist)if(this.target){let c=this.target.x-n.pos.x,h=this.target.z-n.pos.z,l=Math.hypot(c,h);this.el.compassDist.textContent=l>6?`${Math.round(l)} yd`:"HERE"}else this.el.compassDist.textContent="";this.fpsAcc+=t,this.fpsN++,this.fpsAcc>.5&&(this.el.fps&&(this.el.fps.textContent=`${Math.round(this.fpsN/this.fpsAcc)} FPS`),this.fpsAcc=0,this.fpsN=0)}}});function Ch(s,t,e,n){let i=s.x-e.x,r=s.y-e.y,o=s.z-e.z,a=i*t.x+r*t.y+o*t.z,c=i*i+r*r+o*o-n*n,h=a*a-c;if(h<0)return null;let l=-a-Math.sqrt(h);return l>0?l:null}function uv(s){let t=s.length()||1;return s.x/=t,s.y/=t,s.z/=t,s}function Wi(s,t){return new Er(s,t)}var pf,Rh,Er,br=Jt(()=>{Me();Hs();Ae();Gs();Je();pf={bandit:{health:70,speed:3.2,damage:9,range:34,accuracy:.62,coats:[5913380,4141606,7029286,4602412],hats:[2365970,3089432,1840144],reward:25},lawman:{health:85,speed:3.4,damage:11,range:38,accuracy:.7,coats:[3095114,3752527],hats:[1710622],reward:40},boone:{health:320,speed:3.9,damage:16,range:44,accuracy:.78,coats:[1972759],hats:[920586],reward:500,boss:!0}},Rh=new S;Er=class{constructor(t,e={}){let{x:n=0,z:i=0,type:r="bandit",name:o="OUTLAW",patrol:a=null,facing:c=0,gangId:h=null,gangName:l="",reward:u=null,coat:d=null,hat:f=null,bandana:m=null}=e;this.world=t,this.type=r,this.def=pf[r]||pf.bandit,this.name=o,this.health=this.def.health,this.maxHealth=this.def.health,this.alive=!0,this.deadT=0,this.state="idle",this.alertT=0,this.fireCd=te(.6,2.2),this.strafe=Math.random()<.5?1:-1,this.strafeT=te(1,3),this.pos=new S(n,ut(n,i),i),this.yaw=c,this.speed=0,this.hurtT=0,this.lastSeen=new S(n,0,i),this.patrol=a,this.patrolIdx=0,this.waitT=te(.5,3),this.aimPitch=0,this.shootAnim=0,this.gangId=h,this.gangName=l,this.reward=u??this.def.reward,this.hunter=!1;let x=d??this.def.coats[Math.floor(Math.random()*this.def.coats.length)],p=f??this.def.hats[Math.floor(Math.random()*this.def.hats.length)],g=m??(r==="boone"?1710618:[9056036,4866616,7024418][Math.floor(Math.random()*3)]);this.char=new wn({coat:x,hat:p,shirt:9075298,pants:3814701,skin:[13212267,11105871,9067067][Math.floor(Math.random()*3)],bandana:g,badge:r==="lawman",scale:r==="boone"?1.06:1,weapon:h||r==="boone"?"rifle":"revolver"}),l&&(this.char.name=l),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw,t.scene.add(this.char.root),this.baseY=this.pos.y}get position(){return this.pos}rayTest(t,e,n){if(!this.alive)return null;let i=this.pos,r=i.y+1.66,o=i.y+1.24,a=i.y+.85,c=Ch(t,e,Rh.set(i.x,r,i.z),.23),h=Ch(t,e,Rh.set(i.x,o,i.z),.36),l=Ch(t,e,Rh.set(i.x,a,i.z),.32),u=null,d=!1;for(let[f,m]of[[c,!0],[h,!1],[l,!1]])f!==null&&f<=n&&(u===null||f<u)&&(u=f,d=m);return u===null?null:{t:u,head:d}}damage(t,e,n,i){this.alive&&(this.health-=e?t*2.6:t,this.hurtT=.35,this.state="combat",this.alertT=12,this.lastSeen.copy(i.pos),this.fireCd=Math.max(this.fireCd,.35),this.health<=0&&this.die(n))}die(t){this.alive=!1,this.state="dead",this.deadT=0,this.speed=0,this.char.deadT=0,t&&(this.pos.x+=t.x*.35,this.pos.z+=t.z*.35)}alert(t){this.alive&&this.state!=="combat"&&(this.state="alert",this.alertT=1,this.lastSeen.copy(t.pos))}update(t,e){let n=e.player;if(!this.alive){this.deadT+=t,this.char.update(t,{dead:!0}),this.char.root.position.copy(this.pos);return}this.hurtT=Math.max(0,this.hurtT-t);let i=this.pos,r=i.y+1.55,o=n.pos.x-i.x,a=n.pos.z-i.z,c=Math.hypot(o,a),h=c<this.def.range+14&&ks(i.x,r,i.z,n.pos.x,n.pos.y+1.5,n.pos.z,this.world)&&!n.dead;switch(h&&c<this.def.range&&this.lastSeen.copy(n.pos),this.state){case"idle":this.speed=fn(this.speed,0,8,t),h&&c<this.def.range?(this.state="alert",this.alertT=.7):this.patrol&&(this.state="patrol");break;case"patrol":{if(h&&c<this.def.range){this.state="alert",this.alertT=.65;break}if(!this.patrol){this.state="idle";break}let u=this.patrol[this.patrolIdx],d=u.x-i.x,f=u.z-i.z;if(Math.hypot(d,f)<2)this.waitT-=t,this.speed=fn(this.speed,0,6,t),this.waitT<=0&&(this.patrolIdx=(this.patrolIdx+1)%this.patrol.length,this.waitT=te(1.5,4.5));else{let x=Math.atan2(d,f);this.yaw=le(this.yaw,x,4,t),this.speed=fn(this.speed,1.6,4,t),ze(i,Math.sin(this.yaw)*this.speed*t,Math.cos(this.yaw)*this.speed*t,.45,this.world)}break}case"alert":{this.alertT-=t,this.speed=fn(this.speed,0,8,t);let u=Math.atan2(o,a);this.yaw=le(this.yaw,u,8,t),this.alertT<=0&&(this.state="combat",this.fireCd=te(.4,1));break}case"combat":{this.speed=fn(this.speed,0,10,t);let u=Math.atan2(o,a);if(this.yaw=le(this.yaw,u,7,t),c>2.5){this.strafeT-=t,this.strafeT<=0&&(this.strafe*=-1,this.strafeT=te(1.2,2.8));let d=c>16?1:c<7?-.7:0,f=Math.sin(this.yaw)*d+Math.cos(this.yaw)*this.strafe*.55,m=Math.cos(this.yaw)*d-Math.sin(this.yaw)*this.strafe*.55,x=Math.hypot(f,m)||1,p=this.def.speed*(this.def.boss?.7:.5)*t;ze(i,f/x*p,m/x*p,.45,this.world)}if(h)this.alertT=6,this.fireCd-=t,this.fireCd<=0&&c<this.def.range&&(this.shoot(e),this.fireCd=te(1.1,2.4)*(this.def.boss?.7:1));else if(this.alertT-=t,this.alertT<=0){let d=this.lastSeen.x-i.x,f=this.lastSeen.z-i.z;if(Math.hypot(d,f)>2){let x=Math.atan2(d,f);this.yaw=le(this.yaw,x,4,t),ze(i,Math.sin(this.yaw)*2.6*t,Math.cos(this.yaw)*2.6*t,.45,this.world),this.speed=2.6}else this.alertT<-6&&(this.state=this.patrol?"patrol":"idle")}n.dead&&(this.state="idle");break}}i.y=ut(i.x,i.z),this.char.root.position.copy(i),this.char.root.rotation.y=this.yaw;let l=this.state==="combat"||this.state==="alert";this.aimPitch=l?Te(-Math.atan2(n.pos.y+1.3-(i.y+1.55),Math.max(1,c)),-.6,.5):0,this.char.update(t,{speed:this.speed,aiming:l,aimPitch:this.aimPitch,dead:!1,hurt:this.hurtT}),this.shootAnim>0&&(this.shootAnim-=t),this.char.recoil=Math.max(0,this.shootAnim)}shoot(t){let e=t.player,n=e,i=this.pos.distanceTo(e.pos);for(let x of t.playerGang?.members||[]){if(!x.alive)continue;let p=this.pos.distanceTo(x.pos);p<i&&p<this.def.range+6&&(n=x,i=p)}let r=this.char.muzzleWorld(new S);r.y<this.pos.y+.7&&r.set(this.pos.x,this.pos.y+1.42,this.pos.z);let o=new S(n.pos.x,n.pos.y+(n.mounted?1.7:1.15)-(n.crouch||0)*.3,n.pos.z),a=o.clone().sub(r).normalize(),c=o.distanceTo(r),h=(n.speed||0)>3?.05:.018,l=(n.crouch||0)*.02,u=(1-this.def.accuracy)*.12+c*.0018+h+l;a.x+=(Math.random()-.5)*u,a.y+=(Math.random()-.5)*u*.7,a.z+=(Math.random()-.5)*u,uv(a),t.particles.flash(r),t.particles.tracer(r,o,16760434),t.audio.gunshot("revolver"),this.shootAnim=1;let d=r.clone().addScaledVector(a,Math.min(c,this.def.range)+4),f=ks(r.x,r.y,r.z,d.x,d.y,d.z,this.world),m=a.dot(o.clone().sub(r).normalize());if(f&&m>1-u*1.4-.02){let x=this.def.damage*(.75+Math.random()*.5)*(c>26?.8:1);n.hurt(x,this.pos)}t.onEnemyShot?.(this)}}});var Xi,Ea,mf=Jt(()=>{Me();Hs();br();Ae();Xi=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Ea=class{constructor(t){this.game=t,this.step="idle",this.stepT=0,this.group=[],this.npcs=[],this.marker=null,this.prompt=null,this.dialogueDone=null,this.kills=0,this.flags={},this.done=!1,this.pending=[],this.autoT=0}hud(){return this.game.hud}player(){return this.game.player}say(t,e=null){for(let[n,i]of t){let r=Math.max(2.6,1.4+i.length*.045);this.hud().say(n,i,r)}this.dialogueDone=e}setQuest(t,e,n=null){this.hud().setQuest(t,e,n)}promptAt(t,e,n,i,r){this.prompt={x:t,z:e,radius:n,text:i,action:r},this.marker={x:t,z:e},this.hud().setQuest(this.hud().questTitleText,this.hud().questObjText,{x:t,z:e})}npc(t,e,n,i){let r=new wn(i);r.root.position.set(t,ut(t,e),e),r.root.rotation.y=n,this.game.world.scene.add(r.root);let o={char:r,pos:r.root.position,name:i.name||"STRANGER"};return r.name=o.name,this.npcs.push(o),o}spawn(t){for(let e of t){let n=new Er(this.game.world,e);this.game.enemies.push(n),this.group.push(n)}}aliveCount(){return this.group.filter(t=>t.alive).length}clearGroup(){for(let t of this.group)t.alive&&(this.game.world.scene.remove(t.char.root),t.alive=!1);this.group.length=0}start(){this.step="toTown",this.hud().chapter("CHAPTER ONE","A DEBT IN DUST",5.5),this.setQuest("A DEBT IN DUST","Ride into Dry Gulch \u2014 Sheriff Vance is waiting.",{x:-16,z:14}),this.say([["COLE","Ten years I rode with the Merrick Gang. Ten years of blood and dust."],["COLE","Now I aim to buy back what I sold. Starting with Dry Gulch."]]),this.npcSheriff=this.npc(-16,15.5,0,{name:"SHERIFF VANCE",coat:7035450,hat:3813670,shirt:13222056,pants:3354666,skin:12158810,badge:!0,bandana:3095114}),this.npcSheriff.char.update(0,{speed:0})}update(t){let e=this.game,n=e.player;if(this.stepT+=t,this.dialogueDone&&!this.hud().subtitleActive){let i=this.dialogueDone;this.dialogueDone=null,i()}if(this.prompt&&!this.hud().subtitleActive&&Xi(n.pos,this.prompt)<this.prompt.radius&&!n.dead){if(this.hud().hint(this.prompt.text),e.input.hit("interact")){let i=this.prompt.action;this.prompt=null,this.hud().hint(null),i()}}else this.hud().subtitleActive||this.hud().hint(null);for(let i of this.npcs){if(Xi(i.pos,n.pos)<14){let o=Math.atan2(n.pos.x-i.pos.x,n.pos.z-i.pos.z),a=i.char.root.rotation.y;a+=Math.atan2(Math.sin(o-a),Math.cos(o-a))*Math.min(1,t*2.2),i.char.root.rotation.y=a}i.char.update(t,{speed:0})}switch(this.marker&&(this.marker.y=ut(this.marker.x,this.marker.z)),this.step){case"toTown":{Xi(n.pos,{x:-16,z:15.5})<8&&!this.prompt&&!this.hud().subtitleActive&&this.offerSheriff();break}case"toCoach":{Xi(n.pos,{x:lt.waterTower.x,z:lt.waterTower.y})<55&&!this.flags.coachSpawned&&this.spawnCoach(),this.flags.coachSpawned&&this.aliveCount()===0&&!this.flags.coachCleared&&this.coachCleared();break}case"toRanch":{Xi(n.pos,{x:lt.ranch.x,z:lt.ranch.y})<58&&!this.flags.ranchSpawned&&this.spawnRanch(),this.flags.ranchSpawned&&this.aliveCount()===0&&!this.flags.ranchCleared&&this.ranchCleared();break}case"toHideout":{Xi(n.pos,{x:lt.canyon.x,z:lt.canyon.y})<62&&!this.flags.hideoutSpawned&&this.spawnHideout(),this.flags.hideoutSpawned&&this.aliveCount()===0&&!this.flags.hideoutCleared&&this.hideoutCleared();break}case"toDuel":{Xi(n.pos,{x:0,z:10})<46&&!this.flags.duelSpawned&&this.spawnDuel(),this.flags.duelSpawned&&this.aliveCount()===0&&!this.flags.duelCleared&&this.duelCleared();break}}}offerSheriff(){this.promptAt(-16,15.5,5.2,"Talk to Sheriff Vance",()=>{this.hud().chapter("CHAPTER ONE","A DEBT IN DUST",4),this.say([["SHERIFF VANCE","Cole Ryker. The whole county reckons you are dead."],["COLE","Not yet. I hear Merrick is still breathing."],["SHERIFF VANCE","His boys hit the stage at the old water tower this morning. Mrs. Hale is still out there, and the strongbox is gone."],["COLE","I will bring her in."]],()=>this.beginCoach())})}beginCoach(){this.step="toCoach",this.flags.coachSpawned=!1,this.setQuest("THE STAGECOACH","Ride to the old water-tower stage stop.",{x:lt.waterTower.x,z:lt.waterTower.y}),this.hud().message("New objective: The Stagecoach","q2","quest")}spawnCoach(){this.flags.coachSpawned=!0;let t=lt.waterTower.x,e=lt.waterTower.y;this.spawn([{x:t+6,z:e-6,type:"bandit",name:"HANK DREW",facing:2.4,patrol:[{x:t+8,z:e+4},{x:t+2,z:e-8}]},{x:t+12,z:e-2,type:"bandit",name:"MOLLY FLINT",facing:3.1},{x:t-4,z:e-8,type:"bandit",name:"CUTTER",facing:1.5},{x:t+16,z:e+3,type:"bandit",name:"JED",facing:2.9}]),this.npcHale=this.npc(t+11,e-7,-1.2,{name:"MRS. HALE",coat:4865874,hat:3945280,shirt:14076852,pants:3748666,skin:13672567,bandana:7024458}),this.hud().chapter("CHAPTER TWO","THE STAGECOACH",4.5),this.hud().message("Gunfire at the stage stop!","coach","danger"),this.hud().setQuest("THE STAGECOACH","Kill the outlaws robbing the coach.",{x:t,z:e}),this.prompt=null}coachCleared(){this.flags.coachCleared=!0,this.hud().message("The road is clear.","cleared","good"),this.promptAt(this.npcHale.pos.x,this.npcHale.pos.z,4.5,"Talk to Mrs. Hale",()=>{this.say([["MRS. HALE","They took the strongbox \u2014 and my husband\u2019s watch. They rode for the old Ryker ranch."],["COLE","My ranch. Of course it is."],["MRS. HALE","They said they would burn it to the ground, Mr. Ryker."],["COLE","Then I had best get there first."]],()=>this.beginRanch())})}beginRanch(){this.step="toRanch",this.flags.ranchSpawned=!1,this.setQuest("SMOKE AT THE RANCH","Ride to the Ryker ranch, west of town.",{x:lt.ranch.x,z:lt.ranch.y}),this.hud().message("New objective: Smoke at the Ranch","q3","quest")}spawnRanch(){this.flags.ranchSpawned=!0;let t=lt.ranch.x,e=lt.ranch.y,n=[];for(let i=0;i<5;i++){let r=i/5*Math.PI*2+.4;n.push({x:t+Math.cos(r)*(10+i),z:e+Math.sin(r)*(9+i),type:i===0?"lawman":"bandit",name:i===0?"ELI MERRICK":`RAIDER ${i}`,facing:r,patrol:[{x:t+Math.cos(r)*13,z:e+Math.sin(r)*12},{x:t+Math.cos(r+1)*8,z:e+Math.sin(r+1)*8}]})}this.spawn(n),this.hud().chapter("CHAPTER THREE","SMOKE AT THE RANCH",4.5),this.hud().setQuest("SMOKE AT THE RANCH","Drive the raiders off your land.",{x:t,z:e}),this.npcAbel=this.npc(t+4,e+6,0,{name:"ABEL",coat:6048304,hat:3024412,shirt:12168852,pants:3485738,skin:9068351,bandana:5917238}),this.hud().message("Raiders at the ranch!","ranch","danger")}ranchCleared(){this.flags.ranchCleared=!0,this.promptAt(this.npcAbel.pos.x,this.npcAbel.pos.z,4.5,"Talk to Abel",()=>{this.say([["ABEL","Cole. You old ghost. They wanted the deed to this land."],["COLE","Merrick sent them. Where is he holed up?"],["ABEL","The canyon camp, south-east. Silas Kane runs it for him. Watch yourself \u2014 they have got rifles on the ridge."],["COLE","Keep the coffee hot, Abel."]],()=>this.beginHideout())})}beginHideout(){this.step="toHideout",this.flags.hideoutSpawned=!1,this.setQuest("THE CANYON HIDEOUT","Ride south-east to the Merrick hideout.",{x:lt.canyon.x,z:lt.canyon.y}),this.hud().message("New objective: The Canyon Hideout","q4","quest")}spawnHideout(){this.flags.hideoutSpawned=!0;let t=lt.canyon.x,e=lt.canyon.y,n=[];for(let i=0;i<6;i++){let r=i/6*Math.PI*2+.2;n.push({x:t+Math.cos(r)*(8+i%3*4),z:e+Math.sin(r)*(8+i%2*5),type:i===0?"lawman":"bandit",name:i===0?"SILAS KANE":`MERRICK BOY ${i}`,facing:r,patrol:[{x:t+Math.cos(r)*14,z:e+Math.sin(r)*13},{x:t+Math.cos(r+2)*9,z:e+Math.sin(r+2)*9}]})}this.spawn(n),this.hud().chapter("CHAPTER FOUR","THE CANYON HIDEOUT",4.5),this.hud().setQuest("THE CANYON HIDEOUT","Break the Merrick Gang at the canyon camp.",{x:t,z:e}),this.hud().message("The hideout is fortified. Use cover.","hideout","danger")}hideoutCleared(){this.flags.hideoutCleared=!0;let t=lt.canyon.x,e=lt.canyon.y;this.promptAt(t+5,e-4,4.5,"Search the strongbox",()=>{this.say([["COLE","The strongbox. And a ledger, in Merrick\u2019s hand."],["COLE",'"Dry Gulch bank. First light. Bring every gun."'],["COLE","No more running. High noon, Merrick."]],()=>this.beginDuel()),this.game.player.addMoney(120),this.game.player.addAmmo("rifle",24),this.game.player.addAmmo("shotgun",12),this.hud().message("+$120.00  \xB7  Rifle ammo  \xB7  Coach Scattergun (press 3)","loot","good")})}beginDuel(){this.step="toDuel",this.flags.duelSpawned=!1,this.setQuest("HIGH NOON","Ride back to Dry Gulch. End this.",{x:0,z:10}),this.hud().chapter("CHAPTER FIVE","HIGH NOON",5),this.hud().message("Return to Dry Gulch.","q5","quest")}spawnDuel(){this.flags.duelSpawned=!0,this.hud().letterbox(!0),this.hud().chapter("CHAPTER FIVE","HIGH NOON",4),this.say([["BOONE MERRICK","Cole Ryker. You look like a man who buried his own grave."],["COLE","You burned my ranch, Boone. You robbed a widow."],["BOONE MERRICK","I made you rich, boy. This town is mine now."],["COLE","Not for long."]],()=>{});let t=[{x:2,z:-8,type:"boone",name:"BOONE MERRICK",facing:0},{x:-8,z:-12,type:"bandit",name:"GUNHAND",facing:0},{x:9,z:-13,type:"bandit",name:"GUNHAND",facing:0}];this.spawn(t),this.hud().setQuest("HIGH NOON","Kill Boone Merrick.",{x:0,z:0})}duelCleared(){this.flags.duelCleared=!0,this.step="done",this.done=!0,this.prompt=null,this.marker=null,this.hud().letterbox(!1),this.hud().setQuest("RED FRONTIER","The Merrick Gang is finished. The frontier is yours.",null),this.game.player.addMoney(500),this.game.audio.sting("good"),setTimeout(()=>{this.game.state="ending";let t=this.game.player,e=`
        <div class="stat"><span>KILLS</span><b>${this.kills}</b></div>
        <div class="stat"><span>BOUNTY EARNED</span><b>$${t.money.toFixed(2)}</b></div>
        <div class="stat"><span>GANG BROKEN</span><b>MERRICK</b></div>`;this.hud().showEnding("The Merrick Gang is dust. Dry Gulch sleeps easy tonight.",e)},2600)}onKill(t){this.kills++;let e=this.game.player,n=t.reward??t.def?.reward??20;e.addMoney(n),e.heal(4),this.hud().message(`+$${n.toFixed(2)}`,`kill-${this.kills}`,"good"),this.game.particles&&this.game.particles.blood(new S(t.pos.x,t.pos.y+1.2,t.pos.z),new S(0,1,0),10)}}});var ni,Sr=Jt(()=>{ni={tonic:{name:"Health Tonic",glyph:"\u271A",kind:"Tonic",stack:5,price:0,desc:"Bitter herbs and whiskey. Restores 45 health.",use(s){return s.health>=s.maxHealth?(s.game?.hud.message("You are not wounded","tonic-full"),!1):(s.heal(45),"Health tonic \xB7 +45")}},snakeoil:{name:"Snake Oil",glyph:"\u2726",kind:"Tonic",stack:5,price:0,desc:"Clears the head. Restores 55 Dead Eye.",use(s){return s.deadEye>=99.5?(s.game?.hud.message("Your eye is already steady","oil-full"),!1):(s.deadEye=Math.min(100,s.deadEye+55),"Snake oil \xB7 Dead Eye restored")}},ammo_revolver:{name:"Revolver Rounds",glyph:"\u2022",kind:"Ammo",stack:6,price:3,desc:"Twelve .45 cartridges for the Cattleman.",use(s){return s.addAmmo("revolver",12),"+12 revolver rounds"}},ammo_rifle:{name:"Repeater Rounds",glyph:"\u2022",kind:"Ammo",stack:6,price:4,desc:"Ten rounds for the Winchester repeater.",use(s){return s.addAmmo("rifle",10),"+10 repeater rounds"}},ammo_shotgun:{name:"Scattergun Shells",glyph:"\u2022",kind:"Ammo",stack:6,price:5,desc:"Six shells for the coach scattergun.",use(s){return s.addAmmo("shotgun",6),"+6 scattergun shells"}},pelt:{name:"Animal Pelt",glyph:"\u25C8",kind:"Valuable",stack:5,price:9,desc:"Cured hide. A trader will pay for it."},venison:{name:"Venison",glyph:"\u2756",kind:"Provision",stack:5,price:7,desc:"Fresh deer meat, wrapped in cloth. Sell it in town."},rabbit_meat:{name:"Rabbit Meat",glyph:"\u2756",kind:"Provision",stack:5,price:4,desc:"Small, but it will buy a drink."},boar_tusk:{name:"Boar Tusk",glyph:"\u25C8",kind:"Valuable",stack:5,price:14,desc:"A curved ivory tusk. Somebody will want it."},elk_meat:{name:"Elk Meat",glyph:"\u2756",kind:"Provision",stack:5,price:11,desc:"Heavy, dark meat from a big woodland elk."},wolf_pelt:{name:"Wolf Pelt",glyph:"\u25C8",kind:"Valuable",stack:5,price:18,desc:"Thick grey hide with the ears still on."},bear_claw:{name:"Bear Claw",glyph:"\u25C6",kind:"Valuable",stack:5,price:40,desc:"A grizzly claw as long as a pocket knife. Proof of a hard fight."},bison_hide:{name:"Bison Hide",glyph:"\u25C8",kind:"Valuable",stack:5,price:24,desc:"A huge shaggy robe. Too heavy to carry two."},bison_meat:{name:"Bison Meat",glyph:"\u2756",kind:"Provision",stack:5,price:13,desc:"Enough meat to feed a trail crew."},pocketwatch:{name:"Pocket Watch",glyph:"\u25F7",kind:"Valuable",stack:5,price:22,desc:"Gold plate, still ticking. Somebody misses this."},nugget:{name:"Gold Nugget",glyph:"\u25C6",kind:"Valuable",stack:5,price:45,desc:"Heavy as a bullet and twice as pretty."}}});function gf(s,t,e){let n=!!e,i=Math.random(),r=i<.16?n?"nugget":"pelt":i<.34?"ammo_revolver":i<.48?n?"ammo_rifle":"ammo_revolver":i<.6?"tonic":i<.68?"snakeoil":i<.78?"pocketwatch":null;if(!r)return null;let o=s.add(r,1);return o>0?{id:r,amount:o}:null}var ba,xf=Jt(()=>{Sr();ba=class{constructor(t){this.player=t,this.items=new Map,this.capacity=12,this.add("tonic",2,!0),this.add("snakeoil",1,!0),this.add("ammo_revolver",1,!0)}count(t){return this.items.get(t)||0}get usedSlots(){return this.items.size}add(t,e=1,n=!1){let i=ni[t];if(!i||e<=0)return 0;let r=this.count(t);if(r===0&&this.items.size>=this.capacity)return n||this.player.game?.hud.message("Satchel is full","inv-full","danger"),0;let o=Math.max(0,i.stack-r),a=Math.min(o,e);return a>0&&this.items.set(t,r+a),a}remove(t,e=1){let n=this.count(t);return n<e?!1:(n===e?this.items.delete(t):this.items.set(t,n-e),!0)}list(){return[...this.items.entries()].map(([t,e])=>({id:t,count:e,def:ni[t]})).filter(t=>t.def)}use(t){let e=ni[t],n=this.player;if(!e||!e.use||this.count(t)<=0)return!1;let i=e.use(n);return i===!1?!1:(this.remove(t,1),typeof i=="string"&&n.game?.hud.message(i,`use-${t}`,"good"),!0)}sell(t){let e=ni[t],n=this.player;return!e||!e.price||this.count(t)<=0?!1:(this.remove(t,1),n.addMoney(e.price),n.game?.hud.message(`Sold ${e.name} \xB7 +$${e.price.toFixed(2)}`,`sell-${t}`,"good"),!0)}}});var fv,Sa,yf=Jt(()=>{br();fv=[{id:"merrick",name:"THE MERRICK GANG",short:"MERRICK GANG",member:"MERRICK RIDER",color:10236711,coat:4860446,hat:1840144,bandana:10236711,home:{x:176,z:-158},radius:56,size:3,reward:38,blurb:"Cattle thieves and worse, camped down in the red canyon."},{id:"coyote",name:"THE COYOTE BOYS",short:"COYOTE BOYS",member:"COYOTE BOY",color:11962682,coat:6969914,hat:2761236,bandana:11962682,home:{x:-62,z:-96},radius:50,size:3,reward:32,blurb:"Road agents working the water-tower trail. Fast horses, short fuses."},{id:"delaney",name:"THE DELANEY BUNCH",short:"DELANEY BUNCH",member:"DELANEY HAND",color:4875398,coat:3489870,hat:1710622,bandana:4875398,home:{x:-148,z:96},radius:52,size:3,reward:35,blurb:"Rustlers squatting on the old Delaney ranch. They do not take visitors."}],Sa=class{constructor(t){this.game=t,this.gangs=fv.map(e=>({...e,heat:0,respawnT:0,posseCd:20,inside:!1})),this.territoryId=null}list(){return this.gangs}get(t){return this.gangs.find(e=>e.id===t)||null}heatOf(t){let e=this.get(t);return e?e.heat:0}setup(){for(let t of this.gangs)for(let e=0;e<t.size;e++)this.spawnMember(t,.55+e*4)}spawnMember(t,e=0){let n=Math.random()*Math.PI*2,i=Math.max(e,7+Math.random()*t.radius*.55),r=t.home.x+Math.cos(n)*i,o=t.home.z+Math.sin(n)*i,a=[];for(let h=0;h<4;h++){let l=n+h*Math.PI/2+(Math.random()-.5)*.5,u=10+Math.random()*16;a.push({x:t.home.x+Math.cos(l)*u,z:t.home.z+Math.sin(l)*u})}let c=Wi(this.game.world,{x:r,z:o,patrol:a,facing:n+Math.PI,type:"bandit",name:t.member,gangId:t.id,gangName:t.short,reward:t.reward,coat:t.coat,hat:t.hat,bandana:t.bandana});return c.gang=t,c.home=t.home,c.startState="patrol",this.game.enemies.push(c),c}aliveOf(t){return this.game.enemies.filter(e=>e.alive&&e.gangId===t.id)}onKill(t){if(!t?.gangId)return;let e=this.get(t.gangId);e&&(e.heat=Math.min(10,e.heat+1.5),e.heat>=4&&!e.hunting&&(e.hunting=!0,this.game.hud.message(`${e.short} will be hunting you now`,`hunt-${e.id}`,"danger")))}spawnPosse(t){let e=this.game.player,n=this.game.enemies.filter(i=>i.alive&&i.gangId===t.id&&i.hunter).length;if(!(n>=3)){for(let i=0;i<2&&n+i<3;i++){let r=Math.random()*Math.PI*2,o=42+Math.random()*16,a=e.pos.x+Math.cos(r)*o,c=e.pos.z+Math.sin(r)*o;a=Math.max(-280,Math.min(280,a)),c=Math.max(-280,Math.min(280,c));let h=Wi(this.game.world,{x:a,z:c,type:"bandit",name:`${t.member} \xB7 POSSE`,gangId:t.id,gangName:t.short,reward:Math.round(t.reward*1.5),coat:t.coat,hat:t.hat,bandana:t.bandana});h.gang=t,h.home=t.home,h.hunter=!0,h.state="patrol",h.patrol=[{x:e.pos.x,z:e.pos.z}],this.game.enemies.push(h)}this.game.hud.message(`${t.short} posse is on your trail`,`posse-${t.id}`,"danger")}}update(t){let e=this.game.player,n=null,i=1e9;for(let o of this.gangs){o.heat=Math.max(0,o.heat-t*.055),o.heat<3.5&&(o.hunting=!1),this.aliveOf(o).length<o.size?(o.respawnT-=t,o.respawnT<=0&&(this.spawnMember(o),o.respawnT=32)):o.respawnT=Math.max(o.respawnT,10),o.heat>=4&&!e.dead&&(o.posseCd-=t,o.posseCd<=0&&(this.spawnPosse(o),o.posseCd=48));let c=Math.hypot(e.pos.x-o.home.x,e.pos.z-o.home.z);c<o.radius+30&&c<i&&(n=o,i=c),c<o.radius+30&&!o.inside?(o.inside=!0,this.game.hud.message(`You are in ${o.short} country`,`enter-${o.id}`,"danger")):c>o.radius+40&&o.inside&&(o.inside=!1)}let r=n&&i<n.radius+26?n:null;this.game.hud.setTerritory(r,r?r.heat:0),this.territoryId=r?r.id:null}}});var _f,Ta,vf=Jt(()=>{Me();Hs();Ae();Gs();Je();_f=["ELI CARTER","JUNO REYES","SILAS BOONE","MABEL KANE","OTTIS VANCE","RUTH DELANEY","WADE HOLLIS","CASS MORROW"],Ta=class{constructor(t,e={}){this.world=t,this.name=e.name||_f[Math.floor(Math.random()*_f.length)],this.displayName=this.name,this.slot=e.slot||0,this.pos=new S(e.x||0,0,e.z||0),this.pos.y=ut(this.pos.x,this.pos.z),this.yaw=e.facing||0,this.health=140,this.maxHealth=140,this.alive=!0,this.dead=!1,this.speed=0,this.fireCd=te(.7,1.6),this.hurtT=0,this.aimPitch=0,this.target=null,this.mounted=!1,this.crouch=0,this.char=new wn({coat:e.coat??4864552,hat:e.hat??3089432,shirt:12562060,pants:3814701,bandana:e.color??10236711,skin:[13212267,11105871,9067067][Math.floor(Math.random()*3)],weapon:"rifle"}),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw,t.scene.add(this.char.root)}hurt(t){this.alive&&(this.health=Math.max(0,this.health-t),this.hurtT=6,this.health<=0&&(this.alive=!1,this.dead=!0,this.speed=0))}formationPoint(t){let e=t.char.root.rotation.y,n=this.slot%2===0?1:-1,i=1+Math.floor(this.slot/2)*.65,r=Math.sin(e),o=Math.cos(e),a=Math.cos(e),c=-Math.sin(e);return{x:t.pos.x-r*(2.6*i)+a*(1.9*n),z:t.pos.z-o*(2.6*i)+c*(1.9*n)}}shoot(t,e){let n=this.char.muzzleWorld(new S),i=new S(e.pos.x,e.pos.y+1.15,e.pos.z);t.particles.flash(n),t.particles.tracer(n,i,16769712),t.audio.gunshot("rifle"),this.char.recoil=1;let r=i.clone().sub(n).normalize();Math.random()<.72&&(e.damage(24+te(-5,9),!1,r,t.player),t.particles.blood(i,r,5)),this.fireCd=te(1.25,2.2)}update(t,e){let n=e.player;if(!this.alive){this.char.update(t,{dead:!0}),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw;return}this.hurtT=Math.max(0,this.hurtT-t);let i=null,r=32;for(let l of e.enemies){if(!l.alive)continue;let u=this.pos.distanceTo(l.pos);u<r&&(r=u,i=l)}this.target=i;let o=Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z),a=i&&r<28&&o<36,c=0,h=!1;if(o>46){let l=this.formationPoint(n),u=Math.random()*Math.PI*2;this.pos.set(l.x+Math.cos(u)*2,0,l.z+Math.sin(u)*2),this.pos.y=ut(this.pos.x,this.pos.z),this.speed=0,c=0}else if(a){let l=i.pos.x-this.pos.x,u=i.pos.z-this.pos.z,d=Math.atan2(l,u);if(this.yaw=le(this.yaw,d,8,t),o>8&&r>19){let f=2.2*t;ze(this.pos,Math.sin(this.yaw)*f,Math.cos(this.yaw)*f,.42,this.world),c=2.2,h=!0}this.fireCd-=t,this.fireCd<=0&&this.shoot(e,i)}else{let l=this.formationPoint(n),u=l.x-this.pos.x,d=l.z-this.pos.z,f=Math.hypot(u,d);if(f>.9){let m=Math.atan2(u,d);this.yaw=le(this.yaw,m,6,t);let x=Math.min(f,3.6*t);ze(this.pos,Math.sin(this.yaw)*x,Math.cos(this.yaw)*x,.42,this.world),c=3.6,h=!0}}this.speed=fn(this.speed,h?c:0,8,t),this.pos.y=ut(this.pos.x,this.pos.z),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw,this.aimPitch=a?Te(-Math.atan2(i.pos.y+1.2-(this.pos.y+1.5),Math.max(1,r)),-.6,.4):0,this.char.update(t,{speed:this.speed,aiming:a,aimPitch:this.aimPitch,hurt:this.hurtT}),this.char.recoil>0&&(this.char.recoil=Math.max(0,this.char.recoil-t*5))}dispose(t){t.scene.remove(this.char.root)}}});var Ih,Aa,Mf=Jt(()=>{vf();Ae();Ih=[10236711,11962682,4875398,5601854,8014470],Aa=class{constructor(t){this.game=t,this.founded=!1,this.name="THE DUST RIDERS",this.swatch=0,this.foundCost=25,this.recruitCost=40,this.maxMembers=3,this.members=[],this.deadT=new Map,this.swatches=Ih}get color(){return Ih[this.swatch]}setSwatch(t){t>=0&&t<Ih.length&&(this.swatch=t)}found(t){let e=this.game;if(this.founded)return!1;if(e.player.money<this.foundCost)return e.hud.message(`You need $${this.foundCost.toFixed(2)} to found a gang`,"gang-poor","danger"),!1;let n=(t||"").trim().replace(/\s+/g," ").slice(0,18);return this.name=n||this.name,this.founded=!0,e.player.addMoney(-this.foundCost),e.hud.message(`${this.name} rides`,"gang-founded","good"),!0}recruit(){let t=this.game;if(!this.founded)return!1;if(this.members.filter(a=>a.alive).length>=this.maxMembers)return t.hud.message("Your gang is full","gang-full","danger"),!1;if(t.player.money<this.recruitCost)return t.hud.message(`A rider costs $${this.recruitCost.toFixed(2)}`,"gang-broke","danger"),!1;let e=t.player,n=Math.random()<.5?-1:1,i=e.pos.x+n*(2+Math.random()*1.5),r=e.pos.z+(Math.random()-.5)*2.5,o=new Ta(t.world,{x:i,z:r,name:void 0,color:this.color,coat:4864552,facing:e.char.root.rotation.y,slot:this.members.length});return o.pos.y=ut(o.pos.x,o.pos.z),o.char.root.position.copy(o.pos),this.members.push(o),e.addMoney(-this.recruitCost),t.hud.message(`${o.displayName} rides with you`,"gang-recruit","good"),!0}dismiss(t){t&&(t.dispose(this.game.world),this.members=this.members.filter(e=>e!==t))}disband(){for(let t of this.members)t.dispose(this.game.world);this.members=[],this.deadT.clear(),this.founded=!1,this.name="THE DUST RIDERS",this.game.hud.message("Your gang has scattered","gang-disband","")}update(t,e){for(let n of this.members)if(n.update(t,e),!n.alive){let i=(this.deadT.get(n)||0)+t;this.deadT.set(n,i)}for(let n of[...this.members])!n.alive&&(this.deadT.get(n)||0)>18&&(this.game.hud.message(`${n.displayName} is gone`,`gang-lost-${n.displayName}`,"danger"),this.dismiss(n),this.deadT.delete(n))}}});function Ph(s,t,e){let n=Math.cos(s.rot),i=Math.sin(s.rot);return{x:s.x+t*n+e*i,z:s.z-t*i+e*n}}var pv,Yi,En,Tr,Ra,wf=Jt(()=>{Me();Ae();Us();Mh();Gi();pv=[{id:"rattlers",name:"RATTLER'S ROOST",town:"drygulch",o:[-36,-26],rot:Math.PI/2,price:150,wall:"#8a6a46",occupied:!0,owner:"SILAS RATTLER"},{id:"yellow",name:"THE YELLOW HOUSE",town:"drygulch",o:[36,-26],rot:-Math.PI/2,price:190,wall:"#b09a64"},{id:"cowman",name:"COWMAN'S COTTAGE",town:"drygulch",o:[-30,38],rot:Math.PI,price:170,wall:"#7a6244"},{id:"highstreet",name:"HIGH STREET HOME",town:"drygulch",o:[30,38],rot:Math.PI,price:210,wall:"#93744e"},{id:"lineshack",name:"LINE SHACK",town:"crowrest",o:[-36,-14],rot:Math.PI/2,price:75,wall:"#6e5a42",occupied:!0,owner:"WALT KRUGER"},{id:"railhouse",name:"RAIL HOUSE",town:"crowrest",o:[36,14],rot:-Math.PI/2,price:130,wall:"#87704c"},{id:"ridgecabin",name:"RIDGE CABIN",town:"crowrest",o:[-36,14],rot:Math.PI/2,price:145,wall:"#7b6246"},{id:"minersrest",name:"MINER'S REST",town:"copperflat",o:[-34,-12],rot:Math.PI/2,price:95,wall:"#7f5f40",occupied:!0,owner:"EZRA COLE"},{id:"assayhouse",name:"ASSAY HOUSE",town:"copperflat",o:[34,12],rot:-Math.PI/2,price:125,wall:"#9a7a52"},{id:"mesahome",name:"MESA HOME",town:"copperflat",o:[-34,12],rot:Math.PI/2,price:140,wall:"#8c6a48"},{id:"riverhouse",name:"RIVER HOUSE",town:"redwater",o:[-34,-12],rot:Math.PI/2,price:120,wall:"#7d6a4c"},{id:"ferryman",name:"FERRYMAN'S COTTAGE",town:"redwater",o:[34,-12],rot:-Math.PI/2,price:145,wall:"#8a7250",occupied:!0,owner:"MARTIN VOSS"},{id:"willow",name:"WILLOW HOUSE",town:"redwater",o:[-34,12],rot:Math.PI/2,price:165,wall:"#96784e"},{id:"drydock",name:"DRY DOCK HOUSE",town:"redwater",o:[34,12],rot:-Math.PI/2,price:185,wall:"#86704a"},{id:"sulfur",name:"SULFUR SHACK",town:"brimstone",o:[-33,-10],rot:Math.PI/2,price:80,wall:"#6f5b40",occupied:!0,owner:"AGGIE DUNN"},{id:"assayersrow",name:"ASSAYER'S ROW",town:"brimstone",o:[33,-10],rot:-Math.PI/2,price:135,wall:"#8f744a"},{id:"cinder",name:"CINDER HOUSE",town:"brimstone",o:[-33,10],rot:Math.PI/2,price:155,wall:"#7c6646"},{id:"homestead",name:"BRIMSTONE HOMESTEAD",town:"brimstone",o:[33,10],rot:-Math.PI/2,price:175,wall:"#9a7d52"}],Yi=9,En=10,Tr=3.5;Ra=class{constructor(t){this.world=t,this.list=[],this.build()}build(){let t=this.world;for(let e of pv){let n=lt.towns.find(m=>m.id===e.town);if(!n)continue;let i=n.x+e.o[0],r=n.z+e.o[1],o=ut(i,r)-.05,a=ua(t,{w:Yi,d:En,h:Tr,facade:1,sign:e.name,wallMat:new St({map:Ge(e.wall,9,2),roughness:.94}),porch:!1});a.position.set(i,o,r),a.rotation.y=e.rot,t.scene.add(a),_h(t,a,Yi,En,Tr,e.rot),vh(t,a,{w:Yi,d:En,h:Tr,interior:"home",rot:e.rot,townId:e.town,sign:e.name});let c=Ee();a.add(N(3.3,.18,.95,c.WOOD_DARK,0,.09,En/2+.48)),a.add(N(.16,2.95,.16,c.WOOD_DARK,-1.65,1.56,En/2+.42)),a.add(N(.16,2.95,.16,c.WOOD_DARK,1.65,1.56,En/2+.42)),a.add(N(3.46,.2,.2,c.WOOD_DARK,0,3.08,En/2+.42));let h=new st(new ve(2.5,1.05),new St({map:e.occupied?pn("PRIVATE",{bg:"#d8c7a2",fg:"#5a2416",sub:"NO TRESPASSING"}):pn("FOR SALE",{bg:"#d8c7a2",fg:"#3a2416",sub:`$${e.price}`}),roughness:.9,side:fe}));h.position.set(0,3.72,En/2+.24),a.add(h);let l=Ph({x:i,z:r,rot:e.rot},0,En/2+1.5),u=Ph({x:i,z:r,rot:e.rot},-Yi/2+.55+.9,-En/2+2.2),d=Ph({x:i,z:r,rot:e.rot},Yi/2-1.35,.4),f={...e,x:i,z:r,y:o,rot:e.rot,w:Yi,d:En,h:Tr,owned:!1,occupied:!!e.occupied,owner:e.owner||null,group:a,board:h,doorX:l.x,doorZ:l.z,bed:u,wardrobe:d,townName:n.name};this.list.push(f),t.buildings.push({name:e.name,interior:"home",town:e.town,townName:n.name,x:i,z:r,rot:e.rot,w:Yi,d:En,doorX:l.x,doorZ:l.z,y:o,h:Tr,property:f}),t.houses=this.list}}nearDoor(t,e=3.6){let n=null,i=e;for(let r of this.list){let o=Math.hypot(t.x-r.doorX,t.z-r.doorZ);o<i&&(i=o,n=r)}return n}inside(t,e=.2){for(let n of this.list){let i=t.x-n.x,r=t.z-n.z,o=Math.cos(n.rot),a=Math.sin(n.rot),c=i*o-r*a,h=i*a+r*o;if(Math.abs(c)<n.w/2-e&&h>-n.d/2+e&&h<n.d/2-e)return n}return null}nearBed(t,e,n=2.2){return e&&Math.hypot(t.x-e.bed.x,t.z-e.bed.z)<n}nearWardrobe(t,e,n=2.2){return e&&Math.hypot(t.x-e.wardrobe.x,t.z-e.wardrobe.z)<n}buy(t,e,n){return!t||t.owned?!1:t.occupied?(n?.message(`${t.name} is a private home`,"house-private","danger"),!1):e.money<t.price?(n?.message(`Need $${t.price} for ${t.name}`,"house-poor","danger"),!1):(e.money-=t.price,t.owned=!0,t.board&&(t.board.visible=!1),n?.message(`Bought ${t.name} \xB7 $${t.price}`,`house-buy-${t.id}`,"good"),!0)}sleep(t,e){if(!t||!t.owned)return!1;let n=e.player;return n.health=n.maxHealth,n.stamina=100,n.deadEye=100,n.hurtTimer=0,e.sky.setHour(6.2),e.hud.message(`${t.name} \xB7 slept until dawn`,`sleep-${t.id}-${Math.floor(e.time)}`,"good"),!0}localPoint(t,e,n){let i=e*Math.cos(t.rot)+n*Math.sin(t.rot),r=-e*Math.sin(t.rot)+n*Math.cos(t.rot);return{x:t.x+i,z:t.z+r}}occupiedHomes(){return this.list.filter(t=>t.occupied)}ownedCount(){return this.list.filter(t=>t.owned).length}}});function Dh(s,t,e,n){let i=s.x-e.x,r=s.y-e.y,o=s.z-e.z,a=i*t.x+r*t.y+o*t.z,c=i*i+r*r+o*o-n*n,h=a*a-c;if(h<0)return null;let l=-a-Math.sqrt(h);return l>0?l:null}var Ef,Nh,kn,Lh,Un,bf=Jt(()=>{Me();Hs();Ae();Gs();Je();Ef=[13212267,11105871,9067067,14199684,7292464],Nh=["ABE","CORA","HANK","MABEL","SILAS","EDITH","JONAH","RUTH","CLAY","DOLLY","EZRA","HATTIE","MILO","NORA","OSCAR","PEARL","RUFUS","SADIE","WALT","WINNIE"],kn=[{coat:7035458,shirt:13615266,hat:3812382,pants:4603962},{coat:4872778,shirt:12103830,hat:2894372,pants:3815988},{coat:8014388,shirt:14207146,hat:4864040,pants:4864556},{coat:3820122,shirt:12633272,hat:2369582,pants:3159098},{coat:9073748,shirt:14735038,hat:5917236,pants:5261370},{coat:5913146,shirt:13286564,hat:2760218,pants:3945520}],Lh=new S;Un=class{constructor(t,e={}){let{x:n=0,z:i=0,rot:r=0,name:o="TOWNSFOLK",town:a=null,shop:c=null,homeRadius:h=7,clothes:l=kn[0],stationary:u=!1,badge:d=!1,title:f="",job:m=null,jobYaw:x=r,route:p=null,guardProp:g=null,armed:v=!1}=e;this.world=t,this.name=o,this.town=a,this.shop=c,this.title=f,this.stationary=u||!!c,this.homeRadius=h,this.isNPC=!0,this.civilian=!0,this.pos=new S(n,ut(n,i),i),this.home=new it(n,i),this.yaw=r,this.speed=0,this.health=45,this.maxHealth=45,this.alive=!0,this.deadT=0,this.hurtT=0,this.fleeT=0,this.wanderT=te(1.5,5),this.target=null,this.state="idle",this.talkT=0,this.job=m,this.homeJob=m,this.jobYaw=x,this.route=p?p.map(([_,M])=>new it(_,M)):null,this.routeIdx=0,this.routePause=0,this.actionT=te(0,8),this.guardProp=g,this.homeowner=!!g,this.warning=!1,this.hostile=!1,this.warnT=0,this.outT=0,this.fireCd=0,this.char=new wn({coat:l.coat,shirt:l.shirt,hat:l.hat,pants:l.pants,bandana:l.bandana??8018490,skin:Ef[Math.floor(Math.random()*Ef.length)],gun:v||!!g,badge:d,coatTail:!0}),this.armed=!!(v||g),this.char.gun&&(this.char.gun.visible=!1),this.tool=this.makeTool(m),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw,this.char.root.traverse(_=>{_.isMesh&&(_.castShadow=!1,_.receiveShadow=!1)}),t.scene.add(this.char.root)}makeTool(t){if(!t||t==="sit")return null;let e=new St({color:8018484,roughness:.9}),n=new St({color:3947060,roughness:.55,metalness:.6}),i=new St({color:10123850,roughness:1}),r=new dt;if(t==="hammer"){let o=new st(new jt(.035,.04,.55,6),e);o.position.y=-.3;let a=new st(new Bt(.24,.12,.12),n);a.position.y=-.57,r.add(o,a),this.char.arms[1].hand.add(r)}else if(t==="sweep"){let o=new st(new jt(.03,.035,1.1,6),e);o.position.y=-.58;let a=new st(new Bt(.34,.12,.18),i);a.position.y=-1.15,r.add(o,a),this.char.arms[1].hand.add(r)}else if(t==="saw"){let o=new st(new Bt(.1,.22,.08),e);o.position.y=-.16;let a=new st(new Bt(.05,.62,.16),n);a.position.y=-.58,r.add(o,a),this.char.arms[1].hand.add(r)}else if(t==="carry"){let o=new st(new Bt(.55,.45,.48),e);o.position.set(0,.1,.42),o.castShadow=!1,r.add(o),this.char.torso.add(r)}else if(t==="sack"){let o=new st(new Bt(.42,.6,.34),i);o.position.set(.14,.35,-.28),o.rotation.z=.3,r.add(o),this.char.torso.add(r)}return r.traverse(o=>{o.isMesh&&(o.castShadow=!1,o.receiveShadow=!1)}),r}update(t,e){if(!this.alive){this.deadT+=t,this.char.update(t,{dead:!0}),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw;return}this.hurtT=Math.max(0,this.hurtT-t),this.fleeT=Math.max(0,this.fleeT-t);let n=e.player,i=n.pos.x-this.pos.x,r=n.pos.z-this.pos.z,o=Math.hypot(i,r),a=0;if(this.hostile){this.updateCombat(t,e,i,r,o);return}if(this.warning){this.yaw=le(this.yaw,Math.atan2(i,r),6,t),this.char.update(t,{speed:0,hurt:this.hurtT}),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw;return}if(this.job){this.updateJob(t,e,i,r,o);return}if(this.shop)o<8&&(this.yaw=le(this.yaw,Math.atan2(i,r),5,t));else if((this.fleeT>0||this.state==="flee")&&o<40){this.state="flee";let c=Math.atan2(-i,-r);this.yaw=le(this.yaw,c,7,t),a=4.3,ze(this.pos,Math.sin(this.yaw)*a*t,Math.cos(this.yaw)*a*t,.4,this.world),o>34&&(this.state="idle")}else if(o<3.4)this.yaw=le(this.yaw,Math.atan2(i,r),4,t);else{if(this.wanderT-=t,this.wanderT<=0)if(this.wanderT=te(3,8),!this.stationary&&Math.random()<.65){let c=Math.random()*Math.PI*2,h=Math.random()*this.homeRadius;this.target=new it(this.home.x+Math.sin(c)*h,this.home.y+Math.cos(c)*h)}else this.target=null;if(this.target){let c=this.target.x-this.pos.x,h=this.target.y-this.pos.z;Math.hypot(c,h)>.6?(this.yaw=le(this.yaw,Math.atan2(c,h),4,t),a=1.15,ze(this.pos,Math.sin(this.yaw)*a*t,Math.cos(this.yaw)*a*t,.4,this.world)):this.target=null}}this.pos.y=ut(this.pos.x,this.pos.z),this.speed=a,this.char.update(t,{speed:a,hurt:this.hurtT}),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw}updateJob(t,e,n,i,r){this.actionT+=t;let o=0;if(this.job==="carry"&&this.route?.length)if(this.routePause>0)this.routePause-=t;else{let a=this.route[this.routeIdx],c=a.x-this.pos.x,h=a.y-this.pos.z;Math.hypot(c,h)>.55?(this.yaw=le(this.yaw,Math.atan2(c,h),5,t),o=1.05,ze(this.pos,Math.sin(this.yaw)*o*t,Math.cos(this.yaw)*o*t,.4,this.world)):(this.routeIdx=(this.routeIdx+1)%this.route.length,this.routePause=2.4)}else this.job==="sweep"&&r<4?this.yaw=le(this.yaw,Math.atan2(n,i),2.2,t):this.yaw=le(this.yaw,this.jobYaw,3,t);this.pos.y=ut(this.pos.x,this.pos.z),this.speed=o,this.char.update(t,{speed:o,hurt:this.hurtT}),this.applyJobPose(),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw}applyJobPose(){let t=this.char,e=this.actionT,n=t.arms[1],i=t.arms[0];if(this.job==="sit"){t.body.position.y=-.36;for(let r of t.legs)r.hip.rotation.x=-1.42,r.hip.rotation.z=r.side*.08,r.knee.rotation.x=1.48;i.shoulder.rotation.x=-.55,i.elbow.rotation.x=-.9,n.shoulder.rotation.x=-.5,n.elbow.rotation.x=-.85,t.torso.rotation.x=.04;return}if(t.torso.rotation.x=0,this.job==="hammer"){let r=Math.sin(e*7.4);n.shoulder.rotation.x=-1.35+r*.8,n.shoulder.rotation.z=.16,n.elbow.rotation.x=-.95+r*.28,i.shoulder.rotation.x=-.58,i.elbow.rotation.x=-.7,t.torso.rotation.x=.08+r*.05}else if(this.job==="sweep"){let r=Math.sin(e*4.2);n.shoulder.rotation.x=-1.05,n.shoulder.rotation.z=.3+r*.32,n.elbow.rotation.x=-.62,i.shoulder.rotation.x=-.85,i.shoulder.rotation.z=-.22,i.elbow.rotation.x=-.72,t.torso.rotation.y=r*.14,t.torso.rotation.x=.1}else if(this.job==="saw"){let r=Math.sin(e*6.2);n.shoulder.rotation.x=-1.12+r*.34,n.elbow.rotation.x=-.78,i.shoulder.rotation.x=-1.05-r*.3,i.elbow.rotation.x=-.8,t.torso.rotation.x=.12}else this.job==="carry"?(i.shoulder.rotation.x=-1.28,i.shoulder.rotation.z=-.18,i.elbow.rotation.x=-.62,n.shoulder.rotation.x=-1.28,n.shoulder.rotation.z=.18,n.elbow.rotation.x=-.62,t.torso.rotation.x=.06):this.job==="sack"&&(i.shoulder.rotation.x=-.35,n.shoulder.rotation.x=-1.4,n.elbow.rotation.x=-1)}startWarning(t){if(this.warning||this.hostile||!this.alive)return;this.warning=!0,this.warnT=5.2,this.outT=0,this.homeJob=this.job,this.job=null,this.tool&&(this.tool.visible=!1);let e=this.guardProp?.id==="rattlers"?"You got no business in my house, stranger. Turn around and go.":this.guardProp?.id==="lineshack"?"This here is my home. You take one more step and I will fetch my iron.":"Get out of my house. I will not ask you twice.";t?.hud?.clearSubtitles?.(),t?.hud?.say(this.name,e,5.2),t?.hud?.message("PRIVATE PROPERTY \xB7 leave the house","trespass-warn","danger")}goHostile(t){this.hostile||!this.alive||(this.warning=!1,this.hostile=!0,this.job=null,this.warnT=0,this.outT=0,this.fireCd=.7,this.char.gun&&(this.char.gun.visible=!0),t?.hud?.message(`${this.name} drew a gun!`,`trespass-draw-${this.name}-${Math.floor(t.time)}`,"danger"),t?.audio?.sting?.("bad"),t?.hud?.clearSubtitles?.())}standDown(){this.warning=!1,this.hostile=!1,this.warnT=0,this.outT=0,this.job=this.homeJob,this.tool&&(this.tool.visible=!0),this.char.setAim?.(!1),this.char.gun&&(this.char.gun.visible=!1),this.job&&(this.yaw=this.jobYaw)}updateCombat(t,e,n,i,r){let o=e.player;if(o.dead){this.standDown();return}this.yaw=le(this.yaw,Math.atan2(n,i),8,t),this.fireCd-=t;let a=this.pos.y+1.5;r<30&&ks(this.pos.x,a,this.pos.z,o.pos.x,o.pos.y+1.2,o.pos.z,this.world)&&this.fireCd<=0&&(this.shoot(e),this.fireCd=te(1.25,2.15));let h=-Math.atan2(o.pos.y+1.3-a,Math.max(1,r));this.char.setAim?.(!0),this.char.update(t,{speed:0,aiming:!0,aimPitch:h,hurt:this.hurtT}),this.char.recoil=Math.max(0,this.fireCd>1.9?1:.3),this.char.root.position.copy(this.pos),this.char.root.rotation.y=this.yaw}shoot(t){let e=t.player,n=this.char.muzzleWorld(new S);n.y<this.pos.y+.7&&n.set(this.pos.x,this.pos.y+1.42,this.pos.z);let i=new S(e.pos.x,e.pos.y+(e.mounted?1.7:1.15)-(e.crouch||0)*.3,e.pos.z),r=i.clone().sub(n).normalize(),o=i.distanceTo(n),a=.08+o*.002;r.x+=(Math.random()-.5)*a,r.y+=(Math.random()-.5)*a*.7,r.z+=(Math.random()-.5)*a,r.normalize(),t.particles?.flash(n),t.particles?.tracer(n,i,16760434),t.audio?.gunshot?.("revolver");let c=n.clone().addScaledVector(r,o+4);ks(n.x,n.y,n.z,c.x,c.y,c.z,this.world)&&r.dot(i.clone().sub(n).normalize())>1-a*1.5-.02&&e.hurt(9+Math.random()*5,this.pos)}rayTest(t,e,n){if(!this.alive)return null;let i=this.pos,r=Dh(t,e,Lh.set(i.x,i.y+1.66,i.z),.23),o=Dh(t,e,Lh.set(i.x,i.y+1.24,i.z),.36),a=Dh(t,e,Lh.set(i.x,i.y+.85,i.z),.32),c=null,h=!1;for(let[l,u]of[[r,!0],[o,!1],[a,!1]])l!==null&&l<=n&&(c===null||l<c)&&(c=l,h=u);return c===null?null:{t:c,head:h}}damage(t,e,n,i){this.alive&&(this.health-=e?t*2.6:t,this.hurtT=.4,this.guardProp?this.goHostile(i?.game):(this.fleeT=12,this.state="flee"),this.health<=0&&(this.alive=!1,this.state="dead",i?.game?.hud?.message(`${this.name} is down`,`npc-dead-${this.name}-${i.game.time}`,"danger")))}}});function qi(s,t,e,n,i=0,r=0,o=0){let a=new st(new Bt(s,t,e),n);return a.position.set(i,r,o),a.castShadow=!0,a.receiveShadow=!0,a}var Ca,Sf=Jt(()=>{Me();Ae();Je();Ca=class{constructor(t,e,n,i={}){let{name:r="BUCK",color:o=9069112,owned:a=!1,rot:c=0}=i;this.world=t,this.name=r,this.owned=a,this.pos=new S(e,ut(e,n),n),this.yaw=c,this.speed=0,this.phase=Math.random()*6,this.follow=!0;let h=new St({color:o,roughness:.95,flatShading:!0}),l=new St({color:4863008,roughness:.95,flatShading:!0}),u=new dt,d=new dt;u.add(d),d.add(qi(.5,.4,1,h,0,.6,0)),d.add(qi(.42,.2,.6,h,0,.82,-.1));let f=qi(.34,.32,.4,h,0,.84,.62);d.add(f),d.add(qi(.18,.16,.24,l,0,.78,.88));for(let p of[-1,1]){let g=qi(.1,.2,.06,l,p*.14,1.03,.56);g.rotation.z=p*.18,d.add(g)}let m=new st(new Ln(.18,.035,5,10),new St({color:9056036,roughness:.7}));m.rotation.x=Math.PI/2,m.position.set(0,.82,.38),d.add(m),this.legs=[];for(let p of[-1,1])for(let g of[-1,1]){let v=new dt;v.position.set(p*.17,.48,g*.34);let _=qi(.1,.45,.11,h,0,-.22,0);v.add(_);let M=qi(.12,.08,.16,l,0,-.44,.02);v.add(M),d.add(v),this.legs.push({pivot:v,phase:p*g>0?0:Math.PI})}let x=new st(new jt(.045,.07,.42,6),h);x.position.set(0,.78,-.56),x.rotation.x=-.7,d.add(x),this.tail=x,u.position.copy(this.pos),u.rotation.y=this.yaw,this.root=u,this.body=d,u.traverse(p=>{p.isMesh&&(p.castShadow=!1)}),t.scene.add(u)}update(t,e){let n=e.player;if(this.phase+=t*(2+this.speed*2.2),this.owned&&this.follow){let i=n.pos.x-this.pos.x,r=n.pos.z-this.pos.z,o=Math.hypot(i,r);if(o>78)this.pos.set(n.pos.x+te(-3,3),0,n.pos.z+te(3,6)),this.pos.y=ut(this.pos.x,this.pos.z);else if(o>(n.mounted?6.5:3.6)){let a=Math.atan2(i,r);this.yaw=le(this.yaw,a,5,t),this.speed=Math.min(9.5,2.6+o*.6);let c=this.speed*t;this.pos.x+=Math.sin(this.yaw)*c,this.pos.z+=Math.cos(this.yaw)*c,this.pos.y=ut(this.pos.x,this.pos.z)}else this.speed=0,this.yaw=le(this.yaw,Math.atan2(i,r),3,t)}else this.speed=0,Math.random()<t*.4&&(this.yaw+=(Math.random()-.5)*.7);for(let i of this.legs){let r=Math.sin(this.phase+i.phase)*.55*Math.min(1,this.speed/3);i.pivot.rotation.x=r}this.tail.rotation.y=Math.sin(this.phase*1.4)*.35,this.body.position.y=Math.abs(Math.sin(this.phase))*.035*Math.min(1,this.speed/4),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}}});function mv(s,t,e,n=3){for(let i of s.buildings){let r=Math.cos(i.rot||0),o=Math.sin(i.rot||0),a=t-i.x,c=e-i.z,h=a*r-c*o,l=a*o+c*r;if(Math.abs(h)<i.w/2+1&&Math.abs(l)<i.d/2+1)return!0}for(let i of s.colliders)if(Math.hypot(t-i.x,e-i.z)<(i.r||.4)+n)return!0;return!1}var Tf,Mi,Ia,Pa,Af=Jt(()=>{bf();Sf();Ae();Sr();Je();Tf={saloon:"SALOON KEEPER",store:"STORE CLERK",sheriff:"SHERIFF",bank:"BANKER",hotel:"HOTEL CLERK",barber:"BARBER",gunsmith:"GUNSMITH",tailor:"TAILOR",undertaker:"UNDERTAKER"},Mi=["JED","OTIS","CAL","EARL","MOSE","LEVI","ABNER","HIRAM","DOCK","CYRUS","ELI","TITUS"],Ia={saloon:"Whiskey is a dollar. Trouble is free.",store:"Pelts, meat and trinkets. I buy what you haul in.",sheriff:"Keep your iron holstered in town and we'll get along.",bank:"Money in the safe. Yours stays yours.",hotel:"Beds upstairs. A roof and a locked door.",barber:"Shave and a bath, two bits.",gunsmith:"Ammunition by the box. No credit.",tailor:"Suits, hats and boots. You can change in the back.",undertaker:"Somebody has to dig. Might as well be me."};Pa=class{constructor(t){this.game=t,this.world=t.world,this.npcs=[],this.dogs=[],this.visited=new Set,this.town=null,this.guards=[],this.spawnShopkeepers(),this.spawnFolk(),this.spawnWorkers(),this.spawnResidents(),this.spawnDogTrader()}add(t){return this.npcs.push(t),this.game.extraTargets.push(t),t}spawnShopkeepers(){let t=0;for(let e of this.world.shopSpots)this.add(new Un(this.world,{x:e.x,z:e.z,rot:e.rot,shop:e.kind,town:e.town,name:Tf[e.kind]||"SHOPKEEPER",title:Tf[e.kind]||"SHOPKEEPER",clothes:kn[t++%kn.length],badge:e.kind==="sheriff"}))}spawnFolk(){let t=0;for(let e of lt.towns){let n=e.id==="drygulch"?7:5;for(let i=0;i<n;i++){let r=e.x,o=e.z,a=0;do{let c=Math.random()*Math.PI*2,h=6+Math.sqrt(Math.random())*(e.radius-16);r=e.x+Math.sin(c)*h,o=e.z+Math.cos(c)*h,a++}while(mv(this.world,r,o,1.2)&&a<30);this.add(new Un(this.world,{x:r,z:o,rot:te(0,Math.PI*2),town:e.id,name:Nh[t++%Nh.length],clothes:kn[t%kn.length],homeRadius:9}))}}}spawnWorkers(){let t=0,e=n=>kn[(n+2)%kn.length];for(let n of this.world.constructionSites||[])for(let i of[n.workerA,n.workerB])this.add(new Un(this.world,{x:i.x,z:i.z,rot:i.yaw,job:"hammer",jobYaw:i.yaw,stationary:!0,homeRadius:0,town:n.town,name:Mi[t%Mi.length],clothes:e(t++)}));for(let n of lt.towns){let r=(this.world.townSpecs?.[n.id]?.rows||[])[0]||{x:-12,z:-20,w:10},o=n.x+r.x+(r.x<0?r.w/2+2.6:-(r.w/2+2.6)),a=n.z+r.z+7;this.add(new Un(this.world,{x:o,z:a,rot:-Math.PI/2,job:"sweep",jobYaw:-Math.PI/2,stationary:!0,homeRadius:0,town:n.id,name:Mi[t%Mi.length],clothes:e(t++)}));let c=[[n.x+7,n.z+30],[n.x+7,n.z+42]];this.add(new Un(this.world,{x:c[0][0],z:c[0][1],rot:0,job:"carry",jobYaw:0,route:c,town:n.id,name:Mi[t%Mi.length],clothes:e(t++)}))}for(let n of this.world.benches||[])this.add(new Un(this.world,{x:n.seat.x,z:n.seat.z,rot:n.rot,job:"sit",jobYaw:n.rot,stationary:!0,homeRadius:0,town:n.town,name:Mi[t%Mi.length],clothes:e(t++)}))}spawnResidents(){let t=this.game.properties?.occupiedHomes?.()||[],e=0;for(let n of t){let i=this.game.properties.localPoint(n,.9,1.6),r=new Un(this.world,{x:i.x,z:i.z,rot:n.rot,job:"sit",jobYaw:n.rot,stationary:!0,homeRadius:0,town:n.town,guardProp:n,name:n.owner||"HOMEOWNER",title:"RESIDENT",clothes:kn[(e+++3)%kn.length]});r.homeJob="sit",this.add(r),this.guards.push({npc:r,prop:n})}}spawnDogTrader(){let t=lt.towns.find(i=>i.id==="drygulch")||lt.towns[0],e=t.x+9.5,n=t.z+18.5;this.trader=this.add(new Un(this.world,{x:e,z:n,rot:-.6,town:t.id,name:"OLD MURPHY",title:"DOG TRADER",stationary:!0,clothes:{coat:5917236,shirt:10127978,hat:3089946,pants:3813928,bandana:6969898}})),this.dogPen={x:e,z:n};for(let i=0;i<2;i++){let r=new Ca(this.world,e-1.3+i*2.6,n-1.4,{name:i===0?"BUCK":"SHEP",color:i===0?9069112:4864554});this.dogs.push(r)}}buyDog(t,e=35){if(t.dog)return!1;if(t.player.money<e)return t.hud.message(`Old Murphy wants $${e} for a dog`,"dog-poor","danger"),!1;t.player.money-=e;let n=this.dogs[0];n.owned=!0,n.follow=!0,t.dog=n;for(let i of this.dogs.slice(1))i!==n&&this.world.scene.remove(i.root);return this.dogs=[n],t.hud.message("Bought BUCK the dog \xB7 he will follow you","dog-bought","good"),!0}nearest(t,e=3.6){let n=null,i=e;for(let r of this.npcs){if(!r.alive)continue;let o=Math.hypot(t.x-r.pos.x,t.z-r.pos.z);o<i&&(i=o,n=r)}return n}talk(t,e){let n=e.player,i=e.hud,r=t.shop;if(t.homeowner){i.say(t.name,`${t.guardProp?.name||"This house"} is mine. Step outside if you want to talk.`,4.2);return}if(r==="tailor"){e.openWardrobe?.();return}if(r==="store"){let o=[];for(let a of e.inventory.list()){if(a.def.kind!=="Valuable"&&a.def.kind!=="Provision")continue;let c=0;for(;e.inventory.count(a.id)>0&&a.def.price>0&&(c+=a.def.price,e.inventory.remove(a.id,1),n.addMoney(a.def.price),!(c>4e3)););c>0&&o.push(`${a.def.name} +$${c}`)}o.length?i.message(`Sold \xB7 ${o.join(" \xB7 ")}`,`store-sell-${Math.floor(e.time)}`,"good"):i.message(Ia.store,`store-${Math.floor(e.time/6)}`,"");return}if(r==="saloon"){n.health<n.maxHealth&&n.money>=4?(n.money-=4,n.heal(25),i.message("Whiskey \xB7 +25 health \xB7 \u2212$4",`saloon-${Math.floor(e.time)}`,"good")):i.message(Ia.saloon,`saloon-${Math.floor(e.time/6)}`,"");return}if(r==="gunsmith"){if(n.money>=12){n.money-=12;for(let o of Object.keys(n.ammo))n.addAmmo(o,o==="revolver"?18:o==="rifle"?14:6);i.message("Ammunition restocked \xB7 \u2212$12",`gunshop-${Math.floor(e.time)}`,"good")}else i.message(Ia.gunsmith,`gunshop-${Math.floor(e.time/6)}`,"");return}i.message(Ia[r]||`${t.name}: fine weather for it.`,`talk-${t.name}-${Math.floor(e.time/6)}`,"")}update(t,e){let n=e.player;this.updateGuards(t,e);for(let r of this.npcs){let o=Math.hypot(n.pos.x-r.pos.x,n.pos.z-r.pos.z);r.char.root.visible=o<130||!r.alive,o<95&&r.update(t,e)}for(let r of this.dogs){let o=Math.hypot(n.pos.x-r.pos.x,n.pos.z-r.pos.z);r.root.visible=o<130,(o<95||r===e.dog)&&r.update(t,e)}let i=null;for(let r of lt.towns)if(Math.hypot(n.pos.x-r.x,n.pos.z-r.z)<r.radius+6){i=r;break}this.town=i,i&&!this.visited.has(i.id)&&(this.visited.add(i.id),e.hud.message(`${i.name} \xB7 ${i.blurb}`,`town-${i.id}`,"good"))}updateGuards(t,e){let n=e.player,i=e.properties;if(i)for(let{npc:r,prop:o}of this.guards){if(!r.alive)continue;let a=i.inside(n.pos)===o;if(n.dead){r.standDown();continue}a?(r.outT=0,!r.warning&&!r.hostile?r.startWarning(e):r.warning&&(r.warnT-=t,r.warnT<=0&&r.goHostile(e))):r.hostile?(r.outT+=t,r.outT>2.5&&r.standDown()):r.warning&&r.standDown()}}}});function Uh(s){return new St({color:s,roughness:.95,flatShading:!0})}function Qt(s,t,e,n,i=0,r=0,o=0){let a=new st(new Bt(s,t,e),n);return a.position.set(i,r,o),a.castShadow=!0,a.receiveShadow=!0,a}function gv(s,t){let e=new dt,n=Qt(.62,.72,1.5,s,0,1.02,0);e.add(n);let i=new st(new Bt(.3,.62,.34),s);i.position.set(0,1.55,.55),i.rotation.x=-.32,e.add(i);let r=Qt(.3,.28,.52,s,0,1.82,.78);r.rotation.x=-.12,e.add(r),e.add(Qt(.2,.14,.22,t,0,1.76,1.02));for(let a of[-1,1]){let c=Qt(.1,.22,.08,t,a*.14,1.98,.66);c.rotation.z=a*.5,e.add(c);let h=new st(new sn(.05,.42,4),new St({color:14207144,roughness:.9}));h.position.set(a*.15,2.15,.66),h.rotation.z=a*.35,e.add(h)}let o=[];for(let a of[-1,1])for(let c of[-1,1]){let h=new dt;h.position.set(a*.2,.82,c*.5),h.add(Qt(.11,.82,.12,s,0,-.41,0)),h.add(Qt(.12,.12,.16,t,0,-.82,.02)),e.add(h),o.push({pivot:h,phase:a*c>0?0:Math.PI})}return{g:e,legs:o,tail:null,body:n}}function xv(s,t){let e=new dt,n=Qt(.3,.3,.46,s,0,.25,0);e.add(n);let i=Qt(.24,.24,.26,s,0,.42,.3);e.add(i);for(let a of[-1,1]){let c=Qt(.09,.34,.05,s,a*.08,.66,.24);c.rotation.x=-.15,e.add(c)}e.add(Qt(.08,.06,.04,t,0,.4,.44));let r=[];for(let a of[-1,1])for(let c of[-1,1]){let h=new dt;h.position.set(a*.11,.18,c*.16),h.add(Qt(.07,.2,.08,s,0,-.1,0)),e.add(h),r.push({pivot:h,phase:a*c>0?0:Math.PI})}let o=new st(new Fi(.07,5,4),Uh(15261904));return o.position.set(0,.32,-.25),e.add(o),{g:e,legs:r,tail:o,body:n}}function yv(s,t){let e=new dt,n=Qt(.72,.72,1.35,s,0,.82,0);e.add(n);let i=Qt(.5,.48,.5,s,0,.86,.76);e.add(i),e.add(Qt(.26,.24,.2,t,0,.8,1.02));for(let o of[-1,1]){let a=new st(new sn(.045,.22,4),new St({color:14735036,roughness:.8}));a.position.set(o*.16,.74,1.05),a.rotation.x=-.5,e.add(a);let c=Qt(.12,.16,.06,t,o*.24,1.06,.62);c.rotation.z=o*.3,e.add(c)}let r=[];for(let o of[-1,1])for(let a of[-1,1]){let c=new dt;c.position.set(o*.25,.62,a*.46),c.add(Qt(.15,.62,.16,t,0,-.31,0)),c.add(Qt(.17,.1,.2,t,0,-.6,.02)),e.add(c),r.push({pivot:c,phase:o*a>0?0:Math.PI})}return{g:e,legs:r,tail:null,body:n}}function _v(s,t){let e=new dt,n=Qt(.42,.5,1.15,s,0,.82,0);e.add(n);let i=new st(new Bt(.28,.4,.34),s);i.position.set(0,1.02,.52),i.rotation.x=-.35,e.add(i),e.add(Qt(.32,.3,.42,s,0,1.15,.76)),e.add(Qt(.17,.15,.28,t,0,1.09,1));for(let a of[-1,1]){let c=Qt(.1,.18,.06,t,a*.13,1.36,.68);c.rotation.z=a*.22,e.add(c)}let r=Qt(.12,.12,.6,s,0,.86,-.82);r.rotation.x=.45,e.add(r);let o=[];for(let a of[-1,1])for(let c of[-1,1]){let h=new dt;h.position.set(a*.17,.66,c*.4),h.add(Qt(.1,.66,.11,s,0,-.33,0)),h.add(Qt(.11,.08,.17,t,0,-.65,.03)),e.add(h),o.push({pivot:h,phase:a*c>0?0:Math.PI})}return{g:e,legs:o,tail:r,body:n}}function vv(s,t){let e=new dt,n=Qt(.9,1,1.55,s,0,1.25,0);e.add(n),e.add(Qt(.68,.42,.62,s,0,1.78,.3)),e.add(Qt(.62,.55,.62,s,0,1.5,.95)),e.add(Qt(.3,.28,.34,t,0,1.42,1.32));for(let r of[-1,1]){let o=new st(new Fi(.14,6,5),t);o.position.set(r*.23,1.84,.82),e.add(o)}let i=[];for(let r of[-1,1])for(let o of[-1,1]){let a=new dt;a.position.set(r*.3,.98,o*.5),a.add(Qt(.25,.98,.28,s,0,-.49,0)),a.add(Qt(.28,.12,.34,t,0,-.96,.05)),e.add(a),i.push({pivot:a,phase:r*o>0?0:Math.PI})}return{g:e,legs:i,tail:null,body:n}}function Mv(s,t){let e=new dt,n=Qt(1.05,1,1.9,s,0,1.35,0);e.add(n),e.add(Qt(1,.55,.95,t,0,1.95,.35)),e.add(Qt(.65,.6,.7,t,0,1.38,1.15)),e.add(Qt(.3,.4,.28,t,0,1.08,1.38));for(let r of[-1,1]){let o=new st(new sn(.08,.42,5),new St({color:14208178,roughness:.85}));o.position.set(r*.36,1.62,1.12),o.rotation.z=r*1.2,e.add(o)}let i=[];for(let r of[-1,1])for(let o of[-1,1]){let a=new dt;a.position.set(r*.32,.85,o*.62),a.add(Qt(.21,.86,.23,t,0,-.43,0)),a.add(Qt(.23,.1,.28,t,0,-.83,.02)),e.add(a),i.push({pivot:a,phase:r*o>0?0:Math.PI})}return{g:e,legs:i,tail:null,body:n}}function If(s,t,e,n){let i=s.x-e.x,r=s.y-e.y,o=s.z-e.z,a=i*t.x+r*t.y+o*t.z,c=i*i+r*r+o*o-n*n,h=a*a-c;if(h<0)return null;let l=-a-Math.sqrt(h);return l>0?l:null}var Rf,Cf,La,Pf=Jt(()=>{Me();Ae();Gs();Je();Rf=new S,Cf={deer:{name:"DEER",health:55,speed:7.4,body:[.62,.72,1.5],y:1.02,flee:30,fur:11041870,dark:7031340,loot:["venison","pelt"]},rabbit:{name:"RABBIT",health:20,speed:6.8,body:[.3,.3,.44],y:.24,flee:24,fur:10127984,dark:6969924,loot:["rabbit_meat","rabbit_meat"]},boar:{name:"BOAR",health:95,speed:6.2,body:[.72,.72,1.35],y:.82,flee:0,charge:18,fur:4864556,dark:2760728,loot:["boar_tusk","pelt"]},elk:{name:"ELK",health:125,speed:8.1,body:[.78,.9,1.95],y:1.27,flee:34,fur:9070660,dark:4863266,loot:["elk_meat","pelt"],scale:1.25,hitScale:1.35},wolf:{name:"WOLF",health:62,speed:9.4,body:[.42,.5,1.15],y:.82,flee:0,charge:22,predator:!0,aggro:30,damage:8,attackCd:1.05,fur:7104092,dark:3025704,loot:["wolf_pelt"],hitScale:1},bear:{name:"GRIZZLY BEAR",health:235,speed:6.6,body:[.9,1,1.55],y:1.25,flee:0,charge:26,predator:!0,aggro:22,damage:24,attackCd:1.7,fur:5061162,dark:2365970,loot:["bear_claw","pelt"],hitScale:1.55},bison:{name:"BISON",health:195,speed:7.2,body:[1.05,1,1.9],y:1.35,flee:26,fur:5192492,dark:2760214,loot:["bison_hide","bison_meat"],scale:1.08,hitScale:1.6}};La=class{constructor(t,e={}){let{kind:n="deer",x:i=0,z:r=0,zone:o=null}=e;this.world=t,this.kind=n,this.def=Cf[n]||Cf.deer,this.name=this.def.name,this.zone=o,this.isAnimal=!0,this.health=this.def.health,this.maxHealth=this.def.health,this.alive=!0,this.deadT=0,this.looted=!1,this.hurtT=0,this.pos=new S(i,ut(i,r),r),this.home=new it(i,r),this.yaw=te(0,Math.PI*2),this.speed=0,this.state=(this.def.charge,"graze"),this.wanderT=te(1,5),this.attackCd=0,this.phase=Math.random()*6,this.target=null;let a=Uh(this.def.fur),c=Uh(this.def.dark),h=n==="rabbit"?xv(a,c):n==="boar"?yv(a,c):n==="wolf"?_v(a,c):n==="bear"?vv(a,c):n==="bison"?Mv(a,c):gv(a,c);this.def.scale&&h.g.scale.setScalar(this.def.scale),this.char=h,this.root=h.g,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,t.scene.add(this.root)}update(t,e){if(!this.alive){this.deadT+=t,this.root.rotation.z=Math.min(1.35,this.deadT*3.2),this.root.position.copy(this.pos);return}this.hurtT=Math.max(0,this.hurtT-t),this.attackCd=Math.max(0,this.attackCd-t);let n=e.player,i=n.pos.x-this.pos.x,r=n.pos.z-this.pos.z,o=Math.hypot(i,r),a=0,c=this.state==="charge"||this.hurtT>0,h=this.def.predator&&!n.dead&&o<(this.def.aggro||24),l=this.def.charge&&(c||h)&&o<44;if(this.def.charge&&l)this.state="charge",this.yaw=le(this.yaw,Math.atan2(i,r),4.5,t),a=this.def.speed,ze(this.pos,Math.sin(this.yaw)*a*t,Math.cos(this.yaw)*a*t,.45,this.world),o<2.2&&this.attackCd<=0&&!n.dead&&(this.attackCd=this.def.attackCd||1.3,n.hurt(this.def.damage||12,this.pos),e.particles.dust(new S(n.pos.x,n.pos.y+.8,n.pos.z),5,{size:.3,life:.5}));else if(o<this.def.flee&&this.def.flee>0)this.state="flee",this.yaw=le(this.yaw,Math.atan2(-i,-r),6,t),a=this.def.speed,ze(this.pos,Math.sin(this.yaw)*a*t,Math.cos(this.yaw)*a*t,.35,this.world);else if(this.state="graze",this.wanderT-=t,this.wanderT<=0&&(this.wanderT=te(2,7),this.target=Math.random()<.6?new it(this.home.x+te(-16,16),this.home.y+te(-16,16)):null),this.target){let d=this.target.x-this.pos.x,f=this.target.y-this.pos.z;Math.hypot(d,f)>.8&&Math.hypot(this.pos.x-this.home.x,this.pos.z-this.home.y)<26?(this.yaw=le(this.yaw,Math.atan2(d,f),2.5,t),a=1.1,ze(this.pos,Math.sin(this.yaw)*a*t,Math.cos(this.yaw)*a*t,.35,this.world)):this.target=null}this.pos.y=ut(this.pos.x,this.pos.z),this.speed=a,this.phase+=t*(2+a*2.4);let u=this.kind==="rabbit"?.5:.7;for(let d of this.char.legs)d.pivot.rotation.x=Math.sin(this.phase+d.phase)*u*Math.min(1,a/3);this.kind==="rabbit"&&(this.char.body.position.y=Math.max(0,Math.sin(this.phase*1.6))*.18*Math.min(1,a/3)),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}rayTest(t,e,n){if(!this.alive)return null;let i=this.pos,r=this.def.hitScale||(this.kind==="rabbit"?.3:this.kind==="boar"?1:1.15),o=If(t,e,Rf.set(i.x,i.y+this.def.y+.1,i.z),.55*r),a=If(t,e,Rf.set(i.x,i.y+this.def.y+.55*r,i.z+Math.sin(this.yaw)*.5),.26*r),c=null,h=!1;for(let[l,u]of[[a,!0],[o,!1]])l!==null&&l<=n&&(c===null||l<c)&&(c=l,h=u);return c===null?null:{t:c,head:h}}damage(t,e,n,i){this.alive&&(this.health-=e?t*2.2:t,this.hurtT=.5,this.def.charge&&(this.state="charge"),this.health<=0&&(this.alive=!1,this.deadT=0,this.root.rotation.z=0))}}});var wv,Ev,Da,Lf=Jt(()=>{Pf();Ae();Sr();Je();wv={deer:["venison","pelt"],rabbit:["rabbit_meat"],boar:["boar_tusk","pelt"],elk:["elk_meat","pelt"],wolf:["wolf_pelt"],bear:["bear_claw","pelt"],bison:["bison_hide","bison_meat"]},Ev={deer:5,rabbit:7,boar:4,elk:5,wolf:4,bear:2,bison:5},Da=class{constructor(t){this.game=t,this.world=t.world,this.animals=[],this.zones=lt.hunting.map(e=>({...e,animals:[],respawnT:0}));for(let e of this.zones)for(let n=0;n<(Ev[e.game]||4);n++)this.spawn(e);for(let e=0;e<4;e++){let n=-40+te(-60,60),i=300+te(-40,60);this.addAnimal("deer",n,i,null)}}addAnimal(t,e,n,i){let r=new La(this.world,{kind:t,x:e,z:n,zone:i});return this.animals.push(r),this.game.extraTargets.push(r),i&&i.animals.push(r),r}spawn(t){let e=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*(t.radius-10),i=t.x+Math.sin(e)*n,r=t.z+Math.cos(e)*n;return this.addAnimal(t.game,i,r,t)}zoneAt(t,e){let n=null,i=1/0;for(let r of this.zones){let o=Math.hypot(t-r.x,e-r.z);o<r.radius&&o<i&&(i=o,n=r)}return n}update(t,e){let n=e.player;for(let i of this.animals){let r=Math.hypot(n.pos.x-i.pos.x,n.pos.z-i.pos.z);i.root.visible=r<160||i.deadT>0,!(r>105&&i.alive)&&(i.update(t,e),!i.alive&&!i.looted&&(i.looted=!0,this.collect(i,e)),!i.alive&&i.deadT>60&&(i.removeMe=!0))}if(this.animals.some(i=>i.removeMe)){for(let i of this.animals){if(!i.removeMe)continue;this.world.scene.remove(i.root),i.zone&&(i.zone.animals=i.zone.animals.filter(o=>o!==i));let r=e.extraTargets.indexOf(i);r>=0&&e.extraTargets.splice(r,1)}this.animals=this.animals.filter(i=>!i.removeMe)}for(let i of this.zones){if(i.animals.some(r=>r.alive)){i.respawnT=0;continue}i.respawnT+=t,i.respawnT>50&&(i.respawnT=0,this.spawn(i))}}collect(t,e){let n=e.inventory,i=wv[t.kind]||[],r=[];for(let o of i)o==="pelt"&&Math.random()<.45||n.add(o,1)>0&&r.push(ni[o].name);r.length?e.hud.message(`Hunted ${t.name} \xB7 ${r.join(", ")}`,`hunt-${t.kind}-${e.time}`,"good"):e.hud.message(`${t.name} down \xB7 satchel is full`,`hunt-full-${e.time}`,"danger")}nearestHostile(t,e=60){let n=null,i=e;for(let r of this.animals){if(!r.alive||!r.def.charge)continue;let o=r.pos.distanceTo(t);o<i&&(i=o,n=r)}return n}}});function Nf(s,t,e,n=.9){for(let i of s.buildings){let r=Math.cos(i.rot||0),o=Math.sin(i.rot||0),a=t-i.x,c=e-i.z,h=a*r-c*o,l=a*o+c*r;if(Math.abs(h)<i.w/2+n&&Math.abs(l)<i.d/2+n)return!0}for(let i of s.colliders)if(Math.hypot(t-i.x,e-i.z)<(i.r||.4)+n)return!0;return!1}function Uf(s,t,e){if(!Nf(s,t,e))return{x:t,z:e};for(let n=1;n<=4;n++)for(let i=0;i<8;i++){let r=i/8*Math.PI*2,o=t+Math.cos(r)*n*1.7,a=e+Math.sin(r)*n*1.7;if(!Nf(s,o,a))return{x:o,z:a}}return{x:t,z:e}}var bv,Df,Na,Of=Jt(()=>{Ae();br();Je();bv=[{town:"crowrest",name:"CROW'S REST CUTTHROAT",warning:"Crow's Rest cutthroats have marked your purse",spots:[[1,13],[5,19],[-4,21]],bandana:8006946},{town:"redwater",name:"REDWATER RIVER PIRATE",warning:"River pirates are watching you from the Redwater street",spots:[[1,12],[6,18],[-4,19]],bandana:4151914},{town:"brimstone",name:"BRIMSTONE RUSTLER",warning:"Brimstone rustlers do not like strangers",spots:[[1,11],[5,16],[-4,18]],bandana:6965794}],Df=["ROAD AGENT","COACH ROBBER","TRAIL CUTTHROAT","DUST RIDER"];Na=class{constructor(t){this.game=t,this.world=t.world,this.crews=[],this.road=[],this.roadCd=14,this.roadT=0;for(let e of bv){let n=lt.towns.find(r=>r.id===e.town);if(!n)continue;let i={cfg:e,tw:n,members:[],respawnT:0,noticed:!1};this.crews.push(i),this.spawnCrew(i)}}makeBandit(t,e,n,i={}){let r=this.game,o=Wi(this.world,{x:e,z:n,type:"bandit",name:t,patrol:i.patrol||null,facing:i.facing??te(0,Math.PI*2),reward:i.reward??28,coat:i.coat??null,hat:i.hat??null,bandana:i.bandana??null});return r.enemies.push(o),o}spawnCrew(t){let e=t.tw;t.members=[],t.respawnT=0,t.noticed=!1,t.cfg.spots.forEach(([n,i],r)=>{let o=Uf(this.world,e.x+n,e.z+i),a=[{x:o.x,z:o.z},{x:e.x+n+(r<2?1.4:-1.2),z:e.z+i+(r<2?2:-1.5)}],c=this.makeBandit(t.cfg.name,o.x,o.z,{patrol:a,bandana:t.cfg.bandana,reward:30});c.townCrew=t,t.members.push(c)})}startRoadAmbush(t){let e=2+(Math.random()<.45?1:0),n=t.mounted?t.horse.root.rotation.y:t.camYaw,i=t.mounted&&t.horseSpeed<-.5?-1:1,r=n+(i<0?Math.PI:0);this.road=[];for(let o=0;o<e;o++){let a=(o-(e-1)/2)*3.4,c=Math.cos(r)*a,h=24+o*2.5,l=t.pos.x+Math.sin(r)*h+c,u=t.pos.z+Math.cos(r)*h-Math.sin(r)*a,d=Uf(this.world,l,u),f=this.makeBandit(Df[Math.floor(Math.random()*Df.length)],d.x,d.z,{reward:32,facing:Math.atan2(t.pos.x-d.x,t.pos.z-d.z)});f.state="alert",f.alertT=te(.7,1.2),f.lastSeen.copy(t.pos),f.roadBandit=!0,this.road.push(f)}this.roadT=0,this.game.hud.message(`Road agents ahead \xB7 ${e} of them have seen you`,`road-ambush-${Math.floor(this.game.time)}`,"danger")}update(t,e){let n=e.player;if(!n||n.dead)return;for(let a of this.crews){let c=a.tw,h=Math.hypot(n.pos.x-c.x,n.pos.z-c.z);!a.noticed&&h<c.radius+8&&(a.noticed=!0,e.hud.message(a.cfg.warning,`crew-${a.cfg.town}`,"danger"));let l=0;for(let u of a.members)!u.alive||u.removeMe||(l++,Math.hypot(u.pos.x-c.x,u.pos.z-c.z)>125&&(this.world.scene.remove(u.char.root),u.removeMe=!0));l===0&&(a.respawnT||(a.respawnT=150),a.respawnT-=t,a.respawnT<=0&&h>c.radius+45&&this.spawnCrew(a))}let i=this.road.filter(a=>a.alive&&!a.removeMe).length;if(this.road.length&&i===0&&(this.road=[],this.roadCd=55+te(0,30)),this.road.length){this.roadT+=t;for(let a of this.road)!a.alive||a.removeMe||this.roadT>24&&a.pos.distanceTo(n.pos)>185&&(this.world.scene.remove(a.char.root),a.removeMe=!0)}this.roadCd-=t;let r=lt.towns.some(a=>Math.hypot(n.pos.x-a.x,n.pos.z-a.z)<a.radius+26),o=n.mounted&&Math.abs(n.horseSpeed)>2.5;(!o||r)&&(this.roadCd=Math.max(this.roadCd,4)),!r&&o&&i===0&&this.roadCd<=0&&!e.paused&&!e.sheet&&this.startRoadAmbush(n)}}});function Oa(s){return lt.towns.find(t=>t.id===s)}function Tv(s,t,e,n){return Math.hypot(s-e,t-n)}var zf,Ff,Sv,Ua,Ar,za,Bf=Jt(()=>{Me();Ae();br();Us();Gi();zf=[{town:"drygulch",o:[10,27]},{town:"crowrest",o:[10,27]},{town:"copperflat",o:[10,27]},{town:"redwater",o:[-11,36]},{town:"brimstone",o:[11,34]}],Ff=[0,33],Sv=["bounty","delivery","labor","gather","salvage"],Ua=["CUTTER JONES","ROAN MERCER","DUTCH ELAM","SILAS PIKE","GRACE TULL","BERRY MOSS"],Ar=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);za=class{constructor(t){this.game=t,this.world=t.world,this.boards=[],this.active=null,this.board=null,this.seq=0,this.hudCache="",this.offerCache=new Map,this.dom=this.makeHud(),this.marker=this.makeMarker(),this.buildBoards(),this.buildLaborYard(),this.renderHud(!0)}makeHud(){let t=document.createElement("div");return t.id="job-hud",t.className="hidden",t.innerHTML='<div class="job-kicker">CONTRACT</div><div id="job-title"></div><div id="job-objective"></div><div class="job-pay" id="job-pay"></div>',(document.getElementById("hud")||document.body).appendChild(t),t}makeMarker(){let t=new dt,e=new nn({color:16765834,transparent:!0,opacity:.34,depthWrite:!1,side:fe,blending:Bn}),n=new st(new jt(.34,.9,26,10,1,!0),e);n.position.y=13,t.add(n);let i=new st(new As(.55),new nn({color:16768926}));return i.position.y=2.2,t.add(i),t.visible=!1,this.world.scene.add(t),t}buildBoards(){let t=Ot(4994850),e=Ot(13350538);for(let n of zf){let i=Oa(n.town);if(!i)continue;let r=i.x+n.o[0],o=i.z+n.o[1],a=ut(r,o),c=Math.atan2(-n.o[0],-n.o[1]),h=new dt;h.position.set(r,a,o),h.rotation.y=c,h.add(N(.16,2.5,.16,t,-1.25,1.25,0)),h.add(N(.16,2.5,.16,t,1.25,1.25,0)),h.add(N(3.2,1.5,.14,t,0,1.85,0));let l=new st(new ve(3,1.32),new St({map:pn("HELP WANTED",{bg:"#d6c49c",fg:"#38220f",sub:"JOBS \xB7 PAY ON COMPLETION"}),roughness:.92,side:fe}));l.position.set(0,1.85,.081),h.add(l);for(let u=0;u<4;u++){let d=N(.5,.62,.02,e,-.95+u*.64,1.5,.09);d.rotation.z=(u%2?1:-1)*.04,h.add(d)}this.world.scene.add(h),this.world.colliders.push({x:r,z:o,r:1.35,h:1.4}),this.boards.push({id:`jobs-${n.town}`,town:i,x:r,z:o,rot:c,group:h,offers:null})}}buildLaborYard(){let t=Ot(7032110);this.yard=[];for(let e of zf){let n=Oa(e.town);if(!n)continue;let i=n.x+Ff[0],r=n.z+Ff[1],o=ut(i,r),a=new dt;a.position.set(i,o,r),a.add(N(1.3,.7,.9,t,-1.5,.35,0)),a.add(N(1,.55,.8,t,.9,.28,-.5)),a.add(N(.7,.7,.7,t,1.7,.35,.8));let c=N(.12,1.9,.12,t,0,.95,1.5);a.add(c),this.world.scene.add(a),this.yard.push({town:n,x:i,z:r,group:a})}}boardForTown(t){return this.boards.find(e=>e.town.id===t)||null}offersFor(t){return this.offerCache.has(t.id)||this.offerCache.set(t.id,this.makeOffers(t)),this.offerCache.get(t.id)}makeOffers(t){let e=t.town;return[...Sv].sort(()=>Math.random()-.5).slice(0,3).map(i=>{let r={bounty:70+Math.round(Math.random()*30),delivery:35+Math.round(Math.random()*15),labor:28+Math.round(Math.random()*16),gather:55+Math.round(Math.random()*15),salvage:50+Math.round(Math.random()*20)}[i],o={id:`offer-${e.id}-${i}-${++this.seq}`,type:i,pay:r,boardId:t.id,boardTown:e.id};if(i==="bounty"){let c=this.outdoorSpot(e);return{...o,name:Ua[Math.floor(Math.random()*Ua.length)],x:c.x,z:c.z,title:`BOUNTY \xB7 ${Ua[Math.floor(Math.random()*Ua.length)]}`,desc:"A wanted rider was seen at a camp outside town. Put him down."}}if(i==="delivery"){let c=this.boards.filter(l=>l.town.id!==e.id),h=c[Math.floor(Math.random()*c.length)];return{...o,destId:h.town.id,title:"DELIVERY \xB7 SEALED VALISE",desc:`Carry a sealed valise to the job board in ${h.town.name}.`}}if(i==="labor")return{...o,work:12,title:"DAY LABOR \xB7 SOUTH YARD",desc:"Load freight in the south yard. Hold E beside the crates until the work is done."};if(i==="gather")return{...o,need:2,title:"SUPPLY \xB7 TWO PELTS",desc:"Bring two pelts from any animal to the board. The store pays on delivery."};let a=this.outdoorSpot(e);return{...o,x:a.x,z:a.z,need:3,title:"FREIGHT \xB7 LOST WAGON",desc:"Three crates fell off a freight wagon. Load them before the scavengers do."}})}outdoorSpot(t){let e=null;for(let n=0;n<40;n++){let i=Math.random()*Math.PI*2,r=70+Math.random()*55,o=t.x+Math.cos(i)*r,a=t.z+Math.sin(i)*r;if(Math.hypot(o,a)>lt.radius-20||!lt.towns.every(l=>Tv(o,a,l.x,l.z)>l.r+18))continue;let h=ut(o,a);(!e||h>e.h)&&(e={x:o,z:a,h})}return e||{x:t.x+90,z:t.z+60,h:ut(t.x+90,t.z+60)}}open(t,e){this.board=e||this.boardForTown(t.townSystem.currentTownId?.())||this.boards[0],t.openSheet("jobs")}renderSheet(){let t=document.getElementById("jobs-body"),e=document.getElementById("jobs-title"),n=document.getElementById("jobs-cash");if(!t)return;let i=this.game;if(n&&(n.textContent=`$${i.player.money.toFixed(2)}`),e&&(e.textContent=this.board?`${this.board.town.name} \xB7 JOB BOARD`:"JOB BOARD"),t.innerHTML="",this.active){let r=this.active,o=document.createElement("div");o.className="job-card active",o.innerHTML=`<div class="job-card-top"><span class="job-type">IN PROGRESS</span><span class="job-pay">$${r.pay}</span></div>
        <h3>${Ar(r.title)}</h3><p>${Ar(r.desc)}</p><p class="job-note">${Ar(this.objectiveText())}</p>
        <button class="btn ghost" data-abandon>ABANDON CONTRACT</button>`,o.querySelector("[data-abandon]").onclick=()=>{this.abandon(),this.renderSheet()},t.appendChild(o);return}if(!this.board){t.innerHTML='<p class="job-empty">Find a HELP WANTED board in town to take work.</p>';return}for(let r of this.offersFor(this.board)){let o=document.createElement("div");o.className="job-card",o.innerHTML=`<div class="job-card-top"><span class="job-type">${r.type.toUpperCase()}</span><span class="job-pay">$${r.pay}</span></div>
        <h3>${Ar(r.title)}</h3><p>${Ar(r.desc)}</p>
        <button class="btn" data-accept="${r.id}">TAKE WORK</button>`,o.querySelector("[data-accept]").onclick=()=>{this.accept(r.id,this.board),this.renderSheet()},t.appendChild(o)}}accept(t,e){if(this.active||!e)return!1;let n=this.offersFor(e).find(r=>r.id===t);if(!n)return!1;let i={...n,started:this.game.time,progress:0,got:0,crates:[]};if(i.type==="gather"&&(i.got=Math.min(i.need,this.game.inventory.count("pelt"))),this.active=i,i.type==="bounty"){let r=[];for(let a=0;a<3;a++){let c=a/3*Math.PI*2;r.push({x:i.x+Math.cos(c)*3.5,z:i.z+Math.sin(c)*3.5})}let o=Wi(this.world,{x:i.x,z:i.z,type:"bandit",name:i.name,patrol:r,reward:0,gangName:"WANTED RIDER",bandana:2960685});o.state="patrol",this.game.enemies.push(o),i.enemy=o}else i.type==="salvage"&&this.spawnCrates(i);return this.game.audio?.ui?.("good"),this.game.hud.message(`Contract taken \xB7 ${i.title}`,`job-${i.id}`,"good"),this.markDirty(),this.renderSheet(),this.game.closeSheet?.(),!0}spawnCrates(t){let e=[];for(let i=0;i<t.need;i++){let r=Math.random()*Math.PI*2,o=3+Math.random()*7,a=t.x+Math.cos(r)*o,c=t.z+Math.sin(r)*o;Math.hypot(a,c)>lt.radius-10&&(a=t.x,c=t.z+i*3),e.push({x:a,z:c})}let n=Ot(8018486);for(let i of e){let r=new dt;r.position.set(i.x,ut(i.x,i.z),i.z),r.rotation.y=Math.random()*Math.PI,r.add(N(.9,.75,.9,n,0,.38,0)),r.add(N(.98,.08,.98,Ot(4074008),0,.79,0)),this.world.scene.add(r),t.crates.push({x:i.x,z:i.z,group:r,got:!1})}}nearestCrate(t,e){let n=null,i=2.6;for(let r of t.crates){if(r.got)continue;let o=Math.hypot(e.x-r.x,e.z-r.z);o<i&&(i=o,n=r)}return n}nearLabor(t,e){let n=this.yard.find(i=>i.town.id===e.boardTown);return n&&Math.hypot(t.x-n.x,t.z-n.z)<3.2?n:null}interaction(t){let e=this.active,n=t.pos;if(e){if(e.type==="delivery"){let i=this.boardForTown(e.destId);if(i&&Math.hypot(n.x-i.x,n.z-i.z)<3.6)return{text:"Deliver the valise",action:()=>this.finish(!0)}}if(e.type==="gather"){let i=this.boardForTown(e.boardTown);if(i&&Math.hypot(n.x-i.x,n.z-i.z)<3.6)return{text:e.got>=e.need?`Turn in ${e.got} pelts \xB7 $${e.pay}`:`Need ${e.need-e.got} more pelt${e.need-e.got===1?"":"s"} \xB7 ${e.got}/${e.need}`,action:()=>{e.got>=e.need&&this.finish(!0)}}}if(e.type==="salvage"){let i=this.nearestCrate(e,n);if(i)return{text:`Load freight \xB7 ${e.got}/${e.need}`,action:()=>this.collectCrate(i,e)}}if(e.type==="labor"&&this.nearLabor(n,e))return{text:`Hold E to work the yard \xB7 ${Math.round(e.progress/e.work*100)}%`,action:()=>{}}}for(let i of this.boards)if(Math.hypot(n.x-i.x,n.z-i.z)<3.6)return e||this.offersFor(i),{text:e?"Check active contract":"Read the job board",action:()=>this.open(this.game,i)};return null}collectCrate(t,e){t.got||e!==this.active||(t.got=!0,e.got++,this.world.scene.remove(t.group),this.game.audio?.ui?.("good"),e.got>=e.need?this.finish(!0):this.game.hud.message(`Freight loaded \xB7 ${e.got}/${e.need}`,`job-load-${e.id}`,"good"),this.markDirty())}update(t){let e=this.active,n=this.game.time||0;if(this.marker.rotation.y=n*.8,!e){this.marker.visible=!1,this.renderHud();return}let i=this.game.player,r=null;if(e.type==="bounty"){if(!e.enemy||!e.enemy.alive){this.finish(!1);return}r=e.enemy.pos}else if(e.type==="delivery"){let o=this.boardForTown(e.destId);o&&(r=o)}else if(e.type==="gather")e.got=Math.min(e.need,this.game.inventory.count("pelt")),r=this.boardForTown(e.boardTown);else if(e.type==="salvage"){let o=e.crates.find(a=>!a.got);if(r=o||null,!o){this.finish(!1);return}}else e.type==="labor"&&(r=this.yard.find(o=>o.town.id===e.boardTown),this.nearLabor(i.pos,e)&&!i.dead&&!i.mounted&&this.game.input.down("interact")&&!this.game.sheet&&(e.progress=Math.min(e.work,e.progress+t),e.progress>=e.work&&this.finish(!0)));r?(this.marker.visible=!0,this.marker.position.set(r.x,ut(r.x,r.z)+.1,r.z)):this.marker.visible=!1,this.renderHud()}finish(t){let e=this.active;if(e){if(e.type==="gather"){if(!t||this.game.inventory.count("pelt")<e.need)return;this.game.inventory.remove("pelt",e.need)}e.type==="delivery"&&t&&(this.game.inventory.add("pocketwatch",1,!0)||this.game.inventory.add("nugget",1,!0)),e.type==="bounty"&&e.enemy&&(this.game.enemies=this.game.enemies.filter(n=>n!==e.enemy),this.world.scene.remove(e.enemy.char.root));for(let n of e.crates)this.world.scene.remove(n.group);this.game.player.addMoney?this.game.player.addMoney(e.pay):this.game.player.money+=e.pay,this.game.story?.onJobDone?.(e),this.game.hud.message(`Contract complete \xB7 ${e.title} \xB7 +$${e.pay}`,`job-done-${e.id}`,"good"),this.game.audio?.ui?.("good"),this.active=null,this.marker.visible=!1,this.markDirty(),this.game.sheet==="jobs"&&this.renderSheet()}}abandon(){let t=this.active;if(t){t.enemy&&(this.game.enemies=this.game.enemies.filter(e=>e!==t.enemy),this.world.scene.remove(t.enemy.char.root));for(let e of t.crates)this.world.scene.remove(e.group);this.game.hud.message("Contract abandoned",`job-abandon-${t.id}`,"danger"),this.active=null,this.marker.visible=!1,this.markDirty()}}markDirty(){this.hudCache=""}objectiveText(){let t=this.active;return t?t.type==="bounty"?"Ride to the marked camp and kill the wanted rider.":t.type==="delivery"?`Deliver the valise to the job board in ${Oa(t.destId)?.name||t.destId}.`:t.type==="labor"?`Hold E by the crates in the south yard \xB7 ${Math.round(t.progress/t.work*100)}%`:t.type==="gather"?`Bring ${t.need} pelts to the ${Oa(t.boardTown)?.name||t.boardTown} board \xB7 ${t.got}/${t.need}`:`Load the lost freight \xB7 ${t.got}/${t.need}`:""}renderHud(t){let e=this.active;if(!e){this.hudCache!=="none"&&(this.hudCache="none",this.dom.classList.add("hidden"));return}let n=`${e.id}|${e.got}|${Math.round(e.progress/(e.work||1)*100)}|${e.enemy?e.enemy.health:0}`;if(!t&&n===this.hudCache)return;this.hudCache=n,this.dom.classList.remove("hidden");let i=document.getElementById("job-title"),r=document.getElementById("job-objective"),o=document.getElementById("job-pay");i&&(i.textContent=e.title),r&&(r.textContent=this.objectiveText()),o&&(o.textContent=`PAY $${e.pay}`)}hasActive(){return!!this.active}}});function Oh(s,t){if(!s)return;let e=s.getContext("2d"),n=s.width,i=26,o=(n-i*2)/lt.size,a=v=>i+(v+lt.size/2)*o,c=v=>i+(v+lt.size/2)*o;e.clearRect(0,0,n,n),e.fillStyle="#d9c9a4",e.fillRect(0,0,n,n),e.save();for(let v=0;v<900;v++)e.fillStyle=`rgba(90,64,38,${.02+Math.random()*.035})`,e.fillRect(Math.random()*n,Math.random()*n,1+Math.random()*2,1);e.restore();let h=a(0),l=c(0),u=lt.radius*o;e.save(),e.strokeStyle="rgba(90,64,38,.55)",e.lineWidth=1.4;for(let v=0;v<46;v++){let _=v/46*Math.PI*2,M=h+Math.cos(_)*(u+6),L=l+Math.sin(_)*(u+6);e.beginPath(),e.moveTo(M-7,L+5),e.lineTo(M,L-9-v%3*3),e.lineTo(M+7,L+5),e.closePath(),e.stroke()}e.restore(),e.beginPath(),e.strokeStyle="rgba(58,86,104,.6)",e.lineWidth=2;for(let v=-lt.radius;v<=lt.radius;v+=6){let _=Math.sin(v*.014)*34+Math.sin(v*.052)*7+12;v===-lt.radius?e.moveTo(a(_),c(v)):e.lineTo(a(_),c(v))}e.stroke(),e.strokeStyle="rgba(74,52,32,.45)",e.setLineDash([7,6]),e.lineWidth=1.6;for(let v=0;v<lt.towns.length;v++)for(let _=v+1;_<lt.towns.length;_++){let M=lt.towns[v],L=lt.towns[_];e.beginPath(),e.moveTo(a(M.x),c(M.z)),e.lineTo(a(L.x),c(L.z)),e.stroke()}e.setLineDash([]);for(let v of lt.hunting)e.beginPath(),e.fillStyle="rgba(88,112,64,.18)",e.strokeStyle="rgba(58,78,42,.55)",e.lineWidth=1.2,e.ellipse(a(v.x),c(v.z),v.radius*o,v.radius*o,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="rgba(48,62,34,.9)",e.font="600 9px Georgia, serif",e.textAlign="center",e.fillText(v.name,a(v.x),c(v.z)+3);for(let v of lt.towns){let _=a(v.x),M=c(v.z);e.beginPath(),e.fillStyle="rgba(196,150,74,.32)",e.strokeStyle="rgba(60,38,20,.8)",e.lineWidth=1.6,e.arc(_,M,Math.max(9,v.radius*o*.5),0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#3a2414",e.font="700 10px Georgia, serif",e.textAlign="center",e.fillText(v.name,_,M-13);let L=t.townSystem?.visited?.has(v.id);e.font="italic 8px Georgia, serif",e.fillStyle="rgba(58,36,20,.7)",e.fillText(L?"known":"unvisited",_,M+19)}for(let v of t.jobs?.boards||[]){let _=a(v.x),M=c(v.z);e.fillStyle="#d8b26a",e.strokeStyle="#3a2414",e.lineWidth=1,e.fillRect(_-3.5,M-3.5,7,7),e.strokeRect(_-3.5,M-3.5,7,7),e.fillStyle="#2a1a0c",e.font="700 6px Georgia, serif",e.textAlign="center",e.fillText("J",_,M+2.2)}for(let v of t.properties?.list||[]){let _=a(v.x),M=c(v.z);e.save(),e.translate(_,M),e.rotate(Math.PI/4),e.fillStyle=v.owned?"#c8963c":v.occupied?"#8a3524":"rgba(60,38,20,.15)",e.strokeStyle="#3a2414",e.lineWidth=1.3,e.fillRect(-4,-4,8,8),e.strokeRect(-4,-4,8,8),v.occupied&&(e.fillStyle="#f0d8b0",e.fillRect(-1.4,-1.4,2.8,2.8)),e.restore()}let d=lt.camp;e.fillStyle="#7a2f1e",e.beginPath(),e.moveTo(a(d.x),c(d.y)-5),e.lineTo(a(d.x)+5,c(d.y)+4),e.lineTo(a(d.x)-5,c(d.y)+4),e.closePath(),e.fill(),e.fillStyle="#3a2414",e.font="italic 8px Georgia, serif",e.textAlign="center",e.fillText("CAMP",a(d.x),c(d.y)+15);let f=t.jobs?.active?t.jobs.marker.position:null;f&&(e.strokeStyle="#7a5a1e",e.lineWidth=2,e.setLineDash([4,3]),e.beginPath(),e.arc(a(f.x),c(f.z),9,0,Math.PI*2),e.stroke(),e.setLineDash([]));let m=t.story?.marker;m&&(e.strokeStyle="#a8341e",e.lineWidth=2,e.beginPath(),e.arc(a(m.x),c(m.z),7,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(a(m.x)-11,c(m.z)),e.lineTo(a(m.x)+11,c(m.z)),e.moveTo(a(m.x),c(m.z)-11),e.lineTo(a(m.x),c(m.z)+11),e.stroke());let x=t.player,p=(x.horseCalled,x.horse.root.position);e.fillStyle="rgba(58,36,20,.75)",e.beginPath(),e.arc(a(p.x),c(p.z),3,0,Math.PI*2),e.fill(),t.dog&&(e.fillStyle="rgba(120,70,32,.9)",e.beginPath(),e.arc(a(t.dog.pos.x),c(t.dog.pos.z),2.5,0,Math.PI*2),e.fill());let g=x.camYaw;e.save(),e.translate(a(x.pos.x),c(x.pos.z)),e.rotate(-g),e.fillStyle="#1e140c",e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.restore(),e.fillStyle="#1e140c",e.font="700 9px Georgia, serif",e.textAlign="center",e.fillText("YOU",a(x.pos.x),c(x.pos.z)+18),e.strokeStyle="rgba(58,36,20,.65)",e.lineWidth=2,e.strokeRect(i*.5,i*.5,n-i,n-i)}var Hf=Jt(()=>{Ae()});function Fa(s){let t=document.getElementById("wardrobe-grid");if(!t)return;let e=s.player,n=document.getElementById("wardrobe-money");n&&(n.textContent=`$${e.money.toFixed(2)}`);let i=e.inside||"ON THE TRAIL",r=document.getElementById("wardrobe-kicker");r&&(r.textContent=i),t.innerHTML=Vs.map(o=>{let a=e.ownedOutfits.has(o.id),c=e.outfit===o.id,h=[o.coat,o.shirt,o.hat,o.pants,o.bandana].map(l=>`<i style="background:${Av(l)}"></i>`).join("");return`<div class="inv-item outfit-card${c?" worn":""}">
      <div class="inv-top">
        <span class="inv-glyph outfit-swatch">${h}</span>
        <span class="inv-name">${o.name}<span class="inv-kind">${a?"OWNED":`$${o.price}`}</span></span>
      </div>
      <div class="inv-desc">${o.desc}</div>
      <div class="inv-actions">
        ${c?'<button class="mini-btn" disabled>WEARING</button>':a?`<button class="mini-btn" data-outfit="${o.id}">WEAR</button>`:`<button class="mini-btn" data-buy-outfit="${o.id}">BUY $${o.price}</button>`}
      </div>
    </div>`}).join("")}var Av,kf=Jt(()=>{Sh();Av=s=>`#${s.toString(16).padStart(6,"0")}`});var Cv=qf(()=>{Me();Ae();Pu();Du();Mh();qu();ju();Ah();lf();hf();uf();ff();mf();xf();Sr();yf();Mf();wf();Af();Lf();Of();Bf();Hf();kf();Je();Ae();var zh=document.getElementById("viewport"),Gf=new URLSearchParams(location.search).has("fast");window.addEventListener("error",s=>{let t=document.getElementById("boot-error");t&&(t.classList.remove("hidden"),t.textContent=`JS error: ${s.message} @ ${s.filename}:${s.lineno}`),document.title="ERR "+s.message});window.addEventListener("unhandledrejection",s=>{let t=document.getElementById("boot-error");t&&(t.classList.remove("hidden"),t.textContent=`Unhandled: ${s.reason}`),document.title="ERR "+s.reason});function Rv(){let s=new Lo({canvas:zh,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Gf?1:Math.min(window.devicePixelRatio||1,1.8)),s.setSize(window.innerWidth,window.innerHeight),s.shadowMap.enabled=!Gf,s.shadowMap.type=Zl,s.outputColorSpace=_e,s.toneMapping=jl,s.toneMappingExposure=1.18;let t=new No,e=new Xe(68,window.innerWidth/window.innerHeight,.08,1400),n=new ca(t,s),i={scene:t,colliders:[],windows:[],buildings:[],boxes:[],spinners:[],fires:[],campPos:null,shopSpots:[],interiors:[],houses:[]},r=Ru();t.add(r);let o=_i(20260822);Cu(t,i.colliders,o),Xu(i),$u(i),Ku(i),Zu(i),Ju(i),Yu(i);let a=new Ra(i);Lu(t,i);let c=new ya(zh),h=new va,l=new _a(t),u=new wa,d=new xa(i,e,c,h,l),f=new nn({color:16764800,transparent:!0,opacity:.22,depthWrite:!1,blending:Bn,side:fe}),m=new st(new jt(.55,1.4,26,12,1,!0),f);m.visible=!1,t.add(m);let x=new st(new As(.42,0),new nn({color:16768927}));x.visible=!1,t.add(x);let p={scene:t,camera:e,renderer:s,world:i,sky:n,player:d,input:c,audio:h,particles:l,hud:u,enemies:[],extraTargets:[],sheet:null,dog:null,properties:a,state:"menu",paused:!1,time:0,deathT:0,deathShown:!1,transition:0,onEnemyShot(){}};p.story=new Ea(p),d.game=p,p.inventory=new ba(d),p.gangs=new Sa(p),p.playerGang=new Aa(p),p.townSystem=new Pa(p),p.hunting=new Da(p),p.encounters=new Na(p),p.jobs=new za(p);let g=new Qo;function v(){p.state!=="play"&&(h.unlock(),u.showScreen(null),p.state="play",p.paused=!1,u.letterbox(!1),p.started||(p.started=!0,p.story.start(),p.gangs.setup(),u.message("Click to capture the mouse","lockhint","")),_())}function _(){window.matchMedia("(pointer: coarse)").matches||c.lock()}function M(P){if(!(p.state!=="play"||p.paused||p.player.dead)){if(p.sheet=P,c.unlock(),P==="inventory")u.renderInventory(p);else if(P==="gang")u.renderGang(p);else if(P==="wardrobe")Fa(p);else if(P==="jobs")p.jobs.renderSheet();else if(P==="map-sheet"){Oh(document.getElementById("map-canvas"),p);let C=document.getElementById("map-where");C&&(C.textContent=p.townSystem?.town?.name||"THE COUNTY")}document.getElementById(P)?.classList.remove("hidden"),u.hint(!1)}}function L(){M("wardrobe")}p.openWardrobe=L,p.openSheet=M,p.closeSheet=I;function I(){p.sheet&&(document.getElementById(p.sheet)?.classList.add("hidden"),p.sheet=null,p.state==="play"&&!p.paused&&_())}function R(P){if(p.state!=="play")return;let C=P!==void 0?P:!p.paused;p.paused=C,C?(u.showScreen("pause"),c.unlock()):(u.showScreen(null),_())}document.getElementById("btn-start")?.addEventListener("click",v),document.getElementById("btn-controls")?.addEventListener("click",()=>{document.getElementById("controls-panel")?.classList.toggle("hidden")}),document.getElementById("btn-resume")?.addEventListener("click",()=>R(!1)),document.getElementById("btn-restart")?.addEventListener("click",()=>window.location.reload()),document.getElementById("btn-again")?.addEventListener("click",()=>window.location.reload()),document.getElementById("btn-respawn")?.addEventListener("click",()=>D()),zh.addEventListener("click",()=>{p.state==="play"&&!p.paused&&!p.sheet&&_()}),document.getElementById("inventory")?.addEventListener("click",P=>{let C=P.target.closest("[data-use]");if(C){p.inventory.use(C.dataset.use),u.renderInventory(p);return}let V=P.target.closest("[data-sell]");if(V){p.inventory.sell(V.dataset.sell),u.renderInventory(p);return}P.target.closest("#btn-inv-close")&&I()}),document.getElementById("jobs")?.addEventListener("click",P=>{P.target.closest("#btn-jobs-close")&&I()}),document.getElementById("wardrobe")?.addEventListener("click",P=>{let C=P.target.closest("[data-outfit]");if(C){p.player.applyOutfit(C.dataset.outfit),Fa(p),u.message(`Dressed as ${C.textContent.trim().toLowerCase()}`,`outfit-${C.dataset.outfit}`,"good");return}let V=P.target.closest("[data-buy-outfit]");if(V){let B=V.dataset.buyOutfit;p.player.buyOutfit(B)?u.message("New outfit bought and worn",`outfit-buy-${B}`,"good"):u.message("Not enough money for that outfit","outfit-poor","danger"),Fa(p);return}P.target.closest("#btn-wardrobe-close")&&I()}),document.getElementById("map-sheet")?.addEventListener("click",P=>{P.target.closest("#btn-map-close")&&I()}),document.getElementById("gang")?.addEventListener("click",P=>{let C=P.target.closest("[data-color]");if(C){p.playerGang.setSwatch(Number(C.dataset.color)),u.renderGang(p);return}if(P.target.closest("#btn-found-gang")){let V=document.getElementById("gang-name-input")?.value||"";p.playerGang.found(V)&&(u.renderGang(p),u.setQuest(u.questTitleText,u.questObjText));return}if(P.target.closest("#btn-recruit")){p.playerGang.recruit()&&u.renderGang(p);return}if(P.target.closest("#btn-dismiss-gang")){p.playerGang.disband(),u.renderGang(p);return}P.target.closest("#btn-gang-close")&&I()}),document.addEventListener("pointerlockchange",()=>{!c.locked&&p.state==="play"&&!p.paused&&!p.sheet&&!window.matchMedia("(pointer: coarse)").matches&&R(!0)});function D(){let P=p.player;P.dead=!1,P.health=P.maxHealth,P.stamina=100,P.deadEye=100,P.hurtTimer=0,P.mounted=!1,P.pos.set(lt.camp.x-4,ut(lt.camp.x-4,lt.camp.y+6),lt.camp.y+6),P.horse.root.position.set(lt.camp.x+2,ut(lt.camp.x+2,lt.camp.y+8),lt.camp.y+8),P.horseSpeed=0,P.horseCalled=!1,P.applyPosition(),P.updateCamera(0,!0),p.deathShown=!1,p.deathT=0,p.paused=!1,u.showScreen(null),u.clearSubtitles(),_()}function W(P){for(let C of p.world.buildings){let V=Math.cos(C.rot||0),B=Math.sin(C.rot||0),j=P.x-C.x,K=P.z-C.z,at=j*V-K*B,Q=j*B+K*V;if(Math.abs(at)<C.w/2-.35&&Math.abs(Q)<C.d/2-.35)return C}return null}function y(){let P=p.player;if(P.dead)return null;let C=p.properties.inside(P.pos),V=p.properties.nearDoor(P.pos,3.4);if(V&&!V.owned&&!C)return{text:`Buy ${V.name} \xB7 $${V.price}`,action:()=>p.properties.buy(V,P,u)};if(C?.owned){if(p.properties.nearBed(P.pos,C))return{text:`Sleep in ${C.name}`,action:()=>p.properties.sleep(C,p)};if(p.properties.nearWardrobe(P.pos,C))return{text:"Open wardrobe",action:()=>M("wardrobe")}}let B=p.jobs?.interaction(P);if(B)return B;let j=p.townSystem?.trader;if(j&&!p.dog&&Math.hypot(P.pos.x-j.pos.x,P.pos.z-j.pos.z)<3.6)return{text:"Buy BUCK the dog \xB7 $35",action:()=>p.townSystem.buyDog(p)};let K=p.townSystem?.nearest(P.pos,3.4);return K?{text:`Talk to ${K.title||K.name}`,action:()=>p.townSystem.talk(K,p)}:null}function E(){let P=p.player,C=y();p.interaction=C,P.inside=p.properties.inside(P.pos)?.name||W(P.pos)?.name||null;let V=document.getElementById("interact-hint"),B=document.getElementById("interact-text");V&&(C&&!p.paused&&p.state==="play"?(B&&B.textContent!==C.text&&(B.textContent=C.text),V.classList.remove("hidden")):V.classList.contains("hidden")||V.classList.add("hidden"))}function H(P){p.time+=P;let C=p.player;if(p.state==="menu"){let Q=p.time*.06;e.position.set(Math.sin(Q)*46,26+Math.sin(Q*.7)*4,Math.cos(Q)*46+10),e.lookAt(0,4,8),n.update(P,new S(0,0,10)),l.update(P),h.update(P,{wind:1,intensity:0,night:n.isNight}),u.hideLoading();return}if(p.paused){n.update(0,C.pos);return}if(p.sheet){p.input.hit("inventory")||p.input.hit("gang")||p.input.hit("map")||p.input.hit("wardrobe")||p.input.hit("job")||p.input.hit("pause")?I():n.update(0,C.pos);return}if(!C.dead){if(p.input.hit("inventory")){M("inventory");return}if(p.input.hit("gang")){M("gang");return}if(p.input.hit("map")){M("map-sheet");return}if(p.input.hit("wardrobe")){M("wardrobe");return}if(p.input.hit("job")){p.jobs.open(p);return}}if(p.state==="ending"){e.lookAt(C.pos.x,C.pos.y+1.4,C.pos.z),l.update(P);return}let V=C.deadEyeOn?.32:1,B=P*V;C.dead||(p.input.hit("interact")&&(p.hud.subtitleActive?p.hud.advanceSubtitle():p.interaction&&p.interaction.action()),p.input.hit("horse")&&C.toggleHorse(p),p.input.hit("reload")&&C.startReload(),p.input.hit("pause")&&R(),p.input.down("fire")&&C.aiming&&C.tryFire(),p.input.hit("fire")&&!C.aiming&&C.tryFire()),C.update(B,p),p.story.update(P),p.gangs.update(P),p.playerGang.update(B,p),p.townSystem.update(P,p),p.hunting.update(P,p),p.encounters.update(P,p),E(),p.hud.update(P,p);for(let Q of p.enemies){if(Q.update(B,p),!Q.alive&&!Q._reported){Q._reported=!0,p.story.onKill(Q),p.gangs.onKill(Q);let Vt=gf(p.inventory,Q,Q.gang);Vt&&u.message(`Looted ${ni[Vt.id].name}`,`loot-${Q.name}-${p.time}`,"good")}!Q.alive&&Q.deadT>45&&(p.world.scene.remove(Q.char.root),Q.removeMe=!0)}p.enemies.some(Q=>Q.removeMe)&&(p.enemies=p.enemies.filter(Q=>!Q.removeMe)),p.jobs.update(P),C.reloadT>0&&(C.reloadT-=B,C.reloadT<=0&&C.finishReload()),C.fireCd=Math.max(0,C.fireCd-B),C.recoilKick=Math.max(0,C.recoilKick-B*6),C.hitMarker=Math.max(0,C.hitMarker-P),C.shake=Math.max(0,C.shake-P*2.6),C.hurtTimer>0&&(C.hurtTimer-=P),!C.dead&&C.health<C.maxHealth&&C.hurtTimer<=0&&(C.health=Math.min(C.maxHealth,C.health+P*2.6)),C.dead&&(p.deathT+=P,p.deathT>1.8&&!p.deathShown&&(p.deathShown=!0,u.showDeath("The frontier takes another. Wake at camp and ride again.")));let j=p.story.marker;if(j){let Q=ut(j.x,j.z);m.visible=!0,x.visible=!0,m.position.set(j.x,Q+13,j.z),x.position.set(j.x,Q+3.4+Math.sin(p.time*2)*.25,j.z),x.rotation.y+=P*1.6,f.opacity=.16+Math.sin(p.time*2.2)*.05}else m.visible=!1,x.visible=!1;let K=p.time;for(let Q of p.world.spinners)Q.rotation.z+=P*.55;for(let Q of p.world.fires){let Vt=.82+Math.sin(K*13+Q.pos.x)*.1+Math.sin(K*27+Q.pos.z)*.08;Q.light.intensity=6*(.7+Vt*.35);for(let q=0;q<Q.flames.length;q++){let rt=Q.flames[q];rt.scale.y=.85+Vt*.4+Math.sin(K*9+q*2.1)*.1,rt.scale.x=rt.scale.z=.9+Math.sin(K*7+q)*.1}for(let q=0;q<Q.smoke.length;q++){let rt=Q.smoke[q];rt.position.y=1.2+q*.8+(K*.35+q*.5)%1.2,rt.material.opacity=.11*(1-q/Q.smoke.length)*(.8+Vt*.25)}}let at=n.uniforms.uNight.value;for(let Q of p.world.windows)Q&&"emissiveIntensity"in Q&&(Q.emissiveIntensity=at*1.9);n.update(P,C.pos),l.update(P),h.update(P,{wind:1,intensity:Math.min(1,p.enemies.filter(Q=>Q.alive&&Q.state==="combat").length*.3),night:n.isNight})}function k(){requestAnimationFrame(k);let P=Math.min(g.getDelta(),.05);n.follow(e);try{H(P),s.render(t,e)}catch(C){z(C)}c.endFrame()}function z(P){console.error(P);let C=document.getElementById("boot-error");C&&(C.classList.remove("hidden"),C.textContent=`Something broke on the frontier: ${P&&P.message?P.message:P}`)}window.addEventListener("resize",()=>{e.aspect=window.innerWidth/window.innerHeight,e.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight)}),document.addEventListener("mousedown",P=>{P.button===2&&P.preventDefault()}),document.addEventListener("contextmenu",P=>P.preventDefault()),window.RED_FRONTIER={game:p,scene:t,renderer:s,camera:e,inventory:p.inventory,gangs:p.gangs,playerGang:p.playerGang,properties:p.properties,townSystem:p.townSystem,hunting:p.hunting,encounters:p.encounters,jobs:p.jobs,drawMap:Oh},u.showScreen("menu"),u.hideLoading(),k()}try{Rv()}catch(s){console.error(s);let t=document.getElementById("boot-error");t&&(t.classList.remove("hidden"),t.textContent=`Could not start the game: ${s&&s.stack?s.stack:s}`)}});Cv();})();
