var nb=Object.defineProperty;var sb=(e,t,r)=>t in e?nb(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Cs=(e,t,r)=>sb(e,typeof t!="symbol"?t+"":t,r);/*!
 * ONNX Runtime Web v1.26.0-dev.20260416-b7804b056c
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var uu=Object.defineProperty,ob=Object.getOwnPropertyDescriptor,ub=Object.getOwnPropertyNames,lb=Object.prototype.hasOwnProperty,db=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),K=(e,t)=>()=>(e&&(t=e(e=0)),t),pa=(e,t)=>{for(var r in t)uu(e,r,{get:t[r],enumerable:!0})},pb=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of ub(t))!lb.call(e,a)&&a!==r&&uu(e,a,{get:()=>t[a],enumerable:!(i=ob(t,a))||i.enumerable});return e},gi=e=>pb(uu({},"__esModule",{value:!0}),e),Ka,ar,Ar,Fl,Vf,Hf=K(()=>{Ka=new Map,ar=[],Ar=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Ka.get(e);if(i===void 0)Ka.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=ar.indexOf(e);a!==-1&&ar.splice(a,1);for(let s=0;s<ar.length;s++)if(Ka.get(ar[s]).priority<=r){ar.splice(s,0,e);return}ar.push(e)}return}throw new TypeError("not a valid backend")},Fl=async e=>{let t=Ka.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Vf=async e=>{let t=e.executionProviders||[],r=t.map(l=>typeof l=="string"?l:l.name),i=r.length===0?ar:r,a,s=[],n=new Set;for(let l of i){let d=await Fl(l);typeof d=="string"?s.push({name:l,err:d}):(a||(a=d),a===d&&n.add(l))}if(!a)throw new Error(`no available backend found. ERR: ${s.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:d}of s)r.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${d}`);let o=t.filter(l=>n.has(typeof l=="string"?l:l.name));return[a,new Proxy(e,{get:(l,d)=>d==="executionProviders"?o:Reflect.get(l,d)})]}}),cb=K(()=>{Hf()}),Ff,fb=K(()=>{Ff="1.24.0-dev.20251116-b39e144322"}),zs,Je,jf=K(()=>{fb(),zs="warning",Je={wasm:{},webgl:{},webgpu:{},versions:{common:Ff},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);zs=e}},get logLevel(){return zs}},Object.defineProperty(Je,"logLevel",{enumerable:!0})}),qe,hb=K(()=>{jf(),qe=Je}),Kf,Zf,mb=K(()=>{Kf=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[3]):(a=e.dims[3],s=e.dims[2]);let n=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,l,d;o===void 0||o.mean===void 0?l=[255,255,255,255]:typeof o.mean=="number"?l=[o.mean,o.mean,o.mean,o.mean]:(l=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(l[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let f=s*a,c=0,h=f,b=f*2,w=-1;n==="RGBA"?(c=0,h=f,b=f*2,w=f*3):n==="RGB"?(c=0,h=f,b=f*2):n==="RBG"&&(c=0,b=f,h=f*2);for(let v=0;v<s;v++)for(let k=0;k<a;k++){let x=(e.data[c++]-d[0])*l[0],_=(e.data[h++]-d[1])*l[1],I=(e.data[b++]-d[2])*l[2],C=w===-1?255:(e.data[w++]-d[3])*l[3];i.fillStyle="rgba("+x+","+_+","+I+","+C+")",i.fillRect(k,v,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Zf=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,s,n;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[1],n=e.dims[3]):(a=e.dims[3],s=e.dims[2],n=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t==null?void 0:t.norm,d,f;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?f=[0,0,0,0]:typeof l.bias=="number"?f=[l.bias,l.bias,l.bias,l.bias]:(f=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(f[3]=l.bias[3]));let c=s*a;if(t!==void 0&&(t.format!==void 0&&n===4&&t.format!=="RGBA"||n===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,b=0,w=1,v=2,k=3,x=0,_=c,I=c*2,C=-1;o==="RGBA"?(x=0,_=c,I=c*2,C=c*3):o==="RGB"?(x=0,_=c,I=c*2):o==="RBG"&&(x=0,I=c,_=c*2),i=r.createImageData(a,s);for(let R=0;R<s*a;b+=h,w+=h,v+=h,k+=h,R++)i.data[b]=(e.data[x++]-f[0])*d[0],i.data[w]=(e.data[_++]-f[1])*d[1],i.data[v]=(e.data[I++]-f[2])*d[2],i.data[k]=C===-1?255:(e.data[C++]-f[3])*d[3]}else throw new Error("Can not access image data");return i}}),an,Qf,Xf,Yf,Jf,eh,gb=K(()=>{lu(),an=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},s,n;typeof a.mean=="number"?s=[a.mean,a.mean,a.mean,a.mean]:s=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?n=[a.bias,a.bias,a.bias,a.bias]:n=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*i,f=l==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),c=4,h=0,b=1,w=2,v=3,k=0,x=d,_=d*2,I=-1;o==="RGB"&&(c=3,h=0,b=1,w=2,v=-1),l==="RGBA"?I=d*3:l==="RBG"?(k=0,_=d,x=d*2):l==="BGR"&&(_=0,x=d,k=d*2);for(let C=0;C<d;C++,h+=c,w+=c,b+=c,v+=c)f[k++]=(e[h]+n[0])/s[0],f[x++]=(e[b]+n[1])/s[1],f[_++]=(e[w]+n[2])/s[2],I!==-1&&v!==-1&&(f[I++]=(e[v]+n[3])/s[3]);return l==="RGBA"?new mt("float32",f,[1,4,r,i]):new mt("float32",f,[1,3,r,i])},Qf=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",n,o=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=l();f.width=e.width,f.height=e.height;let c=d(f);if(c!=null){let h=e.height,b=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,b=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=b}else o.tensorFormat="RGBA",o.height=h,o.width=b;c.drawImage(e,0,0),n=c.getImageData(0,0,b,h).data}else throw new Error("Can not access image data")}else if(i){let f,c;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,c=t.resizedWidth):(f=e.height,c=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=c,t!==void 0){let h=l();h.width=c,h.height=f;let b=d(h);if(b!=null)b.putImageData(e,0,0),n=b.getImageData(0,0,c,f).data;else throw new Error("Can not access image data")}else n=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=l();f.width=e.width,f.height=e.height;let c=d(f);if(c!=null){let h=e.height,b=e.width;return c.drawImage(e,0,0,b,h),n=c.getImageData(0,0,b,h).data,o.height=h,o.width=b,an(n,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((f,c)=>{let h=l(),b=d(h);if(!e||!b)return c();let w=new Image;w.crossOrigin="Anonymous",w.src=e,w.onload=()=>{h.width=w.width,h.height=w.height,b.drawImage(w,0,0,h.width,h.height);let v=b.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,f(an(v.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(n!==void 0)return an(n,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Xf=(e,t)=>{let{width:r,height:i,download:a,dispose:s}=t,n=[1,i,r,4];return new mt({location:"texture",type:"float32",texture:e,dims:n,download:a,dispose:s})},Yf=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new mt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:s})},Jf=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new mt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:s})},eh=(e,t,r)=>new mt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),kr,di,As,th,yb=K(()=>{kr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),di=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),As=!1,th=()=>{if(!As){As=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(kr.set("int64",BigInt64Array),di.set(BigInt64Array,"int64")),t&&(kr.set("uint64",BigUint64Array),di.set(BigUint64Array,"uint64")),i?(kr.set("float16",r),di.set(r,"float16")):kr.set("float16",Uint16Array)}}}),rh,ah,bb=K(()=>{lu(),rh=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},ah=(e,t)=>{switch(e.location){case"cpu":return new mt(e.type,e.data,t);case"cpu-pinned":return new mt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new mt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new mt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new mt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),mt,lu=K(()=>{mb(),gb(),yb(),bb(),mt=class{constructor(e,t,r){th();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let n=kr.get(i);if(!n)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof n))throw new TypeError(`buffer should be of type ${n.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let n,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");n=t}else{let l=kr.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?n=l.from(t,BigInt):n=l.from(t)}else if(t instanceof l)n=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")n=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)n=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${l}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")i="string",n=e;else if(l==="boolean")i="bool",n=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",n=Uint8Array.from(e);else{let l=di.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=l,n=e}if(o===void 0)o=[n.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");a=o,this.cpuData=n,this.dataLocation="cpu"}let s=rh(a);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=s}static async fromImage(e,t){return Qf(e,t)}static fromTexture(e,t){return Xf(e,t)}static fromGpuBuffer(e,t){return Yf(e,t)}static fromMLTensor(e,t){return Jf(e,t)}static fromPinnedBuffer(e,t,r){return eh(e,t,r)}toDataURL(e){return Kf(this,e)}toImageData(e){return Zf(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return ah(this,e)}}}),Bt,ih=K(()=>{lu(),Bt=mt}),yi,Os,Mt,_t,ur,lr,nh=K(()=>{jf(),yi=(e,t)=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||console.timeStamp(`${e}::ORT::${t}`)},Os=(e,t)=>{var a;let r=((a=new Error().stack)==null?void 0:a.split(/\r\n|\r|\n/g))||[],i=!1;for(let s=0;s<r.length;s++){if(i&&!r[s].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[s].trim().split(" ")[1]}`;t&&(n+=`::${t}`),yi("CPU",n);return}r[s].includes("TRACE_FUNC")&&(i=!0)}},Mt=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||Os("BEGIN",e)},_t=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||Os("END",e)},ur=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||console.time(`ORT::${e}`)},lr=e=>{(typeof Je.trace>"u"?!Je.wasm.trace:!Je.trace)||console.timeEnd(`ORT::${e}`)}}),sh,wb=K(()=>{Hf(),ih(),nh(),sh=class oh{constructor(t){this.handler=t}async run(t,r,i){Mt(),ur("InferenceSession.run");let a={},s={};if(typeof t!="object"||t===null||t instanceof Bt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let n=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Bt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");n=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);a[d]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,f=Object.getOwnPropertyNames(r);for(let c of this.outputNames)if(f.indexOf(c)!==-1){let h=r[c];(h===null||h instanceof Bt)&&(d=!0,n=!1,a[c]=h)}if(d){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(n)for(let d of this.outputNames)a[d]=null;let o=await this.handler.run(t,a,s),l={};for(let d in o)if(Object.hasOwnProperty.call(o,d)){let f=o[d];f instanceof Bt?l[d]=f:l[d]=new Bt(f.type,f.data,f.dims)}return lr("InferenceSession.run"),_t(),l}async release(){return this.handler.dispose()}static async create(t,r,i,a){Mt(),ur("InferenceSession.create");let s,n={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)n=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)n=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,c=0,h=t.byteLength;if(typeof r=="object"&&r!==null)n=r;else if(typeof r=="number"){if(c=r,!Number.isSafeInteger(c))throw new RangeError("'byteOffset' must be an integer.");if(c<0||c>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(h=t.byteLength-c,typeof i=="number"){if(h=i,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||c+h>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-c}].`);if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(f,c,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,l]=await Vf(n),d=await o.createInferenceSessionHandler(s,l);return lr("InferenceSession.create"),_t(),new oh(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),du,_b=K(()=>{wb(),du=sh}),$b=K(()=>{}),vb=K(()=>{}),xb=K(()=>{}),Tb=K(()=>{}),uh={};pa(uh,{InferenceSession:()=>du,TRACE:()=>yi,TRACE_EVENT_BEGIN:()=>ur,TRACE_EVENT_END:()=>lr,TRACE_FUNC_BEGIN:()=>Mt,TRACE_FUNC_END:()=>_t,Tensor:()=>Bt,env:()=>qe,registerBackend:()=>Ar});var $t=K(()=>{cb(),hb(),_b(),ih(),$b(),vb(),nh(),xb(),Tb()}),pu=K(()=>{}),lh={};pa(lh,{default:()=>dh});var Rs,Bs,dh,Sb=K(()=>{var e;m0(),Pr(),cu(),Rs="ort-wasm-proxy-worker",Bs=((e=globalThis.self)==null?void 0:e.name)===Rs,Bs&&(self.onmessage=t=>{let{type:r,in:i}=t.data;try{switch(r){case"init-wasm":fu(i.wasm).then(()=>{zu(i).then(()=>{postMessage({type:r})},a=>{postMessage({type:r,err:a})})},a=>{postMessage({type:r,err:a})});break;case"init-ep":{let{epName:a,env:s}=i;Au(s,a).then(()=>{postMessage({type:r})},n=>{postMessage({type:r,err:n})});break}case"copy-from":{let{buffer:a}=i,s=An(a);postMessage({type:r,out:s});break}case"create":{let{model:a,options:s}=i;Ou(a,s).then(n=>{postMessage({type:r,out:n})},n=>{postMessage({type:r,err:n})});break}case"release":Ru(i),postMessage({type:r});break;case"run":{let{sessionId:a,inputIndices:s,inputs:n,outputIndices:o,options:l}=i;Bu(a,s,n,o,new Array(o.length).fill(null),l).then(d=>{d.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:d},Mu([...n,...d]))},d=>{postMessage({type:r,err:d})});break}case"end-profiling":Nu(i),postMessage({type:r});break;default:}}catch(a){postMessage({type:r,err:a})}}),dh=Bs?null:t=>new Worker(t??ft,{type:"module",name:Rs})}),ph={};pa(ph,{default:()=>ch});async function jl(e={}){var Vl,Hl;var t=e,r=!!globalThis.window,i=!!globalThis.WorkerGlobalScope,a=i&&((Vl=self.name)==null?void 0:Vl.startsWith("em-pthread"));t.mountExternalData=(u,p)=>{u.startsWith("./")&&(u=u.substring(2)),(t.Xc||(t.Xc=new Map)).set(u,p)},t.unmountExternalData=()=>{delete t.Xc},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let s=u=>async(...p)=>{var y;try{if(t.Yc)throw Error("Session already started");let m=t.Yc={Kd:p[0],errors:[]},S=await u(...p);if(t.Yc!==m)throw Error("Session mismatch");(y=t.dd)==null||y.flush();let O=m.errors;if(0<O.length){let N=await Promise.all(O);if(N=N.filter(W=>W),0<N.length)throw Error(N.join(`
`))}return S}finally{t.Yc=null}};t.jsepInit=(u,p)=>{if(u==="webgpu"){[t.dd,t.Ad,t.Ed,t.ed,t.Dd,t.$b,t.Fd,t.Hd,t.Bd,t.Cd,t.Gd]=p;let y=t.dd;t.jsepRegisterBuffer=(m,S,O,N)=>y.registerBuffer(m,S,O,N),t.jsepGetBuffer=m=>y.getBuffer(m),t.jsepCreateDownloader=(m,S,O)=>y.createDownloader(m,S,O),t.jsepOnCreateSession=m=>{y.onCreateSession(m)},t.jsepOnReleaseSession=m=>{y.onReleaseSession(m)},t.jsepOnRunStart=m=>y.onRunStart(m),t.Id=(m,S)=>{y.upload(m,S)}}else if(u==="webnn"){let y=p[0];[t.Wd,t.sd,t.webnnEnsureTensor,t.td,t.webnnDownloadTensor,t.Rd,t.webnnEnableTraceEvent]=p.slice(1),t.webnnReleaseTensorId=t.sd,t.webnnUploadTensor=t.td,t.webnnRegisterMLContext=t.Rd,t.webnnOnRunStart=m=>y.onRunStart(m),t.webnnOnRunEnd=y.onRunEnd.bind(y),t.webnnOnReleaseSession=m=>{y.onReleaseSession(m)},t.webnnCreateMLTensorDownloader=(m,S)=>y.createMLTensorDownloader(m,S),t.webnnRegisterMLTensor=(m,S,O,N)=>y.registerMLTensor(m,S,O,N),t.webnnCreateMLContext=m=>y.createMLContext(m),t.webnnRegisterMLConstant=(m,S,O,N,W,te)=>y.registerMLConstant(m,S,O,N,W,t.Xc,te),t.webnnRegisterGraphInput=y.registerGraphInput.bind(y),t.webnnIsGraphInput=y.isGraphInput.bind(y),t.webnnRegisterGraphOutput=y.registerGraphOutput.bind(y),t.webnnIsGraphOutput=y.isGraphOutput.bind(y),t.webnnCreateTemporaryTensor=y.createTemporaryTensor.bind(y),t.webnnIsGraphInputOutputTypeSupported=y.isGraphInputOutputTypeSupported.bind(y)}};let n=()=>{let u=p=>(...y)=>{let m=bt;return y=p(...y),bt!=m?new Promise((S,O)=>{ea={resolve:S,reject:O}}):y};(()=>{for(let p of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[p]=u(t[p])})(),s!==void 0&&(t._OrtRun=s(t._OrtRun),t._OrtRunWithBinding=s(t._OrtRunWithBinding)),n=void 0};t.asyncInit=()=>{n==null||n()};var o,l,d=(u,p)=>{throw p},f=import.meta.url,c="";if(r||i){try{c=new URL(".",f).href}catch{}i&&(l=u=>{var p=new XMLHttpRequest;return p.open("GET",u,!1),p.responseType="arraybuffer",p.send(null),new Uint8Array(p.response)}),o=async u=>{if(M(u))return new Promise((y,m)=>{var S=new XMLHttpRequest;S.open("GET",u,!0),S.responseType="arraybuffer",S.onload=()=>{S.status==200||S.status==0&&S.response?y(S.response):m(S.status)},S.onerror=m,S.send(null)});var p=await fetch(u,{credentials:"same-origin"});if(p.ok)return p.arrayBuffer();throw Error(p.status+" : "+p.url)}}var h,b,w,v,k,x,_=console.log.bind(console),I=console.error.bind(console),C=_,R=I,E=!1,M=u=>u.startsWith("file://");function T(){dt.buffer!=V.buffer&&j()}if(a){let u=function(p){try{var y=p.data,m=y.Sc;if(m==="load"){let S=[];self.onmessage=O=>S.push(O),x=()=>{postMessage({Sc:"loaded"});for(let O of S)u(O);self.onmessage=u};for(let O of y.xd)t[O]&&!t[O].proxy||(t[O]=(...N)=>{postMessage({Sc:"callHandler",wd:O,args:N})},O=="print"&&(C=t[O]),O=="printErr"&&(R=t[O]));dt=y.Od,j(),b=y.Pd,Qe(),rn()}else if(m==="run"){(function(S){var O=(T(),Y)[S+52>>>2>>>0];S=(T(),Y)[S+56>>>2>>>0],el(O,O-S),Te(O)})(y.Rc),Ee(y.Rc,0,0,1,0,0),ha(),er(y.Rc),P||(U(),P=!0);try{qr(y.Md,y.bd)}catch(S){if(S!="unwind")throw S}}else y.target!=="setimmediate"&&(m==="checkMailbox"?P&&Yr():m&&(R(`worker: received unknown command ${m}`),R(y)))}catch(S){throw Xe(),S}};var P=!1;self.onunhandledrejection=p=>{throw p.reason||p},self.onmessage=u}var V,G,X,re,D,Y,ae,H,ce,J,de,F=!1;function j(){var u=dt.buffer;t.HEAP8=V=new Int8Array(u),X=new Int16Array(u),t.HEAPU8=G=new Uint8Array(u),re=new Uint16Array(u),t.HEAP32=D=new Int32Array(u),t.HEAPU32=Y=new Uint32Array(u),ae=new Float32Array(u),H=new Float64Array(u),ce=new BigInt64Array(u),J=new BigUint64Array(u)}function ee(){F=!0,a?x():Kt.sb()}function Z(u){throw R(u="Aborted("+u+")"),E=!0,u=new WebAssembly.RuntimeError(u+". Build with -sASSERTIONS for more info."),k==null||k(u),u}function Se(){return{a:{la:_y,gb:wy,g:Dn,J:$i,f:Un,p:Pn,h:Ln,ga:Wn,b:vi,S:xi,Ha:ya,n:Si,_:_a,Xa:$a,Da:va,Fa:xa,Ya:Ta,Va:Sa,Oa:Ea,Ua:ka,ja:Ia,Ea:Ca,Ba:Ei,Wa:ki,Ca:jr,bb:qn,da:Gn,wa:Vn,ua:Ai,ca:Hn,O:Oi,H:Vt,va:Fn,Z:Ht,xa:Oa,Ra:Xr,za:es,Ia:Ra,sa:Ri,ea:Bi,Qa:er,_a:Ni,Q:Pa,r:La,c:Kr,hb:we,y:Li,M:Wa,D:Wi,l:qi,s:qa,ib:Wt,I:ts,R:Gi,j:rs,u:as,q:is,k:ns,La:ss,Ma:os,Na:us,Ja:ji,Ka:Ki,ta:Zi,db:ds,ab:cs,v:fs,$:hs,fa:ms,$a:ps,V:gs,Za:ys,Aa:bs,F:ls,T:ws,ka:aa,ya:$s,fb:_s,eb:vs,Sa:Ji,Ta:wr,Ga:lt,U:Fa,ia:ja,Pa:g,ha:A,kb:rb,ma:Xy,lb:tb,na:Qy,G:Ly,e:Ty,t:vy,w:$y,B:By,mb:jy,K:Dy,x:ky,oa:Ky,X:Yy,aa:Fy,nb:Hy,ob:Vy,qa:Wy,pa:Gy,pb:qy,N:Uy,Y:Zy,d:xy,A:Ey,m:Sy,jb:ab,o:Cy,z:zy,C:Iy,E:Ay,L:Ny,qb:Py,P:Jy,ba:My,W:eb,rb:Ry,ra:Oy,i:z,a:dt,cb:Ze}}}async function Qe(){function u(m,S){var O=Kt=m.exports;m={};for(let[N,W]of Object.entries(O))typeof W=="function"?(O=Mi(W),m[N]=O):m[N]=W;return Kt=m,Kt=(function(){var N=Kt,W=ie=>be=>ie(be)>>>0,te=ie=>()=>ie()>>>0;return(N=Object.assign({},N)).tb=W(N.tb),N.Xb=te(N.Xb),N.Zb=W(N.Zb),N.lc=W(N.lc),N.mc=te(N.mc),N.qc=W(N.qc),N})(),fa.push(Kt._b),B=(m=Kt).tb,U=m.ub,t._OrtInit=m.vb,t._OrtGetLastError=m.wb,t._OrtCreateSessionOptions=m.xb,t._OrtAppendExecutionProvider=m.yb,t._OrtAddFreeDimensionOverride=m.zb,t._OrtAddSessionConfigEntry=m.Ab,t._OrtReleaseSessionOptions=m.Bb,t._OrtCreateSession=m.Cb,t._OrtReleaseSession=m.Db,t._OrtGetInputOutputCount=m.Eb,t._OrtGetInputOutputMetadata=m.Fb,t._OrtFree=m.Gb,t._OrtCreateTensor=m.Hb,t._OrtGetTensorData=m.Ib,t._OrtReleaseTensor=m.Jb,t._OrtCreateRunOptions=m.Kb,t._OrtAddRunConfigEntry=m.Lb,t._OrtReleaseRunOptions=m.Mb,t._OrtCreateBinding=m.Nb,t._OrtBindInput=m.Ob,t._OrtBindOutput=m.Pb,t._OrtClearBoundOutputs=m.Qb,t._OrtReleaseBinding=m.Rb,t._OrtRunWithBinding=m.Sb,t._OrtRun=m.Tb,t._OrtEndProfiling=m.Ub,t._JsepOutput=m.Vb,t._JsepGetNodeName=m.Wb,Q=m.Xb,se=t._free=m.Yb,me=t._malloc=m.Zb,Ee=m.ac,Xe=m.bc,st=m.cc,wt=m.dc,ct=m.ec,en=m.fc,tn=m.gc,xe=m.hc,jt=m.ic,el=m.jc,Te=m.kc,xs=m.lc,ke=m.mc,tl=m.nc,Ts=m.oc,rl=m.pc,al=m.qc,il=m.rc,Ss=m.sc,nl=m.tc,sl=m.uc,ol=m.vc,ul=m.wc,ll=m.xc,dl=m.yc,pl=m.zc,cl=m.Ac,fl=m.Bc,hl=m.Cc,ml=m.Dc,gl=m.Ec,yl=m.Fc,bl=m.Gc,wl=m.Hc,_l=m.Ic,$l=m.Jc,vl=m.Kc,xl=m.Lc,Tl=m.Mc,Sl=m.Nc,El=m.Pc,kl=m.Qc,Il=m.$c,Cl=m.ad,zl=m.fd,Al=m.jd,Ol=m.kd,Rl=m.ld,Bl=m.md,Nl=m.nd,Ml=m.od,Dl=m.pd,Ul=m.qd,Pl=m.vd,Ll=m.Sd,Wl=m.Td,ql=m.Ud,Gl=m.Vd,b=S,Kt}var p,y=Se();return t.instantiateWasm?new Promise(m=>{t.instantiateWasm(y,(S,O)=>{m(u(S,O))})}):a?u(new WebAssembly.Instance(b,Se()),b):(de??(de=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",c):c+"ort-wasm-simd-threaded.jsep.wasm":new URL("/agentic-graph/assets/4e4e53e3b6f4d241a502a5421b94c15bd4b92291/ort-wasm-simd-threaded.jsep-CCdEhX4k.wasm",import.meta.url).href),p=await(async function(m){var S=de;if(!h&&!M(S))try{var O=fetch(S,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(O,m)}catch(N){R(`wasm streaming compile failed: ${N}`),R("falling back to ArrayBuffer instantiation")}return(async function(N,W){try{var te=await(async function(ie){if(!h)try{var be=await o(ie);return new Uint8Array(be)}catch{}if(ie==de&&h)ie=new Uint8Array(h);else{if(!l)throw"both async and sync fetching of the wasm failed";ie=l(ie)}return ie})(N);return await WebAssembly.instantiate(te,W)}catch(ie){R(`failed to asynchronously prepare wasm: ${ie}`),Z(ie)}})(S,m)})(y),u(p.instance,p.module))}class De{constructor(p){Cs(this,"name","ExitStatus");this.message=`Program terminated with exit(${p})`,this.status=p}}var Ge=u=>{u.terminate(),u.onmessage=()=>{}},Me=[],ye=0,Ie=null,Oe=u=>{vt.length==0&&(_i(),$e(vt[0]));var p=vt.pop();if(!p)return 6;Yt.push(p),Dt[u.Rc]=p,p.Rc=u.Rc;var y={Sc:"run",Md:u.Ld,bd:u.bd,Rc:u.Rc};return p.postMessage(y,u.rd),0},_e=0,le=(u,p,...y)=>{var m,S=16*y.length,O=ke(),N=xs(S),W=N>>>3;for(m of y)typeof m=="bigint"?((T(),ce)[W++>>>0]=1n,(T(),ce)[W++>>>0]=m):((T(),ce)[W++>>>0]=0n,(T(),H)[W++>>>0]=m);return u=st(u,0,S,N,p),Te(O),u};function Ze(u){if(a)return le(0,1,u);if(w=u,!(0<_e)){for(var p of Yt)Ge(p);for(p of vt)Ge(p);vt=[],Yt=[],Dt={},E=!0}d(0,new De(u))}function cr(u){if(a)return le(1,0,u);lt(u)}var lt=u=>{if(w=u,a)throw cr(u),"unwind";Ze(u)},vt=[],Yt=[],fa=[],Dt={},xt=u=>{var p=u.Rc;delete Dt[p],vt.push(u),Yt.splice(Yt.indexOf(u),1),u.Rc=0,wt(p)};function ha(){fa.forEach(u=>u())}var $e=u=>new Promise(p=>{u.onmessage=S=>{var O=S.data;if(S=O.Sc,O.Zc&&O.Zc!=Q()){var N=Dt[O.Zc];N?N.postMessage(O,O.rd):R(`Internal error! Worker sent a message "${S}" to target pthread ${O.Zc}, but that thread no longer exists!`)}else S==="checkMailbox"?Yr():S==="spawnThread"?Oe(O):S==="cleanupThread"?hr(()=>{xt(Dt[O.Nd])}):S==="loaded"?(u.loaded=!0,p(u)):O.target==="setimmediate"?u.postMessage(O):S==="uncaughtException"?u.onerror(O.error):S==="callHandler"?t[O.wd](...O.args):S&&R(`worker sent an unknown command ${S}`)},u.onerror=S=>{throw R(`worker sent an error! ${S.filename}:${S.lineno}: ${S.message}`),S};var y,m=[];for(y of[])t.propertyIsEnumerable(y)&&m.push(y);u.postMessage({Sc:"load",xd:m,Od:dt,Pd:b})});function _i(){var u=new Worker((()=>{let p=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new p("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});vt.push(u)}var dt,qr=(u,p)=>{_e=0,u=Ss(u,p),0<_e?w=u:ct(u)},Gr=[],Tt=0;function Dn(u){var p=new ma(u>>>=0);return(T(),V)[p.Tc+12>>>0]==0&&(Vr(p,!0),Tt--),Hr(p,!1),Gr.push(p),al(u)}var Gt=0,$i=()=>{xe(0,0);var u=Gr.pop();tl(u.cd),Gt=0};function Vr(u,p){p=p?1:0,(T(),V)[u.Tc+12>>>0]=p}function Hr(u,p){p=p?1:0,(T(),V)[u.Tc+13>>>0]=p}class ma{constructor(p){this.cd=p,this.Tc=p-24}}var ga=u=>{var p=Gt;if(!p)return jt(0),0;var y=new ma(p);(T(),Y)[y.Tc+16>>>2>>>0]=p;var m=(T(),Y)[y.Tc+4>>>2>>>0];if(!m)return jt(0),p;for(var S of u){if(S===0||S===m)break;if(rl(S,m,y.Tc+16))return jt(S),p}return jt(m),p};function Un(){return ga([])}function Pn(u){return ga([u>>>0])}function Ln(u,p,y,m){return ga([u>>>0,p>>>0,y>>>0,m>>>0])}var Wn=()=>{var u=Gr.pop();u||Z("no exception to throw");var p=u.cd;throw(T(),V)[u.Tc+13>>>0]==0&&(Gr.push(u),Hr(u,!0),Vr(u,!1),Tt++),Ts(p),Gt=p};function vi(u,p,y){var m=new ma(u>>>=0);throw p>>>=0,y>>>=0,(T(),Y)[m.Tc+16>>>2>>>0]=0,(T(),Y)[m.Tc+4>>>2>>>0]=p,(T(),Y)[m.Tc+8>>>2>>>0]=y,Ts(u),Tt++,Gt=u}var xi=()=>Tt;function Ti(u,p,y,m){return a?le(2,1,u,p,y,m):ya(u,p,y,m)}function ya(u,p,y,m){if(u>>>=0,p>>>=0,y>>>=0,m>>>=0,!globalThis.SharedArrayBuffer)return 6;var S=[];return a&&S.length===0?Ti(u,p,y,m):(u={Ld:y,Rc:u,bd:m,rd:S},a?(u.Sc="spawnThread",postMessage(u,S),0):Oe(u))}function Si(u){throw Gt||(Gt=u>>>0),Gt}var Fr=globalThis.TextDecoder&&new TextDecoder,ba=(u,p,y,m)=>{if(y=p+y,m)return y;for(;u[p]&&!(p>=y);)++p;return p},wa=(u,p=0,y,m)=>{if(16<(y=ba(u,p>>>=0,y,m))-p&&u.buffer&&Fr)return Fr.decode(u.buffer instanceof ArrayBuffer?u.subarray(p,y):u.slice(p,y));for(m="";p<y;){var S=u[p++];if(128&S){var O=63&u[p++];if((224&S)==192)m+=String.fromCharCode((31&S)<<6|O);else{var N=63&u[p++];65536>(S=(240&S)==224?(15&S)<<12|O<<6|N:(7&S)<<18|O<<12|N<<6|63&u[p++])?m+=String.fromCharCode(S):(S-=65536,m+=String.fromCharCode(55296|S>>10,56320|1023&S))}}else m+=String.fromCharCode(S)}return m},He=(u,p,y)=>(u>>>=0)?wa((T(),G),u,p,y):"";function _a(u,p,y){return a?le(3,1,u,p,y):0}function $a(u,p){if(a)return le(4,1,u,p)}function va(u,p){if(a)return le(5,1,u,p)}function xa(u,p,y){if(a)return le(6,1,u,p,y)}function Ta(u,p,y){return a?le(7,1,u,p,y):0}function Sa(u,p){if(a)return le(8,1,u,p)}function Ea(u,p,y){if(a)return le(9,1,u,p,y)}function ka(u,p,y,m){if(a)return le(10,1,u,p,y,m)}function Ia(u,p,y,m){if(a)return le(11,1,u,p,y,m)}function Ca(u,p,y,m){if(a)return le(12,1,u,p,y,m)}function Ei(u){if(a)return le(13,1,u)}function ki(u,p){if(a)return le(14,1,u,p)}function jr(u,p,y){if(a)return le(15,1,u,p,y)}var qn=()=>Z(""),nt=u=>{u>>>=0;for(var p="";;){var y=(T(),G)[u++>>>0];if(!y)return p;p+=String.fromCharCode(y)}},Jt={},za={},Ut=class extends Error{constructor(u){super(u),this.name="BindingError"}};function St(u,p,y={}){return(function(m,S,O={}){var N=S.name;if(!m)throw new Ut(`type "${N}" must have a positive integer typeid pointer`);if(za.hasOwnProperty(m)){if(O.yd)return;throw new Ut(`Cannot register type '${N}' twice`)}za[m]=S,Jt.hasOwnProperty(m)&&(S=Jt[m],delete Jt[m],S.forEach(W=>W()))})(u,p,y)}var Ii=(u,p,y)=>{switch(p){case 1:return y?m=>(T(),V)[m>>>0]:m=>(T(),G)[m>>>0];case 2:return y?m=>(T(),X)[m>>>1>>>0]:m=>(T(),re)[m>>>1>>>0];case 4:return y?m=>(T(),D)[m>>>2>>>0]:m=>(T(),Y)[m>>>2>>>0];case 8:return y?m=>(T(),ce)[m>>>3>>>0]:m=>(T(),J)[m>>>3>>>0];default:throw new TypeError(`invalid integer width (${p}): ${u}`)}};function Gn(u,p,y,m,S){u>>>=0,y>>>=0,p=nt(p>>>0);let O=N=>N;if(m=m===0n){let N=8*y;O=W=>BigInt.asUintN(N,W),S=O(S)}St(u,{name:p,Oc:O,Vc:(N,W)=>(typeof W=="number"&&(W=BigInt(W)),W),Uc:Ii(p,y,!m),Wc:null})}function Vn(u,p,y,m){St(u>>>=0,{name:p=nt(p>>>0),Oc:function(S){return!!S},Vc:function(S,O){return O?y:m},Uc:function(S){return this.Oc((T(),G)[S>>>0])},Wc:null})}var Ci=[],Pt=[0,1,,1,null,1,!0,1,!1,1];function Kr(u){9<(u>>>=0)&&--Pt[u+1]==0&&(Pt[u]=void 0,Ci.push(u))}var at=u=>{if(!u)throw new Ut(`Cannot use deleted val. handle = ${u}`);return Pt[u]},pt=u=>{switch(u){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let p=Ci.pop()||Pt.length;return Pt[p]=u,Pt[p+1]=1,p}};function Aa(u){return this.Oc((T(),Y)[u>>>2>>>0])}var zi={name:"emscripten::val",Oc:u=>{var p=at(u);return Kr(u),p},Vc:(u,p)=>pt(p),Uc:Aa,Wc:null};function Ai(u){return St(u>>>0,zi)}var fr=(u,p)=>{switch(p){case 4:return function(y){return this.Oc((T(),ae)[y>>>2>>>0])};case 8:return function(y){return this.Oc((T(),H)[y>>>3>>>0])};default:throw new TypeError(`invalid float width (${p}): ${u}`)}};function Hn(u,p,y){y>>>=0,St(u>>>=0,{name:p=nt(p>>>0),Oc:m=>m,Vc:(m,S)=>S,Uc:fr(p,y),Wc:null})}function Oi(u,p,y,m,S){u>>>=0,y>>>=0,p=nt(p>>>0);let O=W=>W;if(m===0){var N=32-8*y;O=W=>W<<N>>>N,S=O(S)}St(u,{name:p,Oc:O,Vc:(W,te)=>te,Uc:Ii(p,y,m!==0),Wc:null})}function Vt(u,p,y){function m(O){var N=(T(),Y)[O>>>2>>>0];return O=(T(),Y)[O+4>>>2>>>0],new S((T(),V).buffer,O,N)}var S=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][p];St(u>>>=0,{name:y=nt(y>>>0),Oc:m,Uc:m},{yd:!0})}var Lt=(u,p,y)=>{var m=(T(),G);if(p>>>=0,0<y){var S=p;y=p+y-1;for(var O=0;O<u.length;++O){var N=u.codePointAt(O);if(127>=N){if(p>=y)break;m[p++>>>0]=N}else if(2047>=N){if(p+1>=y)break;m[p++>>>0]=192|N>>6,m[p++>>>0]=128|63&N}else if(65535>=N){if(p+2>=y)break;m[p++>>>0]=224|N>>12,m[p++>>>0]=128|N>>6&63,m[p++>>>0]=128|63&N}else{if(p+3>=y)break;m[p++>>>0]=240|N>>18,m[p++>>>0]=128|N>>12&63,m[p++>>>0]=128|N>>6&63,m[p++>>>0]=128|63&N,O++}}m[p>>>0]=0,u=p-S}else u=0;return u},Zr=u=>{for(var p=0,y=0;y<u.length;++y){var m=u.charCodeAt(y);127>=m?p++:2047>=m?p+=2:55296<=m&&57343>=m?(p+=4,++y):p+=3}return p};function Fn(u,p){St(u>>>=0,{name:p=nt(p>>>0),Oc(y){var m=(T(),Y)[y>>>2>>>0];return m=He(y+4,m,!0),se(y),m},Vc(y,m){m instanceof ArrayBuffer&&(m=new Uint8Array(m));var S=typeof m=="string";if(!(S||ArrayBuffer.isView(m)&&m.BYTES_PER_ELEMENT==1))throw new Ut("Cannot pass non-string to std::string");var O=S?Zr(m):m.length,N=me(4+O+1),W=N+4;return(T(),Y)[N>>>2>>>0]=O,S?Lt(m,W,O+1):(T(),G).set(m,W>>>0),y!==null&&y.push(se,N),N},Uc:Aa,Wc(y){se(y)}})}var Qr=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,jn=(u,p,y)=>{if(u>>>=1,16<(p=ba((T(),re),u,p/2,y))-u&&Qr)return Qr.decode((T(),re).slice(u,p));for(y="";u<p;++u){var m=(T(),re)[u>>>0];y+=String.fromCharCode(m)}return y},Kn=(u,p,y)=>{if(y??(y=2147483647),2>y)return 0;var m=p;y=(y-=2)<2*u.length?y/2:u.length;for(var S=0;S<y;++S){var O=u.charCodeAt(S);(T(),X)[p>>>1>>>0]=O,p+=2}return(T(),X)[p>>>1>>>0]=0,p-m},Zn=u=>2*u.length,Qn=(u,p,y)=>{var m="";u>>>=2;for(var S=0;!(S>=p/4);S++){var O=(T(),Y)[u+S>>>0];if(!O&&!y)break;m+=String.fromCodePoint(O)}return m},Xn=(u,p,y)=>{if(p>>>=0,y??(y=2147483647),4>y)return 0;var m=p;y=m+y-4;for(var S=0;S<u.length;++S){var O=u.codePointAt(S);if(65535<O&&S++,(T(),D)[p>>>2>>>0]=O,(p+=4)+4>y)break}return(T(),D)[p>>>2>>>0]=0,p-m},Yn=u=>{for(var p=0,y=0;y<u.length;++y)65535<u.codePointAt(y)&&y++,p+=4;return p};function Ht(u,p,y){if(u>>>=0,p>>>=0,y=nt(y>>>=0),p===2)var m=jn,S=Kn,O=Zn;else m=Qn,S=Xn,O=Yn;St(u,{name:y,Oc:N=>{var W=(T(),Y)[N>>>2>>>0];return W=m(N+4,W*p,!0),se(N),W},Vc:(N,W)=>{if(typeof W!="string")throw new Ut(`Cannot pass non-string to C++ string type ${y}`);var te=O(W),ie=me(4+te+p);return(T(),Y)[ie>>>2>>>0]=te/p,S(W,ie+4,te+p),N!==null&&N.push(se,ie),ie},Uc:Aa,Wc(N){se(N)}})}function Oa(u,p){St(u>>>=0,{zd:!0,name:p=nt(p>>>0),Oc:()=>{},Vc:()=>{}})}function Xr(u){Ee(u>>>0,!i,1,!r,131072,!1),ha()}var hr=u=>{if(!E)try{if(u(),!(0<_e))try{a?Q()&&ct(w):lt(w)}catch(p){p instanceof De||p=="unwind"||d(0,p)}}catch(p){p instanceof De||p=="unwind"||d(0,p)}},Jn=!Atomics.waitAsync||((Hl=globalThis.navigator)==null?void 0:Hl.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function er(u){u>>>=0,Jn||(Atomics.waitAsync((T(),D),u>>>2,u).value.then(Yr),u+=128,Atomics.store((T(),D),u>>>2,1))}var Yr=()=>hr(()=>{var u=Q();u&&(er(u),tn())});function es(u,p){(u>>>=0)==p>>>0?setTimeout(Yr):a?postMessage({Zc:u,Sc:"checkMailbox"}):(u=Dt[u])&&u.postMessage({Sc:"checkMailbox"})}var mr=[];function Ra(u,p,y,m,S){for(p>>>=0,S>>>=0,mr.length=0,y=S>>>3,m=S+m>>>3;y<m;){var O;O=(T(),ce)[y++>>>0]?(T(),ce)[y++>>>0]:(T(),H)[y++>>>0],mr.push(O)}return(p?Es[p]:by[u])(...mr)}var Ri=()=>{_e=0};function Bi(u){u>>>=0,a?postMessage({Sc:"cleanupThread",Nd:u}):xt(Dt[u])}function Ni(u){}var gr=u=>{try{u()}catch(p){Z(p)}};function Mi(u){var p=(...y)=>{Jr.push(u);try{return u(...y)}finally{E||(Jr.pop(),bt&&Et===1&&Jr.length===0&&(Et=0,_e+=1,gr(Wl),typeof Fibers<"u"&&Fibers.Zd()))}};return Ma.set(u,p),p}var Et=0,bt=null,Ba=0,Jr=[],tr=new Map,Na=new Map,Ma=new Map,Da=0,ea=null,Di=[],Ua=u=>(function(p){if(!E){if(Et===0){var y=!1,m=!1;p((S=0)=>{if(!E&&(Ba=S,y=!0,m)){Et=2,gr(()=>ql(bt)),typeof MainLoop<"u"&&MainLoop.ud&&MainLoop.resume(),S=!1;try{var O=(function(){var te=(T(),D)[bt+8>>>2>>>0];return te=Na.get(te),te=Ma.get(te),--_e,te()})()}catch(te){O=te,S=!0}var N=!1;if(!bt){var W=ea;W&&(ea=null,(S?W.reject:W.resolve)(O),N=!0)}if(S&&!N)throw O}}),m=!0,y||(Et=1,bt=(function(){var S=me(65548),O=S+12;if((T(),Y)[S>>>2>>>0]=O,(T(),Y)[S+4>>>2>>>0]=O+65536,O=Jr[0],!tr.has(O)){var N=Da++;tr.set(O,N),Na.set(N,O)}return O=tr.get(O),(T(),D)[S+8>>>2>>>0]=O,S})(),typeof MainLoop<"u"&&MainLoop.ud&&MainLoop.pause(),gr(()=>Ll(bt)))}else Et===2?(Et=0,gr(Gl),se(bt),bt=null,Di.forEach(hr)):Z(`invalid state: ${Et}`);return Ba}})(p=>{u().then(p)});function Pa(u){return u>>>=0,Ua(async()=>{var p=await at(u);return pt(p)})}var ta=[],Ui=u=>{var p=ta.length;return ta.push(u),p},ve=(u,p)=>{for(var y=Array(u),m=0;m<u;++m){var S=m,O=(T(),Y)[p+4*m>>>2>>>0],N=za[O];if(N===void 0)throw u=`parameter ${m}`,O=B(O),p=nt(O),se(O),new Ut(`${u} has unknown type ${p}`);y[S]=N}return y},yr=(u,p,y)=>{var m=[];return u=u(m,y),m.length&&((T(),Y)[p>>>2>>>0]=pt(m)),u},Pi={},he=u=>{var p=Pi[u];return p===void 0?nt(u):p};function La(u,p,y){var[m,...S]=ve(u,p>>>0);p=m.Vc.bind(m);var O=S.map(te=>te.Uc.bind(te));u--;var N={toValue:at};switch(u=O.map((te,ie)=>{var be=`argFromPtr${ie}`;return N[be]=te,`${be}(args${ie?"+"+8*ie:""})`}),y){case 0:var W="toValue(handle)";break;case 2:W="new (toValue(handle))";break;case 3:W="";break;case 1:N.getStringOrSymbol=he,W="toValue(handle)[getStringOrSymbol(methodName)]"}return W+=`(${u})`,m.zd||(N.toReturnWire=p,N.emval_returnValue=yr,W=`return emval_returnValue(toReturnWire, destructorsRef, ${W})`),W=`return function (handle, methodName, destructorsRef, args) {
  ${W}
  }`,y=new Function(Object.keys(N),W)(...Object.values(N)),W=`methodCaller<(${S.map(te=>te.name)}) => ${m.name}>`,Ui(Object.defineProperty(y,"name",{value:W}))}function we(u,p){return p>>>=0,(u=at(u>>>0))==at(p)}function Li(u){return(u>>>=0)?(u=he(u),pt(globalThis[u])):pt(globalThis)}function Wa(u){return u=he(u>>>0),pt(t[u])}function Wi(u,p){return p>>>=0,u=at(u>>>0),p=at(p),pt(u[p])}function qi(u){9<(u>>>=0)&&(Pt[u+1]+=1)}function qa(u,p,y,m,S){return ta[u>>>0](p>>>0,y>>>0,m>>>0,S>>>0)}function Wt(u,p,y,m,S){return qa(u>>>0,p>>>0,y>>>0,m>>>0,S>>>0)}function ts(){return pt([])}function Gi(u){u=at(u>>>0);for(var p=Array(u.length),y=0;y<u.length;y++)p[y]=u[y];return pt(p)}function rs(u){return pt(he(u>>>0))}function as(){return pt({})}function is(u){for(var p=at(u>>>=0);p.length;){var y=p.pop();p.pop()(y)}Kr(u)}function ns(u,p,y){p>>>=0,y>>>=0,u=at(u>>>0),p=at(p),y=at(y),u[p]=y}function ss(u,p){u=-9007199254740992>u||9007199254740992<u?NaN:Number(u),p>>>=0,u=new Date(1e3*u),(T(),D)[p>>>2>>>0]=u.getUTCSeconds(),(T(),D)[p+4>>>2>>>0]=u.getUTCMinutes(),(T(),D)[p+8>>>2>>>0]=u.getUTCHours(),(T(),D)[p+12>>>2>>>0]=u.getUTCDate(),(T(),D)[p+16>>>2>>>0]=u.getUTCMonth(),(T(),D)[p+20>>>2>>>0]=u.getUTCFullYear()-1900,(T(),D)[p+24>>>2>>>0]=u.getUTCDay(),u=(u.getTime()-Date.UTC(u.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(T(),D)[p+28>>>2>>>0]=u}var Vi=u=>u%4==0&&(u%100!=0||u%400==0),Hi=[0,31,60,91,121,152,182,213,244,274,305,335],Fi=[0,31,59,90,120,151,181,212,243,273,304,334];function os(u,p){u=-9007199254740992>u||9007199254740992<u?NaN:Number(u),p>>>=0,u=new Date(1e3*u),(T(),D)[p>>>2>>>0]=u.getSeconds(),(T(),D)[p+4>>>2>>>0]=u.getMinutes(),(T(),D)[p+8>>>2>>>0]=u.getHours(),(T(),D)[p+12>>>2>>>0]=u.getDate(),(T(),D)[p+16>>>2>>>0]=u.getMonth(),(T(),D)[p+20>>>2>>>0]=u.getFullYear()-1900,(T(),D)[p+24>>>2>>>0]=u.getDay();var y=(Vi(u.getFullYear())?Hi:Fi)[u.getMonth()]+u.getDate()-1|0;(T(),D)[p+28>>>2>>>0]=y,(T(),D)[p+36>>>2>>>0]=-60*u.getTimezoneOffset(),y=new Date(u.getFullYear(),6,1).getTimezoneOffset();var m=new Date(u.getFullYear(),0,1).getTimezoneOffset();u=0|(y!=m&&u.getTimezoneOffset()==Math.min(m,y)),(T(),D)[p+32>>>2>>>0]=u}function us(u){u>>>=0;var p=new Date((T(),D)[u+20>>>2>>>0]+1900,(T(),D)[u+16>>>2>>>0],(T(),D)[u+12>>>2>>>0],(T(),D)[u+8>>>2>>>0],(T(),D)[u+4>>>2>>>0],(T(),D)[u>>>2>>>0],0),y=(T(),D)[u+32>>>2>>>0],m=p.getTimezoneOffset(),S=new Date(p.getFullYear(),6,1).getTimezoneOffset(),O=new Date(p.getFullYear(),0,1).getTimezoneOffset(),N=Math.min(O,S);return 0>y?(T(),D)[u+32>>>2>>>0]=+(S!=O&&N==m):0<y!=(N==m)&&(S=Math.max(O,S),p.setTime(p.getTime()+6e4*((0<y?N:S)-m))),(T(),D)[u+24>>>2>>>0]=p.getDay(),y=(Vi(p.getFullYear())?Hi:Fi)[p.getMonth()]+p.getDate()-1|0,(T(),D)[u+28>>>2>>>0]=y,(T(),D)[u>>>2>>>0]=p.getSeconds(),(T(),D)[u+4>>>2>>>0]=p.getMinutes(),(T(),D)[u+8>>>2>>>0]=p.getHours(),(T(),D)[u+12>>>2>>>0]=p.getDate(),(T(),D)[u+16>>>2>>>0]=p.getMonth(),(T(),D)[u+20>>>2>>>0]=p.getYear(),u=p.getTime(),BigInt(isNaN(u)?-1:u/1e3)}function ji(u,p,y,m,S,O,N){return a?le(16,1,u,p,y,m,S,O,N):-52}function Ki(u,p,y,m,S,O){if(a)return le(17,1,u,p,y,m,S,O)}var br={},ls=()=>performance.timeOrigin+performance.now();function Zi(u,p){if(a)return le(18,1,u,p);if(br[u]&&(clearTimeout(br[u].id),delete br[u]),!p)return 0;var y=setTimeout(()=>{delete br[u],hr(()=>en(u,performance.timeOrigin+performance.now()))},p);return br[u]={id:y,Yd:p},0}function ds(u,p,y,m){u>>>=0,p>>>=0,y>>>=0,m>>>=0;var S=new Date().getFullYear(),O=new Date(S,0,1).getTimezoneOffset();S=new Date(S,6,1).getTimezoneOffset();var N=Math.max(O,S);(T(),Y)[u>>>2>>>0]=60*N,(T(),D)[p>>>2>>>0]=+(O!=S),u=(p=W=>{var te=Math.abs(W);return`UTC${0<=W?"-":"+"}${String(Math.floor(te/60)).padStart(2,"0")}${String(te%60).padStart(2,"0")}`})(O),p=p(S),S<O?(Lt(u,y,17),Lt(p,m,17)):(Lt(u,m,17),Lt(p,y,17))}var ps=()=>Date.now();function cs(u,p,y){return y>>>=0,0<=u&&3>=u?(u===0?u=Date.now():u=performance.timeOrigin+performance.now(),u=Math.round(1e6*u),(T(),ce)[y>>>3>>>0]=BigInt(u),0):28}var Ga=[],Qi=(u,p)=>{Ga.length=0;for(var y;y=(T(),G)[u++>>>0];){var m=y!=105;p+=(m&=y!=112)&&p%8?4:0,Ga.push(y==112?(T(),Y)[p>>>2>>>0]:y==106?(T(),ce)[p>>>3>>>0]:y==105?(T(),D)[p>>>2>>>0]:(T(),H)[p>>>3>>>0]),p+=m?8:4}return Ga};function fs(u,p,y){return u>>>=0,p=Qi(p>>>0,y>>>0),Es[u](...p)}function hs(u,p,y){return u>>>=0,p=Qi(p>>>0,y>>>0),Es[u](...p)}var ms=()=>{};function gs(u,p){return R(He(u>>>0,p>>>0))}var ys=()=>{throw _e+=1,"unwind"};function bs(){return 4294901760}var ws=()=>navigator.hardwareConcurrency,Ft={},ra=u=>{var p;return(p=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(u))?+p[1]:(p=/:(\d+):\d+(?:\)|$)/.exec(u))?2147483648|+p[1]:0},Xi=u=>{for(var p of u)(u=ra(p))&&(Ft[u]=p)};function _s(){var u=Error().stack.toString().split(`
`);return u[0]=="Error"&&u.shift(),Xi(u),Ft.gd=ra(u[3]),Ft.Jd=u,Ft.gd}function aa(u){if(!(u=Ft[u>>>0]))return 0;var p;if(p=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(u))u=p[1];else if(p=/^\s+at (.*) \(.*\)$/.exec(u))u=p[1];else{if(!(p=/^(.+?)@/.exec(u)))return 0;u=p[1]}se(aa.hd??0),p=Zr(u)+1;var y=me(p);return y&&Lt(u,y,p),aa.hd=y,aa.hd}function $s(u){u>>>=0;var p=(T(),G).length;if(u<=p||4294901760<u)return!1;for(var y=1;4>=y;y*=2){var m=p*(1+.2/y);m=Math.min(m,u+100663296);e:{m=(Math.min(4294901760,65536*Math.ceil(Math.max(u,m)/65536))-dt.buffer.byteLength+65535)/65536|0;try{dt.grow(m),j();var S=1;break e}catch{}S=void 0}if(S)return!0}return!1}function vs(u,p,y){if(u>>>=0,p>>>=0,Ft.gd==u)var m=Ft.Jd;else(m=Error().stack.toString().split(`
`))[0]=="Error"&&m.shift(),Xi(m);for(var S=3;m[S]&&ra(m[S])!=u;)++S;for(u=0;u<y&&m[u+S];++u)(T(),D)[p+4*u>>>2>>>0]=ra(m[u+S]);return u}var Va,Ha={},Yi=()=>{var m;if(!Va){var u,p={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((m=globalThis.navigator)==null?void 0:m.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(u in Ha)Ha[u]===void 0?delete p[u]:p[u]=Ha[u];var y=[];for(u in p)y.push(`${u}=${p[u]}`);Va=y}return Va};function Ji(u,p){if(a)return le(19,1,u,p);u>>>=0,p>>>=0;var y,m=0,S=0;for(y of Yi()){var O=p+m;(T(),Y)[u+S>>>2>>>0]=O,m+=Lt(y,O,1/0)+1,S+=4}return 0}function wr(u,p){if(a)return le(20,1,u,p);u>>>=0,p>>>=0;var y=Yi();for(var m of((T(),Y)[u>>>2>>>0]=y.length,u=0,y))u+=Zr(m)+1;return(T(),Y)[p>>>2>>>0]=u,0}function Fa(u){return a?le(21,1,u):52}function ja(u,p,y,m){return a?le(22,1,u,p,y,m):52}function g(u,p,y,m){return a?le(23,1,u,p,y,m):70}var $=[null,[],[]];function A(u,p,y,m){if(a)return le(24,1,u,p,y,m);p>>>=0,y>>>=0,m>>>=0;for(var S=0,O=0;O<y;O++){var N=(T(),Y)[p>>>2>>>0],W=(T(),Y)[p+4>>>2>>>0];p+=8;for(var te=0;te<W;te++){var ie=u,be=(T(),G)[N+te>>>0],ze=$[ie];be===0||be===10?((ie===1?C:R)(wa(ze)),ze.length=0):ze.push(be)}S+=W}return(T(),Y)[m>>>2>>>0]=S,0}function z(u){return u>>>0}a||(function(){for(var u=t.numThreads-1;u--;)_i();Me.push(async()=>{var p=(async function(){if(!a)return Promise.all(vt.map($e))})();ye++,await p,--ye==0&&Ie&&(p=Ie,Ie=null,p())})})(),a||(dt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),j()),t.wasmBinary&&(h=t.wasmBinary),t.stackSave=()=>ke(),t.stackRestore=u=>Te(u),t.stackAlloc=u=>xs(u),t.setValue=function(u,p,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":(T(),V)[u>>>0]=p;break;case"i16":(T(),X)[u>>>1>>>0]=p;break;case"i32":(T(),D)[u>>>2>>>0]=p;break;case"i64":(T(),ce)[u>>>3>>>0]=BigInt(p);break;case"float":(T(),ae)[u>>>2>>>0]=p;break;case"double":(T(),H)[u>>>3>>>0]=p;break;case"*":(T(),Y)[u>>>2>>>0]=p;break;default:Z(`invalid type for setValue: ${y}`)}},t.getValue=function(u,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":return(T(),V)[u>>>0];case"i16":return(T(),X)[u>>>1>>>0];case"i32":return(T(),D)[u>>>2>>>0];case"i64":return(T(),ce)[u>>>3>>>0];case"float":return(T(),ae)[u>>>2>>>0];case"double":return(T(),H)[u>>>3>>>0];case"*":return(T(),Y)[u>>>2>>>0];default:Z(`invalid type for getValue: ${p}`)}},t.UTF8ToString=He,t.stringToUTF8=Lt,t.lengthBytesUTF8=Zr;var B,U,Q,se,me,Ee,Xe,st,wt,ct,en,tn,xe,jt,el,Te,xs,ke,tl,Ts,rl,al,il,Ss,nl,sl,ol,ul,ll,dl,pl,cl,fl,hl,ml,gl,yl,bl,wl,_l,$l,vl,xl,Tl,Sl,El,kl,Il,Cl,zl,Al,Ol,Rl,Bl,Nl,Ml,Dl,Ul,Pl,Ll,Wl,ql,Gl,Kt,by=[Ze,cr,Ti,_a,$a,va,xa,Ta,Sa,Ea,ka,Ia,Ca,Ei,ki,jr,ji,Ki,Zi,Ji,wr,Fa,ja,g,A],Es={967452:(u,p,y,m,S)=>{if(t===void 0||!t.Xc)return 1;if((u=He(Number(u>>>0))).startsWith("./")&&(u=u.substring(2)),!(u=t.Xc.get(u)))return 2;if(p=Number(p>>>0),y=Number(y>>>0),m=Number(m>>>0),p+y>u.byteLength)return 3;try{let O=u.subarray(p,p+y);switch(S){case 0:(T(),G).set(O,m>>>0);break;case 1:t.Qd?t.Qd(m,O):t.Id(m,O);break;default:return 4}return 0}catch{return 4}},968276:(u,p,y)=>{t.td(u,(T(),G).subarray(p>>>0,p+y>>>0))},968340:()=>t.Wd(),968382:u=>{t.sd(u)},968419:()=>{t.Bd()},968450:()=>{t.Cd()},968479:()=>{t.Gd()},968504:u=>t.Ad(u),968537:u=>t.Ed(u),968569:(u,p,y)=>{t.ed(Number(u),Number(p),Number(y),!0)},968632:(u,p,y)=>{t.ed(Number(u),Number(p),Number(y))},968689:()=>typeof wasmOffsetConverter<"u",968746:u=>{t.$b("Abs",u,void 0)},968797:u=>{t.$b("Neg",u,void 0)},968848:u=>{t.$b("Floor",u,void 0)},968901:u=>{t.$b("Ceil",u,void 0)},968953:u=>{t.$b("Reciprocal",u,void 0)},969011:u=>{t.$b("Sqrt",u,void 0)},969063:u=>{t.$b("Exp",u,void 0)},969114:u=>{t.$b("Erf",u,void 0)},969165:u=>{t.$b("Sigmoid",u,void 0)},969220:(u,p,y)=>{t.$b("HardSigmoid",u,{alpha:p,beta:y})},969299:u=>{t.$b("Log",u,void 0)},969350:u=>{t.$b("Sin",u,void 0)},969401:u=>{t.$b("Cos",u,void 0)},969452:u=>{t.$b("Tan",u,void 0)},969503:u=>{t.$b("Asin",u,void 0)},969555:u=>{t.$b("Acos",u,void 0)},969607:u=>{t.$b("Atan",u,void 0)},969659:u=>{t.$b("Sinh",u,void 0)},969711:u=>{t.$b("Cosh",u,void 0)},969763:u=>{t.$b("Asinh",u,void 0)},969816:u=>{t.$b("Acosh",u,void 0)},969869:u=>{t.$b("Atanh",u,void 0)},969922:u=>{t.$b("Tanh",u,void 0)},969974:u=>{t.$b("Not",u,void 0)},970025:(u,p,y)=>{t.$b("Clip",u,{min:p,max:y})},970094:u=>{t.$b("Clip",u,void 0)},970146:(u,p)=>{t.$b("Elu",u,{alpha:p})},970204:u=>{t.$b("Gelu",u,void 0)},970256:u=>{t.$b("Relu",u,void 0)},970308:(u,p)=>{t.$b("LeakyRelu",u,{alpha:p})},970372:(u,p)=>{t.$b("ThresholdedRelu",u,{alpha:p})},970442:(u,p)=>{t.$b("Cast",u,{to:p})},970500:u=>{t.$b("Add",u,void 0)},970551:u=>{t.$b("Sub",u,void 0)},970602:u=>{t.$b("Mul",u,void 0)},970653:u=>{t.$b("Div",u,void 0)},970704:u=>{t.$b("Pow",u,void 0)},970755:u=>{t.$b("Equal",u,void 0)},970808:u=>{t.$b("Greater",u,void 0)},970863:u=>{t.$b("GreaterOrEqual",u,void 0)},970925:u=>{t.$b("Less",u,void 0)},970977:u=>{t.$b("LessOrEqual",u,void 0)},971036:(u,p,y,m,S)=>{t.$b("ReduceMean",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},971211:(u,p,y,m,S)=>{t.$b("ReduceMax",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},971385:(u,p,y,m,S)=>{t.$b("ReduceMin",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},971559:(u,p,y,m,S)=>{t.$b("ReduceProd",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},971734:(u,p,y,m,S)=>{t.$b("ReduceSum",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},971908:(u,p,y,m,S)=>{t.$b("ReduceL1",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},972081:(u,p,y,m,S)=>{t.$b("ReduceL2",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},972254:(u,p,y,m,S)=>{t.$b("ReduceLogSum",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},972431:(u,p,y,m,S)=>{t.$b("ReduceSumSquare",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},972611:(u,p,y,m,S)=>{t.$b("ReduceLogSumExp",u,{keepDims:!!p,noopWithEmptyAxes:!!y,axes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},972791:u=>{t.$b("Where",u,void 0)},972844:(u,p,y)=>{t.$b("Transpose",u,{perm:p?Array.from((T(),D).subarray(Number(p)>>>0,Number(y)>>>0)):[]})},972968:(u,p,y,m)=>{t.$b("DepthToSpace",u,{blocksize:p,mode:He(y),format:m?"NHWC":"NCHW"})},973101:(u,p,y,m)=>{t.$b("DepthToSpace",u,{blocksize:p,mode:He(y),format:m?"NHWC":"NCHW"})},973234:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le,rr)=>{t.$b("ConvTranspose",u,{format:te?"NHWC":"NCHW",autoPad:p,dilations:[y],group:m,kernelShape:[S],pads:[O,N],strides:[W],wIsConst:()=>!!(T(),V)[ie>>>0],outputPadding:be?Array.from((T(),D).subarray(Number(be)>>>0,Number(ze)>>>0)):[],outputShape:Ue?Array.from((T(),D).subarray(Number(Ue)>>>0,Number(Le)>>>0)):[],activation:He(rr)})},973667:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le)=>{t.$b("ConvTranspose",u,{format:W?"NHWC":"NCHW",autoPad:p,dilations:Array.from((T(),D).subarray(Number(y)>>>0,2+(Number(y)>>>0)>>>0)),group:m,kernelShape:Array.from((T(),D).subarray(Number(S)>>>0,2+(Number(S)>>>0)>>>0)),pads:Array.from((T(),D).subarray(Number(O)>>>0,4+(Number(O)>>>0)>>>0)),strides:Array.from((T(),D).subarray(Number(N)>>>0,2+(Number(N)>>>0)>>>0)),wIsConst:()=>!!(T(),V)[te>>>0],outputPadding:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],outputShape:ze?Array.from((T(),D).subarray(Number(ze)>>>0,Number(Ue)>>>0)):[],activation:He(Le)})},974328:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le,rr)=>{t.$b("ConvTranspose",u,{format:te?"NHWC":"NCHW",autoPad:p,dilations:[y],group:m,kernelShape:[S],pads:[O,N],strides:[W],wIsConst:()=>!!(T(),V)[ie>>>0],outputPadding:be?Array.from((T(),D).subarray(Number(be)>>>0,Number(ze)>>>0)):[],outputShape:Ue?Array.from((T(),D).subarray(Number(Ue)>>>0,Number(Le)>>>0)):[],activation:He(rr)})},974761:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le)=>{t.$b("ConvTranspose",u,{format:W?"NHWC":"NCHW",autoPad:p,dilations:Array.from((T(),D).subarray(Number(y)>>>0,2+(Number(y)>>>0)>>>0)),group:m,kernelShape:Array.from((T(),D).subarray(Number(S)>>>0,2+(Number(S)>>>0)>>>0)),pads:Array.from((T(),D).subarray(Number(O)>>>0,4+(Number(O)>>>0)>>>0)),strides:Array.from((T(),D).subarray(Number(N)>>>0,2+(Number(N)>>>0)>>>0)),wIsConst:()=>!!(T(),V)[te>>>0],outputPadding:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],outputShape:ze?Array.from((T(),D).subarray(Number(ze)>>>0,Number(Ue)>>>0)):[],activation:He(Le)})},975422:(u,p)=>{t.$b("GlobalAveragePool",u,{format:p?"NHWC":"NCHW"})},975513:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le)=>{t.$b("AveragePool",u,{format:Le?"NHWC":"NCHW",auto_pad:p,ceil_mode:y,count_include_pad:m,storage_order:S,dilations:O?Array.from((T(),D).subarray(Number(O)>>>0,Number(N)>>>0)):[],kernel_shape:W?Array.from((T(),D).subarray(Number(W)>>>0,Number(te)>>>0)):[],pads:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],strides:ze?Array.from((T(),D).subarray(Number(ze)>>>0,Number(Ue)>>>0)):[]})},975992:(u,p)=>{t.$b("GlobalAveragePool",u,{format:p?"NHWC":"NCHW"})},976083:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le)=>{t.$b("AveragePool",u,{format:Le?"NHWC":"NCHW",auto_pad:p,ceil_mode:y,count_include_pad:m,storage_order:S,dilations:O?Array.from((T(),D).subarray(Number(O)>>>0,Number(N)>>>0)):[],kernel_shape:W?Array.from((T(),D).subarray(Number(W)>>>0,Number(te)>>>0)):[],pads:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],strides:ze?Array.from((T(),D).subarray(Number(ze)>>>0,Number(Ue)>>>0)):[]})},976562:(u,p)=>{t.$b("GlobalMaxPool",u,{format:p?"NHWC":"NCHW"})},976649:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le)=>{t.$b("MaxPool",u,{format:Le?"NHWC":"NCHW",auto_pad:p,ceil_mode:y,count_include_pad:m,storage_order:S,dilations:O?Array.from((T(),D).subarray(Number(O)>>>0,Number(N)>>>0)):[],kernel_shape:W?Array.from((T(),D).subarray(Number(W)>>>0,Number(te)>>>0)):[],pads:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],strides:ze?Array.from((T(),D).subarray(Number(ze)>>>0,Number(Ue)>>>0)):[]})},977124:(u,p)=>{t.$b("GlobalMaxPool",u,{format:p?"NHWC":"NCHW"})},977211:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le)=>{t.$b("MaxPool",u,{format:Le?"NHWC":"NCHW",auto_pad:p,ceil_mode:y,count_include_pad:m,storage_order:S,dilations:O?Array.from((T(),D).subarray(Number(O)>>>0,Number(N)>>>0)):[],kernel_shape:W?Array.from((T(),D).subarray(Number(W)>>>0,Number(te)>>>0)):[],pads:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],strides:ze?Array.from((T(),D).subarray(Number(ze)>>>0,Number(Ue)>>>0)):[]})},977686:(u,p,y,m,S)=>{t.$b("Gemm",u,{alpha:p,beta:y,transA:m,transB:S})},977790:u=>{t.$b("MatMul",u,void 0)},977844:(u,p,y,m)=>{t.$b("ArgMax",u,{keepDims:!!p,selectLastIndex:!!y,axis:m})},977952:(u,p,y,m)=>{t.$b("ArgMin",u,{keepDims:!!p,selectLastIndex:!!y,axis:m})},978060:(u,p)=>{t.$b("Softmax",u,{axis:p})},978123:(u,p)=>{t.$b("Concat",u,{axis:p})},978183:(u,p,y,m,S)=>{t.$b("Split",u,{axis:p,numOutputs:y,splitSizes:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},978339:u=>{t.$b("Expand",u,void 0)},978393:(u,p)=>{t.$b("Gather",u,{axis:Number(p)})},978464:(u,p)=>{t.$b("GatherElements",u,{axis:Number(p)})},978543:(u,p)=>{t.$b("GatherND",u,{batch_dims:Number(p)})},978622:(u,p,y,m,S,O,N,W,te,ie,be)=>{t.$b("Resize",u,{antialias:p,axes:y?Array.from((T(),D).subarray(Number(y)>>>0,Number(m)>>>0)):[],coordinateTransformMode:He(S),cubicCoeffA:O,excludeOutside:N,extrapolationValue:W,keepAspectRatioPolicy:He(te),mode:He(ie),nearestMode:He(be)})},978984:(u,p,y,m,S,O,N)=>{t.$b("Slice",u,{starts:p?Array.from((T(),D).subarray(Number(p)>>>0,Number(y)>>>0)):[],ends:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[],axes:O?Array.from((T(),D).subarray(Number(O)>>>0,Number(N)>>>0)):[]})},979248:u=>{t.$b("Tile",u,void 0)},979300:(u,p,y)=>{t.$b("InstanceNormalization",u,{epsilon:p,format:y?"NHWC":"NCHW"})},979414:(u,p,y)=>{t.$b("InstanceNormalization",u,{epsilon:p,format:y?"NHWC":"NCHW"})},979528:u=>{t.$b("Range",u,void 0)},979581:(u,p)=>{t.$b("Einsum",u,{equation:He(p)})},979662:(u,p,y,m,S)=>{t.$b("Pad",u,{mode:p,value:y,pads:m?Array.from((T(),D).subarray(Number(m)>>>0,Number(S)>>>0)):[]})},979805:(u,p,y,m,S,O)=>{t.$b("BatchNormalization",u,{epsilon:p,momentum:y,spatial:!!S,trainingMode:!!m,format:O?"NHWC":"NCHW"})},979974:(u,p,y,m,S,O)=>{t.$b("BatchNormalization",u,{epsilon:p,momentum:y,spatial:!!S,trainingMode:!!m,format:O?"NHWC":"NCHW"})},980143:(u,p,y)=>{t.$b("CumSum",u,{exclusive:Number(p),reverse:Number(y)})},980240:(u,p,y)=>{t.$b("DequantizeLinear",u,{axis:p,blockSize:y})},980330:(u,p,y,m,S)=>{t.$b("GridSample",u,{align_corners:p,mode:He(y),padding_mode:He(m),format:S?"NHWC":"NCHW"})},980500:(u,p,y,m,S)=>{t.$b("GridSample",u,{align_corners:p,mode:He(y),padding_mode:He(m),format:S?"NHWC":"NCHW"})},980670:(u,p)=>{t.$b("ScatterND",u,{reduction:He(p)})},980755:(u,p,y,m,S,O,N,W,te)=>{t.$b("Attention",u,{numHeads:p,isUnidirectional:y,maskFilterValue:m,scale:S,doRotary:O,qkvHiddenSizes:N?Array.from((T(),D).subarray(Number(W)>>>0,Number(W)+N>>>0)):[],pastPresentShareBuffer:!!te})},981027:u=>{t.$b("BiasAdd",u,void 0)},981082:u=>{t.$b("BiasSplitGelu",u,void 0)},981143:u=>{t.$b("FastGelu",u,void 0)},981199:(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le,rr,ks)=>{t.$b("Conv",u,{format:ze?"NHWC":"NCHW",auto_pad:p,dilations:y?Array.from((T(),D).subarray(Number(y)>>>0,Number(m)>>>0)):[],group:S,kernel_shape:O?Array.from((T(),D).subarray(Number(O)>>>0,Number(N)>>>0)):[],pads:W?Array.from((T(),D).subarray(Number(W)>>>0,Number(te)>>>0)):[],strides:ie?Array.from((T(),D).subarray(Number(ie)>>>0,Number(be)>>>0)):[],w_is_const:()=>!!(T(),V)[Number(Ue)>>>0],activation:He(Le),activation_params:rr?Array.from((T(),ae).subarray(Number(rr)>>>0,Number(ks)>>>0)):[]})},981783:u=>{t.$b("Gelu",u,void 0)},981835:(u,p,y,m,S,O,N,W,te)=>{t.$b("GroupQueryAttention",u,{numHeads:p,kvNumHeads:y,scale:m,softcap:S,doRotary:O,rotaryInterleaved:N,smoothSoftmax:W,localWindowSize:te})},982052:(u,p,y,m)=>{t.$b("LayerNormalization",u,{axis:p,epsilon:y,simplified:!!m})},982163:(u,p,y,m)=>{t.$b("LayerNormalization",u,{axis:p,epsilon:y,simplified:!!m})},982274:(u,p,y,m,S,O)=>{t.$b("MatMulNBits",u,{k:p,n:y,accuracyLevel:m,bits:S,blockSize:O})},982401:(u,p,y,m,S,O)=>{t.$b("MultiHeadAttention",u,{numHeads:p,isUnidirectional:y,maskFilterValue:m,scale:S,doRotary:O})},982560:(u,p)=>{t.$b("QuickGelu",u,{alpha:p})},982624:(u,p,y,m,S)=>{t.$b("RotaryEmbedding",u,{interleaved:!!p,numHeads:y,rotaryEmbeddingDim:m,scale:S})},982763:(u,p,y)=>{t.$b("SkipLayerNormalization",u,{epsilon:p,simplified:!!y})},982865:(u,p,y)=>{t.$b("SkipLayerNormalization",u,{epsilon:p,simplified:!!y})},982967:(u,p,y,m)=>{t.$b("GatherBlockQuantized",u,{gatherAxis:p,quantizeAxis:y,blockSize:m})},983088:u=>{t.Fd(u)},983122:(u,p)=>t.Hd(Number(u),Number(p),t.Yc.Kd,t.Yc.errors)};function wy(u,p,y){return Ua(async()=>{await t.Dd(Number(u),Number(p),Number(y))})}function _y(){return typeof wasmOffsetConverter<"u"}function $y(u,p,y,m){var S=ke();try{return cl(u,p,y,m)}catch(O){if(Te(S),O!==O+0)throw O;xe(1,0)}}function vy(u,p,y){var m=ke();try{return ul(u,p,y)}catch(S){if(Te(m),S!==S+0)throw S;xe(1,0)}}function xy(u){var p=ke();try{nl(u)}catch(y){if(Te(p),y!==y+0)throw y;xe(1,0)}}function Ty(u,p){var y=ke();try{return Ss(u,p)}catch(m){if(Te(y),m!==m+0)throw m;xe(1,0)}}function Sy(u,p,y){var m=ke();try{il(u,p,y)}catch(S){if(Te(m),S!==S+0)throw S;xe(1,0)}}function Ey(u,p){var y=ke();try{fl(u,p)}catch(m){if(Te(y),m!==m+0)throw m;xe(1,0)}}function ky(u,p,y,m,S,O,N){var W=ke();try{return dl(u,p,y,m,S,O,N)}catch(te){if(Te(W),te!==te+0)throw te;xe(1,0)}}function Iy(u,p,y,m,S,O){var N=ke();try{sl(u,p,y,m,S,O)}catch(W){if(Te(N),W!==W+0)throw W;xe(1,0)}}function Cy(u,p,y,m){var S=ke();try{pl(u,p,y,m)}catch(O){if(Te(S),O!==O+0)throw O;xe(1,0)}}function zy(u,p,y,m,S){var O=ke();try{ol(u,p,y,m,S)}catch(N){if(Te(O),N!==N+0)throw N;xe(1,0)}}function Ay(u,p,y,m,S,O,N){var W=ke();try{ml(u,p,y,m,S,O,N)}catch(te){if(Te(W),te!==te+0)throw te;xe(1,0)}}function Oy(u,p,y,m,S,O,N){var W=ke();try{gl(u,p,y,m,S,O,N)}catch(te){if(Te(W),te!==te+0)throw te;xe(1,0)}}function Ry(u,p,y,m,S,O,N,W){var te=ke();try{_l(u,p,y,m,S,O,N,W)}catch(ie){if(Te(te),ie!==ie+0)throw ie;xe(1,0)}}function By(u,p,y,m,S){var O=ke();try{return hl(u,p,y,m,S)}catch(N){if(Te(O),N!==N+0)throw N;xe(1,0)}}function Ny(u,p,y,m,S,O,N,W){var te=ke();try{$l(u,p,y,m,S,O,N,W)}catch(ie){if(Te(te),ie!==ie+0)throw ie;xe(1,0)}}function My(u,p,y,m,S,O,N,W,te,ie,be,ze){var Ue=ke();try{yl(u,p,y,m,S,O,N,W,te,ie,be,ze)}catch(Le){if(Te(Ue),Le!==Le+0)throw Le;xe(1,0)}}function Dy(u,p,y,m,S,O){var N=ke();try{return bl(u,p,y,m,S,O)}catch(W){if(Te(N),W!==W+0)throw W;xe(1,0)}}function Uy(u,p,y){var m=ke();try{return vl(u,p,y)}catch(S){if(Te(m),S!==S+0)throw S;return xe(1,0),0n}}function Py(u,p,y,m,S,O,N,W,te){var ie=ke();try{ll(u,p,y,m,S,O,N,W,te)}catch(be){if(Te(ie),be!==be+0)throw be;xe(1,0)}}function Ly(u){var p=ke();try{return xl(u)}catch(y){if(Te(p),y!==y+0)throw y;xe(1,0)}}function Wy(u,p,y){var m=ke();try{return Tl(u,p,y)}catch(S){if(Te(m),S!==S+0)throw S;xe(1,0)}}function qy(u,p){var y=ke();try{return Pl(u,p)}catch(m){if(Te(y),m!==m+0)throw m;return xe(1,0),0n}}function Gy(u){var p=ke();try{return Sl(u)}catch(y){if(Te(p),y!==y+0)throw y;return xe(1,0),0n}}function Vy(u,p,y,m){var S=ke();try{return Al(u,p,y,m)}catch(O){if(Te(S),O!==O+0)throw O;xe(1,0)}}function Hy(u,p,y,m,S){var O=ke();try{return Ol(u,p,y,m,S)}catch(N){if(Te(O),N!==N+0)throw N;xe(1,0)}}function Fy(u,p,y,m,S,O){var N=ke();try{return Rl(u,p,y,m,S,O)}catch(W){if(Te(N),W!==W+0)throw W;xe(1,0)}}function jy(u,p,y,m,S,O){var N=ke();try{return Bl(u,p,y,m,S,O)}catch(W){if(Te(N),W!==W+0)throw W;xe(1,0)}}function Ky(u,p,y,m,S,O,N,W){var te=ke();try{return wl(u,p,y,m,S,O,N,W)}catch(ie){if(Te(te),ie!==ie+0)throw ie;xe(1,0)}}function Zy(u,p,y,m,S){var O=ke();try{return Nl(u,p,y,m,S)}catch(N){if(Te(O),N!==N+0)throw N;return xe(1,0),0n}}function Qy(u,p,y,m){var S=ke();try{return Ml(u,p,y,m)}catch(O){if(Te(S),O!==O+0)throw O;xe(1,0)}}function Xy(u,p,y,m){var S=ke();try{return Dl(u,p,y,m)}catch(O){if(Te(S),O!==O+0)throw O;xe(1,0)}}function Yy(u,p,y,m,S,O,N,W,te,ie,be,ze){var Ue=ke();try{return Ul(u,p,y,m,S,O,N,W,te,ie,be,ze)}catch(Le){if(Te(Ue),Le!==Le+0)throw Le;xe(1,0)}}function Jy(u,p,y,m,S,O,N,W,te,ie,be){var ze=ke();try{Cl(u,p,y,m,S,O,N,W,te,ie,be)}catch(Ue){if(Te(ze),Ue!==Ue+0)throw Ue;xe(1,0)}}function eb(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le,rr,ks){var ib=ke();try{zl(u,p,y,m,S,O,N,W,te,ie,be,ze,Ue,Le,rr,ks)}catch(Is){if(Te(ib),Is!==Is+0)throw Is;xe(1,0)}}function tb(u,p,y){var m=ke();try{return El(u,p,y)}catch(S){if(Te(m),S!==S+0)throw S;xe(1,0)}}function rb(u,p,y){var m=ke();try{return kl(u,p,y)}catch(S){if(Te(m),S!==S+0)throw S;xe(1,0)}}function ab(u,p,y,m){var S=ke();try{Il(u,p,y,m)}catch(O){if(Te(S),O!==O+0)throw O;xe(1,0)}}function rn(){if(0<ye)Ie=rn;else if(a)v==null||v(t),ee();else{for(var u=Me;0<u.length;)u.shift()(t);0<ye?Ie=rn:(t.calledRun=!0,E||(ee(),v==null||v(t)))}}return a||(Kt=await Qe(),rn()),t.PTR_SIZE=4,F?t:new Promise((u,p)=>{v=u,k=p})}var ch,Kl,Eb=K(()=>{var e,t;ch=jl,Kl=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),Kl&&jl()}),Ns,qo,Zl,ft,fh,nn,Ql,Xl,Ms,Yl,Ds,hh,Us,mh,cu=K(()=>{pu(),Ns=typeof location>"u"?void 0:location.origin,qo=import.meta.url>"file:"&&import.meta.url<"file;",Zl=()=>{{if(qo){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Ns).href}return import.meta.url}},ft=Zl(),fh=()=>{if(ft&&!ft.startsWith("blob:"))return ft.substring(0,ft.lastIndexOf("/")+1)},nn=(e,t)=>{try{let r=t??ft;return(r?new URL(e,r):new URL(e)).origin===Ns}catch{return!1}},Ql=(e,t)=>{let r=t??ft;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Xl=(e,t)=>`${t??"./"}${e}`,Ms=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Yl=async e=>(await import(e)).default,Ds=(Sb(),gi(lh)).default,hh=async()=>{if(!ft)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(nn(ft))return[void 0,Ds()];let e=await Ms(ft);return[e,Ds(e)]},Us=(Eb(),gi(ph)).default,mh=async(e,t,r,i)=>{let a=Us&&!(e||t);if(a)if(ft)a=nn(ft)||i&&!r;else if(i&&!r)a=!0;else throw new Error("cannot determine the script source URL.");if(a)return[void 0,Us];{let s="ort-wasm-simd-threaded.jsep.mjs",n=e??Ql(s,t),o=r&&n&&!nn(n,t),l=o?await Ms(n):n??Xl(s,t);return[o?l:void 0,await Yl(l)]}}}),Ps,sn,Za,Ls,Jl,ed,td,fu,Pe,Pr=K(()=>{cu(),sn=!1,Za=!1,Ls=!1,Jl=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},ed=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},td=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},fu=async e=>{if(sn)return Promise.resolve();if(Za)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ls)throw new Error("previous call to 'initializeWebAssembly()' failed.");Za=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!td())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!ed())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Jl();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,s=typeof a=="string"?a:void 0,n=a==null?void 0:a.mjs,o=(n==null?void 0:n.href)??n,l=a==null?void 0:a.wasm,d=(l==null?void 0:l.href)??l,f=e.wasmBinary,[c,h]=await mh(o,s,r>1,!!f||!!d),b=!1,w=[];if(t>0&&w.push(new Promise(v=>{setTimeout(()=>{b=!0,v()},t)})),w.push(new Promise((v,k)=>{let x={numThreads:r};if(f)x.wasmBinary=f,x.locateFile=_=>_;else if(d||s)x.locateFile=_=>d??s+_;else if(o&&o.indexOf("blob:")!==0)x.locateFile=_=>new URL(_,o).href;else if(c){let _=fh();_&&(x.locateFile=I=>_+I)}h(x).then(_=>{Za=!1,sn=!0,Ps=_,v(),c&&URL.revokeObjectURL(c)},_=>{Za=!1,Ls=!0,k(_)})})),await Promise.race(w),b)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Pe=()=>{if(sn&&Ps)return Ps;throw new Error("WebAssembly is not initialized yet.")}}),Ot,Sn,Ne,hu=K(()=>{Pr(),Ot=(e,t)=>{let r=Pe(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},Sn=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,s])=>{let n=t?t+a:a;if(typeof s=="object")Sn(s,n+".",r,i);else if(typeof s=="string"||typeof s=="number")i(n,s.toString());else if(typeof s=="boolean")i(n,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},Ne=e=>{let t=Pe(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetLastError(a,a+i);let s=Number(t.getValue(a,i===4?"i32":"i64")),n=t.getValue(a+i,"*"),o=n?t.UTF8ToString(n):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),gh,kb=K(()=>{Pr(),hu(),gh=e=>{let t=Pe(),r=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;return(e==null?void 0:e.tag)!==void 0&&(s=Ot(e.tag,i)),r=t._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),r===0&&Ne("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&Sn(e.extra,"",new WeakSet,(n,o)=>{let l=Ot(n,i),d=Ot(o,i);t._OrtAddRunConfigEntry(r,l,d)!==0&&Ne(`Can't set a run config entry: ${n} - ${o}.`)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(n=>t._free(n)),s}}}),rd,ad,id,Qa,nd,yh,Ib=K(()=>{Pr(),hu(),rd=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},ad=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},id=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Qa=(e,t,r,i)=>{let a=Ot(t,i),s=Ot(r,i);Pe()._OrtAddSessionConfigEntry(e,a,s)!==0&&Ne(`Can't set a session config entry: ${t} - ${r}.`)},nd=async(e,t,r)=>{let i=t.executionProviders;for(let a of i){let s=typeof a=="string"?a:a.name,n=[];switch(s){case"webnn":if(s="WEBNN",typeof a!="string"){let c=a==null?void 0:a.deviceType;c&&Qa(e,"deviceType",c,r)}break;case"webgpu":if(s="JS",typeof a!="string"){let c=a;if(c!=null&&c.preferredLayout){if(c.preferredLayout!=="NCHW"&&c.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${c.preferredLayout}`);Qa(e,"preferredLayout",c.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${s}`)}let o=Ot(s,r),l=n.length,d=0,f=0;if(l>0){d=Pe()._malloc(l*Pe().PTR_SIZE),r.push(d),f=Pe()._malloc(l*Pe().PTR_SIZE),r.push(f);for(let c=0;c<l;c++)Pe().setValue(d+c*Pe().PTR_SIZE,n[c][0],"*"),Pe().setValue(f+c*Pe().PTR_SIZE,n[c][1],"*")}await Pe()._OrtAppendExecutionProvider(e,o,d,f,l)!==0&&Ne(`Can't append execution provider: ${s}.`)}},yh=async e=>{let t=Pe(),r=0,i=[],a=e||{};id(a);try{let s=rd(a.graphOptimizationLevel??"all"),n=ad(a.executionMode??"sequential"),o=typeof a.logId=="string"?Ot(a.logId,i):0,l=a.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log severity level is not valid: ${l}`);let d=a.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let f=typeof a.optimizedModelFilePath=="string"?Ot(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!a.enableCpuMemArena,!!a.enableMemPattern,n,!!a.enableProfiling,0,o,l,d,f),r===0&&Ne("Can't create session options."),a.executionProviders&&await nd(r,a,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);Qa(r,"enableGraphCapture",a.enableGraphCapture.toString(),i)}if(a.freeDimensionOverrides)for(let[c,h]of Object.entries(a.freeDimensionOverrides)){if(typeof c!="string")throw new Error(`free dimension override name must be a string: ${c}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let b=Ot(c,i);t._OrtAddFreeDimensionOverride(r,b,h)!==0&&Ne(`Can't set a free dimension override: ${c} - ${h}.`)}return a.extra!==void 0&&Sn(a.extra,"",new WeakSet,(c,h)=>{Qa(r,c,h,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&Ne("Can't release session options."),i.forEach(n=>t._free(n)),s}}}),Ir,Qt,Cr,Nn,En,mu,gu,Go,pe=K(()=>{Ir=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Qt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Cr=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,s)=>a*s,1);return r>0?Math.ceil(i*r):void 0},Nn=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},En=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},mu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",gu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Go=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),yu,bh=K(()=>{pu(),yu=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let l=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw o}let n=0;for(;;){let{done:o,value:l}=await a.read();if(o)break;let d=l.byteLength;new Uint8Array(s,n,d).set(l),n+=d}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),sd,od,ud,ld,bu,dd,Ce,Xt=K(()=>{pe(),sd=["V","I","W","E","F"],od=(e,t)=>{console.log(`[${sd[e]},${new Date().toISOString()}]${t}`)},bu=(e,t)=>{ud=e,ld=t},dd=(e,t)=>{let r=En(e),i=En(ud);r>=i&&od(r,typeof t=="function"?t():t)},Ce=(...e)=>{ld&&dd(...e)}}),pd,la,L,kn,wh,_h,$h,fe=K(()=>{pd=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},la=class{static calcShape(e,t,r=!1){let i=e.length,a=t.length;if(i===0)return t;if(a===0)return e;let s=Math.max(e.length,t.length),n=new Array(s);if(r){if(i<2||a<2)return;let o=pd.calcMatMulShape([e[i-2],e[i-1]],[t[a-2],t[a-1]]);if(o===void 0)return;[n[s-2],n[s-1]]=o}for(let o=r?3:1;o<=s;o++){let l=i-o<0?1:e[i-o],d=a-o<0?1:t[a-o];if(l!==d&&l>1&&d>1)return;let f=Math.max(l,d);if(l&&d)n[s-o]=Math.max(l,d);else{if(f>1)return;n[s-o]=0}}return n}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let a=1;a<=r;a++)if(e[r-a]!==1&&e[r-a]!==t[i-a])return!1;return!0}},L=class vn{static size(t){return vn.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let a=new Array(i),s=i-1;for(;s>=0;){if(t[s]%r===0){a[s]=t[s]/r;break}if(r%t[s]!==0)throw new Error("cannot convert shape");a[s]=1,r/=t[s],s--}for(s--;s>=0;s--)a[s]=t[s];return a}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return vn.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return vn.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let a=1;for(let s=r;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");a*=Number(t[s])}return a}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let a=r-3;a>=0;--a)i[a]=i[a+1]*t[a+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((a,s)=>a+r[s]+r[s+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,a)=>i===r[a])}},kn=class pi{static adjustPoolAttributes(t,r,i,a,s,n){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<a.length){if(a[o]<0)throw new Error("strides should be greater than or equal to 1")}else a.push(1);for(let o=0;o<i.length;o++)if(o<s.length){if(s[o]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let o=0;o<i.length*2;o++)if(o<n.length){if(n[o]<0)throw new Error("pad should be greater than or equal to 1")}else n.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(n[o]>=i[o]||n[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,a,s,n,o){if(o){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(a.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let l=0;l<t.length-2;l++)pi.adjustPadAndReturnShape(t[l+(n?1:2)],r[l],i[l],a[l],s,l,l+t.length-2,o)}}static computePoolOutputShape(t,r,i,a,s,n,o){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let l=[r[0],r[1]];return pi.computeShapeHelper(t,r,l,i,a,s,n,o),l}static computeConvOutputShape(t,r,i,a,s,n,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let l=[t[0],r[0]];return pi.computeShapeHelper(!1,t,l,i,a,s,n,o),l}static computeShapeHelper(t,r,i,a,s,n,o,l){if(t)for(let d=0;d<r.length-2;d++)i.push(1);else for(let d=0;d<r.length-2;d++)i.push(pi.adjustPadAndReturnShape(r[d+2],a[d],s[d],n[d],o,d,d+r.length-2,l))}static adjustPadAndReturnShape(t,r,i,a,s,n,o,l){let d=i*(a-1)+1;if(l&&l!=="NOTSET")switch(l){case"VALID":return s[n]=0,s[o]=0,Math.floor((t-d)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+a-t;return s[n]=Math.floor(l==="SAME_LOWER"?(f+1)/2:f/2),s[o]=f-s[n],Math.floor((t+f-a)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+s[n]+s[o]-d)/r+1)}},wh=class{static getShapeOfGemmResult(e,t,r,i,a){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let s,n,o;t?(s=e[1],n=e[0]):(s=e[0],n=e[1]);let l=-1;if(i?(o=r[0],l=1):(o=r[1],l=0),r[l]!==n)throw new Error("dimension mismatch");if(s<=0||o<=0||n<=0)throw new Error("invalid shape specified");if(a&&!la.isValidBroadcast(a,[s,o]))throw new Error("gemm: invalid bias shape for broadcast");return[s,o,n]}},_h=-34028234663852886e22,$h=34028234663852886e22}),wu,vh=K(()=>{pe(),wu=(e,t)=>new(Nn(t))(e)}),Ws,Vo,qs,cd,Gs,fd,Vs,Hs,Fs,hd,xh,Cb=K(()=>{pe(),Xt(),Ws=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Vo=(e,t)=>{if(t==="int32")return e;let r=Ws.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let a=e.byteLength/i,s=new(Nn(t))(e.buffer,e.byteOffset,a);switch(t){case"int64":case"uint64":{let n=new Int32Array(a);for(let o=0;o<a;o++){let l=s[o];if(l>2147483647n||l<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");n[o]=Number(l)}return new Uint8Array(n.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let n=Int32Array.from(s,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},qs=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let a=BigInt64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let a=BigUint64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let a=Int8Array.from(i,Number);return new Uint8Array(a.buffer)}case"uint8":{if(i.some(a=>a<0||a>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let a=Uint32Array.from(i,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},cd=1,Gs=()=>cd++,fd=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Vs=(e,t)=>{let r=Ws.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,a)=>i*a)*r/8):0},Hs=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:a,shape:s,fallbackDataType:n}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=a,this.tensorShape=s,this.fallbackDataType=n}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Vs(this.dataType,this.tensorShape)}destroy(){Ce("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=qs(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,a)=>i===r[a])}setIsDataConverted(e){this.isDataConverted=e}},Fs=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let a=this.tensorManager.getMLContext(e),s=this.tensorManager.getMLOpSupportLimits(e),n;if(!(s!=null&&s.input.dataTypes.includes(t))){if(n=fd.get(t),!n||(s==null?void 0:s.input.dataTypes.includes(n)))throw new Error(`WebNN backend does not support data type: ${t}`);Ce("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${n}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(a,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Vs(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,n),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Vo(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Ce("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let i=(t=this.wrapper)!=null&&t.isDataConverted?qs(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(i):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(i);return}else return i.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},hd=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Gs();return this.tensorTrackersById.set(e,new Fs(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,a){Ce("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${a}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,r,i,a)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Ce("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let a=this.getMLContext(e),s=Gs(),n=new Hs({sessionId:e,context:a,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(s,new Fs(this,n)),this.externalTensors.add(n),s}async getCachedTensor(e,t,r,i,a,s,n){let o=this.getMLContext(e);for(let[d,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){Ce("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${n?`fallbackDataType: ${n},`:""} shape: ${r}`);let c=this.freeTensors.splice(d,1)[0];return c.sessionId=e,c}Ce("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${n?`fallbackDataType: ${n},`:""} shape: ${r}}`);let l=await o.createTensor({dataType:n??t,shape:r,dimensions:r,usage:i,writable:a,readable:s});return new Hs({sessionId:e,context:o,tensor:l,dataType:t,shape:r,fallbackDataType:n})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},xh=(...e)=>new hd(...e)}),Xa,md,Th,zb=K(()=>{pe(),Pr(),vh(),Cb(),Xt(),Xa=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),md=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((a,s)=>a===i[s]&&e[a]===t[a])},Th=class{constructor(e){this.tensorManager=xh(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,bu(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Ce("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Ce("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Ce("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>md(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(a=>a.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Ce("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,a){let s=Xa.get(r);if(!s)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,a)}async createTemporaryTensor(e,t,r){Ce("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=Xa.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let a=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,a,i,r,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(a):this.temporarySessionTensorIds.set(e,[a]),a}uploadTensor(e,t){if(!Pe().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Ce("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return wu(r,t)}}registerMLTensor(e,t,r,i){let a=Xa.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);let s=this.tensorManager.registerTensor(e,t,a,i);return Ce("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${a}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerMLConstant(e,t,r,i,a,s,n=!1){if(!s)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let l=s.get(o);if(!l)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=l.slice(t,t+r).buffer,f;switch(a.dataType){case"float32":f=new Float32Array(d);break;case"float16":f=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(d):new Uint16Array(d);break;case"int32":f=new Int32Array(d);break;case"uint32":f=new Uint32Array(d);break;case"int64":if(n){let c=Vo(new Uint8Array(d),"int64");f=new Int32Array(c.buffer),a.dataType="int32"}else f=new BigInt64Array(d);break;case"uint64":f=new BigUint64Array(d);break;case"int8":f=new Int8Array(d);break;case"int4":case"uint4":case"uint8":f=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${a.dataType} in creating WebNN Constant from external data.`)}return Ce("verbose",()=>`[WebNN] registerMLConstant {dataType: ${a.dataType}, shape: ${a.shape}}} ${n?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),i.constant(a,f)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=Xa.get(Ir(t)),a=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:r?!!(a!=null&&a.input.dataTypes.includes(i)):!!(a!=null&&a.output.dataTypes.includes(i))}flush(){}}}),_u=K(()=>{}),js,on,un,gd,yd,Ks,Ho,bd,Sh,Ab=K(()=>{Xt(),_u(),js=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),on=[],un=e=>Math.ceil(Number(e)/16)*16,gd=e=>{for(let t=0;t<on.length;t++){let r=on[t];if(e<=r)return r}return Math.ceil(e/16)*16},yd=1,Ks=()=>yd++,Ho=async(e,t,r,i)=>{let a=un(r),s=e.device.createBuffer({size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let n=e.getCommandEncoder();e.endComputePass(),n.copyBufferToBuffer(t,0,s,0,a),e.flush(),await s.mapAsync(GPUMapMode.READ);let o=s.getMappedRange();if(i){let l=i();return l.set(new Uint8Array(o,0,r)),l}else return new Uint8Array(o.slice(0,r))}finally{s.destroy()}},bd=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of js)on.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,a=t.byteLength,s=un(a),n=this.storageCache.get(e);if(!n)throw new Error("gpu data for uploading does not exist");if(Number(n.originalSize)!==a)throw new Error(`inconsistent data size. gpu data size=${n.originalSize}, data size=${a}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:s,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),l=o.getMappedRange();new Uint8Array(l).set(new Uint8Array(r,i,a)),o.unmap();let d=this.backend.device.createCommandEncoder();d.copyBufferToBuffer(o,0,n.gpuData.buffer,0,s),this.backend.device.queue.submit([d.finish()]),o.destroy(),Ce("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let a=un(r.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,a)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return Ce("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Ks();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),Ce("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),Ce("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=gd(e),i,a=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(a||s){let o=(a?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let n={id:Ks(),type:0,buffer:i};return this.storageCache.set(n.id,{gpuData:n,originalSize:Number(e)}),Ce("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${n.id}`),n}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return Ce("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Ho(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=js.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(Ce("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Sh=(...e)=>new bd(...e)}),wd,Re,Ke=K(()=>{wd=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Re=e=>new wd(e)}),da,ln,Ye,rt,ue,je,Fo,ua,dr,oe,Ya,q,ne,Eh,$u,_d,kh,ge=K(()=>{pe(),fe(),da=64,ln=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ye=(e,t=1)=>{let r=ln(e,t);return typeof r=="string"?r:r[0]},rt=(e,t=1)=>{let r=ln(e,t);return typeof r=="string"?r:r[1]},ue=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:L.computeStrides(r)})}),t},je=e=>e%4===0?4:e%2===0?2:1,Fo=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,ua=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,dr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,oe=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Ya=(e,t,r,i,a)=>{let s=typeof r=="number",n=s?r:r.length,o=[...new Array(n).keys()],l=n<2?"u32":n<=4?`vec${n}<u32>`:`array<u32, ${n}>`,d=ln(t,a),f=typeof d=="string"?d:d[1],c=typeof d=="string"?d:d[0],h={indices:l,value:f,storage:c,tensor:t},b=F=>typeof F=="string"?F:`${F}u`,w={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},v=s?"uniforms.":"",k=`${v}${e}_shape`,x=`${v}${e}_strides`,_="";for(let F=0;F<n-1;F++)_+=`
    let dim${F} = current / ${oe(x,F,n)};
    let rest${F} = current % ${oe(x,F,n)};
    indices[${F}] = dim${F};
    current = rest${F};
    `;_+=`indices[${n-1}] = current;`;let I=n<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${_}
    return indices;
  }`,C=F=>(w.offsetToIndices=!0,n<2?F:`o2i_${e}(${F})`),R=[];if(n>=2)for(let F=n-1;F>=0;F--)R.push(`${oe(x,F,n)} * (indices[${F}])`);let E=n<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${R.join("+")};
  }`,M=F=>(w.indicesToOffset=!0,n<2?F:`i2o_${e}(${F})`),T=(...F)=>n===0?"0u":`${h.indices}(${F.map(b).join(",")})`,P=(F,j)=>n<2?`${F}`:`${oe(F,j,n)}`,V=(F,j,ee)=>n<2?`${F}=${ee};`:`${oe(F,j,n)}=${ee};`,G={},X=(F,j)=>{w.broadcastedIndicesToOffset=!0;let ee=`${j.name}broadcastedIndicesTo${e}Offset`;if(ee in G)return`${ee}(${F})`;let Z=[];for(let Se=n-1;Se>=0;Se--){let Qe=j.indicesGet("outputIndices",Se+j.rank-n);Z.push(`${P(x,Se)} * (${Qe} % ${P(k,Se)})`)}return G[ee]=`fn ${ee}(outputIndices: ${j.type.indices}) -> u32 {
             return ${Z.length>0?Z.join("+"):"0u"};
           }`,`${ee}(${F})`},re=(F,j)=>(()=>{if(h.storage===h.value)return`${e}[${F}]=${j};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${F}]=vec2<u32>(u32(${j}), select(0u, 0xFFFFFFFFu, ${j} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${F}]=vec2<u32>(u32(${j}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${F}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${j}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),D=F=>(()=>{if(h.storage===h.value)return`${e}[${F}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${F}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${F}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${F}] & 0xFFu), bool(${e}[${F}] & 0xFF00u), bool(${e}[${F}] & 0xFF0000u), bool(${e}[${F}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),Y=n<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${f} {
    return ${D(`i2o_${e}(indices)`)};
  }`,ae=n<2?"":(()=>{let F=o.map(ee=>`d${ee}: u32`).join(", "),j=o.map(ee=>`d${ee}`).join(", ");return`
  fn get_${e}(${F}) -> ${f} {
    return get_${e}ByIndices(${T(j)});
  }`})(),H=(...F)=>{if(F.length!==n)throw new Error(`indices length must be ${n}`);let j=F.map(b).join(",");return n===0?D("0u"):n===1?D(j[0]):(w.get=!0,w.getByIndices=!0,w.indicesToOffset=!0,`get_${e}(${j})`)},ce=F=>n<2?D(F):(w.getByIndices=!0,w.indicesToOffset=!0,`get_${e}ByIndices(${F})`),J=n<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${f}) {
    ${re(`i2o_${e}(indices)`,"value")}
  }`,de=n<2?"":(()=>{let F=o.map(ee=>`d${ee}: u32`).join(", "),j=o.map(ee=>`d${ee}`).join(", ");return`
  fn set_${e}(${F}, value: ${f}) {
    set_${e}ByIndices(${T(j)}, value);
  }`})();return{impl:()=>{let F=[],j=!1;return w.offsetToIndices&&(F.push(I),j=!0),w.indicesToOffset&&(F.push(E),j=!0),w.broadcastedIndicesToOffset&&(Object.values(G).forEach(ee=>F.push(ee)),j=!0),w.set&&(F.push(de),j=!0),w.setByIndices&&(F.push(J),j=!0),w.get&&(F.push(ae),j=!0),w.getByIndices&&(F.push(Y),j=!0),!s&&j&&F.unshift(`const ${k} = ${h.indices}(${r.join(",")});`,`const ${x} = ${h.indices}(${L.computeStrides(r).join(",")});`),F.join(`
`)},type:h,offsetToIndices:C,indicesToOffset:M,broadcastedIndicesToOffset:X,indices:T,indicesGet:P,indicesSet:V,set:(...F)=>{if(F.length!==n+1)throw new Error(`indices length must be ${n}`);let j=F[n];if(typeof j!="string")throw new Error("value must be string");let ee=F.slice(0,n).map(b).join(",");return n===0?re("0u",j):n===1?re(ee[0],j):(w.set=!0,w.setByIndices=!0,w.indicesToOffset=!0,`set_${e}(${ee}, ${j})`)},setByOffset:re,setByIndices:(F,j)=>n<2?re(F,j):(w.setByIndices=!0,w.indicesToOffset=!0,`set_${e}ByIndices(${F}, ${j});`),get:H,getByOffset:D,getByIndices:ce,usage:i,name:e,strides:x,shape:k,rank:n}},q=(e,t,r,i=1)=>Ya(e,t,r,"input",i),ne=(e,t,r,i=1)=>Ya(e,t,r,"output",i),Eh=(e,t,r)=>Ya(e,t,r,"atomicOutput",1),$u=(e,t,r,i=1)=>Ya(e,t,r,"internal",i),_d=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=da){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let a=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=a?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,n=a?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${s}) {
    ${n}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let a=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${a}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},kh=(e,t)=>new _d(e,t)}),$d,Zs,vd,xd,Td,Sd,yt,Ih,Ch,pr=K(()=>{pe(),fe(),Ke(),ge(),$d=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Zs=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),vd=(e,t)=>L.sortBasedOnPerm(e,Zs(e.length,t)),xd=(e,t,r,i)=>{let a=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let s=0;s<t;++s)a+=`a[${e[s]}]=i[${s}];`;return a+="return a;}"},Td=(e,t)=>{let r=[],i=[];for(let a=0;a<e.length;++a)e[a]!==1&&r.push(e[a]),e[t[a]]!==1&&i.push(t[a]);return{newShape:r,newPerm:i}},Sd=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},yt=(e,t)=>{let r=e.dataType,i=e.dims.length,a=Zs(i,t),s=vd(e.dims,a),n=e.dims,o=s,l=i<2||Sd(a,e.dims),d;if(l)return d=w=>{let v=q("input",r,n,4),k=ne("output",r,o,4);return`
  ${w.registerUniform("output_size","u32").declareVariables(v,k)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let w=L.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(w/64/4)},programUniforms:[{type:12,data:Math.ceil(w/4)}]}},getShaderSource:d};let{newShape:f,newPerm:c}=Td(e.dims,a),h=L.areEqual(c,[2,3,1]),b=L.areEqual(c,[3,1,2]);if(f.length===2||h||b){n=h?[f[0],f[1]*f[2]]:b?[f[0]*f[1],f[2]]:f,o=[n[1],n[0]];let w=16;return d=v=>{let k=q("a",r,n.length),x=ne("output",r,o.length);return`
  ${v.registerUniform("output_size","u32").declareVariables(k,x)}
  var<workgroup> tile : array<array<${x.type.value}, ${w+1}>, ${w}>;
  ${v.mainStart([w,w,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${w} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${w}u + local_id.x;
    let input_row = workgroup_id_x * ${w}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${k.getByIndices(`${k.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${w}u + local_id.x;
    let output_row = workgroup_id_y * ${w}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${x.setByIndices(`${x.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let v=L.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/w),y:Math.ceil(o[0]/w)},programUniforms:[{type:12,data:v},...ue(n,o)]}},getShaderSource:d}}return d=w=>{let v=q("a",r,n.length),k=ne("output",r,o.length);return`
  ${w.registerUniform("output_size","u32").declareVariables(v,k)}

  ${xd(a,i,v,k)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${k.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${k.setByOffset("global_idx",v.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let w=L.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...ue(n,o)]}},getShaderSource:d}},Ih=(e,t)=>{$d(e.inputs,t.perm),e.compute(yt(e.inputs[0],t.perm))},Ch=e=>Re({perm:e.perm})}),Ed,kd,Id,Cd,zd,Ad,Od,Rd,Bd,Nd,kt,zh,Ah,Oh,Rh,Bh,Nh,Mh,Dh,Uh,Ph,Ob=K(()=>{pe(),fe(),ge(),vu(),pr(),Ed={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},kd={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Id={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Cd={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},zd=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},Ad=(e,t)=>{let r=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&r.push(e[s]);let a=t.map(s=>e[s]);return[r,a]},Od=(e,t)=>{let r=e.length+t.length,i=[],a=0;for(let s=0;s<r;s++)t.indexOf(s)===-1?i.push(e[a++]):i.push(1);return i},Rd=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Bd=(e,t)=>{let r=[];if(!Rd(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},Nd=(e,t,r,i,a,s,n)=>{let o=r[0].dims,l=L.size(s),d=L.size(n),f=q("_A",r[0].dataType,o),c=ne("output",a,s),h=64;l===1&&(h=256);let b=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,w=v=>`
        ${v.registerUniform("reduceSize","u32").declareVariables(f,c)}
        ${b}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${v.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Id[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${Ed[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${kd[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${c.setByOffset("outputIndex",`${i==="mean"?`${c.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${c.type.storage}(${Cd[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:l},programUniforms:[{type:12,data:d}]})}},kt=(e,t,r,i)=>{let a=e.inputs.length===1?r:jo(e.inputs,r),s=a.axes;s.length===0&&!a.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((b,w)=>w));let n=L.normalizeAxes(s,e.inputs[0].dims.length),o=n,l=e.inputs[0],d=Bd(o,e.inputs[0].dims.length);d.length>0&&(l=e.compute(yt(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=zd(o.length,l.dims.length));let[f,c]=Ad(l.dims,o),h=f;a.keepDims&&(h=Od(f,n)),e.compute(Nd(t,a.cacheKey,[l],i,e.inputs[0].dataType,h,c),{inputs:[l]})},zh=(e,t)=>{kt(e,"ReduceMeanShared",t,"mean")},Ah=(e,t)=>{kt(e,"ReduceL1Shared",t,"l1")},Oh=(e,t)=>{kt(e,"ReduceL2Shared",t,"l2")},Rh=(e,t)=>{kt(e,"ReduceLogSumExpShared",t,"logSumExp")},Bh=(e,t)=>{kt(e,"ReduceMaxShared",t,"max")},Nh=(e,t)=>{kt(e,"ReduceMinShared",t,"min")},Mh=(e,t)=>{kt(e,"ReduceProdShared",t,"prod")},Dh=(e,t)=>{kt(e,"ReduceSumShared",t,"sum")},Uh=(e,t)=>{kt(e,"ReduceSumSquareShared",t,"sumSquare")},Ph=(e,t)=>{kt(e,"ReduceLogSumShared",t,"logSum")}}),It,Md,In,jo,Ct,Dd,Ud,Pd,Ld,Wd,qd,Gd,Vd,Hd,Fd,zt,Lh,Wh,qh,Gh,Vh,Hh,Fh,jh,Kh,Zh,vu=K(()=>{pe(),fe(),Ke(),ge(),Ob(),It=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Md=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],In=(e,t,r,i,a,s,n=!1,o=!1)=>{let l=[],d=r[0].dims,f=d.length,c=L.normalizeAxes(a,f),h=!o&&c.length===0;d.forEach((v,k)=>{h||c.indexOf(k)>=0?n&&l.push(1):l.push(v)});let b=l.length,w=L.size(l);return{name:e,shaderCache:t,getShaderSource:v=>{let k=[],x=q("_A",r[0].dataType,f),_=ne("output",s,b),I=i(x,_,c),C=I[2];for(let R=0,E=0;R<f;R++)h||c.indexOf(R)>=0?(n&&E++,C=`for(var j${R}: u32 = 0; j${R} < ${d[R]}; j${R}++) {
                  ${I[2].includes("last_index")?`let last_index = j${R};`:""}
                  ${x.indicesSet("input_indices",R,`j${R}`)}
                  ${C}
                }`):(k.push(`${x.indicesSet("input_indices",R,_.indicesGet("output_indices",E))};`),E++);return`

        ${v.registerUniform("output_size","u32").declareVariables(x,_)}

        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${x.type.indices};
          let output_indices = ${_.offsetToIndices("global_idx")};

          ${k.join(`
`)}
          ${I[0]}       // init ops for reduce max/min
          ${I[1]}
          ${C}
          ${I[3]}
          ${I.length===4?_.setByOffset("global_idx","value"):I.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:l,dataType:s}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:[{type:12,data:w},...ue(d,l)]})}},jo=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),Re({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ct=(e,t,r,i)=>{let a=e.inputs,s=a.length===1?r:jo(a,r);e.compute(In(t,{hint:s.cacheKey,inputDependencies:["rank"]},[a[0]],s.noopWithEmptyAxes&&s.axes.length===0?Md:i,s.axes,a[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},Dd=(e,t)=>{It(e.inputs),Ct(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Ud=(e,t)=>{It(e.inputs),Ct(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Pd=(e,t)=>{It(e.inputs),Ct(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Ld=(e,t)=>{It(e.inputs),Ct(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Wd=(e,t)=>{It(e.inputs),Ct(e,"ReduceMax",t,(r,i,a)=>{let s=[];for(let n=0;n<r.rank;n++)(a.indexOf(n)>=0||a.length===0)&&s.push(r.indicesSet("input_indices",n,0));return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},qd=(e,t)=>{It(e.inputs),Ct(e,"ReduceMean",t,(r,i,a)=>{let s=1;for(let n=0;n<r.rank;n++)(a.indexOf(n)>=0||a.length===0)&&(s*=e.inputs[0].dims[n]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},Gd=(e,t)=>{It(e.inputs),Ct(e,"ReduceMin",t,(r,i,a)=>{let s=[];for(let n=0;n<r.rank;n++)(a.indexOf(n)>=0||a.length===0)&&s.push(`input_indices[${n}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Vd=(e,t)=>{It(e.inputs),Ct(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Hd=(e,t)=>{It(e.inputs),Ct(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Fd=(e,t)=>{It(e.inputs),Ct(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},zt=(e,t,r)=>{if(t.length===0)return r;let i=1,a=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:a*=e[s];return a<32&&i>1024},Lh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?qd(e,t):zh(e,t)},Wh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ud(e,t):Ah(e,t)},qh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Pd(e,t):Oh(e,t)},Gh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ld(e,t):Rh(e,t)},Vh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wd(e,t):Bh(e,t)},Hh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Gd(e,t):Nh(e,t)},Fh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Vd(e,t):Mh(e,t)},jh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Hd(e,t):Dh(e,t)},Kh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fd(e,t):Uh(e,t)},Zh=(e,t)=>{zt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Dd(e,t):Ph(e,t)}}),Qs,Qh,Xh,Ko,Rb=K(()=>{pe(),Ke(),vu(),Qs=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Qh=(e,t)=>{Qs(e.inputs);let r=(i,a,s)=>{let n=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(In("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Xh=(e,t)=>{Qs(e.inputs);let r=(i,a,s)=>{let n=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(In("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Ko=e=>Re(e)}),jd,dn,Kd,Zd,Qd,bi,Xd,Yh,xu=K(()=>{pe(),fe(),_u(),ge(),jd=(e,t)=>{let r=e[0],i=e[1],a=e[2],s=e[3],n=e[4],o=e[5];if(n&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let l=r.dims[0],d=r.dims[1],f=r.dims[2];if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(a.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let c=a.dims[0]/3,h=c,b=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let I of t.qkvHiddenSizes)if(I%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");c=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],b=t.qkvHiddenSizes[2]}let w=d;if(c!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(a.dims[0]!==c+h+b)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let v=0;if(n){if(h!==b)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(n.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(n.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(n.dims[1]!==l)throw new Error('Input "past" second dimension must be batch_size');if(n.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(n.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(v=n.dims[3])}let k=w+v,x=-1,_=0;if(s)throw new Error("Mask not supported");if(n)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==l||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==k)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:d,pastSequenceLength:v,kvSequenceLength:w,totalSequenceLength:k,maxSequenceLength:x,inputHiddenSize:f,hiddenSize:c,vHiddenSize:b,headSize:Math.floor(c/t.numHeads),vHeadSize:Math.floor(b/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},dn=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Kd=(e,t,r,i,a,s,n,o)=>{let l=je(n?1:s),d=64,f=s/l;f<d&&(d=32);let c=Math.ceil(s/l/d),h=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:f},{type:12,data:c}],b=Ye(e.dataType,l),w=rt(1,l),v=["type"];n&&v.push("type"),o&&v.push("type");let k=x=>{let _=ne("x",e.dataType,e.dims,l),I=[_],C=n?q("seq_lens",n.dataType,n.dims):void 0;C&&I.push(C);let R=o?q("total_sequence_length_input",o.dataType,o.dims):void 0;R&&I.push(R);let E=rt(e.dataType),M=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${x.registerUniforms(M).declareVariables(...I)}
  ${x.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${dn(C,R,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${n?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${w}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${w}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(l){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${w}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${w}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(l){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${_.type.value}(${E}(1.0) / ${E}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${w}(x[offset + i]);
        x[offset + i] = ${_.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${n?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${_.type.value}(${E}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${b};${l}`,inputDependencies:v},getShaderSource:k,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:a,z:t*r},programUniforms:h})}},Zd=(e,t,r,i,a,s,n,o,l)=>{let d=n+s.kvSequenceLength,f=[s.batchSize,s.numHeads,s.sequenceLength,d],c=e>1&&i,h=s.kvNumHeads?s.kvNumHeads:s.numHeads,b=c?[s.batchSize,h,d,s.headSize]:void 0,w=s.nReps?s.nReps:1,v=s.scale===0?1/Math.sqrt(s.headSize):s.scale,k=je(s.headSize),x=s.headSize/k,_=12,I={x:Math.ceil(d/_),y:Math.ceil(s.sequenceLength/_),z:s.batchSize*s.numHeads},C=[{type:12,data:s.sequenceLength},{type:12,data:x},{type:12,data:d},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:v},{type:12,data:n},{type:12,data:s.kvSequenceLength},{type:12,data:w}],R=c&&i&&L.size(i.dims)>0,E=["type","type"];R&&E.push("type"),a&&E.push("type"),o&&E.push("type"),l&&E.push("type");let M=[{dims:f,dataType:t.dataType,gpuDataType:0}];c&&M.push({dims:b,dataType:t.dataType,gpuDataType:0});let T=P=>{let V=q("q",t.dataType,t.dims,k),G=q("key",r.dataType,r.dims,k),X=[V,G];if(R){let J=q("past_key",i.dataType,i.dims,k);X.push(J)}a&&X.push(q("attention_bias",a.dataType,a.dims));let re=o?q("seq_lens",o.dataType,o.dims):void 0;re&&X.push(re);let D=l?q("total_sequence_length_input",l.dataType,l.dims):void 0;D&&X.push(D);let Y=ne("output",t.dataType,f),ae=[Y];c&&ae.push(ne("present_key",t.dataType,b,k));let H=rt(1,k),ce=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;

  var<workgroup> tileQ: array<${V.type.storage}, ${_*_}>;
  var<workgroup> tileK: array<${V.type.storage}, ${_*_}>;
  ${P.registerUniforms(ce).declareVariables(...X,...ae)}
  ${P.mainStart([_,_,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${w===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${w===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${dn(re,D,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${R&&c?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${c?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${H}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${R&&c?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${c?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${H}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(k){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${k}`)}})()};
        output[outputIdx] = ${Y.type.value} (sum * uniforms.alpha) + ${a?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${k};${a!==void 0};${i!==void 0};${e}`,inputDependencies:E},getRunData:()=>({outputs:M,dispatchGroup:I,programUniforms:C}),getShaderSource:T}},Qd=(e,t,r,i,a,s,n=void 0,o=void 0)=>{let l=s+a.kvSequenceLength,d=a.nReps?a.nReps:1,f=a.vHiddenSize*d,c=e>1&&i,h=a.kvNumHeads?a.kvNumHeads:a.numHeads,b=c?[a.batchSize,h,l,a.headSize]:void 0,w=[a.batchSize,a.sequenceLength,f],v=12,k={x:Math.ceil(a.vHeadSize/v),y:Math.ceil(a.sequenceLength/v),z:a.batchSize*a.numHeads},x=[{type:12,data:a.sequenceLength},{type:12,data:l},{type:12,data:a.vHeadSize},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:12,data:f},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:d}],_=c&&i&&L.size(i.dims)>0,I=["type","type"];_&&I.push("type"),n&&I.push("type"),o&&I.push("type");let C=[{dims:w,dataType:t.dataType,gpuDataType:0}];c&&C.push({dims:b,dataType:t.dataType,gpuDataType:0});let R=E=>{let M=q("probs",t.dataType,t.dims),T=q("v",r.dataType,r.dims),P=[M,T];_&&P.push(q("past_value",i.dataType,i.dims));let V=n?q("seq_lens",n.dataType,n.dims):void 0;n&&P.push(V);let G=o?q("total_sequence_length_input",o.dataType,o.dims):void 0;o&&P.push(G);let X=[ne("output",t.dataType,w)];c&&X.push(ne("present_value",t.dataType,b));let re=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${v}u;
  var<workgroup> tileQ: array<${M.type.value}, ${v*v}>;
  var<workgroup> tileV: array<${M.type.value}, ${v*v}>;
  ${E.registerUniforms(re).declareVariables(...P,...X)}
  ${E.mainStart([v,v,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${dn(V,G,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${_&&c?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${c?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${M.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${_&&c?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${c?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:I},getRunData:()=>({outputs:C,dispatchGroup:k,programUniforms:x}),getShaderSource:R}},bi=(e,t,r,i,a,s,n,o,l,d,f=void 0,c=void 0)=>{let h=Math.min(e.outputCount,1+(n?1:0)+(o?1:0)),b=h>1?d.pastSequenceLength:0,w=b+d.kvSequenceLength,v=l&&L.size(l.dims)>0?l:void 0,k=[t,r];h>1&&n&&L.size(n.dims)>0&&k.push(n),v&&k.push(v),f&&k.push(f),c&&k.push(c);let x=e.compute(Zd(h,t,r,n,v,d,b,f,c),{inputs:k,outputs:h>1?[-1,1]:[-1]})[0];e.compute(Kd(x,d.batchSize,d.numHeads,b,d.sequenceLength,w,f,c),{inputs:f&&c?[x,f,c]:[x],outputs:[]});let _=[x,i];h>1&&o&&L.size(o.dims)>0&&_.push(o),f&&_.push(f),c&&_.push(c),e.compute(Qd(h,x,i,o,d,b,f,c),{inputs:_,outputs:h>1?[0,2]:[0]})},Xd=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,a=t.inputHiddenSize,s=t.headSize,n=12,o={x:Math.ceil(t.headSize/n),y:Math.ceil(t.sequenceLength/n),z:t.batchSize*t.numHeads},l=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=c=>{let h=ne("output_q",l[0].dataType,r),b=ne("output_k",l[0].dataType,r),w=ne("output_v",l[0].dataType,r),v=q("input",l[0].dataType,l[0].dims),k=q("weight",l[1].dataType,l[1].dims),x=q("bias",l[2].dataType,l[2].dims),_=v.type.storage,I=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${n}u;
  var<workgroup> tileInput: array<${_}, ${n*n}>;
  var<workgroup> tileWeightQ: array<${_}, ${n*n}>;
  var<workgroup> tileWeightK: array<${_}, ${n*n}>;
  var<workgroup> tileWeightV: array<${_}, ${n*n}>;
  ${c.registerUniforms(I).declareVariables(v,k,x,h,b,w)}
  ${c.mainStart([n,n,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${_}(0);
    var valueK = ${_}(0);
    var valueV = ${_}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:f},{inputs:l,outputs:[-1,-1,-1]})},Yh=(e,t)=>{let r=jd(e.inputs,t),[i,a,s]=Xd(e,r);return bi(e,i,a,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Yd,Jd,ep,Jh,Bb=K(()=>{$t(),pe(),fe(),Ke(),ge(),Yd=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,a,s)=>{let n=a.length;if(n!==i.length)throw new Error(`${s}: num dimensions != ${n}`);a.forEach((o,l)=>{if(o!==i[l])throw new Error(`${s}: dim[${l}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Jd=(e,t)=>{let{epsilon:r,spatial:i,format:a}=t,s=e[0].dims,n=i?je(s[s.length-1]):1,o=a==="NHWC"&&s.length>1?n:1,l=L.size(s)/n,d=i,f=d?s.length:s,c=q("x",e[0].dataType,e[0].dims,n),h=q("scale",e[1].dataType,e[1].dims,o),b=q("bias",e[2].dataType,e[2].dims,o),w=q("inputMean",e[3].dataType,e[3].dims,o),v=q("inputVar",e[4].dataType,e[4].dims,o),k=ne("y",e[0].dataType,f,n),x=()=>{let I="";if(i)I=`let cOffset = ${s.length===1?"0u":a==="NHWC"?`outputIndices[${s.length-1}] / ${n}`:"outputIndices[1]"};`;else if(a==="NCHW")I=`
            ${k.indicesSet("outputIndices","0","0")}
            let cOffset = ${k.indicesToOffset("outputIndices")};`;else{I=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let C=1;C<h.rank;C++)I+=`cIndices[${C}] = outputIndices[${C}];`;I+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return I},_=I=>`
  const epsilon = ${r};
  ${I.registerUniform("outputSize","u32").declareVariables(c,h,b,w,v,k)}
  ${I.mainStart()}
  ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${k.offsetToIndices(`global_idx * ${n}`)};
    ${x()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${b.getByOffset("cOffset")};
    let inputMean = ${w.getByOffset("cOffset")};
    let inputVar = ${v.getByOffset("cOffset")};
    let x = ${c.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${k.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${n}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d?[{type:12,data:l},...ue(s)]:[{type:12,data:l}]})}},ep=e=>Re(e),Jh=(e,t)=>{let{inputs:r,outputCount:i}=e,a=ep({...t,outputCount:i});if(qe.webgpu.validateInputContent&&Yd(r,a),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Jd(r,a))}}),tp,rp,em,Nb=K(()=>{fe(),ge(),tp=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},rp=e=>{let t=e[0].dims,r=e[0].dims[2],i=L.size(t)/4,a=e[0].dataType,s=q("input",a,t,4),n=q("bias",a,[r],4),o=q("residual",a,t,4),l=ne("output",a,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(s,n,o,l)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${n.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${l.setByOffset("global_idx","value")}
  }`}},em=e=>{tp(e.inputs),e.compute(rp(e.inputs))}}),ap,Ae,tm,rm,am,im,nm,sm,om,um,lm,ip,dm,pm,cm,fm,ci,hm,xn,mm,gm,ym,bm,wm,_m,$m,vm,xm,Tm,Sm,Em,km,Im,Cm,zm,Xs,Am,Zo,Qo,Om,Rm,Bm,np,sp,Nm,Tu=K(()=>{pe(),fe(),Ke(),ge(),ap=(e,t,r,i,a,s,n)=>{let o=Math.ceil(t/4),l="";typeof a=="string"?l=`${a}(a)`:l=a("a");let d=q("inputData",r,[o],4),f=ne("outputData",i,[o],4),c=[{name:"vec_size",type:"u32"}];return n&&c.push(...n),`
      ${e.registerUniforms(c).declareVariables(d,f)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",l)}
  }`},Ae=(e,t,r,i,a,s=e.dataType,n,o)=>{let l=[{type:12,data:Math.ceil(L.size(e.dims)/4)}];return n&&l.push(...n),{name:t,shaderCache:{hint:a,inputDependencies:["type"]},getShaderSource:d=>ap(d,L.size(e.dims),e.dataType,s,r,i,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(L.size(d[0].dims)/64/4)},programUniforms:l})}},tm=e=>{e.compute(Ae(e.inputs[0],"Abs","abs"))},rm=e=>{e.compute(Ae(e.inputs[0],"Acos","acos"))},am=e=>{e.compute(Ae(e.inputs[0],"Acosh","acosh"))},im=e=>{e.compute(Ae(e.inputs[0],"Asin","asin"))},nm=e=>{e.compute(Ae(e.inputs[0],"Asinh","asinh"))},sm=e=>{e.compute(Ae(e.inputs[0],"Atan","atan"))},om=e=>{e.compute(Ae(e.inputs[0],"Atanh","atanh"))},um=e=>Re(e),lm=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Ae(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},ip=e=>{let t,r,i=e.length>=2&&e[1].data!==0,a=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=a?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=a?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Re({min:t,max:r})},dm=(e,t)=>{let r=t||ip(e.inputs),i=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Clip",a=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},pm=e=>{e.compute(Ae(e.inputs[0],"Ceil","ceil"))},cm=e=>{e.compute(Ae(e.inputs[0],"Cos","cos"))},fm=e=>{e.compute(Ae(e.inputs[0],"Cosh","cosh"))},ci=e=>Re(e),hm=(e,t)=>{let r=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},xn=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,mm=e=>{let t=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,xn(t)))},gm=e=>{e.compute(Ae(e.inputs[0],"Exp","exp"))},ym=e=>{e.compute(Ae(e.inputs[0],"Floor","floor"))},bm=e=>{let t=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,xn(t)))},wm=(e,t)=>{let r=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},_m=e=>{e.compute(Ae(e.inputs[0],"Not",t=>`!${t}`))},$m=e=>{e.compute(Ae(e.inputs[0],"Neg",t=>`-${t}`))},vm=e=>{e.compute(Ae(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},xm=e=>{let t=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Tm=e=>{e.compute(Ae(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Sm=e=>Re(e),Em=(e,t)=>{let r=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},km=e=>{e.compute(Ae(e.inputs[0],"Sin","sin"))},Im=e=>{e.compute(Ae(e.inputs[0],"Sinh","sinh"))},Cm=e=>{e.compute(Ae(e.inputs[0],"Sqrt","sqrt"))},zm=e=>{e.compute(Ae(e.inputs[0],"Tan","tan"))},Xs=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Am=e=>{e.compute(Ae(e.inputs[0],"Tanh",Xs))},Zo=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Xs("v")};
}
`,Qo=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Om=e=>{let t=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"FastGelu",Qo,Zo(t),void 0,e.inputs[0].dataType))},Rm=(e,t)=>{let r=rt(e.inputs[0].dataType);return e.compute(Ae(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Bm=e=>{e.compute(Ae(e.inputs[0],"Log","log"))},np=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,sp=e=>`quick_gelu_impl(${e})`,Nm=(e,t)=>{let r=rt(e.inputs[0].dataType);e.compute(Ae(e.inputs[0],"QuickGelu",sp,np(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),op,up,Mm,Mb=K(()=>{fe(),ge(),Tu(),op=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},up=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=q("input",e[0].dataType,e[0].dims,4),i=q("bias",e[0].dataType,[e[0].dims[2]],4),a=ne("output",e[0].dataType,t,4),s=L.size(t)/4,n=Ye(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,a)}

  ${xn(n)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Mm=e=>{op(e.inputs),e.compute(up(e.inputs))}}),lp,dp,At,Dm,Um,Pm,Lm,Wm,qm,Gm,Vm,Hm,Fm,Db=K(()=>{pe(),fe(),ge(),lp=(e,t,r,i,a,s,n,o,l,d,f,c)=>{let h,b;typeof o=="string"?h=b=(_,I)=>`${o}((${_}),(${I}))`:typeof o=="function"?h=b=o:(h=o.scalar,b=o.vector);let w=ne("outputData",f,i.length,4),v=q("aData",l,t.length,4),k=q("bData",d,r.length,4),x;if(a)if(s){let _=L.size(t)===1,I=L.size(r)===1,C=t.length>0&&t[t.length-1]%4===0,R=r.length>0&&r[r.length-1]%4===0;_||I?x=w.setByOffset("global_idx",b(_?`${v.type.value}(${v.getByOffset("0")}.x)`:v.getByOffset("global_idx"),I?`${k.type.value}(${k.getByOffset("0")}.x)`:k.getByOffset("global_idx"))):x=`
            let outputIndices = ${w.offsetToIndices("global_idx * 4u")};
            let offsetA = ${v.broadcastedIndicesToOffset("outputIndices",w)};
            let offsetB = ${k.broadcastedIndicesToOffset("outputIndices",w)};
            ${w.setByOffset("global_idx",b(n||C?v.getByOffset("offsetA / 4u"):`${v.type.value}(${v.getByOffset("offsetA / 4u")}[offsetA % 4u])`,n||R?k.getByOffset("offsetB / 4u"):`${k.type.value}(${k.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else x=w.setByOffset("global_idx",b(v.getByOffset("global_idx"),k.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let _=(I,C,R="")=>{let E=`aData[indexA${C}][componentA${C}]`,M=`bData[indexB${C}][componentB${C}]`;return`
            let outputIndices${C} = ${w.offsetToIndices(`global_idx * 4u + ${C}u`)};
            let offsetA${C} = ${v.broadcastedIndicesToOffset(`outputIndices${C}`,w)};
            let offsetB${C} = ${k.broadcastedIndicesToOffset(`outputIndices${C}`,w)};
            let indexA${C} = offsetA${C} / 4u;
            let indexB${C} = offsetB${C} / 4u;
            let componentA${C} = offsetA${C} % 4u;
            let componentB${C} = offsetB${C} % 4u;
            ${I}[${C}] = ${R}(${h(E,M)});
          `};f===9?x=`
            var data = vec4<u32>(0);
            ${_("data",0,"u32")}
            ${_("data",1,"u32")}
            ${_("data",2,"u32")}
            ${_("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:x=`
            ${_("outputData[global_idx]",0)}
            ${_("outputData[global_idx]",1)}
            ${_("outputData[global_idx]",2)}
            ${_("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(v,k,w)}

        ${c??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${x}
      }`},dp=(e,t,r,i,a,s,n=r.dataType)=>{let o=r.dims.map(Number),l=i.dims.map(Number),d=!L.areEqual(o,l),f=o,c=L.size(o),h=!1,b=!1,w=[d];if(d){let v=la.calcShape(o,l,!1);if(!v)throw new Error("Can't perform binary op on the given tensors");f=v.slice(),c=L.size(f);let k=L.size(o)===1,x=L.size(l)===1,_=o.length>0&&o[o.length-1]%4===0,I=l.length>0&&l[l.length-1]%4===0;w.push(k),w.push(x),w.push(_),w.push(I);let C=1;for(let R=1;R<f.length;R++){let E=o[o.length-R],M=l[l.length-R];if(E===M)C*=E;else break}C%4===0?(b=!0,h=!0):(k||x||_||I)&&(h=!0)}else h=!0;return w.push(h),{name:e,shaderCache:{hint:t+w.map(v=>v.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:v=>lp(v,o,l,f,h,d,b,a,r.dataType,i.dataType,n,s),getRunData:()=>({outputs:[{dims:f,dataType:n}],dispatchGroup:{x:Math.ceil(c/64/4)},programUniforms:[{type:12,data:Math.ceil(L.size(f)/4)},...ue(o,l,f)]})}},At=(e,t,r,i,a,s)=>{e.compute(dp(t,a??"",e.inputs[0],e.inputs[1],r,i,s))},Dm=e=>{At(e,"Add",(t,r)=>`${t}+${r}`)},Um=e=>{At(e,"Div",(t,r)=>`${t}/${r}`)},Pm=e=>{At(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Lm=e=>{At(e,"Mul",(t,r)=>`${t}*${r}`)},Wm=e=>{let t=q("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;At(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},qm=e=>{At(e,"Sub",(t,r)=>`${t}-${r}`)},Gm=e=>{At(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Vm=e=>{At(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Hm=e=>{At(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Fm=e=>{At(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),pp,cp,fp,hp,jm,Km,Ub=K(()=>{pe(),fe(),Ke(),ge(),pp=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],a=i.dataType,s=i.dims.length;e.forEach((n,o)=>{if(o!==r){if(n.dataType!==a)throw new Error("input tensors should be one type");if(n.dims.length!==s)throw new Error("input tensors should have the same shape");n.dims.forEach((l,d)=>{if(d!==t&&l!==i.dims[d])throw new Error("non concat dimensions must match")})}})},cp=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,fp=(e,t)=>{let r=e.length,i=[];for(let a=0;a<r;++a){let s=t.setByOffset("global_idx",e[a].getByIndices("indices"));r===1?i.push(s):a===0?i.push(`if (inputIndex == ${a}u) { ${s} }`):a===r-1?i.push(`else { ${s} }`):i.push(`else if (inputIndex == ${a}) { ${s} }`)}return i.join(`
`)},hp=(e,t,r,i)=>{let a=L.size(r),s=new Array(e.length),n=new Array(e.length),o=0,l=[],d=[],f=[{type:12,data:a}];for(let v=0;v<e.length;++v)o+=e[v].dims[t],s[v]=o,d.push(e[v].dims.length),n[v]=q(`input${v}`,i,d[v]),l.push("rank"),f.push({type:12,data:s[v]});for(let v=0;v<e.length;++v)f.push(...ue(e[v].dims));f.push(...ue(r));let c=ne("output",i,r.length),h=c.indicesGet("indices",t),b=Array.from(Array(s.length).keys()).map(v=>`uniforms.sizeInConcatAxis${v}`).join(","),w=v=>`

  ${(()=>{v.registerUniform("outputSize","u32");for(let k=0;k<e.length;k++)v.registerUniform(`sizeInConcatAxis${k}`,"u32");return v.declareVariables(...n,c)})()}

  ${cp(s.length,b)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${c.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${h});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${s.length}u>(${b});
      ${h} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${fp(n,c)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:f}),getShaderSource:w}},jm=(e,t)=>{let r=e.inputs,i=r[0].dims,a=L.normalizeAxis(t.axis,i.length);pp(r,a);let s=i.slice();s[a]=r.reduce((o,l)=>o+(l.dims.length>a?l.dims[a]:0),0);let n=r.filter(o=>L.size(o.dims)>0);e.compute(hp(n,a,s,r[0].dataType),{inputs:n})},Km=e=>Re({axis:e.axis})}),Or,Rr,Br,Su,Lr=K(()=>{pe(),fe(),Or=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Rr=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Br=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Su=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,i]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=(e==null?void 0:e.activation_params)||[_h,$h];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),tt,Zm,Eu=K(()=>{tt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Zm=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Qm,Pb=K(()=>{Qm=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),mi,ku,Iu=K(()=>{pe(),fe(),ge(),Lr(),mi=(e,t,r,i,a)=>{let s=i-r;return`
      ${Array.from({length:r}).map((n,o)=>`
      if (${oe(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,oe(a,o+s,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},ku=(e,t,r,i,a=!1,s)=>{let n=e[0].dims,o=e[1].dims,l=n[n.length-2],d=o[o.length-1],f=n[n.length-1],c=je(d),h=je(f),b=je(l),w=L.size(r)/c/b,v=e.length>2,k=i?i.slice(0,-2):r.slice(0,-2),x=[L.size(k),l,d],_=[{type:12,data:w},{type:12,data:l},{type:12,data:d},{type:12,data:f}];Rr(t,_),_.push(...ue(k,n,o)),v&&_.push(...ue(e[2].dims)),_.push(...ue(x));let I=C=>{let R=$u("batch_dims",e[0].dataType,k.length),E=q("a",e[0].dataType,n.length,h),M=q("b",e[1].dataType,o.length,c),T=ne("output",e[0].dataType,x.length,c),P=Ye(T.type.tensor),V=Or(t,T.type.value,P),G=[E,M],X="";if(v){let Y=a?c:1;G.push(q("bias",e[2].dataType,e[2].dims.length,Y)),X=`${a?`value += bias[col / ${Y}];`:`value += ${T.type.value}(bias[row + i]);`}`}let re=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Br(t,re);let D=()=>{let Y=`var a_data: ${E.type.value};`;for(let ae=0;ae<h;ae++)Y+=`
              let b_data${ae} = b[(b_offset + (k + ${ae}) * uniforms.N + col) / ${c}];`;for(let ae=0;ae<b;ae++){Y+=`a_data = a[(a_offset + (row + ${ae}) * uniforms.K + k) / ${h}];`;for(let H=0;H<h;H++)Y+=`
            values[${ae}] = fma(${M.type.value}(a_data${h===1?"":`[${H}]`}), b_data${H}, values[${ae}]);
`}return Y};return`
  ${C.registerUniforms(re).registerInternalVariables(R).declareVariables(...G,T)}
  ${C.mainStart()}
    ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${c})) * ${c};
    var index1 = global_idx / (uniforms.N / ${c});
    let stride1 = uniforms.M / ${b};
    let row = (index1 % stride1) * ${b};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${R.offsetToIndices("batch")};`}

    var a_indices: ${E.type.indices};
    ${mi("a_indices",E,E.rank-2,R.rank,"batch_indices")}
    ${E.indicesSet("a_indices",E.rank-2,0)}
    ${E.indicesSet("a_indices",E.rank-1,0)}
    let a_offset = ${E.indicesToOffset("a_indices")};

    var b_indices: ${M.type.indices};
    ${mi("b_indices",M,M.rank-2,R.rank,"batch_indices")}
    ${M.indicesSet("b_indices",M.rank-2,0)}
    ${M.indicesSet("b_indices",M.rank-1,0)}
    let b_offset = ${M.indicesToOffset("b_indices")};
    var values: array<${T.type.value}, ${b}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${D()}
    }
    for (var i = 0u; i < ${b}u; i++) {
      var value = values[i];
      ${X}
      ${V}
      let cur_indices = ${T.type.indices}(batch, row + i, col);
      let offset = ${T.indicesToOffset("cur_indices")};
      ${T.setByOffset(`offset / ${c}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${c};${h};${b};${a}`,inputDependencies:v?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:_}),getShaderSource:I}}}),mp,gp,Xo,Ys,yp,Yo,bp,Cn,Cu=K(()=>{pe(),fe(),ge(),Lr(),Iu(),Eu(),mp=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,gp=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Xo=(e,t,r="f32",i,a=!1,s=32,n=!1,o=32)=>{let l=t[1]*e[1],d=t[0]*e[0],f=a?l:s,c=a?s:l,h=f/t[0],b=s/t[1];if(!((a&&h===4&&e[1]===4||!a&&(h===3||h===4))&&f%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${a} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${r}>, ${f/h}>, ${c}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${n?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${l};

  let num_tiles = ${n?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${n?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${b};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${mp(a,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${gp(a,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ys=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,yp=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Yo=(e,t,r="f32",i,a=!1,s=32,n=!1,o=32,l=!1)=>{let d=e[1]*t[1],f=e[0]*t[0],c=a?d:s,h=a?s:d;if(!(h%t[1]===0&&c%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${c} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let b=h/t[1],w=c/t[0],v=s/t[1],k=l?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${c}; inputCol = inputCol + ${t[0]}) {
          ${Ys(a,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${a?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${b};
let tileColA = i32(localId.x) * ${w};
let tileRowB = i32(localId.y) * ${v};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${w}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ys(a,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${yp(a)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${c}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${n?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${n?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${n?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${k}
  }
`},bp=(e,t,r,i,a=!1)=>{let[s,n,o,l]=i,d=Ye(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${tt(e,d)} {
      var value = ${tt(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${n.type.indices};
        ${mi("aIndices",n,n.rank-2,s.rank,"batchIndices")}
        ${n.indicesSet("aIndices",n.rank-2,"u32(row)")}
        ${n.indicesSet("aIndices",n.rank-1,"u32(colIn)")}
        value = ${n.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${tt(e,d)} {
      var value = ${tt(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${mi("bIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${tt(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${a?"bias[colIn]":`${tt(e,d)}(bias[row])`};`:""}
        ${r}
        ${l.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Cn=(e,t,r,i,a=!1,s)=>{let n=e[0].dims,o=e[1].dims,l=n.slice(0,-2),d=o.slice(0,-2),f=i?i.slice(0,-2):r.slice(0,-2),c=L.size(f),h=n[n.length-2],b=n[n.length-1],w=o[o.length-1],v=b%4===0&&w%4===0,k=h<=8?[4,1,1]:[4,4,1],x=[8,8,1],_=[Math.ceil(w/x[0]/k[0]),Math.ceil(h/x[1]/k[1]),Math.ceil(c/x[2]/k[2])],I=v?4:1,C=[...l,h,b/I],R=C.length,E=[...d,b,w/I],M=E.length,T=[c,h,w/I],P=[{type:6,data:h},{type:6,data:w},{type:6,data:b}];Rr(t,P),P.push(...ue(f,C,E));let V=["rank","rank"],G=e.length>2;G&&(P.push(...ue(e[2].dims)),V.push("rank")),P.push(...ue(T));let X=re=>{let D=f.length,Y=$u("batchDims",e[0].dataType,D,1),ae=Ye(e[0].dataType),H=q("a",e[0].dataType,R,I),ce=q("b",e[1].dataType,M,I),J=ne("result",e[0].dataType,T.length,I),de=[H,ce];if(G){let Se=a?I:1;de.push(q("bias",e[2].dataType,e[2].dims.length,Se))}let F=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Br(t,F);let j=Ye(J.type.tensor),ee=Or(t,J.type.value,j),Z=bp(I,G,ee,[Y,H,ce,J],a);return`
  ${re.registerUniforms(F).registerInternalVariables(Y).declareVariables(...de,J)}
  ${Z}
  ${v?Xo(k,x,ae,Y):Yo(k,x,ae,Y)}
                   `};return{name:"MatMul",shaderCache:{hint:`${k};${t.activation};${v};${a}`,inputDependencies:V},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:_[0],y:_[1],z:_[2]},programUniforms:P}),getShaderSource:X}}}),wp,Xm,Lb=K(()=>{pe(),Xt(),ge(),Lr(),Eu(),Pb(),Cu(),wp=(e,t,r,i,a=!1,s,n=4,o=4,l=4,d="f32")=>{let f=P=>{switch(P){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},c=P=>{switch(P){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${P} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,b=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,w=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",v=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",k=e?"row":"col",x=e?"col":"row",_=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${k} / outWidth;
    let outCol = ${k} % outWidth;

    let WRow = ${x} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${x} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${x} % inChannels;
    var resData = ${tt(n,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${w} && xCol >= 0 && xCol < ${v}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(n)}
    }
    return resData;`,I=e?t&&i?`
    let col = colIn * ${n};
    ${_}`:`
    let col = colIn * ${n};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${_}
    }
    return ${tt(n,d)}(0.0);`:i&&r?`
    let col = colIn * ${n};
    ${_}`:`
    let col = colIn * ${n};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${_}
    }
    return ${tt(n,d)}(0.0);`,C=e?i&&r?c(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${c(o)}
    }
    return ${tt(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${c(o)}
    }
    return ${tt(o,d)}(0.0);`,R=tt(l,d),E=tt(e?n:o,d),M=tt(e?o:n,d),T=Or(s,R,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?I:C}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${M} {
      ${e?C:I}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${R}) {
      let col = colIn * ${l};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${b}
      ${Zm(a)}
      ${T}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Xm=(e,t,r,i,a,s,n,o,l)=>{let d=t.format==="NHWC",f=d?e[0].dims[3]:e[0].dims[1],c=r[0],h=d?r[2]:r[3],b=d?r[1]:r[2],w=d?r[3]:r[1],v=d&&(f%4===0||f%3===0)&&w%4===0,k=d?w:h*b,x=d?h*b:w,_=[8,8,1],I=i<=8?[4,1,1]:[4,4,1],C=[Math.ceil(k/_[0]/I[0]),Math.ceil(x/_[1]/I[1]),Math.ceil(c/_[2]/I[2])];Ce("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${C}`);let R=v?d&&f%4!==0?3:4:1,E=_[1]*I[1],M=_[0]*I[0],T=Math.max(_[0]*R,_[1]),P=i%E===0,V=a%M===0,G=s%T===0,X=v?[R,4,4]:[1,1,1],re=[{type:6,data:i},{type:6,data:a},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Rr(t,re),re.push(...ue(e[0].dims,e[1].dims));let D=["rank","rank"];n&&(re.push(...ue(e[2].dims)),D.push("rank")),re.push(...ue(r));let Y=ae=>{let H=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Br(t,H);let ce=v?4:1,J=Ye(e[0].dataType),de=`
      fn setOutputAtIndex(flatIndex : i32, value : ${v?`vec4<${J}>`:J}) {
        result[flatIndex] = ${v?`vec4<${J}>`:J}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${v?`vec4<${J}>`:J}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${v?"/ 4":""}, value);
      }`,F=q("x",e[0].dataType,e[0].dims.length,R===3?1:R),j=q("w",e[1].dataType,e[1].dims.length,ce),ee=[F,j],Z=ne("result",e[0].dataType,r.length,ce);if(n){let Se=q("bias",e[2].dataType,e[2].dims.length,ce);ee.push(Se),de+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${v?`vec4<${J}>`:J} {
          return bias[coords.${d?"w":"y"}${v?"/ 4":""}];
        }`}return`
        ${Qm("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ae.registerUniforms(H).declareVariables(...ee,Z)}
        ${de}
        ${wp(d,P,V,G,n,t,X[0],X[1],X[2],J)}
        ${v?Xo(I,_,J,void 0,!d,T):Yo(I,_,J,void 0,!d,T,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${R};${v};${P};${V};${G};${E};${M};${T}`,inputDependencies:D},getRunData:()=>({outputs:[{dims:l?l(r):r,dataType:e[0].dataType}],dispatchGroup:{x:C[0],y:C[1],z:C[2]},programUniforms:re}),getShaderSource:Y}}}),_p,Js,Ja,$p,eo,vp,Ym,Jm,Wb=K(()=>{pe(),Xt(),fe(),ge(),Lr(),Eu(),_p=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Js=e=>typeof e=="number"?[e,e,e]:e,Ja=(e,t)=>t<=1?e:e+(e-1)*(t-1),$p=(e,t,r,i=1)=>{let a=Ja(t,i);return Math.floor((e[0]*(r-1)-r+a)/2)},eo=(e,t,r,i,a)=>{a==null&&(a=$p(e,t[0],i[0]));let s=[0,0,0,r];for(let n=0;n<3;n++)e[n]+2*a>=t[n]&&(s[n]=Math.trunc((e[n]-t[n]+2*a)/i[n]+1));return s},vp=(e,t,r,i,a,s,n,o,l,d)=>{let f,c,h,b;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let w=eo([t,r,i,1],[o,l,d],1,[a,s,n],e);c=w[0],h=w[1],b=w[2]}else if(Array.isArray(e)){if(!e.every((v,k,x)=>v===x[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let w=eo([t,r,i,1],[o,l,d],1,[a,s,n],e[0]);c=w[0],h=w[1],b=w[2]}else if(e==="SAME_UPPER"){c=Math.ceil(t/a),h=Math.ceil(r/s),b=Math.ceil(i/n);let w=(c-1)*a+o-t,v=(h-1)*s+l-r,k=(b-1)*n+d-i,x=Math.floor(w/2),_=w-x,I=Math.floor(v/2),C=v-I,R=Math.floor(k/2),E=k-R;f={top:I,bottom:C,left:R,right:E,front:x,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:c,outHeight:h,outWidth:b}},Ym=(e,t,r,i,a,s=!1,n="channelsLast")=>{let o,l,d,f,c;if(n==="channelsLast")[o,l,d,f,c]=e;else if(n==="channelsFirst")[o,c,l,d,f]=e;else throw new Error(`Unknown dataFormat ${n}`);let[h,,b,w,v]=t,[k,x,_]=Js(r),[I,C,R]=Js(i),E=Ja(b,I),M=Ja(w,C),T=Ja(v,R),{padInfo:P,outDepth:V,outHeight:G,outWidth:X}=vp(a,l,d,f,k,x,_,E,M,T),re=s?h*c:h,D=[0,0,0,0,0];return n==="channelsFirst"?D=[o,re,V,G,X]:n==="channelsLast"&&(D=[o,V,G,X,re]),{batchSize:o,dataFormat:n,inDepth:l,inHeight:d,inWidth:f,inChannels:c,outDepth:V,outHeight:G,outWidth:X,outChannels:re,padInfo:P,strideDepth:k,strideHeight:x,strideWidth:_,filterDepth:b,filterHeight:w,filterWidth:v,effectiveFilterDepth:E,effectiveFilterHeight:M,effectiveFilterWidth:T,dilationDepth:I,dilationHeight:C,dilationWidth:R,inShape:e,outShape:D,filterShape:t}},Jm=(e,t,r,i,a,s)=>{let n=s==="channelsLast";n?e[0].dims[3]:e[0].dims[1];let o=[64,1,1],l={x:r.map((k,x)=>x)},d=[Math.ceil(_p(l.x.map(k=>r[k]))/o[0]),1,1];Ce("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${d}`);let f=1,c=L.size(r),h=[{type:12,data:c},{type:12,data:i},{type:12,data:a},{type:12,data:t.strides},{type:12,data:t.dilations}];Rr(t,h),h.push(...ue(e[0].dims,e[1].dims));let b=["rank","rank"],w=e.length===3;w&&(h.push(...ue(e[2].dims)),b.push("rank")),h.push(...ue(r));let v=k=>{let x=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:a.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Br(t,x);let _=1,I=Ye(e[0].dataType),C=q("x",e[0].dataType,e[0].dims.length,f),R=q("W",e[1].dataType,e[1].dims.length,_),E=[C,R],M=ne("result",e[0].dataType,r.length,_),T="";if(w){let G=q("bias",e[2].dataType,e[2].dims.length,_);E.push(G),T+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${I} {
          return bias[${n?oe("coords",4,5):oe("coords",1,5)}];
        }`}let P=tt(f,I),V=Or(t,P,I);return`
            ${T}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${R.getByIndices("aIndices")};
            }
          ${k.registerUniforms(x).declareVariables(...E,M)}
          ${k.mainStart()}
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${M.offsetToIndices("global_idx")};
              let batch = ${oe("coords",0,C.rank)};
              let d2 = ${n?oe("coords",C.rank-1,C.rank):oe("coords",1,C.rank)};
              let xFRCCorner = vec3<u32>(${n?oe("coords",1,C.rank):oe("coords",2,C.rank)},
              ${n?oe("coords",2,C.rank):oe("coords",3,C.rank)},
              ${n?oe("coords",3,C.rank):oe("coords",4,C.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${n?oe("uniforms.x_shape",1,C.rank):oe("uniforms.x_shape",2,C.rank)};
              let xShapeZ = ${n?oe("uniforms.x_shape",2,C.rank):oe("uniforms.x_shape",3,C.rank)};
              let xShapeW = ${n?oe("uniforms.x_shape",3,C.rank):oe("uniforms.x_shape",4,C.rank)};
              let xShapeU = ${n?oe("uniforms.x_shape",4,C.rank):oe("uniforms.x_shape",1,C.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${n?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${n?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${n?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${n?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${w?"value = value + getBiasByOutputCoords(coords)":""};
              ${V}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${n};${f};${w}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:d[0],y:d[1],z:d[2]},programUniforms:h}),getShaderSource:v}}}),eg,tg,qb=K(()=>{pe(),fe(),ge(),Lr(),eg=(e,t,r,i)=>{let a=e.length>2,s=a?"value += b[output_channel];":"",n=e[0].dims,o=e[1].dims,l=t.format==="NHWC",d=l?r[3]:r[1],f=d/t.group,c=l&&f>=4?je(d):1,h=L.size(r)/c,b=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];Rr(t,b),b.push(...ue(n,[o[0],o[1],o[2],o[3]/c]));let w=a?["rank","rank","rank"]:["rank","rank"];b.push(...ue([r[0],r[1],r[2],r[3]/c]));let v=k=>{let x=ne("output",e[0].dataType,r.length,c),_=Ye(x.type.tensor),I=Or(t,x.type.value,_),C=q("x",e[0].dataType,n.length),R=q("w",e[1].dataType,o.length,c),E=[C,R];a&&E.push(q("b",e[2].dataType,e[2].dims,c));let M=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Br(t,M);let T=l?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${C.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${R.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${C.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${R.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${k.registerUniforms(M).declareVariables(...E,x)}

  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${x.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${l?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${l?1:2}], outputIndices[${l?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${c} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${l?2:1}];

    var value: ${x.type.value} = ${x.type.value}(0);
    ${T}
    ${s}
    ${I}
    ${x.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${c}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:b}),getShaderSource:v}},tg=(e,t,r,i)=>{let a=e.length>2,s=je(r[3]),n=je(r[2]),o=L.size(r)/s/n,l=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],f=[r[0],r[1],r[2],r[3]/s],c=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Rr(t,c),c.push(...ue(l,d,f));let h=(n-1)*t.strides[1]+d[1],b=w=>{let v=ne("output",e[0].dataType,f.length,s),k=Ye(v.type.tensor),x=Or(t,v.type.value,k),_=q("x",e[0].dataType,l.length,s),I=q("w",e[1].dataType,d.length,s),C=[_,I];a&&C.push(q("b",e[2].dataType,e[2].dims,s));let R=a?"value += b[output_channel];":"",E=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Br(t,E),`
  ${w.registerUniforms(E).declareVariables(...C,v)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${n}u;
    let col = (index1 % width1) * ${n}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${_.type.value}, ${h}>;
    var values: array<${v.type.value}, ${n}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${_.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${_.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${I.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${n}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${n}u; i++) {
      var value = values[i];
      ${R}
      ${x}
      ${v.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${n};${h};${d[0]};${d[1]}`,inputDependencies:a?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:c}),getShaderSource:b}}}),xp,pn,Tp,cn,Jo,to,Sp,Ep,eu,Gb=K(()=>{fe(),Lb(),Wb(),Cu(),qb(),Lr(),Iu(),pr(),xp=(e,t,r,i,a,s)=>{let n=e[0],o=e.slice(s?1:2,s?3:4),l=o.length,d=t[0],f=t.slice(2).map((h,b)=>h+(h-1)*(r[b]-1)),c=o.map((h,b)=>h+i[b]+i[b+l]).map((h,b)=>Math.floor((h-f[b]+a[b])/a[b]));return c.splice(0,0,n),c.splice(s?3:1,0,d),c},pn=[2,3,1,0],Tp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},cn=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let s=2;s<t[1].dims.length;++s)r[s-2]===0&&(r[s-2]=t[1].dims[s]);let i=e.pads.slice();kn.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let a=Object.assign({},e);return Object.assign(a,{kernelShape:r,pads:i}),a},Jo=e=>{let t=Su(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],a=e.dilations,s=e.group,n=e.kernel_shape,o=e.pads,l=e.strides,d=e.w_is_const();return{autoPad:i,format:r,dilations:a,group:s,kernelShape:n,pads:o,strides:l,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},to=(e,t,r,i)=>{let a=r.format==="NHWC",s=xp(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,a);if(r.group!==1){let E=[t[0]];if(a){let M=e.kernelCustomData.wT??e.compute(yt(t[1],pn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=M),E.push(M)}else E.push(t[1]);t.length===3&&E.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&a&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(tg(E,r,s,i),{inputs:E}):e.compute(eg(E,r,s,i),{inputs:E});return}let n=t.length===3,o=t[0].dims[a?1:2],l=t[0].dims[a?2:3],d=t[0].dims[a?3:1],f=t[1].dims[2],c=t[1].dims[3],h=s[a?1:2],b=s[a?2:3],w=s[a?3:1],v=a&&f===o&&c===l&&r.pads[0]===0&&r.pads[1]===0;if(v||f===1&&c===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let E=s[0],M,T,P,V=[];if(a){let re=e.kernelCustomData.wT??e.compute(yt(t[1],pn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=re),v){let D=o*l*d;M=t[0].reshape([1,E,D]),T=re.reshape([1,D,w]),P=[1,E,w]}else M=t[0].reshape([E,o*l,d]),T=re.reshape([1,d,w]),P=[E,h*b,w];V.push(M),V.push(T)}else M=t[0].reshape([E,d,o*l]),T=t[1].reshape([1,w,d]),P=[E,w,h*b],V.push(T),V.push(M);n&&V.push(t[2]);let G=P[2],X=V[0].dims[V[0].dims.length-1];G<8&&X<8?e.compute(ku(V,r,s,P,a,i),{inputs:V}):e.compute(Cn(V,r,s,P,a,i),{inputs:V});return}let k=!0,x=e.kernelCustomData.wT??e.compute(yt(t[1],pn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=x);let _=[t[0],x];n&&_.push(t[2]);let I=a?h*b:w,C=a?w:h*b,R=f*c*d;e.compute(Xm(_,r,s,I,C,R,n,k,i),{inputs:_})},Sp=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),n=[1].concat(t.dilations),o=[1].concat(t.kernelShape),l=cn({...t,pads:a,strides:s,dilations:n,kernelShape:o},i);to(e,i,l,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Ep=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",a=cn(r,t),s=r.autoPad==="NOTSET"?r.pads:r.autoPad,n=Ym(t[0].dims,t[1].dims,r.strides,r.dilations,s,!1,i);e.compute(Jm(t,a,n.outShape,[n.filterDepth,n.filterHeight,n.filterWidth],[n.padInfo.front,n.padInfo.top,n.padInfo.left],i))},eu=(e,t)=>{if(Tp(e.inputs,t),e.inputs[0].dims.length===3)Sp(e,t);else if(e.inputs[0].dims.length===5)Ep(e,e.inputs,t);else{let r=cn(t,e.inputs);to(e,e.inputs,r)}}}),rg,Vb=K(()=>{pe(),Xt(),fe(),ge(),rg=(e,t,r)=>{let i=e.length>2,a=t.outputShape,s=t.format==="NHWC",n=t.group,o=e[1].dims,l=o[2]/n,d=o[3],f=s?je(l):1,c=s&&d===1&&l>=4,h=c?Math.floor(l/4)*4:Math.floor(l/f)*f,b=l-h,w=s?je(d):1,v=s?d===1?f:w:1,k=L.size(a)/w,x=[Math.ceil(k/64),1,1];Ce("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${x}`);let _=["rank","rank"],I=[t.strides[0],t.strides[1]],C=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],R=[t.dilations[0],t.dilations[1]],E=[C[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),C[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],M=[E[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),E[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],T=[{type:12,data:k},{type:12,data:I},{type:12,data:C},{type:12,data:R},{type:12,data:E},{type:6,data:M},{type:12,data:h},{type:12,data:l},{type:12,data:d},...ue(e[0].dims,e[1].dims)];i&&(T.push(...ue(e[2].dims)),_.push("rank")),T.push(...ue(a));let P=V=>{let G=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:I.length},{name:"filter_dims",type:"u32",length:C.length},{name:"dilations",type:"u32",length:C.length},{name:"effective_filter_dims",type:"u32",length:E.length},{name:"pads",type:"i32",length:M.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],X=Ye(e[0].dataType),re=s?1:2,D=s?2:3,Y=s?3:1,ae=q("W",e[1].dataType,e[1].dims.length,v),H=q("Dy",e[0].dataType,e[0].dims.length,f),ce=[H,ae];i&&ce.push(q("bias",e[2].dataType,[a[Y]].length,w));let J=ne("result",e[0].dataType,a.length,w),de=()=>{let ee="";if(c)f===4?ee+=`
        let xValue = ${H.getByOffset("x_offset")};
        let wValue = ${ae.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?ee+=`
          dotProd = dotProd + dot(vec4<${X}>(${H.getByOffset("x_offset")}, ${H.getByOffset("x_offset + 1u")}), vec4<${X}>(${ae.getByOffset("w_offset")}, ${ae.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(ee+=`
          dotProd = dotProd + dot(vec4<${X}>(${H.getByOffset("x_offset")}, ${H.getByOffset("x_offset + 1u")}, ${H.getByOffset("x_offset + 2u")}, ${H.getByOffset("x_offset + 3u")}), vec4<${X}>(${ae.getByOffset("w_offset")}, ${ae.getByOffset("w_offset + 1u")}, ${ae.getByOffset("w_offset + 2u")}, ${ae.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ee+=`
                  let xValue = ${s?H.getByOffset(`${H.indicesToOffset(`${H.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):H.get("batch","inputChannel","idyR","idyC")};
        `,f===1)ee+=`
          let w_offset = ${ae.indicesToOffset(`${ae.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${ae.getByOffset(`w_offset / ${v}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let Z=0;Z<f;Z++)ee+=`
            let wValue${Z} = ${ae.getByOffset(`${ae.indicesToOffset(`${ae.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${Z}, wOutChannel)`)} / ${v}`)};
            dotProd = dotProd + xValue[${Z}] * wValue${Z};`;return ee},F=()=>{if(b===0)return"";if(!c)throw new Error(`packInputAs4 ${c} is not true.`);let ee="";if(f===1){ee+="dotProd = dotProd";for(let Z=0;Z<b;Z++)ee+=`
            + ${H.getByOffset(`x_offset + ${Z}`)} * ${ae.getByOffset(`w_offset + ${Z}`)}`;ee+=";"}else if(f===2){if(b!==2)throw new Error(`Invalid inputChannelsRemainder ${b}.`);ee+=`
          let xValue = ${H.getByOffset("x_offset")};
          let wValue = ${ae.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ee},j=`
            let outputIndices = ${J.offsetToIndices(`global_idx * ${w}`)};
            let batch = ${J.indicesGet("outputIndices",0)};
            let d1 = ${J.indicesGet("outputIndices",Y)};
            let r = ${J.indicesGet("outputIndices",re)};
            let c = ${J.indicesGet("outputIndices",D)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${J.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${X}(dyRCorner) + ${X}(wR)) / ${X}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${X}(uniforms.Dy_shape[${re}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${X}(dyCCorner) + ${X}(wC)) / ${X}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${X}(uniforms.Dy_shape[${D}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${c?`
                var x_offset = ${H.indicesToOffset(`${H.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${ae.indicesToOffset(`${ae.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${v};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${c?4:f}) {
                  ${de()}
                  inputChannel = inputChannel + ${c?4:f};
                }
                ${F()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${w}]`:""};
            ${J.setByOffset("global_idx","value")};
          `;return`
    ${V.registerUniforms(G).declareVariables(...ce,J)}
      ${V.mainStart()}
      ${V.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${j}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${v}${w}${c}${b}`,inputDependencies:_},getRunData:()=>({dispatchGroup:{x:x[0],y:x[1],z:x[2]},outputs:[{dims:r?r(a):a,dataType:e[0].dataType}],programUniforms:T}),getShaderSource:P}}}),kp,Ip,Cp,ro,ag,zp,ao,Ap,ig,Hb=K(()=>{Vb(),Lr(),pr(),kp=(e,t,r,i,a,s)=>(e-1)*t+r+(i-1)*a+1-s,Ip=(e,t,r,i,a)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=s,r[a]=e-s):t==="SAME_LOWER"&&(r[i]=e-s,r[a]=s)},Cp=(e,t,r,i,a,s,n,o,l,d)=>{let f=e.length-2,c=d.length===0;l.length<f&&l.push(...Array(f-l.length).fill(0));let h=e[0],b=t[o?3:1]*a;for(let w=0,v=e.length-f-(o?1:0);w<f;++w,++v){let k=e[v],x=c?k*n[w]:d[w],_=kp(k,n[w],s[w],t[v],r[w],x);Ip(_,i,s,w,w+f),c&&d.push(n[w]*(k-1)+l[w]+(t[v]-1)*r[w]+1-s[w]-s[w+f])}d.splice(0,0,h),d.splice(o?3:1,0,b)},ro=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((c,h)=>c*h,1)===0){r.length=0;for(let c=2;c<t[1].dims.length;++c)r.push(t[1].dims[c])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let a=e.pads.slice(),s=e.outputShape.slice(),n=e.outputPadding.slice(),o=t[0].dims,l=e.dilations.slice();if(l.reduce((c,h)=>c+h,0)===0){let c=t[0].dims.length-2;l=new Array(c).fill(1)}let d=e.strides.slice();if(d.reduce((c,h)=>c+h,0)===0){let c=t[0].dims.length-2;d=new Array(c).fill(1)}Cp(o,r,l,e.autoPad,e.group,a,d,i,n,s);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:a,outputPadding:n,outputShape:s,dilations:l,strides:d}),f},ag=e=>{let t=Su(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],a=e.dilations,s=e.group??1,n=e.kernelShape,o=e.pads,l=e.strides,d=e.wIsConst(),f=e.outputPadding,c=e.outputShape;return{autoPad:i,format:r,dilations:a,group:s,kernelShape:n,outputPadding:f,outputShape:c,pads:o,strides:l,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},zp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let a=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==a))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((n,o)=>n+o,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((n,o)=>n+o,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((n,o)=>n+o,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((n,o)=>n+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},ao=(e,t,r,i)=>{let a=e.kernelCustomData.wT??e.compute(yt(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=a);let s=[t[0],a];t.length===3&&s.push(t[2]),e.compute(rg(s,r,i),{inputs:s})},Ap=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=t.kernelShape;(a.length===0||a[0]===0)&&(a=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let n=t.strides;(n.length===0||n[0]===0)&&(n=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],n=[1].concat(n),s=[1].concat(s),a=[1].concat(a);let l=t.outputPadding;l=[0].concat(l);let d=ro({...t,pads:o,strides:n,dilations:s,kernelShape:a,outputPadding:l},i);ao(e,i,d,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},ig=(e,t)=>{if(zp(e.inputs,t),e.inputs[0].dims.length===3)Ap(e,t);else{let r=ro(t,e.inputs);ao(e,e.inputs,r)}}}),Op,ng,sg,Fb=K(()=>{pe(),fe(),Ke(),ge(),Op=(e,t,r,i)=>{let a=L.size(t),s=t.length,n=q("input",e,s),o=ne("output",e,s),l=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=L.normalizeAxis(l,s),f=c=>{let h=` i32(${n.indicesGet("inputIndices","uniforms.axis")}) `,b=oe("uniforms.input_shape","uniforms.axis",s),w=i.reverse?h+(i.exclusive?" + 1":""):"0",v=i.reverse?b:h+(i.exclusive?"":" + 1");return`
                ${c.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(n,o)}
                ${c.mainStart()}
                  ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${w};
                  let last : i32 = ${v};
                  for (var i : i32 = first; i < last; i++) {
                    ${n.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${n.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},{type:12,data:d},...ue(t,t)]}),getShaderSource:f}},ng=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,a=e.inputs[1];e.compute(Op(i,r,a,t),{inputs:[0]})},sg=e=>{let t=e.exclusive===1,r=e.reverse===1;return Re({exclusive:t,reverse:r})}}),Rp,Bp,Np,og,ug,jb=K(()=>{pe(),fe(),Ke(),ge(),Rp=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Bp=(e,t,r,i)=>{let a=[];a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let s=0;s<t;++s)a.push(r.indicesSet("a",e[s],`i[${s}]`));return a.push("return a;}"),a.join(`
`)},Np=(e,t)=>{let r,i,a,s,n,o,l=t.format==="NHWC",d=t.blocksize,f=t.mode==="DCR";l?([r,i,a,s]=e.dims,n=f?[r,i,a,d,d,s/d**2]:[r,i,a,s/d**2,d,d],o=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,a,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],n=f?[r,d,d,s/d**2,i,a]:[r,s/d**2,d,d,i,a],o=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let c=e.reshape(n),h=c.dims.length,b=e.dataType,w=q("a",b,h),v=ne("output",b,h),k=x=>`
  ${x.registerUniform("output_size","u32").declareVariables(w,v)}

  ${Bp(o,h,w,v)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${v.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${v.setByOffset("global_idx",w.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:x=>{let _=l?[r,i*d,a*d,s/d**2]:[r,s/d**2,i*d,a*d],I=L.size(_),C=c.dims,R=L.sortBasedOnPerm(C,o);return{outputs:[{dims:_,dataType:x[0].dataType}],dispatchGroup:{x:Math.ceil(I/64)},programUniforms:[{type:12,data:I},...ue(C,R)]}},getShaderSource:k}},og=(e,t)=>{Rp(e.inputs),e.compute(Np(e.inputs[0],t))},ug=e=>Re({blocksize:e.blocksize,mode:e.mode,format:e.format})}),fn,ei,io,Mp,Dp,Up,Pp,no,Lp,lg,dg,Kb=K(()=>{pe(),fe(),Ke(),ge(),fn="[a-zA-Z]|\\.\\.\\.",ei="("+fn+")+",io="^"+ei+"$",Mp="("+ei+",)*"+ei,Dp="^"+Mp+"$",Up=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Pp=class{constructor(e,t){var a;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Dp)))throw new Error("Invalid LHS term");if(r.split(",").forEach((s,n)=>{let o=e[n].dims.slice();if(!s.match(RegExp(io)))throw new Error("Invalid LHS term");let l=this.processTerm(s,!0,o,n);this.lhs.push(l)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([s,n])=>n.count===1||s==="...").map(([s])=>s).join("");else if(!i.match(RegExp(ei)))throw new Error("Invalid RHS");(a=i.match(RegExp(fn,"g")))==null||a.forEach(s=>{if(s==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(s);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let a=r.length,s=!1,n=[],o=0;if(!e.match(RegExp(io))&&!t&&e!=="")throw new Error("Invalid LHS term");let l=e.match(RegExp(fn,"g")),d=new Up(i);return l==null||l.forEach((f,c)=>{if(f==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let h=a-l.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(n=r.slice(o,o+h),this.hasEllipsis){if(this.ellipsisDims.length!==n.length||this.ellipsisDims.toString()!==n.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=n;else throw new Error("Ellipsis must be specified in the LHS");for(let b=0;b<n.length;b++){let w=String.fromCharCode(48+b);d.addSymbol(w,c+b),this.addSymbol(w,r[o++],i)}}else d.addSymbol(f,c+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[o++],i)}),d}},no=e=>e+"_max",Lp=(e,t,r,i)=>{let a=e.map(d=>d.length).map((d,f)=>q(`input${f}`,t,d)),s=L.size(i),n=ne("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),l=d=>{let f=[],c="var prod = 1.0;",h="var sum = 0.0;",b="sum += prod;",w=[],v=[],k=[],x=[],_=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((C,R)=>{var E;if(r.rhs.symbolToIndices.has(R)){let M=(E=r.rhs.symbolToIndices.get(R))==null?void 0:E[0];M!==void 0&&r.lhs.forEach((T,P)=>{if(C.inputIndices.includes(P)){let V=T.symbolToIndices.get(R);if(V===void 0)throw new Error("Invalid symbol error");V.forEach(G=>{f.push(`${a[P].indicesSet(`input${P}Indices`,G,n.indicesGet("outputIndices",M))}`)})}})}else r.lhs.forEach((M,T)=>{if(C.inputIndices.includes(T)){let P=M.symbolToIndices.get(R);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(V=>{w.push(`${a[T].indicesSet(`input${T}Indices`,V,`${R}`)}`)}),x.push(`prod *= ${a[T].getByIndices(`input${T}Indices`)};`)}}),v.push(`for(var ${R}: u32 = 0; ${R} < uniforms.${no(R)}; ${R}++) {`),k.push("}")});let I=_?[...f,`let sum = ${a.map((C,R)=>C.getByIndices(`input${R}Indices`)).join(" * ")};`]:[...f,h,...v,...w,c,...x,b,...k];return`
            ${d.registerUniforms(o.map(C=>({name:`${no(C)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...a,n)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${n.offsetToIndices("global_idx")};
            ${a.map((C,R)=>`var input${R}Indices: ${a[R].type.indices};`).join(`
`)}
            ${I.join(`
`)};
            ${n.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(c=>r.symbolToInfo.has(c)).map(c=>{var h;return{type:12,data:((h=r.symbolToInfo.get(c))==null?void 0:h.dimValue)||0}});d.push({type:12,data:s});let f=e.map((c,h)=>[...ue(c)]).reduce((c,h)=>c.concat(h),d);return f.push(...ue(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:f}},getShaderSource:l}},lg=(e,t)=>{let r=new Pp(e.inputs,t.equation),i=r.outputDims,a=e.inputs.map((s,n)=>s.dims);e.compute(Lp(a,e.inputs[0].dataType,r,i))},dg=e=>{let t=e.equation.replace(/\s+/g,"");return Re({equation:t})}}),Wp,so,qp,Gp,pg,Zb=K(()=>{pe(),fe(),ge(),Wp=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,a=t.length<r.length?0:t.length-r.length;for(;i<r.length&&a<t.length;++i,++a)if(r[i]!==t[a]&&r[i]!==1&&t[a]!==1)throw new Error("Expand requires shape to be broadcastable to input")},so=(e,t)=>{let r=e.length-t.length,i=[];for(let a=0;a<r;++a)i.push(e[a]);for(let a=0;a<t.length;++a)i.push(t[a]===1?e[a+r]:t[a]);return i},qp=(e,t)=>e.length>t.length?so(e,t):so(t,e),Gp=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=qp(t,r),a=e[0].dataType,s=a===9||L.size(t)===1,n=a===9||t.length>0&&t[t.length-1]%4===0?4:1,o=s||i.length>0&&i[i.length-1]%4===0?4:1,l=Math.ceil(L.size(i)/o),d=c=>{let h=q("input",a,t.length,n),b=ne("output",a,i.length,o),w;if(a===9){let v=(k,x,_="")=>`
          let outputIndices${x} = ${b.offsetToIndices(`outputOffset + ${x}u`)};
          let offset${x} = ${h.broadcastedIndicesToOffset(`outputIndices${x}`,b)};
          let index${x} = offset${x} / 4u;
          let component${x} = offset${x} % 4u;
          ${k}[${x}] = ${_}(${h.getByOffset(`index${x}`)}[component${x}]);
        `;w=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${v("data",0,"u32")}
        ${v("data",1,"u32")}
        ${v("data",2,"u32")}
        ${v("data",3,"u32")}
        ${b.setByOffset("global_idx","data")}
      }`}else w=`
        let outputIndices = ${b.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",b)};
        let data = ${b.type.value}(${h.getByOffset(`inputOffset / ${n}`)});
        ${b.setByOffset("global_idx","data")}
      }`;return`
    ${c.registerUniform("vec_size","u32").declareVariables(h,b)}
    ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${w}`},f=[{type:12,data:l},...ue(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${n}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:f})}},pg=e=>{Wp(e.inputs),e.compute(Gp(e.inputs),{inputs:[0]})}}),Vp,cg,Qb=K(()=>{pe(),fe(),ge(),Tu(),Vp=e=>{let t=e[0].dataType,r=L.size(e[0].dims),i=L.size(e[1].dims),a=i%4===0,s=n=>{let o=q("x",t,[1],4),l=q("bias",t,[1],4),d=ne("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],c=b=>`
      let bias${b}_offset: u32 = (global_idx * 4 + ${b}) % uniforms.bias_size;
      let bias${b} = ${l.getByOffset(`bias${b}_offset / 4`)}[bias${b}_offset % 4];`,h=a?`
      let bias = ${l.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${c(0)}${c(1)}${c(2)}${c(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${n.registerUniforms(f).declareVariables(o,l,d)}

    ${Zo(rt(t))}

    ${n.mainStart(da)}
      ${n.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",Qo("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${a}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:n=>({outputs:[{dims:n[0].dims,dataType:n[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/da/4)}})}},cg=e=>{e.inputs.length<2||L.size(e.inputs[1].dims)===0?Om(e):e.compute(Vp(e.inputs))}}),Hp,Fp,fg,hg,Xb=K(()=>{pe(),fe(),Ke(),ge(),Hp=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Fp=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,s=L.normalizeAxis(t.axis,a),n=r.slice(0);n.splice(s,1,...i);let o=r[s],l=e[0].dataType===9?4:1,d=Math.ceil(L.size(n)/l),f=[{type:12,data:d},{type:6,data:o},{type:12,data:s},...ue(e[0].dims,e[1].dims,n)],c=h=>{let b=q("data",e[0].dataType,e[0].dims.length,l),w=q("inputIndices",e[1].dataType,e[1].dims.length),v=ne("output",e[0].dataType,n.length,l),k=_=>{let I=i.length,C=`var indicesIndices${_}  = ${w.type.indices}(0);`;for(let R=0;R<I;R++)C+=`${I>1?`indicesIndices${_}[${R}]`:`indicesIndices${_}`} = ${n.length>1?`outputIndices${_}[uniforms.axis + ${R}]`:`outputIndices${_}`};`;C+=`
          var idx${_} = ${w.getByIndices(`indicesIndices${_}`)};
          if (idx${_} < 0) {
            idx${_} = idx${_} + uniforms.axisDimLimit;
          }
          var dataIndices${_} : ${b.type.indices};
        `;for(let R=0,E=0;R<a;R++)R===s?(C+=`${a>1?`dataIndices${_}[${R}]`:`dataIndices${_}`} = u32(idx${_});`,E+=I):(C+=`${a>1?`dataIndices${_}[${R}]`:`dataIndices${_}`} = ${n.length>1?`outputIndices${_}[${E}]`:`outputIndices${_}`};`,E++);return C},x;if(e[0].dataType===9){let _=(I,C,R="")=>`
          let outputIndices${C} = ${v.offsetToIndices(`outputOffset + ${C}u`)};
          ${k(C)};
          let offset${C} = ${b.indicesToOffset(`dataIndices${C}`)};
          let index${C} = offset${C} / 4u;
          let component${C} = offset${C} % 4u;
          ${I}[${C}] = ${R}(${b.getByOffset(`index${C}`)}[component${C}]);
        `;x=`
        let outputOffset = global_idx * ${l};
        var value = vec4<u32>(0);
        ${_("value",0,"u32")}
        ${_("value",1,"u32")}
        ${_("value",2,"u32")}
        ${_("value",3,"u32")}
        ${v.setByOffset("global_idx","value")}
      `}else x=`
      let outputIndices = ${v.offsetToIndices("global_idx")};
      ${k("")};
      let value = ${b.getByIndices("dataIndices")};
      ${v.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(b,w,v)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${x}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f}),getShaderSource:c}},fg=e=>Re({axis:e.axis}),hg=(e,t)=>{let r=e.inputs;Hp(r),e.compute(Fp(e.inputs,t))}}),jp,mg,gg,Yb=K(()=>{pe(),fe(),ge(),jp=(e,t,r,i,a,s,n,o,l)=>{let d=[{type:12,data:s},{type:12,data:i},{type:12,data:a},{type:12,data:r},{type:12,data:n},{type:12,data:o},{type:12,data:l}],f=[s];d.push(...ue(t.dims,f));let c=h=>{let b=q("indices_data",t.dataType,t.dims.length),w=ne("input_slice_offsets_data",12,1,1),v=[b,w],k=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:a.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(k).declareVariables(...v)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${a.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${a.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:c},{inputs:[t],outputs:[-1]})[0]},mg=(e,t)=>{let r=e.inputs,i=r[0].dims,a=r[0].dataType,s=r[1].dims,n=s[s.length-1],o=L.sizeToDimension(s,s.length-1),l=L.sizeFromDimension(i,t.batchDims+n),d=L.sizeToDimension(i,t.batchDims),f=L.sizeFromDimension(i,t.batchDims),c=o/d,h=new Array(n),b=l;for(let C=0;C<n;++C)h[n-1-C]=b,b*=i[t.batchDims+n-1-C];let w=jp(e,r[1],h,t.batchDims,i,o,c,f,n),v=t.batchDims+n;if(v>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let k=s.slice(0,-1).concat(i.slice(v)),x=L.size(k),_=[{type:12,data:x},{type:12,data:l},...ue(r[0].dims,w.dims,k)],I=C=>{let R=q("data",r[0].dataType,r[0].dims.length),E=q("slice_offsets",12,w.dims.length),M=ne("output",r[0].dataType,k.length);return`
          ${C.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(R,E,M)}
            ${C.mainStart()}
            ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:k,dataType:a}],dispatchGroup:{x:Math.ceil(x/64)},programUniforms:_}),getShaderSource:I},{inputs:[r[0],w]})},gg=e=>({batchDims:e.batch_dims,cacheKey:""})}),Kp,Zp,yg,bg,Jb=K(()=>{pe(),fe(),Ke(),ge(),Kp=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=L.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,a=e[0],s=e[2],n=e.length===4?e[3]:void 0;if(s.dims.length!==a.dims.length||!a.dims.map((o,l)=>l===r?Math.ceil(o/i)===s.dims[l]:o===s.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(n){if(n.dataType!==a.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(n.dims.length!==s.dims.length||!n.dims.map((o,l)=>o===s.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Zp=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,s=L.normalizeAxis(t.gatherAxis,a),n=L.normalizeAxis(t.quantizeAxis,a),o=r.slice(0);o.splice(s,1,...i);let l=L.size(o),d=e[2].dataType,f=e[0].dataType===22,c=[{type:12,data:l},{type:12,data:n},{type:12,data:s},{type:12,data:t.blockSize},...ue(...e.map((b,w)=>b.dims),o)],h=b=>{let w=q("data",e[0].dataType,e[0].dims.length),v=q("inputIndices",e[1].dataType,e[1].dims.length),k=q("scales",e[2].dataType,e[2].dims.length),x=e.length>3?q("zeroPoint",e[3].dataType,e[3].dims.length):void 0,_=ne("output",d,o.length),I=[w,v,k];x&&I.push(x);let C=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${b.registerUniforms(C).declareVariables(...I,_)}
        ${b.mainStart()}
        let output_indices = ${_.offsetToIndices("global_idx")};
        var indices_indices = ${v.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${_.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${v.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${_.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${w.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${_.indicesGet("output_indices","i")};
          ${w.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${v.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[s]};
        }
        ${w.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${_.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${w.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${w.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${w.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${k.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${k.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${k.getByIndices("scale_indices")};
        ${x?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${x.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${x.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${rt(d)}(quantized_data - zero_point) * scale;
        ${_.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((b,w)=>w!==1).map(b=>b.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(b,w)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:c}),getShaderSource:h}},yg=(e,t)=>{let r=e.inputs;Kp(r,t),e.compute(Zp(e.inputs,t))},bg=e=>Re({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Qp,Xp,wg,_g,ew=K(()=>{pe(),fe(),Ke(),ge(),Qp=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Xp=(e,t)=>{let r=e[0].dims,i=e[0].dataType,a=r.length,s=e[1].dims,n=e[1].dataType,o=L.normalizeAxis(t.axis,a),l=r[o],d=s.slice(0),f=L.size(d),c=q("input",i,a),h=q("indicesInput",n,s.length),b=ne("output",i,d.length),w=[{type:12,data:f},{type:6,data:l},{type:12,data:o}];return w.push(...ue(r,s,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:w}),getShaderSource:v=>`
      ${v.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(c,h,b)}
      ${v.mainStart()}
      ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${b.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${c.type.indices}(outputIndices);
      ${c.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${c.getByIndices("inputIndices")};

      ${b.setByOffset("global_idx","value")};
  }`}},wg=e=>Re({axis:e.axis}),_g=(e,t)=>{let r=e.inputs;Qp(r),e.compute(Xp(e.inputs,t))}}),Yp,Jp,$g,vg,tw=K(()=>{pe(),fe(),ge(),Yp=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Jp=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[a,s,n]=wh.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[a,s];if(!o)throw new Error("Can't use gemm on the given tensors");let l=16,d=Math.ceil(s/l),f=Math.ceil(a/l),c=!0,h=L.size(o),b=[{type:12,data:c?d:h},{type:12,data:a},{type:12,data:s},{type:12,data:n},{type:1,data:t.alpha},{type:1,data:t.beta}],w=["type","type"];e.length===3&&(b.push(...ue(e[2].dims)),w.push("rank")),b.push(...ue(o));let v=x=>{let _="";t.transA&&t.transB?_="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?_="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?_="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(_="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let I=t.alpha===1?"":"value *= uniforms.alpha;",C=q("a",e[0].dataType,e[0].dims),R=q("b",e[1].dataType,e[1].dims),E=C.type.value,M=null,T=[C,R];e.length===3&&(M=q("c",e[2].dataType,e[2].dims.length),T.push(M));let P=ne("output",e[0].dataType,o.length);T.push(P);let V=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${x.registerUniforms(V).declareVariables(...T)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${E}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${_}
    }

    ${I}
    ${M!=null?`let cOffset = ${M.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${E}(uniforms.beta) * ${M.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},k=x=>{let _=q("a",e[0].dataType,e[0].dims),I=q("b",e[1].dataType,e[1].dims),C=null,R=[_,I];e.length===3&&(C=q("c",e[2].dataType,e[2].dims.length),R.push(C));let E=ne("output",e[0].dataType,o.length);R.push(E);let M=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],T="",P="";t.transA&&t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${I.type.value}(0);
      }
      `,T="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(P=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${I.type.value}(0);
      }
      `,T="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${I.type.value}(0);
      }
      `,T="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(P=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${_.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${I.type.value}(0);
      }
      `,T="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let V=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${x.registerUniforms(M).declareVariables(...R)}
  var<workgroup> tile_a: array<array<${_.type.storage}, ${l}>, ${l}>;
  var<workgroup> tile_b: array<array<${I.type.storage}, ${l}>, ${l}>;
  ${x.mainStart([l,l,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${l};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${l};
    let num_tiles = (uniforms.K - 1) / ${l} + 1;
    var k_start = 0u;
    var value = ${E.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${P}
      k_start = k_start + ${l};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${l}; k++) {
        ${T}
      }
      workgroupBarrier();
    }

    ${V}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${C!=null?`let cOffset = ${C.broadcastedIndicesToOffset("vec2(m, n)",E)}; value += ${E.type.value}(uniforms.beta) * ${C.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return c?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*f},programUniforms:b}),getShaderSource:k}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:b}),getShaderSource:v}},$g=e=>{let t=e.transA,r=e.transB,i=e.alpha,a=e.beta;return{transA:t,transB:r,alpha:i,beta:a,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},vg=(e,t)=>{Yp(e.inputs),e.compute(Jp(e.inputs,t))}}),qt,Zt,_r,$r,ec,tc,rc,ac,ic,nc,sc,oc,xg,Tg,rw=K(()=>{pe(),fe(),Ke(),ge(),[qt,Zt,_r,$r]=[0,1,2,3],ec=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},tc=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,rc=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,ac=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,ic=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,nc=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${qt}] = batch;
     indices[${Zt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${_r}] = u32(r);
            indices[${$r}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${_r}] = u32(clamp(r, 0, H - 1));
          indices[${$r}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${_r}] = gs_reflect(r, border[1], border[3]);
          indices[${$r}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,sc=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${qt}], indices[${Zt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${qt}], indices[${Zt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${qt}], indices[${Zt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${qt}], indices[${Zt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${qt}], indices[${Zt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${qt}], indices[${Zt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,oc=(e,t)=>{let r=q("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],a=q("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[qt,Zt,_r,$r]=[0,3,1,2]);let n=ne("output",e[0].dataType,s.length),o=r.type.value,l=L.size(s),d=[{type:12,data:l},...ue(e[0].dims,i,s)],f=c=>`
  ${c.registerUniform("output_size","u32").declareVariables(r,a,n)}
  ${tc}
  ${rc(o)}
  ${ac(t)}
  ${ic(t)}
  ${nc(r,o,t)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${_r}]);
      let W_in = i32(uniforms.x_shape[${$r}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${n.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${qt}], indices[${_r}], indices[${$r}]);
      let nxy = ${a.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${sc(n,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:c=>{let h=L.size(s);return{outputs:[{dims:s,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:d}},getShaderSource:f}},xg=(e,t)=>{ec(e.inputs),e.compute(oc(e.inputs,t))},Tg=e=>Re({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),it,uc,Sg,oo,lc,fi,Eg,kg=K(()=>{pe(),fe(),Ke(),_u(),xu(),ge(),pr(),it=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,uc=(e,t)=>{let r=e[0],i=it(e,1),a=it(e,2),s=it(e,3),n=it(e,4),o=it(e,5),l=it(e,6),d=it(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],c=r.dims[1],h=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],b=c,w=0,v=0,k=Math.floor(h/t.numHeads);if(l&&d&&L.size(l.dims)&&L.size(d.dims)){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims[0]!==f||l.dims[1]!==t.numHeads||l.dims[3]!==k)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==k)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');w=l.dims[2],v=l.dims[2]}else if(l&&L.size(l.dims)||d&&L.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let x;if(i&&L.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');x=2,b=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==k)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');x=5,b=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==k)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');x=0,b=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');x=3}if(s&&L.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let _=w+b,I=0;if(n&&L.size(n.dims)>0){I=8;let M=n.dims;throw M.length===1?M[0]===f?I=1:M[0]===3*f+2&&(I=3):M.length===2&&M[0]===f&&M[1]===_&&(I=5),I===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let C=!1,R=h;if(a&&L.size(a.dims)>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(b!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');R=a.dims[2]}else{if(b!==a.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');R=a.dims[1]*a.dims[3],C=!0}}let E=!1;if(n&&L.size(n.dims)>0)throw new Error("Key padding mask is not supported");if(o&&L.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==f||o.dims[1]!==t.numHeads||o.dims[2]!==c||o.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:c,pastSequenceLength:w,kvSequenceLength:b,totalSequenceLength:_,maxSequenceLength:v,inputHiddenSize:0,hiddenSize:h,vHiddenSize:R,headSize:k,vHeadSize:Math.floor(R/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:I,scale:t.scale,broadcastResPosBias:E,passPastInKv:C,qkvFormat:x}},Sg=e=>Re({...e}),oo=Re({perm:[0,2,1,3]}),lc=(e,t,r,i,a,s,n)=>{let o=[i,a,s],l=L.size(o),d=[{type:12,data:l},{type:12,data:n},{type:12,data:s}],f=c=>{let h=ne("qkv_with_bias",t.dataType,o),b=q("qkv",t.dataType,o),w=q("bias",r.dataType,o),v=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${c.registerUniforms(v).declareVariables(b,w,h)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},fi=(e,t,r,i,a,s,n,o)=>{let l=s;if(n&&L.size(n.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return l=lc(e,s,n,t,i,r*a,o),l=l.reshape([t,i,r,a]),r===1||i===1?l:e.compute(yt(l,oo.perm),{inputs:[l],outputs:[-1]})[0]}else return s.dims.length===3&&(l=s.reshape([t,i,r,a])),r===1||i===1?l:e.compute(yt(l,oo.perm),{inputs:[l],outputs:[-1]})[0]},Eg=(e,t)=>{let r=uc(e.inputs,t),i=e.inputs[0],a=it(e.inputs,1),s=it(e.inputs,2),n=it(e.inputs,3),o=it(e.inputs,4),l=it(e.inputs,5),d=it(e.inputs,6),f=it(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if((a==null?void 0:a.dims.length)===5)throw new Error("Packed KV is not implemented");let c=a&&s&&a.dims.length===4&&s.dims.length===4,h=fi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,n,0);if(c)return bi(e,h,a,s,o,void 0,d,f,l,r);if(!a||!s)throw new Error("key and value must be provided");let b=fi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,a,n,r.hiddenSize),w=fi(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,s,n,2*r.hiddenSize);bi(e,h,b,w,o,void 0,d,f,l,r)}}),dc,pc,cc,fc,tu,Ig,Cg,zg=K(()=>{pe(),fe(),Ke(),ge(),dc=e=>{if(!e||e.length<1)throw new Error("too few inputs")},pc=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),i=r.length),Re({numOutputs:i,axis:t.axis,splitSizes:r})},cc=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${oe("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,fc=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let a=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(a):i===0?r.push(`if (output_number == ${i}u) { ${a} }`):i===t-1?r.push(`else { ${a} }`):r.push(`else if (output_number == ${i}) { ${a} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},tu=(e,t)=>{let r=e[0].dims,i=L.size(r),a=e[0].dataType,s=L.normalizeAxis(t.axis,r.length),n=new Array(t.numOutputs),o=q("input",a,r.length),l=new Array(t.numOutputs),d=[],f=[],c=0,h=[{type:12,data:i}];for(let w=0;w<t.numOutputs;w++){c+=t.splitSizes[w],l[w]=c;let v=r.slice();v[s]=t.splitSizes[w],f.push(v),n[w]=ne(`output${w}`,a,v.length),d.push({dims:f[w],dataType:e[0].dataType})}h.push({type:12,data:l},...ue(r,...f));let b=w=>`
  ${w.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",l.length).declareVariables(o,...n)}
  ${cc(l.length)}
  ${fc(n)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${oe("uniforms.size_in_split_axis","output_number - 1u",l.length)};
      ${o.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:h})}},Ig=(e,t)=>{dc(e.inputs);let r=e.inputs.length===1?t:pc(e.inputs,t);e.compute(tu(e.inputs,r),{inputs:[0]})},Cg=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Re({axis:t,numOutputs:i,splitSizes:r})}}),hc,zn,Ag,Og=K(()=>{pe(),fe(),Ke(),ge(),hc=(e,t)=>{let[r,i,a,s]=e,{numHeads:n,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!L.areEqual(i.dims,[])&&!L.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!L.areEqual(a.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&n===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let l=r.dims[0],d=r.dims[r.dims.length-2],f=a.dims[0],c=L.sizeFromDimension(r.dims,1)/d,h=o===0?a.dims[1]*2:c/n;if(o>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(l!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(d!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(h/2!==a.dims[1]&&o/2!==a.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`);if(d>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},zn=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:a,scale:s}=t,n=e[0].dims[0],o=L.sizeFromDimension(e[0].dims,1),l=e[0].dims[e[0].dims.length-2],d=o/l,f=e[2].dims[1],c=a===0?f*2:d/i,h=new Array(n,l,d/c,c-f),b=L.computeStrides(h),w=[{type:1,data:s},{type:12,data:h},{type:12,data:b},...e[0].dims.length===3?new Array({type:12,data:[o,d,c,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,c,l*c,1]}):[],...ue(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],v=k=>{let x=q("input",e[0].dataType,e[0].dims.length),_=q("position_ids",e[1].dataType,e[1].dims.length),I=q("cos_cache",e[2].dataType,e[2].dims.length),C=q("sin_cache",e[3].dataType,e[3].dims.length),R=ne("output",e[0].dataType,e[0].dims.length);return k.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:b.length},{name:"input_output_strides",type:"u32",length:b.length}]),`
        ${k.declareVariables(x,_,I,C,R)}

        ${k.mainStart(da)}
          let half_rotary_emb_dim = uniforms.${I.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${_.broadcastedIndicesToOffset("bsnh.xy",ne("",_.type.tensor,2))};
            let position_id =
                u32(${_.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${x.getByOffset("i")} * ${I.get("position_id","bsnh[3]")} -
                ${x.getByOffset("j")} * ${C.get("position_id","bsnh[3]")};
            ${R.setByOffset("i","re")}
            let im = ${x.getByOffset("i")} * ${C.get("position_id","bsnh[3]")} +
                ${x.getByOffset("j")} * ${I.get("position_id","bsnh[3]")};
            ${R.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${R.setByOffset("k",x.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Re({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(L.size(h)/da)},programUniforms:w})}},Ag=(e,t)=>{hc(e.inputs,t),e.compute(zn(e.inputs,t))}}),mc,gc,uo,yc,Rg,aw=K(()=>{Ke(),pe(),xu(),kg(),zg(),pr(),Og(),ge(),mc=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],a=e[2],s=e[3],n=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,l=r.dims[0],d=r.dims[1],f=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],c=d,h=0,b=!i||i.dims.length===0,w=Math.floor(b?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);b&&(f=w*t.numHeads);let v=s&&s.dims.length!==0,k=n&&n.dims.length!==0;if(v&&s.dims.length===4&&s.dims[0]===l&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===w)throw new Error("BSNH pastKey/pastValue is not supported");if(v&&k){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(n.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=s.dims[2]}else if(v||k)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let x=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');c=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==w)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');c=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==w)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');c=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');x=3}let _=0,I=!1,C=t.kvNumHeads?w*t.kvNumHeads:f;if(a&&a.dims.length>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(c!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');C=a.dims[2]}else{if(c!==a.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');C=a.dims[1]*a.dims[3],I=!0}}let R=e.length>4?e[5]:void 0;if(R&&R.dims.length!==1&&R.dims[0]!==l)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:l,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:c,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:C,headSize:w,vHeadSize:Math.floor(C/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:I,qkvFormat:x}},gc=Re({perm:[0,2,1,3]}),uo=(e,t,r)=>{let i=t,a=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,a,r.headSize]),i=e.compute(yt(i,gc.perm),{inputs:[i],outputs:[-1]})[0]),i},yc=(e,t,r,i)=>{let a=7,s=["type","type"],n=[e*t],o=e*t,l=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=f=>{let c=q("seq_lens",r.dataType,r.dims),h=q("total_seq_lens",i.dataType,i.dims),b=ne("pos_ids",a,n),w=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${f.registerUniforms(w).declareVariables(c,h,b)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${c.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${b.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${b.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${b.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:l}),getShaderSource:d}},Rg=(e,t)=>{var C;let r=mc(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((C=e.inputs[1])==null?void 0:C.dims.length)===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],a=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,n=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,l=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,c=Re({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[h,b,w]=!a&&!s?e.compute(tu([i],c),{inputs:[i],outputs:[-1,-1,-1]}):[i,a,s],v,k;if(t.doRotary){let R=e.compute(yc(r.batchSize,r.sequenceLength,l,d),{inputs:[l,d],outputs:[-1]})[0],E=e.inputs[7],M=e.inputs[8],T=Re({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),P=[h,R,E,M],V=[-1];v=e.compute(zn(P,T),{inputs:P,outputs:V})[0],P.splice(0,1,b);let G=Re({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});k=e.compute(zn(P,G),{inputs:P,outputs:V})[0]}let x=fi(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?v:h,void 0,0),_=uo(e,t.doRotary?k:b,r),I=uo(e,w,r);bi(e,x,_,I,void 0,void 0,n,o,void 0,r,l,d)}}),lo,bc,wc,Bg,iw=K(()=>{pe(),fe(),pr(),ge(),lo=(e,t,r,i,a,s,n,o)=>{let l=je(s),d=l===1?"f32":`vec${l}f`,f=l===1?"vec2f":`mat2x${l}f`,c=a*n,h=64;c===1&&(h=256);let b=[a,n,s/l],w=[a,n,2],v=["rank","type","type"],k=[];k.push(...ue(b,w));let x=_=>{let I=q("x",t.dataType,3,l),C=q("scale",r.dataType,r.dims),R=q("bias",i.dataType,i.dims),E=ne("output",1,3,2),M=[I,C,R,E];return`
  var<workgroup> workgroup_shared : array<${f}, ${h}>;
  const workgroup_size = ${h}u;
  ${_.declareVariables(...M)}
  ${_.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${I.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${dr("workgroup_shared[0][0]",l)} / f32(hight * ${l});
      let squared_sum_final = ${dr("workgroup_shared[0][1]",l)} / f32(hight * ${l});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${l};${o};${h}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:w,dataType:1}],dispatchGroup:{x:c},programUniforms:k}),getShaderSource:x},{inputs:[t,r,i],outputs:[-1]})[0]},bc=(e,t,r)=>{let i=t[0].dims,a=i,s=2,n=i[0],o=i[1],l=L.sizeFromDimension(i,s),d=je(l),f=L.size(a)/d,c=lo(e,t[0],t[1],t[2],n,l,o,r.epsilon),h=[n,o,l/d],b=[n,o],w=["type","none"],v=k=>{let x=q("x",t[0].dataType,h.length,d),_=q("scale_shift",1,b.length,2),I=ne("output",t[0].dataType,h.length,d),C=[x,_,I];return`
  ${k.registerUniform("output_size","u32").declareVariables(...C)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${I.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${_.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${x.getByOffset("global_idx")} * ${I.type.value}(scale_shift.x) + ${I.type.value}(scale_shift.y);
      ${I.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...ue(h,b,h)]}),getShaderSource:v},{inputs:[t[0],c]})},wc=(e,t,r)=>{let i=t[0].dims,a=i,s=i[0],n=i[i.length-1],o=L.sizeFromDimension(i,1)/n,l=je(n),d=L.size(a)/l,f=[{type:12,data:o},{type:12,data:Math.floor(n/l)}],c=["type","type"],h=!1,b=[0,i.length-1];for(let x=0;x<i.length-2;x++)h=h||i[x+1]!==1,b.push(x+1);h=h&&i[i.length-1]!==1;let w=h?e.compute(yt(e.inputs[0],b),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(x,_)=>i[b[_]])),v=lo(e,w,t[1],t[2],s,o,n,r.epsilon),k=x=>{let _=Ye(t[0].dataType),I=l===1?"vec2f":`mat${l}x2f`,C=M=>{let T=M===0?"x":"y",P=l===1?"f32":`vec${l}f`;switch(l){case 1:return`${_}(${P}(scale.${T}))`;case 2:return`vec2<${_}>(${P}(scale[0].${T}, scale[1].${T}))`;case 4:return`vec4<${_}>(${P}(scale[0].${T}, scale[1].${T}, scale[2].${T}, scale[3].${T}))`;default:throw new Error(`Not supported compoents ${l}`)}},R=q("input",t[0].dataType,t[0].dims,l),E=ne("output",t[0].dataType,a,l);return`
  @group(0) @binding(0) var<storage, read> input : array<${R.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${I}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${E.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${x.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${C(0)}, ${C(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${l}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f}),getShaderSource:k},{inputs:[t[0],v]})},Bg=(e,t)=>{t.format==="NHWC"?wc(e,e.inputs,t):bc(e,e.inputs,t)}}),_c,$c,Ng,nw=K(()=>{pe(),fe(),ge(),_c=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},$c=(e,t,r)=>{let i=t.simplified,a=e[0].dims,s=e[1],n=!i&&e[2],o=a,l=L.normalizeAxis(t.axis,a.length),d=L.sizeToDimension(a,l),f=L.sizeFromDimension(a,l),c=L.size(s.dims),h=n?L.size(n.dims):0;if(c!==f||n&&h!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${c} and bias size of ${h}`);let b=[];for(let R=0;R<a.length;++R)R<l?b.push(a[R]):b.push(1);let w=je(f),v=["type","type"],k=[{type:12,data:d},{type:1,data:f},{type:12,data:Math.floor(f/w)},{type:1,data:t.epsilon}];n&&v.push("type");let x=r>1,_=r>2,I=R=>{let E=Ye(e[0].dataType),M=[q("x",e[0].dataType,e[0].dims,w),q("scale",s.dataType,s.dims,w)];n&&M.push(q("bias",n.dataType,n.dims,w)),M.push(ne("output",e[0].dataType,o,w)),x&&M.push(ne("mean_data_output",1,b)),_&&M.push(ne("inv_std_output",1,b));let T=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${R.registerUniforms(T).declareVariables(...M)}
  ${R.mainStart()}
    ${R.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Fo("f32",w)};
    var mean_square_vector = ${Fo("f32",w)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${ua(E,w,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${dr("mean_vector",w)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${dr("mean_square_vector",w)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${ua(E,w,"x[j + offset]")};
      let f32scale = ${ua(E,w,"scale[j]")};
      output[j + offset] = ${M[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${n?`+ ${ua(E,w,"bias[j]")}`:""}
      );
    }

    ${x?"mean_data_output[global_idx] = mean":""};
    ${_?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},C=[{dims:o,dataType:e[0].dataType}];return x&&C.push({dims:b,dataType:1}),_&&C.push({dims:b,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${w};${r};${i}`,inputDependencies:v},getRunData:()=>({outputs:C,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:k}),getShaderSource:I}},Ng=(e,t)=>{_c(e.inputs),e.compute($c(e.inputs,t,e.outputCount))}}),vc,Mg,sw=K(()=>{fe(),Iu(),Cu(),vc=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Mg=e=>{vc(e.inputs);let t=la.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(ku(e.inputs,{activation:""},t));else{let a=t[t.length-2],s=L.size(e.inputs[0].dims.slice(0,-2)),n=L.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&a===1&&n===1){let o=e.inputs[0].reshape([1,s,i]),l=e.inputs[1].reshape([1,i,r]),d=[1,s,r],f=[o,l];e.compute(Cn(f,{activation:""},t,d),{inputs:f})}else e.compute(Cn(e.inputs,{activation:""},t))}}}),xc,Tc,Sc,Dg,Ug,ow=K(()=>{pe(),fe(),Ke(),ge(),xc=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let a=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,n=e[1];if(!L.areEqual(n.dims,[t.n,a,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(L.size(o)!==t.n*a)throw new Error("scales input size error.");if(e.length===4){let l=e[3].dims,d=t.n*(t.bits===8?a:Math.floor((a*t.bits+7)/8));if(L.size(l)!==d)throw new Error("zeroPoints input size error.")}},Tc=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],s=t.k,n=t.n,o=r.slice(0,i-2),l=L.size(o),d=e[1].dims[2]/4,f=e[0].dataType,c=je(t.k),h=je(d),b=je(n),w=o.concat([a,n]),v=a>1&&n/b%2===0?2:1,k=L.size(w)/b/v,x=64,_=[],I=[l,a,s/c],C=L.convertShape(e[1].dims).slice();C.splice(-1,1,d/h),_.push(...ue(I)),_.push(...ue(C)),_.push(...ue(e[2].dims)),e.length===4&&_.push(...ue(L.convertShape(e[3].dims)));let R=[l,a,n/b];_.push(...ue(R));let E=M=>{let T=I.length,P=q("a",e[0].dataType,T,c),V=q("b",12,C.length,h),G=q("scales",e[2].dataType,e[2].dims.length),X=[P,V,G],re=e.length===4?q("zero_points",12,e[3].dims.length):void 0;re&&X.push(re);let D=R.length,Y=ne("output",e[0].dataType,D,b),ae=Ye(e[0].dataType),H=(()=>{switch(c){case 1:return`array<${ae}, 8>`;case 2:return`mat4x2<${ae}>`;case 4:return`mat2x4<${ae}>`;default:throw new Error(`${c}-component is not supported.`)}})(),ce=Math.floor(32/t.bits),J=Math.floor(ce/8),de=()=>{let ee="";for(let Z=0;Z<J;Z++){let Se=Z*t.bits*4,Qe=Se+t.bits;ee+=`
          // reuse a data (pass ${Z})
            var input_offset${Z>0?Z:""} = ${Z===0?P.indicesToOffset(`${P.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${Z>0?Z:""}: ${H};
            for (var j${Z>0?Z:""}: u32 = 0; j${Z>0?Z:""} < ${8/c}; j${Z>0?Z:""}++) {
              a_data${Z>0?Z:""}[j${Z>0?Z:""}] = ${P.getByOffset(`input_offset${Z>0?Z:""}`)};
              input_offset${Z>0?Z:""}++;
            }
          `;for(let De=0;De<b*v;De++)ee+=`
            b_value = ${h===1?`b${De}_data`:`b${De}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${Z*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${Se}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${Qe}u) & b_mask);`}
            b_quantized_values = ${H}(${Array.from({length:4},(Ge,Me)=>`${ae}(b_value_lower[${Me}]), ${ae}(b_value_upper[${Me}])`).join(", ")});
            b_dequantized_values = ${c===1?`${H}(${Array.from({length:8},(Ge,Me)=>`(b_quantized_values[${Me}] - ${re?`zero_point${De}`:"zero_point"}) * scale${De}`).join(", ")});`:`(b_quantized_values - ${H}(${Array(8).fill(`${re?`zero_point${De}`:"zero_point"}`).join(",")})) * scale${De};`};
            workgroup_shared[local_id.x * ${v} + ${Math.floor(De/b)}]${b>1?`[${De%b}]`:""} += ${Array.from({length:8/c},(Ge,Me)=>`${c===1?`a_data${Z>0?Z:""}[${Me}] * b_dequantized_values[${Me}]`:`dot(a_data${Z>0?Z:""}[${Me}], b_dequantized_values[${Me}])`}`).join(" + ")};
          `}return ee},F=()=>{let ee=`
            var col_index = col * ${b};
            ${re?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${ae}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let Z=0;Z<b*v;Z++)ee+=`
            let scale${Z} = ${G.getByOffset("col_index * nBlocksPerCol + block")};
            ${re?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${re.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${Z} = ${ae}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return ee},j=()=>{let ee=`col_index = col * ${b};`;for(let Z=0;Z<b*v;Z++)ee+=`
            let b${Z}_data = ${V.getByIndices(`${V.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return ee+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${H};
            var b_dequantized_values: ${H};`,ee};return`
        var<workgroup> workgroup_shared: array<${Y.type.value}, ${v*x}>;
        ${M.declareVariables(...X,Y)}
        ${M.mainStart([x,1,1])}
          let output_indices = ${Y.offsetToIndices(`(global_idx / ${x}) * ${v}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${x}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/c};
            ${F()}
            for (var word: u32 = 0; word < ${d}; word += ${h}) {
              ${j()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${de()}
                word_offset += ${ce/c};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${v}) {
            var output_value: ${Y.type.value} = ${Y.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${x}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${v};
            }
            ${Y.setByIndices(`${Y.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${c};${h};${b};${v};${x}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:w,dataType:f}],dispatchGroup:{x:k},programUniforms:_}),getShaderSource:E}},Sc=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],s=t.k,n=t.n,o=r.slice(0,i-2),l=L.size(o),d=e[1].dims[2]/4,f=e[0].dataType,c=je(t.k),h=je(d),b=o.concat([a,n]),w=128,v=n%8===0?8:n%4===0?4:1,k=w/v,x=Math.floor(32/t.bits),_=k*h*x,I=_/c,C=_/t.blockSize,R=L.size(b)/v,E=[],M=[l,a,s/c],T=L.convertShape(e[1].dims).slice();T.splice(-1,1,d/h),E.push(...ue(M)),E.push(...ue(T)),E.push(...ue(e[2].dims)),e.length===4&&E.push(...ue(L.convertShape(e[3].dims)));let P=[l,a,n];E.push(...ue(P));let V=G=>{let X=M.length,re=q("a",e[0].dataType,X,c),D=q("b",12,T.length,h),Y=q("scales",e[2].dataType,e[2].dims.length),ae=[re,D,Y],H=e.length===4?q("zero_points",12,e[3].dims.length):void 0;H&&ae.push(H);let ce=P.length,J=ne("output",e[0].dataType,ce),de=Ye(e[0].dataType),F=()=>{switch(c){case 1:return`
          let a_data0 = vec4<${de}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${de}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${de}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${de}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${c}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${re.type.value}, ${I}>;
        var<workgroup> inter_results: array<array<${J.type.value}, ${k}>, ${v}>;
        ${G.declareVariables(...ae,J)}
        ${G.mainStart([k,v,1])}
          let output_indices = ${J.offsetToIndices(`workgroup_index * ${v}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${C} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${I};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${I}; a_offset += ${w})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${re.getByIndices(`${re.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${re.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${C} + local_id.x;
            ${H?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${H.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${de}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${de}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${Y.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${D.getByIndices(`${D.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/c};
            for (var i: u32 = 0; i < ${h}; i++) {
              let b_value = ${h===1?"b_data":"b_data[i]"};
              ${(()=>{let j=Math.floor(x/8),ee="";for(let Z=0;Z<j;Z++){let Se=Z*t.bits*4,Qe=Se+t.bits;ee+=`
              ${F()}
              {${t.bits===2?`
                let half_word = b_value >> ${Z*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${Se}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${Qe}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${de}>(${Array.from({length:4},(De,Ge)=>`${de}(b_value_lower[${Ge}]), ${de}(b_value_upper[${Ge}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${de}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(De,Ge)=>`${`dot(a_data${Ge}, b_dequantized_values[${Ge}])`}`).join(" + ")};
              }
              word_offset += ${8/c};`}return ee})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${v}) {
            var output_value: ${J.type.value} = ${J.type.value}(0);
            for (var b = 0u; b < ${k}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${J.setByIndices(`${J.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${c};${h};${k};${v}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:b,dataType:f}],dispatchGroup:{x:R},programUniforms:E}),getShaderSource:V}},Dg=(e,t)=>{xc(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Sc(e.inputs,t)):e.compute(Tc(e.inputs,t))},Ug=e=>Re(e)}),Ec,kc,Ic,Cc,zc,Ac,Oc,Rc,Pg,uw=K(()=>{pe(),fe(),ge(),Ec=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},kc=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
            k = i32(${e.indicesGet("indices",a)}) - ${oe("uniforms.pads",a,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${oe("uniforms.x_shape",a,t)})) {
              break;
            }
            offset += k * i32(${oe("uniforms.x_strides",a,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},Ic=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${oe("uniforms.pads",a,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${oe("uniforms.x_shape",a,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${oe("uniforms.x_shape",a,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${oe("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Cc=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${oe("uniforms.pads",a,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${oe("uniforms.x_shape",a,t)})) {
                  k = i32(${oe("uniforms.x_shape",a,t)}) - 1;
                }
                offset += k * i32(${oe("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},zc=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${oe("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${oe("uniforms.x_shape",a,t)}]);
                }
                if (k >= i32(${oe("uniforms.x_shape",a,t)})) {
                  k -= i32(${oe("uniforms.x_shape",a,t)});
                }
                offset += k * i32(${oe("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Ac=(e,t,r)=>{switch(r.mode){case 0:return kc(e,t,r.pads.length);case 1:return Ic(e,t,r.pads.length);case 2:return Cc(e,t,r.pads.length);case 3:return zc(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Oc=(e,t)=>{let r=L.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,a=L.size(r),s=[{type:12,data:a},{type:6,data:t.pads}],n=e.length>=3&&e[2].data;t.mode===0&&s.push({type:n?e[2].dataType:1,data:t.value}),s.push(...ue(e[0].dims,r));let o=["rank"],l=d=>{let f=ne("output",e[0].dataType,r.length),c=q("x",e[0].dataType,i.length),h=c.type.value,b=Ac(f,i.length,t),w=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&w.push({name:"constant_value",type:n?h:"f32"}),`
            ${d.registerUniforms(w).declareVariables(c,f)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${b}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${n}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(L.size(r)/64)},programUniforms:s}),getShaderSource:l}},Rc=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,a=e[0].dims.length,s=new Int32Array(2*a).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let l=0;l<o.length;l++)s[Number(o[l])]=Number(r[l]),s[Number(o[l])+a]=Number(r[l+o.length])}else r.forEach((o,l)=>s[Number(l)]=Number(o));let n=[];return s.forEach(o=>n.push(o)),{mode:t.mode,value:i,pads:n}}else return t},Pg=(e,t)=>{Ec(e.inputs);let r=Rc(e.inputs,t);e.compute(Oc(e.inputs,r),{inputs:[0]})}}),ti,po,co,fo,ho,Bc,Nc,mo,go,Lg,Wg,yo,qg,Gg,bo,Vg,Hg,Fg,jg,lw=K(()=>{$t(),pe(),fe(),ge(),ti=e=>{if(qe.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},po=(e,t,r)=>{let i=t.format==="NHWC",a=e.dims.slice();i&&a.splice(1,0,a.pop());let s=Object.hasOwnProperty.call(t,"dilations"),n=t.kernelShape.slice(),o=t.strides.slice(),l=s?t.dilations.slice():[],d=t.pads.slice();kn.adjustPoolAttributes(r,a,n,o,l,d);let f=kn.computePoolOutputShape(r,a,o,l,n,d,t.autoPad),c=Object.assign({},t);s?Object.assign(c,{kernelShape:n,strides:o,pads:d,dilations:l,cacheKey:t.cacheKey}):Object.assign(c,{kernelShape:n,strides:o,pads:d,cacheKey:t.cacheKey});let h=f.slice();return h.push(h.splice(1,1)[0]),[c,i?h:f]},co=(e,t)=>{let r=t.format==="NHWC",i=L.size(e),a=L.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:a}],n=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],l=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],c=!!(d+f);s.push({type:12,data:o},{type:12,data:l},{type:12,data:d},{type:12,data:f}),n.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let b=t.kernelShape[t.kernelShape.length-2],w=t.strides[t.strides.length-2],v=t.pads[t.pads.length/2-2],k=t.pads[t.pads.length-2];h=!!(v+k),s.push({type:12,data:b},{type:12,data:w},{type:12,data:v},{type:12,data:k}),n.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,n,!0,c,h]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=L.computeStrides(t.kernelShape);s.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),n.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let l=t.pads.reduce((d,f)=>d+f);return[s,n,!!l,!1,!1]}},fo=(e,t,r,i,a,s,n,o,l,d,f,c)=>{let h=a.format==="NHWC",b=t.type.value,w=ne("output",t.type.tensor,i);if(a.kernelShape.length<=2){let v="",k="",x="",_=r-(h?2:1);if(f?v=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${_}] < 0 || xIndices[${_}]
                      >= uniforms.x_shape[${_}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:v=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,a.kernelShape.length===2){let I=r-(h?3:2);c?k=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${I}] = indices[${I}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${I}] < 0 || xIndices[${I}] >= uniforms.x_shape[${I}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:k=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${I}] = indices[${I}] * uniforms.sh - uniforms.phStart + j;
                `,x=`
              }
            `}return`
            ${e.registerUniforms(l).declareVariables(t,w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var value = ${b}(${o});
              var pad = 0;
              ${k}
              ${v}
              ${x}
              ${n}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let v=a.kernelShape.length,k=a.pads.length,x="";return d?x=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:x=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(l).declareVariables(t,w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var offsets: array<u32, ${v}>;

              var value = ${b}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${v-1}u; j++) {
                  offsets[j] = offset / ${oe("uniforms.kernelStrides","j",v)};
                  offset -= offsets[j] * ${oe("uniforms.kernelStrides","j",v)};
                }
                offsets[${v-1}] = offset;

                isPad = false;
                for (var j = ${r-v}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${oe("uniforms.strides",`j - ${r-v}u`,v)}
                    + offsets[j - ${r-v}u] - ${oe("uniforms.pads","j - 2u",k)};
                  ${x}
              }
              ${n}

              output[global_idx] = value;
            }`}},ho=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Bc=e=>`${ho(e)};${e.countIncludePad}`,Nc=e=>`${ho(e)};${e.storageOrder};${e.dilations}`,mo=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),go=(e,t,r,i)=>{let[a,s]=po(t,i,r),n=q("x",t.dataType,t.dims.length),o=n.type.value,l="value += x_val;",d="";a.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[f,c,h,b,w]=co(s,a);f.push(...ue(t.dims,s));let v=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${h};${b};${w}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(L.size(s)/64)},programUniforms:f}),getShaderSource:k=>fo(k,n,t.dims.length,s.length,a,l,d,0,c,h,b,w)}},Lg=e=>{let t=e.count_include_pad!==0,r=mo(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Bc(i)}},Wg=(e,t)=>{ti(e.inputs),e.compute(go("AveragePool",e.inputs[0],!1,t))},yo={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},qg=e=>{let t=e.format;return{format:t,...yo,cacheKey:t}},Gg=(e,t)=>{ti(e.inputs),e.compute(go("GlobalAveragePool",e.inputs[0],!0,t))},bo=(e,t,r,i)=>{let[a,s]=po(t,i,r),n=`
      value = max(x_val, value);
    `,o="",l=q("x",t.dataType,t.dims.length),d=["rank"],[f,c,h,b,w]=co(s,a);return f.push(...ue(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${h};${b};${w}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(L.size(s)/64)},programUniforms:f}),getShaderSource:v=>fo(v,l,t.dims.length,s.length,a,n,o,t.dataType===10?-65504:-1e5,c,h,b,w)}},Vg=(e,t)=>{ti(e.inputs),e.compute(bo("MaxPool",e.inputs[0],!1,t))},Hg=e=>{let t=e.storage_order,r=e.dilations,i=mo(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let a={storageOrder:t,dilations:r,...i,cacheKey:""};return{...a,cacheKey:Nc(a)}},Fg=e=>{let t=e.format;return{format:t,...yo,cacheKey:t}},jg=(e,t)=>{ti(e.inputs),e.compute(bo("GlobalMaxPool",e.inputs[0],!0,t))}}),Mc,Dc,Kg,Zg,dw=K(()=>{pe(),fe(),Ke(),ge(),Mc=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((a,s)=>s===t.axis||a===e[0].dims[s]).reduce((a,s)=>a&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Dc=(e,t)=>{let r=L.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,a=i===3,s=e[0].dims,n=e[1].dataType,o=L.size(s),l=i===3||i===2,d=l?[Math.ceil(L.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,c=e.length>2?e[2]:void 0,h=c?l?[Math.ceil(L.size(c.dims)/4)]:c.dims:void 0,b=f.length===0||f.length===1&&f[0]===1,w=b===!1&&f.length===1,v=je(o),k=b&&(!l||v===4),x=k?v:1,_=k&&!l?v:1,I=q("input",l?12:i,d.length,_),C=q("scale",n,f.length),R=c?q("zero_point",l?12:i,h.length):void 0,E=ne("output",n,s.length,x),M=[I,C];R&&M.push(R);let T=[d,f];c&&T.push(h);let P=[{type:12,data:o/x},{type:12,data:r},{type:12,data:t.blockSize},...ue(...T,s)],V=G=>{let X=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${G.registerUniforms(X).declareVariables(...M,E)}
      ${G.mainStart()}
          ${G.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${E.offsetToIndices("global_idx")};

          // Set input x
          ${l?`
            let input = ${I.getByOffset("global_idx / 4")};
            let x_vec = ${a?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${x===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${I.getByOffset("global_idx")};`};

          // Set scale input
          ${b?`let scale_value= ${C.getByOffset("0")}`:w?`
            let scale_index = ${E.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${C.getByOffset("scale_index")};`:`
            var scale_indices: ${C.type.indices} = output_indices;
            let index = ${C.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${C.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${C.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${R?b?l?`
                let zero_point_input = ${R.getByOffset("0")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${R.getByOffset("0")}`:w?l?`
                let zero_point_index = ${E.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${R.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${E.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${R.getByOffset("zero_point_index")};`:l?`
                let zero_point_offset = ${C.indicesToOffset("scale_indices")};
                let zero_point_input = ${R.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${R.getByIndices("scale_indices")};`:`let zero_point_value = ${l?a?"i32":"u32":I.type.value}(0);`};
      // Compute and write output
      ${E.setByOffset("global_idx",`${E.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:R?["rank","rank","rank"]:["rank","rank"]},getShaderSource:V,getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/x/64),y:1,z:1},programUniforms:P})}},Kg=(e,t)=>{Mc(e.inputs,t),e.compute(Dc(e.inputs,t))},Zg=e=>Re({axis:e.axis,blockSize:e.blockSize})}),Uc,Pc,Qg,pw=K(()=>{$t(),pe(),ge(),Uc=(e,t,r)=>{let i=e===t,a=e<t&&r<0,s=e>t&&r>0;if(i||a||s)throw new Error("Range these inputs' contents are invalid.")},Pc=(e,t,r,i)=>{let a=Math.abs(Math.ceil((t-e)/r)),s=[a],n=a,o=[{type:12,data:n},{type:i,data:e},{type:i,data:r},...ue(s)],l=d=>{let f=ne("output",i,s.length),c=f.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:c},{name:"delta",type:c}];return`
        ${d.registerUniforms(h).declareVariables(f)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${c}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:l,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:o})}},Qg=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),qe.webgpu.validateInputContent&&Uc(t,r,i),e.compute(Pc(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),Lc,Wc,Xg,Yg,cw=K(()=>{pe(),fe(),Ke(),ge(),Lc=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let a=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${a}bitcast<${i}>(oldValue) + (${r})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${a}max(bitcast<f32>(oldValue), (${r}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${a}min(bitcast<${i}>(oldValue), (${r}))${s}`;case"mul":return`${a}(bitcast<${i}>(oldValue) * (${r}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Wc=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r,s=1,n=Math.ceil(L.sizeToDimension(i,i.length-1)/s),o=i[i.length-1],l=L.sizeFromDimension(r,o),d=[{type:12,data:n},{type:12,data:o},{type:12,data:l},...ue(e[1].dims,e[2].dims,a)],f=c=>{let h=q("indices",e[1].dataType,e[1].dims.length),b=q("updates",e[2].dataType,e[2].dims.length,s),w=t.reduction!=="none"&&t.reduction!==""?Eh("output",e[0].dataType,a.length):ne("output",e[0].dataType,a.length,s);return`
      ${c.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(h,b,w)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Lc(t.reduction,"output[data_offset + i]","value",w.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:d}),getShaderSource:f}},Xg=e=>Re({reduction:e.reduction}),Yg=(e,t)=>{e.compute(Wc(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),qc,Gc,Vc,wo,Hc,Fc,jc,Kc,Zc,Qc,Xc,Yc,_o,Jc,ef,tf,rf,af,Jg,e0,fw=K(()=>{pe(),fe(),Ke(),ge(),qc=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Gc=(e,t,r)=>{t.every(a=>a>=0&&a<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((a,s)=>i[a]=e[s]),i},Vc=(e,t,r,i,a,s)=>{let[n,o,l]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(n>0&&e.length>n&&e[n].dims.length>0)e[n].getFloat32Array().forEach(f=>s.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(f=>i.push(f)),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");qc(i,t),t.axes.length>0&&Gc(i,t.axes,d).forEach((f,c)=>i[c]=f)}if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0&&(e[l].getBigInt64Array().forEach(f=>a.push(Number(f))),a.length!==0&&a.length!==d&&r>=18&&a.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof a<"u"&&i.length>0&&a.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},wo=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,Hc=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${wo("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${wo("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Fc=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",jc=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),a=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,n)=>{i[s]=a[n],i[n+r]=a[t.length+n]}),i):a},Kc=(e,t,r,i)=>{let a=[];if(r.length>0)if(i.length>0){if(e.forEach(s=>a.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,n)=>a[s]=r[n])}else r.forEach(s=>a.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");a=e.map((s,n)=>Math.round(s*t[n]))}return a},Zc=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let a=e.slice();return r.axes.length>0?(r.axes.forEach(s=>t[s]=i),r.axes.forEach(s=>a[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),a.forEach((s,n)=>a[n]=Math.round(s*t[n]))),a},Qc=(e,t,r,i,a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${oe("uniforms.scales","i",i)};
        var roi_low = ${oe("uniforms.roi","i",a)};
        var roi_hi = ${oe("uniforms.roi",`i + ${t.length}`,a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${oe("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${oe("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Xc=(e,t,r,i,a,s,n)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${oe("uniforms.scales","i",a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${oe("uniforms.roi","i",s)};
          var roi_hi = ${oe("uniforms.roi",`i + ${r.length}`,s)};
          var input_shape_i = ${oe("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${oe("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${n} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Yc=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${oe("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,_o=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Jc=(e,t,r,i,a)=>{let[s,n,o,l]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",n,`max(0, min(row, ${r[n]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${_o(e,l,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${n}];
      var col:${d} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[n]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${a};
      }`:""};
      row = max(0, min(row, ${r[n]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},ef=(e,t,r,i,a,s,n,o,l,d)=>{let f=r.length===2,[c,h]=f?[0,1]:[2,3],b=e.type.value,w=v=>{let k=v===c?"row":"col";return`
      fn ${k}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${b} {
        var output_index = ${t.indicesGet("output_indices",v)};
        var originalIdx: ${b} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[v]},
        ${i[v]}, ${r[v]}, ${s[v]}, ${s[v]} + ${r.length});
        var fractOriginalIdx: ${b} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[v]} - 1))) {
          return ${l};
        }
        var data: array<${b}, 4> = array<${b}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${k}: ${b} = originalIdx + ${b}(i);
          if (${k} < 0 || ${k} >= ${r[v]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${l};`:`${k} = max(0, min(${k}, ${r[v]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",v,`u32(${k})`)};
          data[i + 1] = ${v===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${w(c)};
    ${w(h)};
  fn getCubicInterpolationCoefs(s: ${b}) -> array<${b}, 4> {
    var absS = abs(s);
    var coeffs: array<${b}, 4> = array<${b}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${b} = 1.0 - absS;
    var twoMinusAbsS: ${b} = 2.0 - absS;
    var onePlusAbsS: ${b} = 1.0 + absS;
    coeffs[0] = ((${n} * onePlusAbsS - 5 * ${n}) * onePlusAbsS + 8 * ${n}) * onePlusAbsS - 4 * ${n};
    coeffs[1] = ((${n} + 2) * absS - (${n} + 3)) * absS * absS + 1;
    coeffs[2] = ((${n} + 2) * oneMinusAbsS - (${n} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${n} * twoMinusAbsS - 5 * ${n}) * twoMinusAbsS + 8 * ${n}) * twoMinusAbsS - 4 * ${n};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${b}, 4>, coefs: array<${b}, 4>) -> ${b} {
    var coefsSum: ${b} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${b} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},tf=(e,t,r,i,a)=>{let[s,n,o,l,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",n,`max(0, min(depth, ${r[n]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(width, ${r[l]} - 1))`)};
      ${_o(e,d,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${n}];
      var height:${f} = originalIndices[${o}];
      var width:${f} = originalIndices[${l}];
      ${i?`if (depth < 0 || depth > (${r[n]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[l]} - 1)) {
      return ${a};
        }`:""};

    depth = max(0, min(depth, ${r[n]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[l]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},rf=(e,t,r,i,a,s)=>{let n=e.dims,o=jc(s,t.axes,n.length),l=Kc(n,i,a,t.axes),d=i.slice();i.length===0&&(d=n.map((_,I)=>_===0?1:l[I]/_),t.keepAspectRatioPolicy!=="stretch"&&(l=Zc(n,d,t)));let f=ne("output",e.dataType,l.length),c=q("input",e.dataType,n.length),h=L.size(l),b=n.length===l.length&&n.every((_,I)=>_===l[I]),w=t.coordinateTransformMode==="tf_crop_and_resize",v=t.extrapolationValue,k=c.type.value,x=_=>`
      ${b?"":`
      ${Hc(t.coordinateTransformMode,k)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Yc(c,n)};
              ${Fc(t.nearestMode,r,k)};
              ${Xc(c,f,n,l,d.length,o.length,w)};
              `;case"linear":return`
              ${Qc(f,n,l,d.length,o.length)};
              ${(()=>{if(n.length===2||n.length===4)return`${Jc(c,f,n,w,v)}`;if(n.length===3||n.length===5)return`${tf(c,f,n,w,v)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(n.length===2||n.length===4)return`${ef(c,f,n,l,d,o,t.cubicCoeffA,w,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${_.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(c,f)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${b?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${c.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${c.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${n.length===2||n.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${a.length>0?a:""}|${o.length>0?o:""}|${b}|${t.mode==="nearest"?n.length:n}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:d},{type:1,data:o},...ue(n,l)]})}},af=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Jg=(e,t)=>{let r=[],i=[],a=[],s=af(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Vc(e.inputs,t,s,r,i,a),e.compute(rf(e.inputs[0],t,s,r,i,a),{inputs:[0]})},e0=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,a=e.cubicCoeffA,s=e.excludeOutside!==0,n=e.extrapolationValue,o=e.keepAspectRatioPolicy,l=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return Re({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:a,excludeOutside:s,extrapolationValue:n,keepAspectRatioPolicy:o,mode:l,nearestMode:d})}}),nf,sf,t0,hw=K(()=>{pe(),fe(),ge(),nf=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let a=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==a)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==a)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let n=e[3];if(n.dims.length!==1)throw new Error("Beta must be 1D");if(n.dims[n.dims.length-1]!==a)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let n=e[4];if(n.dims.length!==1)throw new Error("Bias must be 1D");if(n.dims[n.dims.length-1]!==a)throw new Error("Bias must have the same hidden size as input")}},sf=(e,t,r,i)=>{let a=t.simplified,s=e[0].dims,n=L.size(s),o=s,l=n,d=s.slice(-1)[0],f=i?s.slice(0,-1).concat(1):[],c=!a&&e.length>3,h=e.length>4,b=i&&r>1,w=i&&r>2,v=r>3,k=64,x=je(d),_=[{type:12,data:l},{type:12,data:x},{type:12,data:d},{type:1,data:t.epsilon}],I=R=>{let E=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],M=[q("x",e[0].dataType,e[0].dims,x),q("skip",e[1].dataType,e[1].dims,x),q("gamma",e[2].dataType,e[2].dims,x)];c&&M.push(q("beta",e[3].dataType,e[3].dims,x)),h&&M.push(q("bias",e[4].dataType,e[4].dims,x)),M.push(ne("output",e[0].dataType,o,x)),b&&M.push(ne("mean_output",1,f)),w&&M.push(ne("inv_std_output",1,f)),v&&M.push(ne("input_skip_bias_sum",e[0].dataType,o,x));let T=Ye(e[0].dataType),P=Ye(1,x);return`

      ${R.registerUniforms(E).declareVariables(...M)}
      var<workgroup> sum_shared : array<${P}, ${k}>;
      var<workgroup> sum_squared_shared : array<${P}, ${k}>;

      ${R.mainStart([k,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${k};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${k};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${k-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":T+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${v?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${ua(T,x,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${k};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${dr("sum",x)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${dr("square_sum",x)} / f32(uniforms.hidden_size) ${a?"":"- mean * mean"} + uniforms.epsilon);
        ${b?"mean_output[global_idx] = mean;":""}
        ${w?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a?"":`- ${T}(mean)`}) *
            ${T}(inv_std_dev) * gamma[offset1d + i]
            ${c?"+ beta[offset1d + i]":""};
        }
      }`},C=[{dims:o,dataType:e[0].dataType}];return r>1&&C.push({dims:f,dataType:1}),r>2&&C.push({dims:f,dataType:1}),r>3&&C.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${x};${b};${w};${v}`,inputDependencies:e.map((R,E)=>"type")},getShaderSource:I,getRunData:()=>({outputs:C,dispatchGroup:{x:Math.ceil(l/d)},programUniforms:_})}},t0=(e,t)=>{nf(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(sf(e.inputs,t,e.outputCount,!1),{outputs:r})}}),of,ri,uf,$o,lf,df,r0,a0,mw=K(()=>{pe(),fe(),Ke(),ge(),of=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},ri=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},uf=(e,t)=>{if(e.length>1){let r=ri(e,1),i=ri(e,2),a=ri(e,3);return a.length===0&&(a=[...Array(e[0].dims.length).keys()]),Re({starts:r,ends:i,axes:a})}else return t},$o=(e,t,r,i,a)=>{let s=e;return e<0&&(s+=r[i[t]]),a[t]<0?Math.max(0,Math.min(s,r[i[t]]-1)):Math.max(0,Math.min(s,r[i[t]]))},lf=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${oe("uniforms.input_shape","i",r.length)};
            let steps_i = ${oe("uniforms.steps","i",r.length)};
            let signs_i = ${oe("uniforms.signs","i",r.length)};
            let starts_i = ${oe("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,df=(e,t)=>{let r=e[0].dims,i=L.size(r),a=t.axes.length>0?L.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],s=ri(e,4);s.forEach(x=>x!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(a.length).fill(1));let n=t.starts.map((x,_)=>$o(x,_,r,a,s)),o=t.ends.map((x,_)=>$o(x,_,r,a,s));if(a.length!==n.length||a.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(a.length!==r.length)for(let x=0;x<r.length;++x)a.includes(x)||(n.splice(x,0,0),o.splice(x,0,r[x]),s.splice(x,0,1));let l=s.map(x=>Math.sign(x));s.forEach((x,_,I)=>{if(x<0){let C=(o[_]-n[_])/x,R=n[_],E=R+C*s[_];n[_]=E,o[_]=R,I[_]=-x}});let d=r.slice(0);a.forEach((x,_)=>{d[x]=Math.ceil((o[x]-n[x])/s[x])});let f={dims:d,dataType:e[0].dataType},c=ne("output",e[0].dataType,d.length),h=q("input",e[0].dataType,e[0].dims.length),b=L.size(d),w=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:n.length},{name:"signs",type:"i32",length:l.length},{name:"steps",type:"u32",length:s.length}],v=[{type:12,data:b},{type:12,data:n},{type:6,data:l},{type:12,data:s},...ue(e[0].dims,d)],k=x=>`
      ${x.registerUniforms(w).declareVariables(h,c)}
        ${lf(h,c,r)}
        ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${c.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${c.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${l.length}_${n.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:k,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:v})}},r0=(e,t)=>{of(e.inputs,t);let r=uf(e.inputs,t);e.compute(df(e.inputs,r),{inputs:[0]})},a0=e=>{let t=e.starts,r=e.ends,i=e.axes;return Re({starts:t,ends:r,axes:i})}}),pf,cf,i0,n0,gw=K(()=>{pe(),fe(),Ke(),pr(),ge(),pf=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},cf=(e,t)=>{let r=e.inputs[0],i=r.dims,a=L.size(i),s=i.length,n=L.normalizeAxis(t.axis,s),o=n<i.length-1,l,d=[];o?(d=Array.from({length:s},(M,T)=>T),d[n]=s-1,d[s-1]=n,l=e.compute(yt(r,d),{inputs:[r],outputs:[-1]})[0]):l=r;let f=l.dims,c=f[s-1],h=a/c,b=je(c),w=c/b,v=64;h===1&&(v=256);let k=(M,T)=>T===4?`max(max(${M}.x, ${M}.y), max(${M}.z, ${M}.w))`:T===2?`max(${M}.x, ${M}.y)`:T===3?`max(max(${M}.x, ${M}.y), ${M}.z)`:M,x=q("x",l.dataType,l.dims,b),_=ne("result",l.dataType,l.dims,b),I=x.type.value,C=Ye(l.dataType)==="f32"?`var threadMax = ${I}(-3.4028234663852886e+38f);`:`var threadMax = ${I}(-65504.0h);`,R=M=>`
      var<workgroup> rowMaxShared : ${I};
      var<workgroup> rowSumShared : ${I};
      var<workgroup> threadShared : array<${I}, ${v}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${I} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${I}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${M.registerUniform("packedCols","i32").declareVariables(x,_)}
      ${M.mainStart(v)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${v};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${C}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${I}(${k("threadShared[0]",b)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${I}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${I}(${dr("threadShared[0]",b)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${I}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,E=e.compute({name:"Softmax",shaderCache:{hint:`${b};${v}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:l.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:w}]}),getShaderSource:R},{inputs:[l],outputs:[o?-1:0]})[0];o&&e.compute(yt(E,d),{inputs:[E]})},i0=(e,t)=>{pf(e.inputs),cf(e,t)},n0=e=>Re({axis:e.axis})}),vo,ff,hf,mf,s0,yw=K(()=>{pe(),fe(),ge(),vo=e=>Array.from(e.getBigInt64Array(),Number),ff=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(vo(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},hf=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},mf=(e,t)=>{let r=e[0].dims,i=t??vo(e[1]),a=hf(r,i),s=L.size(a),n=e[0].dataType,o=q("input",n,r.length),l=ne("output",n,a.length),d=f=>`
      const inputShape = ${o.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(o,l)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${l.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${l.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${l.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...ue(e[0].dims,a)]}),getShaderSource:d}},s0=e=>{ff(e.inputs),e.compute(mf(e.inputs),{inputs:[0]})}}),gf,yf,o0,bw=K(()=>{pe(),fe(),ge(),gf=(e,t,r,i,a)=>{let s=ne("output_data",a,r.length,4),n=q("a_data",t[1].dataType,t[1].dims.length,4),o=q("b_data",t[2].dataType,t[2].dims.length,4),l=q("c_data",t[0].dataType,t[0].dims.length,4),d,f=(c,h,b)=>`select(${h}, ${c}, ${b})`;if(!i)d=s.setByOffset("global_idx",f(n.getByOffset("global_idx"),o.getByOffset("global_idx"),l.getByOffset("global_idx")));else{let c=(h,b,w="")=>{let v=`a_data[index_a${b}][component_a${b}]`,k=`b_data[index_b${b}][component_b${b}]`,x=`bool(c_data[index_c${b}] & (0xffu << (component_c${b} * 8)))`;return`
            let output_indices${b} = ${s.offsetToIndices(`global_idx * 4u + ${b}u`)};
            let offset_a${b} = ${n.broadcastedIndicesToOffset(`output_indices${b}`,s)};
            let offset_b${b} = ${o.broadcastedIndicesToOffset(`output_indices${b}`,s)};
            let offset_c${b} = ${l.broadcastedIndicesToOffset(`output_indices${b}`,s)};
            let index_a${b} = offset_a${b} / 4u;
            let index_b${b} = offset_b${b} / 4u;
            let index_c${b} = offset_c${b} / 4u;
            let component_a${b} = offset_a${b} % 4u;
            let component_b${b} = offset_b${b} % 4u;
            let component_c${b} = offset_c${b} % 4u;
            ${h}[${b}] = ${w}(${f(v,k,x)});
          `};a===9?d=`
            var data = vec4<u32>(0);
            ${c("data",0,"u32")}
            ${c("data",1,"u32")}
            ${c("data",2,"u32")}
            ${c("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${c("output_data[global_idx]",0)}
            ${c("output_data[global_idx]",1)}
            ${c("output_data[global_idx]",2)}
            ${c("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(l,n,o,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},yf=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,a=e[1].dataType,s=!(L.areEqual(t,r)&&L.areEqual(r,i)),n=t,o=L.size(t);if(s){let d=la.calcShape(la.calcShape(t,r,!1),i,!1);if(!d)throw new Error("Can't perform where op on the given tensors");n=d,o=L.size(n)}let l=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>gf(d,e,n,s,a),getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:l},...ue(i,t,r,n)]})}},o0=e=>{e.compute(yf(e.inputs))}}),u0,ww=K(()=>{Rb(),xu(),Bb(),Nb(),Mb(),Db(),Ub(),Gb(),Hb(),Fb(),jb(),Kb(),Zb(),Qb(),Xb(),Yb(),Jb(),ew(),tw(),rw(),aw(),iw(),nw(),sw(),ow(),kg(),uw(),lw(),dw(),pw(),cw(),vu(),fw(),Og(),hw(),mw(),gw(),zg(),yw(),pr(),Tu(),bw(),u0=new Map([["Abs",[tm]],["Acos",[rm]],["Acosh",[am]],["Add",[Dm]],["ArgMax",[Xh,Ko]],["ArgMin",[Qh,Ko]],["Asin",[im]],["Asinh",[nm]],["Atan",[sm]],["Atanh",[om]],["Attention",[Yh]],["AveragePool",[Wg,Lg]],["BatchNormalization",[Jh]],["BiasAdd",[em]],["BiasSplitGelu",[Mm]],["Cast",[lm,um]],["Ceil",[pm]],["Clip",[dm]],["Concat",[jm,Km]],["Conv",[eu,Jo]],["ConvTranspose",[ig,ag]],["Cos",[cm]],["Cosh",[fm]],["CumSum",[ng,sg]],["DepthToSpace",[og,ug]],["DequantizeLinear",[Kg,Zg]],["Div",[Um]],["Einsum",[lg,dg]],["Elu",[hm,ci]],["Equal",[Pm]],["Erf",[mm]],["Exp",[gm]],["Expand",[pg]],["FastGelu",[cg]],["Floor",[ym]],["FusedConv",[eu,Jo]],["Gather",[hg,fg]],["GatherElements",[_g,wg]],["GatherBlockQuantized",[yg,bg]],["GatherND",[mg,gg]],["Gelu",[bm]],["Gemm",[vg,$g]],["GlobalAveragePool",[Gg,qg]],["GlobalMaxPool",[jg,Fg]],["Greater",[Gm]],["GreaterOrEqual",[Hm]],["GridSample",[xg,Tg]],["GroupQueryAttention",[Rg]],["HardSigmoid",[Em,Sm]],["InstanceNormalization",[Bg]],["LayerNormalization",[Ng]],["LeakyRelu",[wm,ci]],["Less",[Vm]],["LessOrEqual",[Fm]],["Log",[Bm]],["MatMul",[Mg]],["MatMulNBits",[Dg,Ug]],["MaxPool",[Vg,Hg]],["Mul",[Lm]],["MultiHeadAttention",[Eg,Sg]],["Neg",[$m]],["Not",[_m]],["Pad",[Pg]],["Pow",[Wm]],["QuickGelu",[Nm,ci]],["Range",[Qg]],["Reciprocal",[vm]],["ReduceMin",[Hh]],["ReduceMean",[Lh]],["ReduceMax",[Vh]],["ReduceSum",[jh]],["ReduceProd",[Fh]],["ReduceL1",[Wh]],["ReduceL2",[qh]],["ReduceLogSum",[Zh]],["ReduceLogSumExp",[Gh]],["ReduceSumSquare",[Kh]],["Relu",[xm]],["Resize",[Jg,e0]],["RotaryEmbedding",[Ag]],["ScatterND",[Yg,Xg]],["Sigmoid",[Tm]],["Sin",[km]],["Sinh",[Im]],["Slice",[r0,a0]],["SkipLayerNormalization",[t0]],["Split",[Ig,Cg]],["Sqrt",[Cm]],["Softmax",[i0,n0]],["Sub",[qm]],["Tan",[zm]],["Tanh",[Am]],["ThresholdedRelu",[Rm,ci]],["Tile",[s0]],["Transpose",[Ih,Ch]],["Where",[o0]]])}),l0,_w=K(()=>{$t(),Xt(),ge(),l0=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,a){Mt(e.programInfo.name);let s=this.backend.device,n=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});a&&o.push({binding:o.length,resource:a});let l=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:l,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}n.setPipeline(e.computePipeline),n.setBindGroup(0,l),n.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),_t(e.programInfo.name)}dispose(){}build(e,t){Mt(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&i.push(`enable ${d.extension};`)});let a=kh(t,this.backend.device.limits),s=e.getShaderSource(a),n=`${i.join(`
`)}
${a.additionalImplementations}
${s}`,o=r.createShaderModule({code:n,label:e.name});Ce("verbose",()=>`[WebGPU] ${e.name} shader code: ${n}`);let l=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return _t(e.name),{programInfo:e,computePipeline:l,uniformVariablesInfo:a.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,a=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=a&&r<=a&&i<=a)return[t,r,i];let s=t*r*i,n=Math.ceil(Math.sqrt(s));if(n>a){if(n=Math.ceil(Math.cbrt(s)),n>a)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[n,n,n]}else return[n,n,1]}}}),d0={};pa(d0,{WebGpuBackend:()=>p0});var bf,wf,_f,p0,$w=K(()=>{$t(),pe(),Xt(),vh(),Ab(),ww(),_w(),bf=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let a=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${a}`);break}case"rank":{let s=e[i].dims.length;r.push(`${a};${s}`);break}case"dims":{let s=e[i].dims.join(",");r.push(`${a};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},wf=(e,t,r)=>{var a,s;let i=e.name;return(a=e.shaderCache)!=null&&a.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${bf(t,((s=e.shaderCache)==null?void 0:s.inputDependencies)??new Array(t.length).fill("dims"))}`,i},_f=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},p0=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},a=s=>t.features.has(s)&&r.push(s)&&!0;a("chromium-experimental-timestamp-query-inside-passes")||a("timestamp-query"),a("shader-f16"),a("subgroups"),this.device=await t.requestDevice(i),this.adapterInfo=new _f(t.info||await t.requestAdapterInfo()),this.gpuDataManager=Sh(this),this.programManager=new l0(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,bu(e.logLevel,!!e.debug),this.device.onuncapturederror=s=>{s.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${s.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Mt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var i;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let a=0;a<t.length/2;a++){let s=r[a],n=s.kernelId,o=this.kernels.get(n),l=o.kernelType,d=o.kernelName,f=s.programName,c=s.inputTensorViews,h=s.outputTensorViews,b=t[a*2],w=t[a*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=b);let v=Number(b-this.queryTimeBase),k=Number(w-this.queryTimeBase);if(!Number.isSafeInteger(v)||!Number.isSafeInteger(k))throw new RangeError("incorrect timestamp range");if((i=this.env.webgpu.profiling)!=null&&i.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:c.map(x=>({dims:x.dims,dataType:Qt(x.dataType)})),outputsMetadata:h.map(x=>({dims:x.dims,dataType:Qt(x.dataType)})),kernelId:n,kernelType:l,kernelName:d,programName:f,startTime:v,endTime:k});else{let x="";c.forEach((I,C)=>{x+=`input[${C}]: [${I.dims}] | ${Qt(I.dataType)}, `});let _="";h.forEach((I,C)=>{_+=`output[${C}]: [${I.dims}] | ${Qt(I.dataType)}, `}),console.log(`[profiling] kernel "${n}|${l}|${d}|${f}" ${x}${_}start time: ${v} ns, execution time: ${k-v} ns`)}yi("GPU",`${f}::${b}::${w}`)}e.unmap(),this.pendingQueries.delete(e)}),_t()}run(e,t,r,i,a,s){Mt(e.name);let n=[];for(let _=0;_<t.length;++_){let I=t[_].data;if(I===0)continue;let C=this.gpuDataManager.get(I);if(!C)throw new Error(`no GPU data for input: ${I}`);n.push(C)}let{outputs:o,dispatchGroup:l,programUniforms:d}=e.getRunData(t),f=r.length===0?o.map((_,I)=>I):r;if(f.length!==o.length)throw new Error(`Output size ${f.length} must be equal to ${o.length}.`);let c=[],h=[];for(let _=0;_<o.length;++_){if(!Number.isInteger(f[_])||f[_]<-3||f[_]>=s)throw new Error(`Invalid output index: ${f[_]}`);if(f[_]===-3)continue;let I=f[_]===-1,C=f[_]===-2,R=I||C?a(o[_].dataType,o[_].dims):i(f[_],o[_].dataType,o[_].dims);if(c.push(R),R.data===0)continue;let E=this.gpuDataManager.get(R.data);if(!E)throw new Error(`no GPU data for output: ${R.data}`);if(I&&this.temporaryData.push(E),C){let M=this.kernelPersistentData.get(this.currentKernelId);M||(M=[],this.kernelPersistentData.set(this.currentKernelId,M)),M.push(E)}h.push(E)}if(n.length!==t.length||h.length!==c.length){if(h.length===0)return _t(e.name),c;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let b;if(d){let _=0,I=[];d.forEach(M=>{let T=typeof M.data=="number"?[M.data]:M.data;if(T.length===0)return;let P=M.type===10?2:4,V,G;M.type===10?(G=T.length>4?16:T.length>2?8:T.length*P,V=T.length>4?16:P*T.length):(G=T.length<=2?T.length*P:16,V=16),_=Math.ceil(_/G)*G,I.push(_);let X=M.type===10?8:4;_+=T.length>4?Math.ceil(T.length/X)*V:T.length*P});let C=16;_=Math.ceil(_/C)*C;let R=new ArrayBuffer(_);d.forEach((M,T)=>{let P=I[T],V=typeof M.data=="number"?[M.data]:M.data;if(M.type===6)new Int32Array(R,P,V.length).set(V);else if(M.type===12)new Uint32Array(R,P,V.length).set(V);else if(M.type===10)new Uint16Array(R,P,V.length).set(V);else if(M.type===1)new Float32Array(R,P,V.length).set(V);else throw new Error(`Unsupported uniform type: ${Qt(M.type)}`)});let E=this.gpuDataManager.create(_,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(E.buffer,0,R,0,_),this.gpuDataManager.release(E.id),b={offset:0,size:_,buffer:E.buffer}}let w=this.programManager.normalizeDispatchGroupSize(l),v=w[1]===1&&w[2]===1,k=wf(e,t,v),x=this.programManager.getArtifact(k);if(x||(x=this.programManager.build(e,w),this.programManager.setArtifact(k,x),Ce("info",()=>`[artifact] key: ${k}, programName: ${e.name}`)),d&&x.uniformVariablesInfo){if(d.length!==x.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${x.uniformVariablesInfo.length}, got ${d.length} in program "${x.programInfo.name}".`);for(let _=0;_<d.length;_++){let I=d[_],C=I.type,R=typeof I.data=="number"?1:I.data.length,[E,M]=x.uniformVariablesInfo[_];if(C!==E||R!==M)throw new Error(`Uniform variable ${_} mismatch: expect type ${E} with size ${M}, got type ${C} with size ${R} in program "${x.programInfo.name}".`)}}if(Ce("info",()=>`[ProgramManager] run "${e.name}" (key=${k}) with ${w[0]}x${w[1]}x${w[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let _={kernelId:this.currentKernelId,programName:x.programInfo.name,inputTensorViews:t,outputTensorViews:c};this.pendingKernels.push(_),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(_)}return this.programManager.run(x,n,h,w,b),_t(e.name),c}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let a=u0.get(e);if(!a)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:a[0],attributes:[a[1],r]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let a=i.kernelType,s=i.kernelName,n=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${a}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),Ce("info",()=>`[WebGPU] Start to run kernel "[${a}] ${s}"...`);let l=this.env.debug;this.temporaryData=[];try{return l&&this.device.pushErrorScope("validation"),n(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${s}" failed. ${d}`)),1}finally{l&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${a}] ${s}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let a=this.sessionExternalDataMapping.get(e);a||(a=new Map,this.sessionExternalDataMapping.set(e,a));let s=a.get(t),n=this.gpuDataManager.registerExternalBuffer(r,i,s);return a.set(t,[n,r]),n}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await Ho(this,e,t);return wu(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){Ce("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){Ce("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){Ce("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let a=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),a.setPipeline(s.computePipeline),a.setBindGroup(0,s.bindGroup),a.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),c0={};pa(c0,{init:()=>f0});var hn,$f,f0,vw=K(()=>{pe(),Xt(),fe(),zb(),hn=class h0{constructor(t,r,i,a){this.module=t,this.dataType=r,this.data=i,this.dims=a}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=L.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=L.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=L.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=L.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(L.size(t)!==L.size(this.dims))throw new Error("Invalid new shape");return new h0(this.module,this.dataType,this.data,t)}},$f=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.PTR_SIZE,a=r/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*a++,s));let n=Number(e.getValue(i*a++,s));this.outputCount=Number(e.getValue(i*a++,s)),this.customDataOffset=Number(e.getValue(i*a++,"*")),this.customDataSize=Number(e.getValue(i*a++,s));let o=[];for(let l=0;l<n;l++){let d=Number(e.getValue(i*a++,s)),f=Number(e.getValue(i*a++,"*")),c=Number(e.getValue(i*a++,s)),h=[];for(let b=0;b<c;b++)h.push(Number(e.getValue(i*a++,s)));o.push(new hn(e,d,f,h))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var n;let r=((n=t==null?void 0:t.inputs)==null?void 0:n.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,i=(t==null?void 0:t.outputs)??[],a=(o,l,d)=>new hn(this.module,l,this.output(o,d),d),s=(o,l)=>{let d=Cr(o,l);if(!d)throw new Error(`Unsupported data type: ${o}`);let f=d>0?this.backend.gpuDataManager.create(d).id:0;return new hn(this.module,o,f,l)};return this.backend.run(e,r,i,a,s,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,a=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,a);for(let n=0;n<t.length;n++)this.module.setValue(s+i*(n+1),t[n],a);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},f0=async(e,t,r,i)=>{let a=t.jsepInit;if(!a)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=($w(),gi(d0)).WebGpuBackend,n=new s;await n.initialize(r,i),a("webgpu",[n,o=>n.alloc(Number(o)),o=>n.free(o),(o,l,d,f=!1)=>{if(f)Ce("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(l)}, size=${Number(d)}`),n.memcpy(Number(o),Number(l));else{Ce("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(l)}, size=${Number(d)}`);let c=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));n.upload(Number(l),c)}},async(o,l,d)=>{Ce("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${l}, size=${d}`),await n.download(Number(o),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+d)>>>0))},(o,l,d)=>n.createKernel(o,Number(l),d,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),o=>n.releaseKernel(o),(o,l,d,f)=>{Ce("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${l}`);let c=new $f(t,n,Number(l));return n.computeKernel(Number(o),c,f)},()=>n.captureBegin(),()=>n.captureEnd(),()=>n.replay()])}else{let s=new Th(r);a("webnn",[s,()=>s.reserveTensorId(),n=>s.releaseTensorId(n),async(n,o,l,d,f)=>s.ensureTensor(n,o,l,d,f),(n,o)=>{s.uploadTensor(n,o)},async(n,o)=>s.downloadTensor(n,o),(n,o)=>s.registerMLContext(n,o),!!r.trace])}}}),vf,zu,Au,ir,xf,xo,An,Ou,Ru,To,Bu,Nu,Mu,m0=K(()=>{$t(),kb(),Ib(),pe(),Pr(),hu(),bh(),vf=(e,t)=>{Pe()._OrtInit(e,t)!==0&&Ne("Can't initialize onnxruntime.")},zu=async e=>{vf(e.wasm.numThreads,En(e.logLevel))},Au=async(e,t)=>{var i,a;(a=(i=Pe()).asyncInit)==null||a.call(i);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let s=e.webgpu.powerPreference;if(s!==void 0&&s!=="low-power"&&s!=="high-performance")throw new Error(`Invalid powerPreference setting: "${s}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:s,forceFallbackAdapter:n}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let s=(vw(),gi(c0)).init;t==="webgpu"&&await s("webgpu",Pe(),e,r),t==="webnn"&&await s("webnn",Pe(),e)}},ir=new Map,xf=e=>{let t=Pe(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,a,a+i)!==0&&Ne("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(a,s)),Number(t.getValue(a+i,s))]}finally{t.stackRestore(r)}},xo=(e,t)=>{let r=Pe(),i=r.stackSave(),a=0;try{let s=r.PTR_SIZE,n=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,n,n+s)!==0&&Ne("Can't get session input/output metadata.");let o=Number(r.getValue(n,"*"));a=Number(r.getValue(n+s,"*"));let l=r.HEAP32[a/4];if(l===0)return[o,0];let d=r.HEAPU32[a/4+1],f=[];for(let c=0;c<d;c++){let h=Number(r.getValue(a+8+c*s,"*"));f.push(h!==0?r.UTF8ToString(h):Number(r.getValue(a+8+(c+d)*s,"*")))}return[o,l,f]}finally{r.stackRestore(i),a!==0&&r._OrtFree(a)}},An=e=>{let t=Pe(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Ou=async(e,t)=>{var c,h,b,w;let r,i,a=Pe();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=An(e);let s=0,n=0,o=0,l=[],d=[],f=[];try{if([n,l]=await yh(t),(t==null?void 0:t.externalData)&&a.mountExternalData){let T=[];for(let P of t.externalData){let V=typeof P=="string"?P:P.path;T.push(yu(typeof P=="string"?P:P.data).then(G=>{a.mountExternalData(V,G)}))}await Promise.all(T)}for(let T of(t==null?void 0:t.executionProviders)??[])if((typeof T=="string"?T:T.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,typeof T!="string"){let P=T,V=P==null?void 0:P.context,G=P==null?void 0:P.gpuDevice,X=P==null?void 0:P.deviceType,re=P==null?void 0:P.powerPreference;V?a.currentContext=V:G?a.currentContext=await a.webnnCreateMLContext(G):a.currentContext=await a.webnnCreateMLContext({deviceType:X,powerPreference:re})}else a.currentContext=await a.webnnCreateMLContext();break}s=await a._OrtCreateSession(r,i,n),(c=a.webgpuOnCreateSession)==null||c.call(a,s),s===0&&Ne("Can't create a session."),(h=a.jsepOnCreateSession)==null||h.call(a),a.currentContext&&(a.webnnRegisterMLContext(s,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[v,k]=xf(s),x=!!(t!=null&&t.enableGraphCapture),_=[],I=[],C=[],R=[],E=[];for(let T=0;T<v;T++){let[P,V,G]=xo(s,T);P===0&&Ne("Can't get an input name."),d.push(P);let X=a.UTF8ToString(P);_.push(X),C.push(V===0?{name:X,isTensor:!1}:{name:X,isTensor:!0,type:Qt(V),shape:G})}for(let T=0;T<k;T++){let[P,V,G]=xo(s,T+v);P===0&&Ne("Can't get an output name."),f.push(P);let X=a.UTF8ToString(P);I.push(X),R.push(V===0?{name:X,isTensor:!1}:{name:X,isTensor:!0,type:Qt(V),shape:G});{if(x&&(t==null?void 0:t.preferredOutputLocation)===void 0){E.push("gpu-buffer");continue}let re=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((b=t==null?void 0:t.preferredOutputLocation)==null?void 0:b[X])??"cpu",D=a.webnnIsGraphOutput;if(re==="cpu"&&D&&D(s,X)){E.push("ml-tensor-cpu-output");continue}if(re!=="cpu"&&re!=="cpu-pinned"&&re!=="gpu-buffer"&&re!=="ml-tensor")throw new Error(`Not supported preferred output location: ${re}.`);if(x&&re!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${re}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);E.push(re)}}let M=null;return E.some(T=>T==="gpu-buffer"||T==="ml-tensor"||T==="ml-tensor-cpu-output")&&(o=a._OrtCreateBinding(s),o===0&&Ne("Can't create IO binding."),M={handle:o,outputPreferredLocations:E,outputPreferredLocationsEncoded:E.map(T=>T==="ml-tensor-cpu-output"?"ml-tensor":T).map(T=>Go(T))}),ir.set(s,[s,d,f,M,x,!1]),[s,_,I,C,R]}catch(v){throw d.forEach(k=>a._OrtFree(k)),f.forEach(k=>a._OrtFree(k)),o!==0&&a._OrtReleaseBinding(o)!==0&&Ne("Can't release IO binding."),s!==0&&a._OrtReleaseSession(s)!==0&&Ne("Can't release session."),v}finally{a._free(r),n!==0&&a._OrtReleaseSessionOptions(n)!==0&&Ne("Can't release session options."),l.forEach(v=>a._free(v)),(w=a.unmountExternalData)==null||w.call(a)}},Ru=e=>{var l,d,f;let t=Pe(),r=ir.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,s,n,o]=r;n&&(o&&t._OrtClearBoundOutputs(n.handle)!==0&&Ne("Can't clear bound outputs."),t._OrtReleaseBinding(n.handle)!==0&&Ne("Can't release IO binding.")),(l=t.jsepOnReleaseSession)==null||l.call(t,e),(d=t.webnnOnReleaseSession)==null||d.call(t,e),(f=t.webgpuOnReleaseSession)==null||f.call(t,e),a.forEach(c=>t._OrtFree(c)),s.forEach(c=>t._OrtFree(c)),t._OrtReleaseSession(i)!==0&&Ne("Can't release session."),ir.delete(e)},To=async(e,t,r,i,a,s,n=!1)=>{if(!e){t.push(0);return}let o=Pe(),l=o.PTR_SIZE,d=e[0],f=e[1],c=e[3],h=c,b,w;if(d==="string"&&(c==="gpu-buffer"||c==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(n&&c!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(c==="gpu-buffer"){let x=e[2].gpuBuffer;w=Cr(Ir(d),f);{let _=o.jsepRegisterBuffer;if(!_)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');b=_(i,s,x,w)}}else if(c==="ml-tensor"){let x=e[2].mlTensor;w=Cr(Ir(d),f);let _=o.webnnRegisterMLTensor;if(!_)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');b=_(i,x,Ir(d),f)}else{let x=e[2];if(Array.isArray(x)){w=l*x.length,b=o._malloc(w),r.push(b);for(let _=0;_<x.length;_++){if(typeof x[_]!="string")throw new TypeError(`tensor data at index ${_} is not a string`);o.setValue(b+_*l,Ot(x[_],r),"*")}}else{let _=o.webnnIsGraphInput,I=o.webnnIsGraphOutput;if(d!=="string"&&_&&I){let C=o.UTF8ToString(a);if(_(i,C)||I(i,C)){let R=Ir(d);w=Cr(R,f),h="ml-tensor";let E=o.webnnCreateTemporaryTensor,M=o.webnnUploadTensor;if(!E||!M)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let T=await E(i,R,f);M(T,new Uint8Array(x.buffer,x.byteOffset,x.byteLength)),b=T}else w=x.byteLength,b=o._malloc(w),r.push(b),o.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,w),b)}else w=x.byteLength,b=o._malloc(w),r.push(b),o.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,w),b)}}let v=o.stackSave(),k=o.stackAlloc(4*f.length);try{f.forEach((_,I)=>o.setValue(k+I*l,_,l===4?"i32":"i64"));let x=o._OrtCreateTensor(Ir(d),b,w,k,f.length,Go(h));x===0&&Ne(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(x)}finally{o.stackRestore(v)}},Bu=async(e,t,r,i,a,s)=>{var X,re,D,Y;let n=Pe(),o=n.PTR_SIZE,l=ir.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],f=l[1],c=l[2],h=l[3],b=l[4],w=l[5],v=t.length,k=i.length,x=0,_=[],I=[],C=[],R=[],E=[],M=n.stackSave(),T=n.stackAlloc(v*o),P=n.stackAlloc(v*o),V=n.stackAlloc(k*o),G=n.stackAlloc(k*o);try{[x,_]=gh(s),ur("wasm prepareInputOutputTensor");for(let J=0;J<v;J++)await To(r[J],I,R,e,f[t[J]],t[J],b);for(let J=0;J<k;J++)await To(a[J],C,R,e,c[i[J]],v+i[J],b);lr("wasm prepareInputOutputTensor");for(let J=0;J<v;J++)n.setValue(T+J*o,I[J],"*"),n.setValue(P+J*o,f[t[J]],"*");for(let J=0;J<k;J++)n.setValue(V+J*o,C[J],"*"),n.setValue(G+J*o,c[i[J]],"*");if(h&&!w){let{handle:J,outputPreferredLocations:de,outputPreferredLocationsEncoded:F}=h;if(f.length!==v)throw new Error(`input count from feeds (${v}) is expected to be always equal to model's input count (${f.length}).`);ur("wasm bindInputsOutputs");for(let j=0;j<v;j++){let ee=t[j];await n._OrtBindInput(J,f[ee],I[j])!==0&&Ne(`Can't bind input[${j}] for session=${e}.`)}for(let j=0;j<k;j++){let ee=i[j];(X=a[j])!=null&&X[3]?(E.push(C[j]),n._OrtBindOutput(J,c[ee],C[j],0)!==0&&Ne(`Can't bind pre-allocated output[${j}] for session=${e}.`)):n._OrtBindOutput(J,c[ee],0,F[ee])!==0&&Ne(`Can't bind output[${j}] to ${de[j]} for session=${e}.`)}lr("wasm bindInputsOutputs"),ir.set(e,[d,f,c,h,b,!0])}(re=n.jsepOnRunStart)==null||re.call(n,d),(D=n.webnnOnRunStart)==null||D.call(n,d);let ae;h?ae=await n._OrtRunWithBinding(d,h.handle,k,V,x):ae=await n._OrtRun(d,P,T,v,G,k,V,x),ae!==0&&Ne("failed to call OrtRun().");let H=[],ce=[];ur("wasm ProcessOutputTensor");for(let J=0;J<k;J++){let de=Number(n.getValue(V+J*o,"*"));if(de===C[J]||E.includes(C[J])){H.push(a[J]),de!==C[J]&&n._OrtReleaseTensor(de)!==0&&Ne("Can't release tensor.");continue}let F=n.stackSave(),j=n.stackAlloc(4*o),ee=!1,Z,Se=0;try{n._OrtGetTensorData(de,j,j+o,j+2*o,j+3*o)!==0&&Ne(`Can't access output tensor data on index ${J}.`);let Qe=o===4?"i32":"i64",De=Number(n.getValue(j,Qe));Se=n.getValue(j+o,"*");let Ge=n.getValue(j+o*2,"*"),Me=Number(n.getValue(j+o*3,Qe)),ye=[];for(let _e=0;_e<Me;_e++)ye.push(Number(n.getValue(Ge+_e*o,Qe)));n._OrtFree(Ge)!==0&&Ne("Can't free memory for tensor dims.");let Ie=ye.reduce((_e,le)=>_e*le,1);Z=Qt(De);let Oe=h==null?void 0:h.outputPreferredLocations[i[J]];if(Z==="string"){if(Oe==="gpu-buffer"||Oe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let _e=[];for(let le=0;le<Ie;le++){let Ze=n.getValue(Se+le*o,"*"),cr=n.getValue(Se+(le+1)*o,"*"),lt=le===Ie-1?void 0:cr-Ze;_e.push(n.UTF8ToString(Ze,lt))}H.push([Z,ye,_e,"cpu"])}else if(Oe==="gpu-buffer"&&Ie>0){let _e=n.jsepGetBuffer;if(!_e)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let le=_e(Se),Ze=Cr(De,Ie);if(Ze===void 0||!mu(Z))throw new Error(`Unsupported data type: ${Z}`);ee=!0,H.push([Z,ye,{gpuBuffer:le,download:n.jsepCreateDownloader(le,Ze,Z),dispose:()=>{n._OrtReleaseTensor(de)!==0&&Ne("Can't release tensor.")}},"gpu-buffer"])}else if(Oe==="ml-tensor"&&Ie>0){let _e=n.webnnEnsureTensor,le=n.webnnIsGraphInputOutputTypeSupported;if(!_e||!le)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Cr(De,Ie)===void 0||!gu(Z))throw new Error(`Unsupported data type: ${Z}`);if(!le(e,Z,!1))throw new Error(`preferredLocation "ml-tensor" for ${Z} output is not supported by current WebNN Context.`);let Ze=await _e(e,Se,De,ye,!1);ee=!0,H.push([Z,ye,{mlTensor:Ze,download:n.webnnCreateMLTensorDownloader(Se,Z),dispose:()=>{n.webnnReleaseTensorId(Se),n._OrtReleaseTensor(de)}},"ml-tensor"])}else if(Oe==="ml-tensor-cpu-output"&&Ie>0){let _e=n.webnnCreateMLTensorDownloader(Se,Z)(),le=H.length;ee=!0,ce.push((async()=>{let Ze=[le,await _e];return n.webnnReleaseTensorId(Se),n._OrtReleaseTensor(de),Ze})()),H.push([Z,ye,[],"cpu"])}else{let _e=Nn(Z),le=new _e(Ie);new Uint8Array(le.buffer,le.byteOffset,le.byteLength).set(n.HEAPU8.subarray(Se,Se+le.byteLength)),H.push([Z,ye,le,"cpu"])}}finally{n.stackRestore(F),Z==="string"&&Se&&n._free(Se),ee||n._OrtReleaseTensor(de)}}h&&!b&&(n._OrtClearBoundOutputs(h.handle)!==0&&Ne("Can't clear bound outputs."),ir.set(e,[d,f,c,h,b,!1]));for(let[J,de]of await Promise.all(ce))H[J][2]=de;return lr("wasm ProcessOutputTensor"),H}finally{(Y=n.webnnOnRunEnd)==null||Y.call(n,d),n.stackRestore(M),I.forEach(ae=>n._OrtReleaseTensor(ae)),C.forEach(ae=>n._OrtReleaseTensor(ae)),R.forEach(ae=>n._free(ae)),x!==0&&n._OrtReleaseRunOptions(x),_.forEach(ae=>n._free(ae))}},Nu=e=>{let t=Pe(),r=ir.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&Ne("Can't get an profile file name."),t._OrtFree(a)},Mu=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),nr,ot,ia,ai,ii,mn,So,gn,vr,xr,Tf,g0,y0,b0,w0,_0,$0,v0,x0=K(()=>{$t(),m0(),Pr(),cu(),nr=()=>!!qe.wasm.proxy&&typeof document<"u",ia=!1,ai=!1,ii=!1,gn=new Map,vr=(e,t)=>{let r=gn.get(e);r?r.push(t):gn.set(e,[t])},xr=()=>{if(ia||!ai||ii||!ot)throw new Error("worker not ready")},Tf=e=>{switch(e.data.type){case"init-wasm":ia=!1,e.data.err?(ii=!0,So[1](e.data.err)):(ai=!0,So[0]()),mn&&(URL.revokeObjectURL(mn),mn=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=gn.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},g0=async()=>{if(!ai){if(ia)throw new Error("multiple calls to 'initWasm()' detected.");if(ii)throw new Error("previous call to 'initWasm()' failed.");if(ia=!0,nr())return new Promise((e,t)=>{ot==null||ot.terminate(),hh().then(([r,i])=>{try{ot=i,ot.onerror=s=>t(s),ot.onmessage=Tf,So=[e,t];let a={type:"init-wasm",in:qe};!a.in.wasm.wasmPaths&&(r||qo)&&(a.in.wasm.wasmPaths={wasm:new URL("/agentic-graph/assets/4e4e53e3b6f4d241a502a5421b94c15bd4b92291/ort-wasm-simd-threaded.jsep-CCdEhX4k.wasm",import.meta.url).href}),ot.postMessage(a),mn=r}catch(a){t(a)}},t)});try{await fu(qe.wasm),await zu(qe),ai=!0}catch(e){throw ii=!0,e}finally{ia=!1}}},y0=async e=>{if(nr())return xr(),new Promise((t,r)=>{vr("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:qe}};ot.postMessage(i)});await Au(qe,e)},b0=async e=>nr()?(xr(),new Promise((t,r)=>{vr("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};ot.postMessage(i,[e.buffer])})):An(e),w0=async(e,t)=>{if(nr()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return xr(),new Promise((r,i)=>{vr("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),ot.postMessage(a,s)})}else return Ou(e,t)},_0=async e=>{if(nr())return xr(),new Promise((t,r)=>{vr("release",[t,r]);let i={type:"release",in:e};ot.postMessage(i)});Ru(e)},$0=async(e,t,r,i,a,s)=>{if(nr()){if(r.some(n=>n[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(n=>n))throw new Error("pre-allocated output tensor is not supported for proxy.");return xr(),new Promise((n,o)=>{vr("run",[n,o]);let l=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:i,options:s}};ot.postMessage(d,Mu(l))})}else return Bu(e,t,r,i,a,s)},v0=async e=>{if(nr())return xr(),new Promise((t,r)=>{vr("end-profiling",[t,r]);let i={type:"end-profiling",in:e};ot.postMessage(i)});Nu(e)}}),Eo,Sf,T0,xw=K(()=>{$t(),x0(),pe(),pu(),bh(),Eo=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Sf=e=>{switch(e[3]){case"cpu":return new Bt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!mu(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return Bt.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!gu(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return Bt.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},T0=class{async fetchModelAndCopyToWasmMemory(e){return b0(await yu(e))}async loadModel(e,t){Mt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await w0(r,t),_t()}async dispose(){return _0(this.sessionId)}async run(e,t,r){Mt();let i=[],a=[];Object.entries(e).forEach(c=>{let h=c[0],b=c[1],w=this.inputNames.indexOf(h);if(w===-1)throw new Error(`invalid input '${h}'`);i.push(b),a.push(w)});let s=[],n=[];Object.entries(t).forEach(c=>{let h=c[0],b=c[1],w=this.outputNames.indexOf(h);if(w===-1)throw new Error(`invalid output '${h}'`);s.push(b),n.push(w)});let o=i.map((c,h)=>Eo(c,()=>`input "${this.inputNames[a[h]]}"`)),l=s.map((c,h)=>c?Eo(c,()=>`output "${this.outputNames[n[h]]}"`):null),d=await $0(this.sessionId,a,o,n,l,r),f={};for(let c=0;c<d.length;c++)f[this.outputNames[n[c]]]=s[c]??Sf(d[c]);return _t(),f}startProfiling(){}endProfiling(){v0(this.sessionId)}}}),S0={};pa(S0,{OnnxruntimeWebAssemblyBackend:()=>au,initializeFlags:()=>ru,wasmBackend:()=>E0});var ru,au,E0,Tw=K(()=>{$t(),x0(),xw(),ru=()=>{(typeof qe.wasm.initTimeout!="number"||qe.wasm.initTimeout<0)&&(qe.wasm.initTimeout=0);let e=qe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),qe.wasm.simd=!1),typeof qe.wasm.proxy!="boolean"&&(qe.wasm.proxy=!1),typeof qe.wasm.trace!="boolean"&&(qe.wasm.trace=!1),typeof qe.wasm.numThreads!="number"||!Number.isInteger(qe.wasm.numThreads)||qe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)qe.wasm.numThreads=1;else{let t=typeof navigator>"u"?db("node:os").cpus().length:navigator.hardwareConcurrency;qe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},au=class{async init(e){ru(),await g0(),await y0(e)}async createInferenceSessionHandler(e,t){let r=new T0;return await r.loadModel(e,t),r}},E0=new au});$t();$t();$t();var Sw="1.26.0-dev.20260416-b7804b056c",Ew=uh;{let e=(Tw(),gi(S0)).wasmBackend;Ar("webgpu",e,5),Ar("webnn",e,5),Ar("cpu",e,10),Ar("wasm",e,10)}Object.defineProperty(qe.versions,"web",{value:Sw,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const e_=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return du},get TRACE(){return yi},get TRACE_EVENT_BEGIN(){return ur},get TRACE_EVENT_END(){return lr},get TRACE_FUNC_BEGIN(){return Mt},get TRACE_FUNC_END(){return _t},get Tensor(){return Bt},default:Ew,get env(){return qe},get registerBackend(){return Ar}},Symbol.toStringTag,{value:"Module"}));/*!
 * ONNX Runtime Web v1.26.0-dev.20260416-b7804b056c
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Du=Object.defineProperty,kw=Object.getOwnPropertyDescriptor,Iw=Object.getOwnPropertyNames,Cw=Object.prototype.hasOwnProperty,zw=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Be=(e,t)=>()=>(e&&(t=e(e=0)),t),Mn=(e,t)=>{for(var r in t)Du(e,r,{get:t[r],enumerable:!0})},Aw=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Iw(t))!Cw.call(e,a)&&a!==r&&Du(e,a,{get:()=>t[a],enumerable:!(i=kw(t,a))||i.enumerable});return e},iu=e=>Aw(Du({},"__esModule",{value:!0}),e),ni,sr,wi,Ef,k0,I0=Be(()=>{ni=new Map,sr=[],wi=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=ni.get(e);if(i===void 0)ni.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=sr.indexOf(e);a!==-1&&sr.splice(a,1);for(let s=0;s<sr.length;s++)if(ni.get(sr[s]).priority<=r){sr.splice(s,0,e);return}sr.push(e)}return}throw new TypeError("not a valid backend")},Ef=async e=>{let t=ni.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},k0=async e=>{let t=e.executionProviders||[],r=t.map(l=>typeof l=="string"?l:l.name),i=r.length===0?sr:r,a,s=[],n=new Set;for(let l of i){let d=await Ef(l);typeof d=="string"?s.push({name:l,err:d}):(a||(a=d),a===d&&n.add(l))}if(!a)throw new Error(`no available backend found. ERR: ${s.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:d}of s)r.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${d}`);let o=t.filter(l=>n.has(typeof l=="string"?l:l.name));return[a,new Proxy(e,{get:(l,d)=>d==="executionProviders"?o:Reflect.get(l,d)})]}}),Ow=Be(()=>{I0()}),C0,Rw=Be(()=>{C0="1.24.0-dev.20251116-b39e144322"}),ko,et,z0=Be(()=>{Rw(),ko="warning",et={wasm:{},webgl:{},webgpu:{},versions:{common:C0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);ko=e}},get logLevel(){return ko}},Object.defineProperty(et,"logLevel",{enumerable:!0})}),Fe,Bw=Be(()=>{z0(),Fe=et}),A0,O0,Nw=Be(()=>{A0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[3]):(a=e.dims[3],s=e.dims[2]);let n=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,l,d;o===void 0||o.mean===void 0?l=[255,255,255,255]:typeof o.mean=="number"?l=[o.mean,o.mean,o.mean,o.mean]:(l=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(l[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let f=s*a,c=0,h=f,b=f*2,w=-1;n==="RGBA"?(c=0,h=f,b=f*2,w=f*3):n==="RGB"?(c=0,h=f,b=f*2):n==="RBG"&&(c=0,b=f,h=f*2);for(let v=0;v<s;v++)for(let k=0;k<a;k++){let x=(e.data[c++]-d[0])*l[0],_=(e.data[h++]-d[1])*l[1],I=(e.data[b++]-d[2])*l[2],C=w===-1?255:(e.data[w++]-d[3])*l[3];i.fillStyle="rgba("+x+","+_+","+I+","+C+")",i.fillRect(k,v,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},O0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,s,n;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[1],n=e.dims[3]):(a=e.dims[3],s=e.dims[2],n=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t==null?void 0:t.norm,d,f;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?f=[0,0,0,0]:typeof l.bias=="number"?f=[l.bias,l.bias,l.bias,l.bias]:(f=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(f[3]=l.bias[3]));let c=s*a;if(t!==void 0&&(t.format!==void 0&&n===4&&t.format!=="RGBA"||n===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,b=0,w=1,v=2,k=3,x=0,_=c,I=c*2,C=-1;o==="RGBA"?(x=0,_=c,I=c*2,C=c*3):o==="RGB"?(x=0,_=c,I=c*2):o==="RBG"&&(x=0,I=c,_=c*2),i=r.createImageData(a,s);for(let R=0;R<s*a;b+=h,w+=h,v+=h,k+=h,R++)i.data[b]=(e.data[x++]-f[0])*d[0],i.data[w]=(e.data[_++]-f[1])*d[1],i.data[v]=(e.data[I++]-f[2])*d[2],i.data[k]=C===-1?255:(e.data[C++]-f[3])*d[3]}else throw new Error("Can not access image data");return i}}),yn,R0,B0,N0,M0,D0,Mw=Be(()=>{Uu(),yn=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},s,n;typeof a.mean=="number"?s=[a.mean,a.mean,a.mean,a.mean]:s=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?n=[a.bias,a.bias,a.bias,a.bias]:n=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*i,f=l==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),c=4,h=0,b=1,w=2,v=3,k=0,x=d,_=d*2,I=-1;o==="RGB"&&(c=3,h=0,b=1,w=2,v=-1),l==="RGBA"?I=d*3:l==="RBG"?(k=0,_=d,x=d*2):l==="BGR"&&(_=0,x=d,k=d*2);for(let C=0;C<d;C++,h+=c,w+=c,b+=c,v+=c)f[k++]=(e[h]+n[0])/s[0],f[x++]=(e[b]+n[1])/s[1],f[_++]=(e[w]+n[2])/s[2],I!==-1&&v!==-1&&(f[I++]=(e[v]+n[3])/s[3]);return l==="RGBA"?new gt("float32",f,[1,4,r,i]):new gt("float32",f,[1,3,r,i])},R0=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",n,o=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=l();f.width=e.width,f.height=e.height;let c=d(f);if(c!=null){let h=e.height,b=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,b=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=b}else o.tensorFormat="RGBA",o.height=h,o.width=b;c.drawImage(e,0,0),n=c.getImageData(0,0,b,h).data}else throw new Error("Can not access image data")}else if(i){let f,c;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,c=t.resizedWidth):(f=e.height,c=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=c,t!==void 0){let h=l();h.width=c,h.height=f;let b=d(h);if(b!=null)b.putImageData(e,0,0),n=b.getImageData(0,0,c,f).data;else throw new Error("Can not access image data")}else n=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=l();f.width=e.width,f.height=e.height;let c=d(f);if(c!=null){let h=e.height,b=e.width;return c.drawImage(e,0,0,b,h),n=c.getImageData(0,0,b,h).data,o.height=h,o.width=b,yn(n,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((f,c)=>{let h=l(),b=d(h);if(!e||!b)return c();let w=new Image;w.crossOrigin="Anonymous",w.src=e,w.onload=()=>{h.width=w.width,h.height=w.height,b.drawImage(w,0,0,h.width,h.height);let v=b.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,f(yn(v.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(n!==void 0)return yn(n,o);throw new Error("Input data provided is not supported - aborted tensor creation")},B0=(e,t)=>{let{width:r,height:i,download:a,dispose:s}=t,n=[1,i,r,4];return new gt({location:"texture",type:"float32",texture:e,dims:n,download:a,dispose:s})},N0=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new gt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:s})},M0=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new gt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:s})},D0=(e,t,r)=>new gt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),zr,hi,Io,U0,Dw=Be(()=>{zr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),hi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Io=!1,U0=()=>{if(!Io){Io=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(zr.set("int64",BigInt64Array),hi.set(BigInt64Array,"int64")),t&&(zr.set("uint64",BigUint64Array),hi.set(BigUint64Array,"uint64")),i?(zr.set("float16",r),hi.set(r,"float16")):zr.set("float16",Uint16Array)}}}),P0,L0,Uw=Be(()=>{Uu(),P0=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},L0=(e,t)=>{switch(e.location){case"cpu":return new gt(e.type,e.data,t);case"cpu-pinned":return new gt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new gt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new gt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new gt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),gt,Uu=Be(()=>{Nw(),Mw(),Dw(),Uw(),gt=class{constructor(e,t,r){U0();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let n=zr.get(i);if(!n)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof n))throw new TypeError(`buffer should be of type ${n.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let n,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");n=t}else{let l=zr.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?n=l.from(t,BigInt):n=l.from(t)}else if(t instanceof l)n=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")n=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)n=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${l}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")i="string",n=e;else if(l==="boolean")i="bool",n=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",n=Uint8Array.from(e);else{let l=hi.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=l,n=e}if(o===void 0)o=[n.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");a=o,this.cpuData=n,this.dataLocation="cpu"}let s=P0(a);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=s}static async fromImage(e,t){return R0(e,t)}static fromTexture(e,t){return B0(e,t)}static fromGpuBuffer(e,t){return N0(e,t)}static fromMLTensor(e,t){return M0(e,t)}static fromPinnedBuffer(e,t,r){return D0(e,t,r)}toDataURL(e){return A0(this,e)}toImageData(e){return O0(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return L0(this,e)}}}),Nt,W0=Be(()=>{Uu(),Nt=gt}),On,Co,Nr,Mr,Dr,Ur,q0=Be(()=>{z0(),On=(e,t)=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||console.timeStamp(`${e}::ORT::${t}`)},Co=(e,t)=>{var a;let r=((a=new Error().stack)==null?void 0:a.split(/\r\n|\r|\n/g))||[],i=!1;for(let s=0;s<r.length;s++){if(i&&!r[s].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[s].trim().split(" ")[1]}`;t&&(n+=`::${t}`),On("CPU",n);return}r[s].includes("TRACE_FUNC")&&(i=!0)}},Nr=e=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||Co("BEGIN",e)},Mr=e=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||Co("END",e)},Dr=e=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||console.time(`ORT::${e}`)},Ur=e=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||console.timeEnd(`ORT::${e}`)}}),G0,Pw=Be(()=>{I0(),W0(),q0(),G0=class V0{constructor(t){this.handler=t}async run(t,r,i){Nr(),Dr("InferenceSession.run");let a={},s={};if(typeof t!="object"||t===null||t instanceof Nt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let n=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Nt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");n=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);a[d]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,f=Object.getOwnPropertyNames(r);for(let c of this.outputNames)if(f.indexOf(c)!==-1){let h=r[c];(h===null||h instanceof Nt)&&(d=!0,n=!1,a[c]=h)}if(d){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(n)for(let d of this.outputNames)a[d]=null;let o=await this.handler.run(t,a,s),l={};for(let d in o)if(Object.hasOwnProperty.call(o,d)){let f=o[d];f instanceof Nt?l[d]=f:l[d]=new Nt(f.type,f.data,f.dims)}return Ur("InferenceSession.run"),Mr(),l}async release(){return this.handler.dispose()}static async create(t,r,i,a){Nr(),Dr("InferenceSession.create");let s,n={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)n=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)n=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,c=0,h=t.byteLength;if(typeof r=="object"&&r!==null)n=r;else if(typeof r=="number"){if(c=r,!Number.isSafeInteger(c))throw new RangeError("'byteOffset' must be an integer.");if(c<0||c>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(h=t.byteLength-c,typeof i=="number"){if(h=i,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||c+h>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-c}].`);if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(f,c,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,l]=await k0(n),d=await o.createInferenceSessionHandler(s,l);return Ur("InferenceSession.create"),Mr(),new V0(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Pu,Lw=Be(()=>{Pw(),Pu=G0}),Ww=Be(()=>{}),qw=Be(()=>{}),Gw=Be(()=>{}),Vw=Be(()=>{}),H0={};Mn(H0,{InferenceSession:()=>Pu,TRACE:()=>On,TRACE_EVENT_BEGIN:()=>Dr,TRACE_EVENT_END:()=>Ur,TRACE_FUNC_BEGIN:()=>Nr,TRACE_FUNC_END:()=>Mr,Tensor:()=>Nt,env:()=>Fe,registerBackend:()=>wi});var Wr=Be(()=>{Ow(),Bw(),Lw(),W0(),Ww(),qw(),q0(),Gw(),Vw()}),Lu=Be(()=>{}),F0={};Mn(F0,{default:()=>j0});var zo,Ao,j0,Hw=Be(()=>{var e;sy(),ca(),Wu(),zo="ort-wasm-proxy-worker",Ao=((e=globalThis.self)==null?void 0:e.name)===zo,Ao&&(self.onmessage=t=>{let{type:r,in:i}=t.data;try{switch(r){case"init-wasm":qu(i.wasm).then(()=>{ju(i).then(()=>{postMessage({type:r})},a=>{postMessage({type:r,err:a})})},a=>{postMessage({type:r,err:a})});break;case"init-ep":{let{epName:a,env:s}=i;Ku(s,a).then(()=>{postMessage({type:r})},n=>{postMessage({type:r,err:n})});break}case"copy-from":{let{buffer:a}=i,s=Bn(a);postMessage({type:r,out:s});break}case"create":{let{model:a,options:s}=i;Zu(a,s).then(n=>{postMessage({type:r,out:n})},n=>{postMessage({type:r,err:n})});break}case"release":Qu(i),postMessage({type:r});break;case"run":{let{sessionId:a,inputIndices:s,inputs:n,outputIndices:o,options:l}=i;Xu(a,s,n,o,new Array(o.length).fill(null),l).then(d=>{d.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:d},Ju([...n,...d]))},d=>{postMessage({type:r,err:d})});break}case"end-profiling":Yu(i),postMessage({type:r});break;default:}}catch(a){postMessage({type:r,err:a})}}),j0=Ao?null:t=>new Worker(t??ht,{type:"module",name:zo})}),K0={};Mn(K0,{default:()=>Z0});async function kf(e={}){var Fa,ja;var t=e,r=!!globalThis.window,i=!!globalThis.WorkerGlobalScope,a=i&&((Fa=self.name)==null?void 0:Fa.startsWith("em-pthread"));t.mountExternalData=(g,$)=>{g.startsWith("./")&&(g=g.substring(2)),(t.Rb||(t.Rb=new Map)).set(g,$)},t.unmountExternalData=()=>{delete t.Rb},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;var s,n,o=(g,$)=>{throw $},l=import.meta.url,d="";if(r||i){try{d=new URL(".",l).href}catch{}i&&(n=g=>{var $=new XMLHttpRequest;return $.open("GET",g,!1),$.responseType="arraybuffer",$.send(null),new Uint8Array($.response)}),s=async g=>{if(R(g))return new Promise((A,z)=>{var B=new XMLHttpRequest;B.open("GET",g,!0),B.responseType="arraybuffer",B.onload=()=>{B.status==200||B.status==0&&B.response?A(B.response):z(B.status)},B.onerror=z,B.send(null)});var $=await fetch(g,{credentials:"same-origin"});if($.ok)return $.arrayBuffer();throw Error($.status+" : "+$.url)}}var f,c,h,b,w,v,k=console.log.bind(console),x=console.error.bind(console),_=k,I=x,C=!1,R=g=>g.startsWith("file://");function E(){xt.buffer!=T.buffer&&ce()}if(a){let g=function($){try{var A=$.data,z=A.Pb;if(z==="load"){let B=[];self.onmessage=U=>B.push(U),v=()=>{postMessage({Pb:"loaded"});for(let U of B)g(U);self.onmessage=g};for(let U of A.Zb)t[U]&&!t[U].proxy||(t[U]=(...Q)=>{postMessage({Pb:"callHandler",Yb:U,args:Q})},U=="print"&&(_=t[U]),U=="printErr"&&(I=t[U]));xt=A.dc,ce(),c=A.ec,j(),wr()}else if(z==="run"){(function(B){var U=(E(),X)[B+52>>>2>>>0];B=(E(),X)[B+56>>>2>>>0],Pi(U,U-B),he(U)})(A.Ob),Da(A.Ob,0,0,1,0,0),Yt(),nt(A.Ob),M||(M=!0);try{_i(A.bc,A.Tb)}catch(B){if(B!="unwind")throw B}}else A.target!=="setimmediate"&&(z==="checkMailbox"?M&&Jt():z&&(I(`worker: received unknown command ${z}`),I(A)))}catch(B){throw ea(),B}};var M=!1;self.onunhandledrejection=$=>{throw $.reason||$},self.onmessage=g}var T,P,V,G,X,re,D,Y,ae,H=!1;function ce(){var g=xt.buffer;t.HEAP8=T=new Int8Array(g),V=new Int16Array(g),t.HEAPU8=P=new Uint8Array(g),t.HEAP32=G=new Int32Array(g),t.HEAPU32=X=new Uint32Array(g),re=new Float32Array(g),D=new Float64Array(g),Y=new BigInt64Array(g),new BigUint64Array(g)}function J(){H=!0,a?v():Wt.Ta()}function de(g){throw I(g="Aborted("+g+")"),C=!0,g=new WebAssembly.RuntimeError(g+". Build with -sASSERTIONS for more info."),w==null||w(g),g}function F(){return{a:{R:rs,f:Gr,w:Dn,e:ma,l:ga,g:Un,S:Pn,b:Ln,F:Wn,ta:xi,j:Ti,K:ba,Ja:wa,pa:He,ra:_a,Ka:$a,Ha:va,Aa:xa,Ga:Ta,Y:Sa,qa:Ea,na:ka,Ia,oa:Ca,Pa:Ei,Da:ki,la:za,ua:St,ia:Ii,T:Gn,Ca:nt,Ma:Vn,xa:Ci,ya:pt,za:Aa,va:zi,wa:Ai,ja:Oi,Ra:Lt,Oa:Fn,V:jn,U:Kn,Na:Zr,E:Zn,La:Qn,ma:Xn,u:Hn,G:Yn,Q:er,ka:Yr,aa:Jn,Sa:es,Ea:Bi,Fa:Ni,sa:_e,H:gr,X:Mi,Ba:Et,W:Ba,_:Yi,L:aa,$:Ha,M:_s,v:fs,d:ss,m:is,n:as,r:Zi,ba:Ft,x:cs,o:Fi,N:ra,C:$s,I:ws,ca:bs,da:ys,P:hs,O:gs,ea:ms,z:Ga,D:Xi,c:ns,q:Hi,i:Vi,Z:Ji,k:us,p:ji,s:os,t:Ki,y:ds,fa:Qi,A:vs,J:ps,B:Va,ga:ls,ha:br,h:Jr,a:xt,Qa:Ie}}}async function j(){function g(z,B){return Wt=z.exports,Wt=(function(){var U=Wt,Q=me=>()=>me()>>>0,se=me=>Ee=>me(Ee)>>>0;return(U=Object.assign({},U)).sb=Q(U.sb),U.ub=se(U.ub),U.Ib=se(U.Ib),U.Jb=Q(U.Jb),U.Nb=se(U.Nb),U})(),cr.push(Wt.vb),z=Wt,t._OrtInit=z.Ua,t._OrtGetLastError=z.Va,t._OrtCreateSessionOptions=z.Wa,t._OrtAppendExecutionProvider=z.Xa,t._OrtAddFreeDimensionOverride=z.Ya,t._OrtAddSessionConfigEntry=z.Za,t._OrtReleaseSessionOptions=z._a,t._OrtCreateSession=z.$a,t._OrtReleaseSession=z.ab,t._OrtGetInputOutputCount=z.bb,t._OrtGetInputOutputMetadata=z.cb,t._OrtFree=z.db,t._OrtCreateTensor=z.eb,t._OrtGetTensorData=z.fb,t._OrtReleaseTensor=z.gb,t._OrtCreateRunOptions=z.hb,t._OrtAddRunConfigEntry=z.ib,t._OrtReleaseRunOptions=z.jb,t._OrtCreateBinding=z.kb,t._OrtBindInput=z.lb,t._OrtBindOutput=z.mb,t._OrtClearBoundOutputs=z.nb,t._OrtReleaseBinding=z.ob,t._OrtRunWithBinding=z.pb,t._OrtRun=z.qb,t._OrtEndProfiling=z.rb,tr=z.sb,Na=t._free=z.tb,Ma=t._malloc=z.ub,Da=z.xb,ea=z.yb,Di=z.zb,Ua=z.Ab,Pa=z.Bb,ta=z.Cb,Ui=z.Db,ve=z.Eb,yr=z.Fb,Pi=z.Gb,he=z.Hb,La=z.Ib,we=z.Jb,Li=z.Kb,Wa=z.Lb,Wi=z.Mb,qi=z.Nb,qa=z.wb,c=B,Wt}var $,A=F();return t.instantiateWasm?new Promise(z=>{t.instantiateWasm(A,(B,U)=>{z(g(B,U))})}):a?g(new WebAssembly.Instance(c,F()),c):(ae??(ae=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.wasm",d):d+"ort-wasm-simd-threaded.wasm":new URL("/agentic-graph/assets/4e4e53e3b6f4d241a502a5421b94c15bd4b92291/ort-wasm-simd-threaded-DG5OvNve.wasm",import.meta.url).href),$=await(async function(z){var B=ae;if(!f&&!R(B))try{var U=fetch(B,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(U,z)}catch(Q){I(`wasm streaming compile failed: ${Q}`),I("falling back to ArrayBuffer instantiation")}return(async function(Q,se){try{var me=await(async function(Ee){if(!f)try{var Xe=await s(Ee);return new Uint8Array(Xe)}catch{}if(Ee==ae&&f)Ee=new Uint8Array(f);else{if(!n)throw"both async and sync fetching of the wasm failed";Ee=n(Ee)}return Ee})(Q);return await WebAssembly.instantiate(me,se)}catch(Ee){I(`failed to asynchronously prepare wasm: ${Ee}`),de(Ee)}})(B,z)})(A),g($.instance,$.module))}class ee{constructor($){Cs(this,"name","ExitStatus");this.message=`Program terminated with exit(${$})`,this.status=$}}var Z=g=>{g.terminate(),g.onmessage=()=>{}},Se=[],Qe=0,De=null,Ge=g=>{le.length==0&&(Dt(),fa(le[0]));var $=le.pop();if(!$)return 6;Ze.push($),lt[g.Ob]=$,$.Ob=g.Ob;var A={Pb:"run",bc:g.ac,Tb:g.Tb,Ob:g.Ob};return $.postMessage(A,g.Xb),0},Me=0,ye=(g,$,...A)=>{var z,B=16*A.length,U=we(),Q=La(B),se=Q>>>3;for(z of A)typeof z=="bigint"?((E(),Y)[se++>>>0]=1n,(E(),Y)[se++>>>0]=z):((E(),Y)[se++>>>0]=0n,(E(),D)[se++>>>0]=z);return g=Di(g,0,B,Q,$),he(U),g};function Ie(g){if(a)return ye(0,1,g);if(h=g,!(0<Me)){for(var $ of Ze)Z($);for($ of le)Z($);le=[],Ze=[],lt={},C=!0}o(0,new ee(g))}function Oe(g){if(a)return ye(1,0,g);_e(g)}var _e=g=>{if(h=g,a)throw Oe(g),"unwind";Ie(g)},le=[],Ze=[],cr=[],lt={},vt=g=>{var $=g.Ob;delete lt[$],le.push(g),Ze.splice(Ze.indexOf(g),1),g.Ob=0,Ua($)};function Yt(){cr.forEach(g=>g())}var fa=g=>new Promise($=>{g.onmessage=B=>{var U=B.data;if(B=U.Pb,U.Sb&&U.Sb!=tr()){var Q=lt[U.Sb];Q?Q.postMessage(U,U.Xb):I(`Internal error! Worker sent a message "${B}" to target pthread ${U.Sb}, but that thread no longer exists!`)}else B==="checkMailbox"?Jt():B==="spawnThread"?Ge(U):B==="cleanupThread"?jr(()=>{vt(lt[U.cc])}):B==="loaded"?(g.loaded=!0,$(g)):U.target==="setimmediate"?g.postMessage(U):B==="uncaughtException"?g.onerror(U.error):B==="callHandler"?t[U.Yb](...U.args):B&&I(`worker sent an unknown command ${B}`)},g.onerror=B=>{throw I(`worker sent an error! ${B.filename}:${B.lineno}: ${B.message}`),B};var A,z=[];for(A of[])t.propertyIsEnumerable(A)&&z.push(A);g.postMessage({Pb:"load",Zb:z,dc:xt,ec:c})});function Dt(){var g=new Worker((()=>{let $=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new $("ort.wasm.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});le.push(g)}var xt,ha=[],$e=g=>{var $=ha[g];return $||(ha[g]=$=qa.get(g)),$},_i=(g,$)=>{Me=0,g=$e(g)($),0<Me?h=g:Pa(g)},dt=[],qr=0;function Gr(g){var $=new Vr(g>>>=0);return(E(),T)[$.Qb+12>>>0]==0&&(Gt($,!0),qr--),$i($,!1),dt.push($),qi(g)}var Tt=0,Dn=()=>{ve(0,0);var g=dt.pop();Li(g.Ub),Tt=0};function Gt(g,$){$=$?1:0,(E(),T)[g.Qb+12>>>0]=$}function $i(g,$){$=$?1:0,(E(),T)[g.Qb+13>>>0]=$}class Vr{constructor($){this.Ub=$,this.Qb=$-24}}var Hr=g=>{var $=Tt;if(!$)return yr(0),0;var A=new Vr($);(E(),X)[A.Qb+16>>>2>>>0]=$;var z=(E(),X)[A.Qb+4>>>2>>>0];if(!z)return yr(0),$;for(var B of g){if(B===0||B===z)break;if(Wi(B,z,A.Qb+16))return yr(B),$}return yr(z),$};function ma(){return Hr([])}function ga(g){return Hr([g>>>0])}function Un(g,$,A,z){return Hr([g>>>0,$>>>0,A>>>0,z>>>0])}var Pn=()=>{var g=dt.pop();g||de("no exception to throw");var $=g.Ub;throw(E(),T)[g.Qb+13>>>0]==0&&(dt.push(g),$i(g,!0),Gt(g,!1),qr++),Wa($),Tt=$};function Ln(g,$,A){var z=new Vr(g>>>=0);throw $>>>=0,A>>>=0,(E(),X)[z.Qb+16>>>2>>>0]=0,(E(),X)[z.Qb+4>>>2>>>0]=$,(E(),X)[z.Qb+8>>>2>>>0]=A,Wa(g),qr++,Tt=g}var Wn=()=>qr;function vi(g,$,A,z){return a?ye(2,1,g,$,A,z):xi(g,$,A,z)}function xi(g,$,A,z){if(g>>>=0,$>>>=0,A>>>=0,z>>>=0,!globalThis.SharedArrayBuffer)return 6;var B=[];return a&&B.length===0?vi(g,$,A,z):(g={ac:A,Ob:g,Tb:z,Xb:B},a?(g.Pb="spawnThread",postMessage(g,B),0):Ge(g))}function Ti(g){throw Tt||(Tt=g>>>0),Tt}var ya=globalThis.TextDecoder&&new TextDecoder,Si=(g,$=0,A,z)=>{var B=$>>>=0;if(A=B+A,z)z=A;else{for(;g[B]&&!(B>=A);)++B;z=B}if(16<z-$&&g.buffer&&ya)return ya.decode(g.buffer instanceof ArrayBuffer?g.subarray($,z):g.slice($,z));for(B="";$<z;)if(128&(A=g[$++])){var U=63&g[$++];if((224&A)==192)B+=String.fromCharCode((31&A)<<6|U);else{var Q=63&g[$++];65536>(A=(240&A)==224?(15&A)<<12|U<<6|Q:(7&A)<<18|U<<12|Q<<6|63&g[$++])?B+=String.fromCharCode(A):(A-=65536,B+=String.fromCharCode(55296|A>>10,56320|1023&A))}}else B+=String.fromCharCode(A);return B},Fr=(g,$,A)=>(g>>>=0)?Si((E(),P),g,$,A):"";function ba(g,$,A){return a?ye(3,1,g,$,A):0}function wa(g,$){if(a)return ye(4,1,g,$)}function He(g,$){if(a)return ye(5,1,g,$)}function _a(g,$,A){if(a)return ye(6,1,g,$,A)}function $a(g,$,A){return a?ye(7,1,g,$,A):0}function va(g,$){if(a)return ye(8,1,g,$)}function xa(g,$,A){if(a)return ye(9,1,g,$,A)}function Ta(g,$,A,z){if(a)return ye(10,1,g,$,A,z)}function Sa(g,$,A,z){if(a)return ye(11,1,g,$,A,z)}function Ea(g,$,A,z){if(a)return ye(12,1,g,$,A,z)}function ka(g){if(a)return ye(13,1,g)}function Ia(g,$){if(a)return ye(14,1,g,$)}function Ca(g,$,A){if(a)return ye(15,1,g,$,A)}var Ei=()=>de("");function ki(g){Da(g>>>0,!i,1,!r,131072,!1),Yt()}var jr=g=>{if(!C)try{if(g(),!(0<Me))try{a?tr()&&Pa(h):_e(h)}catch($){$ instanceof ee||$=="unwind"||o(0,$)}}catch($){$ instanceof ee||$=="unwind"||o(0,$)}},qn=!Atomics.waitAsync||((ja=globalThis.navigator)==null?void 0:ja.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function nt(g){g>>>=0,qn||(Atomics.waitAsync((E(),G),g>>>2,g).value.then(Jt),g+=128,Atomics.store((E(),G),g>>>2,1))}var Jt=()=>jr(()=>{var g=tr();g&&(nt(g),Ui())});function za(g,$){(g>>>=0)==$>>>0?setTimeout(Jt):a?postMessage({Sb:g,Pb:"checkMailbox"}):(g=lt[g])&&g.postMessage({Pb:"checkMailbox"})}var Ut=[];function St(g,$,A,z,B){for($>>>=0,B>>>=0,Ut.length=0,A=B>>>3,z=B+z>>>3;A<z;){var U;U=(E(),Y)[A++>>>0]?(E(),Y)[A++>>>0]:(E(),D)[A++>>>0],Ut.push(U)}return($?Gi[$]:ts[g])(...Ut)}var Ii=()=>{Me=0};function Gn(g){g>>>=0,a?postMessage({Pb:"cleanupThread",cc:g}):vt(lt[g])}function Vn(g){}function Ci(g,$){g=-9007199254740992>g||9007199254740992<g?NaN:Number(g),$>>>=0,g=new Date(1e3*g),(E(),G)[$>>>2>>>0]=g.getUTCSeconds(),(E(),G)[$+4>>>2>>>0]=g.getUTCMinutes(),(E(),G)[$+8>>>2>>>0]=g.getUTCHours(),(E(),G)[$+12>>>2>>>0]=g.getUTCDate(),(E(),G)[$+16>>>2>>>0]=g.getUTCMonth(),(E(),G)[$+20>>>2>>>0]=g.getUTCFullYear()-1900,(E(),G)[$+24>>>2>>>0]=g.getUTCDay(),g=(g.getTime()-Date.UTC(g.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(E(),G)[$+28>>>2>>>0]=g}var Pt=g=>g%4==0&&(g%100!=0||g%400==0),Kr=[0,31,60,91,121,152,182,213,244,274,305,335],at=[0,31,59,90,120,151,181,212,243,273,304,334];function pt(g,$){g=-9007199254740992>g||9007199254740992<g?NaN:Number(g),$>>>=0,g=new Date(1e3*g),(E(),G)[$>>>2>>>0]=g.getSeconds(),(E(),G)[$+4>>>2>>>0]=g.getMinutes(),(E(),G)[$+8>>>2>>>0]=g.getHours(),(E(),G)[$+12>>>2>>>0]=g.getDate(),(E(),G)[$+16>>>2>>>0]=g.getMonth(),(E(),G)[$+20>>>2>>>0]=g.getFullYear()-1900,(E(),G)[$+24>>>2>>>0]=g.getDay();var A=(Pt(g.getFullYear())?Kr:at)[g.getMonth()]+g.getDate()-1|0;(E(),G)[$+28>>>2>>>0]=A,(E(),G)[$+36>>>2>>>0]=-60*g.getTimezoneOffset(),A=new Date(g.getFullYear(),6,1).getTimezoneOffset();var z=new Date(g.getFullYear(),0,1).getTimezoneOffset();g=0|(A!=z&&g.getTimezoneOffset()==Math.min(z,A)),(E(),G)[$+32>>>2>>>0]=g}function Aa(g){g>>>=0;var $=new Date((E(),G)[g+20>>>2>>>0]+1900,(E(),G)[g+16>>>2>>>0],(E(),G)[g+12>>>2>>>0],(E(),G)[g+8>>>2>>>0],(E(),G)[g+4>>>2>>>0],(E(),G)[g>>>2>>>0],0),A=(E(),G)[g+32>>>2>>>0],z=$.getTimezoneOffset(),B=new Date($.getFullYear(),6,1).getTimezoneOffset(),U=new Date($.getFullYear(),0,1).getTimezoneOffset(),Q=Math.min(U,B);return 0>A?(E(),G)[g+32>>>2>>>0]=+(B!=U&&Q==z):0<A!=(Q==z)&&(B=Math.max(U,B),$.setTime($.getTime()+6e4*((0<A?Q:B)-z))),(E(),G)[g+24>>>2>>>0]=$.getDay(),A=(Pt($.getFullYear())?Kr:at)[$.getMonth()]+$.getDate()-1|0,(E(),G)[g+28>>>2>>>0]=A,(E(),G)[g>>>2>>>0]=$.getSeconds(),(E(),G)[g+4>>>2>>>0]=$.getMinutes(),(E(),G)[g+8>>>2>>>0]=$.getHours(),(E(),G)[g+12>>>2>>>0]=$.getDate(),(E(),G)[g+16>>>2>>>0]=$.getMonth(),(E(),G)[g+20>>>2>>>0]=$.getYear(),g=$.getTime(),BigInt(isNaN(g)?-1:g/1e3)}function zi(g,$,A,z,B,U,Q){return a?ye(16,1,g,$,A,z,B,U,Q):-52}function Ai(g,$,A,z,B,U){if(a)return ye(17,1,g,$,A,z,B,U)}var fr={},Hn=()=>performance.timeOrigin+performance.now();function Oi(g,$){if(a)return ye(18,1,g,$);if(fr[g]&&(clearTimeout(fr[g].id),delete fr[g]),!$)return 0;var A=setTimeout(()=>{delete fr[g],jr(()=>ta(g,performance.timeOrigin+performance.now()))},$);return fr[g]={id:A,jc:$},0}var Vt=(g,$,A)=>{var z=(E(),P);if($>>>=0,0<A){var B=$;A=$+A-1;for(var U=0;U<g.length;++U){var Q=g.codePointAt(U);if(127>=Q){if($>=A)break;z[$++>>>0]=Q}else if(2047>=Q){if($+1>=A)break;z[$++>>>0]=192|Q>>6,z[$++>>>0]=128|63&Q}else if(65535>=Q){if($+2>=A)break;z[$++>>>0]=224|Q>>12,z[$++>>>0]=128|Q>>6&63,z[$++>>>0]=128|63&Q}else{if($+3>=A)break;z[$++>>>0]=240|Q>>18,z[$++>>>0]=128|Q>>12&63,z[$++>>>0]=128|Q>>6&63,z[$++>>>0]=128|63&Q,U++}}z[$>>>0]=0,g=$-B}else g=0;return g};function Lt(g,$,A,z){g>>>=0,$>>>=0,A>>>=0,z>>>=0;var B=new Date().getFullYear(),U=new Date(B,0,1).getTimezoneOffset();B=new Date(B,6,1).getTimezoneOffset();var Q=Math.max(U,B);(E(),X)[g>>>2>>>0]=60*Q,(E(),G)[$>>>2>>>0]=+(U!=B),g=($=se=>{var me=Math.abs(se);return`UTC${0<=se?"-":"+"}${String(Math.floor(me/60)).padStart(2,"0")}${String(me%60).padStart(2,"0")}`})(U),$=$(B),B<U?(Vt(g,A,17),Vt($,z,17)):(Vt(g,z,17),Vt($,A,17))}var Zr=()=>Date.now();function Fn(g,$,A){return A>>>=0,0<=g&&3>=g?(g===0?g=Date.now():g=performance.timeOrigin+performance.now(),g=Math.round(1e6*g),(E(),Y)[A>>>3>>>0]=BigInt(g),0):28}var Qr=[];function jn(g,$,A){g>>>=0,$>>>=0,A>>>=0,Qr.length=0;for(var z;z=(E(),P)[$++>>>0];){var B=z!=105;A+=(B&=z!=112)&&A%8?4:0,Qr.push(z==112?(E(),X)[A>>>2>>>0]:z==106?(E(),Y)[A>>>3>>>0]:z==105?(E(),G)[A>>>2>>>0]:(E(),D)[A>>>3>>>0]),A+=B?8:4}return Gi[g](...Qr)}var Kn=()=>{};function Zn(g,$){return I(Fr(g>>>0,$>>>0))}var Qn=()=>{throw Me+=1,"unwind"};function Xn(){return 4294901760}var Yn=()=>navigator.hardwareConcurrency,Ht={},Oa=g=>{for(var $=0,A=0;A<g.length;++A){var z=g.charCodeAt(A);127>=z?$++:2047>=z?$+=2:55296<=z&&57343>=z?($+=4,++A):$+=3}return $},Xr=g=>{var $;return($=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(g))?+$[1]:($=/:(\d+):\d+(?:\)|$)/.exec(g))?2147483648|+$[1]:0},hr=g=>{for(var $ of g)(g=Xr($))&&(Ht[g]=$)};function Jn(){var g=Error().stack.toString().split(`
`);return g[0]=="Error"&&g.shift(),hr(g),Ht.Vb=Xr(g[3]),Ht.$b=g,Ht.Vb}function er(g){if(!(g=Ht[g>>>0]))return 0;var $;if($=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(g))g=$[1];else if($=/^\s+at (.*) \(.*\)$/.exec(g))g=$[1];else{if(!($=/^(.+?)@/.exec(g)))return 0;g=$[1]}Na(er.Wb??0),$=Oa(g)+1;var A=Ma($);return A&&Vt(g,A,$),er.Wb=A,er.Wb}function Yr(g){g>>>=0;var $=(E(),P).length;if(g<=$||4294901760<g)return!1;for(var A=1;4>=A;A*=2){var z=$*(1+.2/A);z=Math.min(z,g+100663296);e:{z=(Math.min(4294901760,65536*Math.ceil(Math.max(g,z)/65536))-xt.buffer.byteLength+65535)/65536|0;try{xt.grow(z),ce();var B=1;break e}catch{}B=void 0}if(B)return!0}return!1}function es(g,$,A){if(g>>>=0,$>>>=0,Ht.Vb==g)var z=Ht.$b;else(z=Error().stack.toString().split(`
`))[0]=="Error"&&z.shift(),hr(z);for(var B=3;z[B]&&Xr(z[B])!=g;)++B;for(g=0;g<A&&z[g+B];++g)(E(),G)[$+4*g>>>2>>>0]=Xr(z[g+B]);return g}var mr,Ra={},Ri=()=>{var z;if(!mr){var g,$={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((z=globalThis.navigator)==null?void 0:z.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(g in Ra)Ra[g]===void 0?delete $[g]:$[g]=Ra[g];var A=[];for(g in $)A.push(`${g}=${$[g]}`);mr=A}return mr};function Bi(g,$){if(a)return ye(19,1,g,$);g>>>=0,$>>>=0;var A,z=0,B=0;for(A of Ri()){var U=$+z;(E(),X)[g+B>>>2>>>0]=U,z+=Vt(A,U,1/0)+1,B+=4}return 0}function Ni(g,$){if(a)return ye(20,1,g,$);g>>>=0,$>>>=0;var A=Ri();for(var z of((E(),X)[g>>>2>>>0]=A.length,g=0,A))g+=Oa(z)+1;return(E(),X)[$>>>2>>>0]=g,0}function gr(g){return a?ye(21,1,g):52}function Mi(g,$,A,z){return a?ye(22,1,g,$,A,z):52}function Et(g,$,A,z){return a?ye(23,1,g,$,A,z):70}var bt=[null,[],[]];function Ba(g,$,A,z){if(a)return ye(24,1,g,$,A,z);$>>>=0,A>>>=0,z>>>=0;for(var B=0,U=0;U<A;U++){var Q=(E(),X)[$>>>2>>>0],se=(E(),X)[$+4>>>2>>>0];$+=8;for(var me=0;me<se;me++){var Ee=g,Xe=(E(),P)[Q+me>>>0],st=bt[Ee];Xe===0||Xe===10?((Ee===1?_:I)(Si(st)),st.length=0):st.push(Xe)}B+=se}return(E(),X)[z>>>2>>>0]=B,0}function Jr(g){return g>>>0}a||(function(){for(var g=t.numThreads-1;g--;)Dt();Se.push(async()=>{var $=(async function(){if(!a)return Promise.all(le.map(fa))})();Qe++,await $,--Qe==0&&De&&($=De,De=null,$())})})(),a||(xt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ce()),t.wasmBinary&&(f=t.wasmBinary),t.stackSave=()=>we(),t.stackRestore=g=>he(g),t.stackAlloc=g=>La(g),t.setValue=function(g,$,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":case"i8":(E(),T)[g>>>0]=$;break;case"i16":(E(),V)[g>>>1>>>0]=$;break;case"i32":(E(),G)[g>>>2>>>0]=$;break;case"i64":(E(),Y)[g>>>3>>>0]=BigInt($);break;case"float":(E(),re)[g>>>2>>>0]=$;break;case"double":(E(),D)[g>>>3>>>0]=$;break;case"*":(E(),X)[g>>>2>>>0]=$;break;default:de(`invalid type for setValue: ${A}`)}},t.getValue=function(g,$="i8"){switch($.endsWith("*")&&($="*"),$){case"i1":case"i8":return(E(),T)[g>>>0];case"i16":return(E(),V)[g>>>1>>>0];case"i32":return(E(),G)[g>>>2>>>0];case"i64":return(E(),Y)[g>>>3>>>0];case"float":return(E(),re)[g>>>2>>>0];case"double":return(E(),D)[g>>>3>>>0];case"*":return(E(),X)[g>>>2>>>0];default:de(`invalid type for getValue: ${$}`)}},t.UTF8ToString=Fr,t.stringToUTF8=Vt,t.lengthBytesUTF8=Oa;var tr,Na,Ma,Da,ea,Di,Ua,Pa,ta,Ui,ve,yr,Pi,he,La,we,Li,Wa,Wi,qi,qa,Wt,ts=[Ie,Oe,vi,ba,wa,He,_a,$a,va,xa,Ta,Sa,Ea,ka,Ia,Ca,zi,Ai,Oi,Bi,Ni,gr,Mi,Et,Ba],Gi={925292:(g,$,A,z,B)=>{if(t===void 0||!t.Rb)return 1;if((g=Fr(Number(g>>>0))).startsWith("./")&&(g=g.substring(2)),!(g=t.Rb.get(g)))return 2;if($=Number($>>>0),A=Number(A>>>0),z=Number(z>>>0),$+A>g.byteLength)return 3;try{let U=g.subarray($,$+A);switch(B){case 0:(E(),P).set(U,z>>>0);break;case 1:t.fc?t.fc(z,U):t.ic(z,U);break;default:return 4}return 0}catch{return 4}},926116:()=>typeof wasmOffsetConverter<"u"};function rs(){return typeof wasmOffsetConverter<"u"}function as(g,$,A,z){var B=we();try{return $e(g)($,A,z)}catch(U){if(he(B),U!==U+0)throw U;ve(1,0)}}function is(g,$,A){var z=we();try{return $e(g)($,A)}catch(B){if(he(z),B!==B+0)throw B;ve(1,0)}}function ns(g){var $=we();try{$e(g)()}catch(A){if(he($),A!==A+0)throw A;ve(1,0)}}function ss(g,$){var A=we();try{return $e(g)($)}catch(z){if(he(A),z!==z+0)throw z;ve(1,0)}}function Vi(g,$,A){var z=we();try{$e(g)($,A)}catch(B){if(he(z),B!==B+0)throw B;ve(1,0)}}function Hi(g,$){var A=we();try{$e(g)($)}catch(z){if(he(A),z!==z+0)throw z;ve(1,0)}}function Fi(g,$,A,z,B,U,Q){var se=we();try{return $e(g)($,A,z,B,U,Q)}catch(me){if(he(se),me!==me+0)throw me;ve(1,0)}}function os(g,$,A,z,B,U){var Q=we();try{$e(g)($,A,z,B,U)}catch(se){if(he(Q),se!==se+0)throw se;ve(1,0)}}function us(g,$,A,z){var B=we();try{$e(g)($,A,z)}catch(U){if(he(B),U!==U+0)throw U;ve(1,0)}}function ji(g,$,A,z,B){var U=we();try{$e(g)($,A,z,B)}catch(Q){if(he(U),Q!==Q+0)throw Q;ve(1,0)}}function Ki(g,$,A,z,B,U,Q){var se=we();try{$e(g)($,A,z,B,U,Q)}catch(me){if(he(se),me!==me+0)throw me;ve(1,0)}}function br(g,$,A,z,B,U,Q){var se=we();try{$e(g)($,A,z,B,U,Q)}catch(me){if(he(se),me!==me+0)throw me;ve(1,0)}}function ls(g,$,A,z,B,U,Q,se){var me=we();try{$e(g)($,A,z,B,U,Q,se)}catch(Ee){if(he(me),Ee!==Ee+0)throw Ee;ve(1,0)}}function Zi(g,$,A,z,B){var U=we();try{return $e(g)($,A,z,B)}catch(Q){if(he(U),Q!==Q+0)throw Q;ve(1,0)}}function ds(g,$,A,z,B,U,Q,se){var me=we();try{$e(g)($,A,z,B,U,Q,se)}catch(Ee){if(he(me),Ee!==Ee+0)throw Ee;ve(1,0)}}function ps(g,$,A,z,B,U,Q,se,me,Ee,Xe,st){var wt=we();try{$e(g)($,A,z,B,U,Q,se,me,Ee,Xe,st)}catch(ct){if(he(wt),ct!==ct+0)throw ct;ve(1,0)}}function cs(g,$,A,z,B,U){var Q=we();try{return $e(g)($,A,z,B,U)}catch(se){if(he(Q),se!==se+0)throw se;ve(1,0)}}function Ga(g,$,A){var z=we();try{return $e(g)($,A)}catch(B){if(he(z),B!==B+0)throw B;return ve(1,0),0n}}function Qi(g,$,A,z,B,U,Q,se,me){var Ee=we();try{$e(g)($,A,z,B,U,Q,se,me)}catch(Xe){if(he(Ee),Xe!==Xe+0)throw Xe;ve(1,0)}}function fs(g){var $=we();try{return $e(g)()}catch(A){if(he($),A!==A+0)throw A;ve(1,0)}}function hs(g,$,A){var z=we();try{return $e(g)($,A)}catch(B){if(he(z),B!==B+0)throw B;ve(1,0)}}function ms(g,$){var A=we();try{return $e(g)($)}catch(z){if(he(A),z!==z+0)throw z;return ve(1,0),0n}}function gs(g){var $=we();try{return $e(g)()}catch(A){if(he($),A!==A+0)throw A;return ve(1,0),0n}}function ys(g,$,A,z){var B=we();try{return $e(g)($,A,z)}catch(U){if(he(B),U!==U+0)throw U;ve(1,0)}}function bs(g,$,A,z,B){var U=we();try{return $e(g)($,A,z,B)}catch(Q){if(he(U),Q!==Q+0)throw Q;ve(1,0)}}function ws(g,$,A,z,B,U){var Q=we();try{return $e(g)($,A,z,B,U)}catch(se){if(he(Q),se!==se+0)throw se;ve(1,0)}}function Ft(g,$,A,z,B,U){var Q=we();try{return $e(g)($,A,z,B,U)}catch(se){if(he(Q),se!==se+0)throw se;ve(1,0)}}function ra(g,$,A,z,B,U,Q,se){var me=we();try{return $e(g)($,A,z,B,U,Q,se)}catch(Ee){if(he(me),Ee!==Ee+0)throw Ee;ve(1,0)}}function Xi(g,$,A,z,B){var U=we();try{return $e(g)($,A,z,B)}catch(Q){if(he(U),Q!==Q+0)throw Q;return ve(1,0),0n}}function _s(g,$,A,z){var B=we();try{return $e(g)($,A,z)}catch(U){if(he(B),U!==U+0)throw U;ve(1,0)}}function aa(g,$,A,z){var B=we();try{return $e(g)($,A,z)}catch(U){if(he(B),U!==U+0)throw U;ve(1,0)}}function $s(g,$,A,z,B,U,Q,se,me,Ee,Xe,st){var wt=we();try{return $e(g)($,A,z,B,U,Q,se,me,Ee,Xe,st)}catch(ct){if(he(wt),ct!==ct+0)throw ct;ve(1,0)}}function vs(g,$,A,z,B,U,Q,se,me,Ee,Xe){var st=we();try{$e(g)($,A,z,B,U,Q,se,me,Ee,Xe)}catch(wt){if(he(st),wt!==wt+0)throw wt;ve(1,0)}}function Va(g,$,A,z,B,U,Q,se,me,Ee,Xe,st,wt,ct,en,tn){var xe=we();try{$e(g)($,A,z,B,U,Q,se,me,Ee,Xe,st,wt,ct,en,tn)}catch(jt){if(he(xe),jt!==jt+0)throw jt;ve(1,0)}}function Ha(g,$,A){var z=we();try{return $e(g)($,A)}catch(B){if(he(z),B!==B+0)throw B;ve(1,0)}}function Yi(g,$,A){var z=we();try{return $e(g)($,A)}catch(B){if(he(z),B!==B+0)throw B;ve(1,0)}}function Ji(g,$,A,z){var B=we();try{$e(g)($,A,z)}catch(U){if(he(B),U!==U+0)throw U;ve(1,0)}}function wr(){if(0<Qe)De=wr;else if(a)b==null||b(t),J();else{for(var g=Se;0<g.length;)g.shift()(t);0<Qe?De=wr:(t.calledRun=!0,C||(J(),b==null||b(t)))}}return a||(Wt=await j(),wr()),t.PTR_SIZE=4,H?t:new Promise((g,$)=>{b=g,w=$})}var Z0,If,Fw=Be(()=>{var e,t;Z0=kf,If=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),If&&kf()}),Oo,nu,Cf,ht,Q0,bn,zf,Af,Ro,Of,Bo,X0,No,Y0,Wu=Be(()=>{Lu(),Oo=typeof location>"u"?void 0:location.origin,nu=import.meta.url>"file:"&&import.meta.url<"file;",Cf=()=>{{if(nu){let e=URL;return new URL(new e("ort.wasm.bundle.min.mjs",import.meta.url).href,Oo).href}return import.meta.url}},ht=Cf(),Q0=()=>{if(ht&&!ht.startsWith("blob:"))return ht.substring(0,ht.lastIndexOf("/")+1)},bn=(e,t)=>{try{let r=t??ht;return(r?new URL(e,r):new URL(e)).origin===Oo}catch{return!1}},zf=(e,t)=>{let r=t??ht;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Af=(e,t)=>`${t??"./"}${e}`,Ro=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Of=async e=>(await import(e)).default,Bo=(Hw(),iu(F0)).default,X0=async()=>{if(!ht)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(bn(ht))return[void 0,Bo()];let e=await Ro(ht);return[e,Bo(e)]},No=(Fw(),iu(K0)).default,Y0=async(e,t,r,i)=>{let a=No&&!(e||t);if(a)if(ht)a=bn(ht)||i&&!r;else if(i&&!r)a=!0;else throw new Error("cannot determine the script source URL.");if(a)return[void 0,No];{let s="ort-wasm-simd-threaded.mjs",n=e??zf(s,t),o=r&&n&&!bn(n,t),l=o?await Ro(n):n??Af(s,t);return[o?l:void 0,await Of(l)]}}}),Mo,wn,si,Do,Rf,Bf,Nf,qu,Ve,ca=Be(()=>{Wu(),wn=!1,si=!1,Do=!1,Rf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Bf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Nf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},qu=async e=>{if(wn)return Promise.resolve();if(si)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Do)throw new Error("previous call to 'initializeWebAssembly()' failed.");si=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Nf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Bf())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Rf();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,s=typeof a=="string"?a:void 0,n=a==null?void 0:a.mjs,o=(n==null?void 0:n.href)??n,l=a==null?void 0:a.wasm,d=(l==null?void 0:l.href)??l,f=e.wasmBinary,[c,h]=await Y0(o,s,r>1,!!f||!!d),b=!1,w=[];if(t>0&&w.push(new Promise(v=>{setTimeout(()=>{b=!0,v()},t)})),w.push(new Promise((v,k)=>{let x={numThreads:r};if(f)x.wasmBinary=f,x.locateFile=_=>_;else if(d||s)x.locateFile=_=>d??s+_;else if(o&&o.indexOf("blob:")!==0)x.locateFile=_=>new URL(_,o).href;else if(c){let _=Q0();_&&(x.locateFile=I=>_+I)}h(x).then(_=>{si=!1,wn=!0,Mo=_,v(),c&&URL.revokeObjectURL(c)},_=>{si=!1,Do=!0,k(_)})})),await Promise.race(w),b)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Ve=()=>{if(wn&&Mo)return Mo;throw new Error("WebAssembly is not initialized yet.")}}),Rt,Rn,We,Gu=Be(()=>{ca(),Rt=(e,t)=>{let r=Ve(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},Rn=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,s])=>{let n=t?t+a:a;if(typeof s=="object")Rn(s,n+".",r,i);else if(typeof s=="string"||typeof s=="number")i(n,s.toString());else if(typeof s=="boolean")i(n,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},We=e=>{let t=Ve(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetLastError(a,a+i);let s=Number(t.getValue(a,i===4?"i32":"i64")),n=t.getValue(a+i,"*"),o=n?t.UTF8ToString(n):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),J0,jw=Be(()=>{ca(),Gu(),J0=e=>{let t=Ve(),r=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;return(e==null?void 0:e.tag)!==void 0&&(s=Rt(e.tag,i)),r=t._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),r===0&&We("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&Rn(e.extra,"",new WeakSet,(n,o)=>{let l=Rt(n,i),d=Rt(o,i);t._OrtAddRunConfigEntry(r,l,d)!==0&&We(`Can't set a run config entry: ${n} - ${o}.`)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(n=>t._free(n)),s}}}),Mf,Df,Uf,oi,Pf,ey,Kw=Be(()=>{ca(),Gu(),Mf=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Df=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Uf=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},oi=(e,t,r,i)=>{let a=Rt(t,i),s=Rt(r,i);Ve()._OrtAddSessionConfigEntry(e,a,s)!==0&&We(`Can't set a session config entry: ${t} - ${r}.`)},Pf=async(e,t,r)=>{let i=t.executionProviders;for(let a of i){let s=typeof a=="string"?a:a.name,n=[];switch(s){case"webnn":if(s="WEBNN",typeof a!="string"){let c=a==null?void 0:a.deviceType;c&&oi(e,"deviceType",c,r)}break;case"webgpu":if(s="JS",typeof a!="string"){let c=a;if(c!=null&&c.preferredLayout){if(c.preferredLayout!=="NCHW"&&c.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${c.preferredLayout}`);oi(e,"preferredLayout",c.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${s}`)}let o=Rt(s,r),l=n.length,d=0,f=0;if(l>0){d=Ve()._malloc(l*Ve().PTR_SIZE),r.push(d),f=Ve()._malloc(l*Ve().PTR_SIZE),r.push(f);for(let c=0;c<l;c++)Ve().setValue(d+c*Ve().PTR_SIZE,n[c][0],"*"),Ve().setValue(f+c*Ve().PTR_SIZE,n[c][1],"*")}await Ve()._OrtAppendExecutionProvider(e,o,d,f,l)!==0&&We(`Can't append execution provider: ${s}.`)}},ey=async e=>{let t=Ve(),r=0,i=[],a=e||{};Uf(a);try{let s=Mf(a.graphOptimizationLevel??"all"),n=Df(a.executionMode??"sequential"),o=typeof a.logId=="string"?Rt(a.logId,i):0,l=a.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log severity level is not valid: ${l}`);let d=a.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let f=typeof a.optimizedModelFilePath=="string"?Rt(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!a.enableCpuMemArena,!!a.enableMemPattern,n,!!a.enableProfiling,0,o,l,d,f),r===0&&We("Can't create session options."),a.executionProviders&&await Pf(r,a,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);oi(r,"enableGraphCapture",a.enableGraphCapture.toString(),i)}if(a.freeDimensionOverrides)for(let[c,h]of Object.entries(a.freeDimensionOverrides)){if(typeof c!="string")throw new Error(`free dimension override name must be a string: ${c}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let b=Rt(c,i);t._OrtAddFreeDimensionOverride(r,b,h)!==0&&We(`Can't set a free dimension override: ${c} - ${h}.`)}return a.extra!==void 0&&Rn(a.extra,"",new WeakSet,(c,h)=>{oi(r,c,h,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&We("Can't release session options."),i.forEach(n=>t._free(n)),s}}}),sa,Tn,oa,ty,ry,Vu,Hu,ay,iy=Be(()=>{sa=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Tn=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},oa=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,s)=>a*s,1);return r>0?Math.ceil(i*r):void 0},ty=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ry=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Vu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Hu=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",ay=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Fu,ny=Be(()=>{Lu(),Fu=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let l=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw o}let n=0;for(;;){let{done:o,value:l}=await a.read();if(o)break;let d=l.byteLength;new Uint8Array(s,n,d).set(l),n+=d}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Lf,ju,Ku,Tr,Wf,Uo,Bn,Zu,Qu,Po,Xu,Yu,Ju,sy=Be(()=>{Wr(),jw(),Kw(),iy(),ca(),Gu(),ny(),Lf=(e,t)=>{Ve()._OrtInit(e,t)!==0&&We("Can't initialize onnxruntime.")},ju=async e=>{Lf(e.wasm.numThreads,ry(e.logLevel))},Ku=async(e,t)=>{var i,a;(a=(i=Ve()).asyncInit)==null||a.call(i);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let s=e.webgpu.powerPreference;if(s!==void 0&&s!=="low-power"&&s!=="high-performance")throw new Error(`Invalid powerPreference setting: "${s}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:s,forceFallbackAdapter:n}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment")},Tr=new Map,Wf=e=>{let t=Ve(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,a,a+i)!==0&&We("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(a,s)),Number(t.getValue(a+i,s))]}finally{t.stackRestore(r)}},Uo=(e,t)=>{let r=Ve(),i=r.stackSave(),a=0;try{let s=r.PTR_SIZE,n=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,n,n+s)!==0&&We("Can't get session input/output metadata.");let o=Number(r.getValue(n,"*"));a=Number(r.getValue(n+s,"*"));let l=r.HEAP32[a/4];if(l===0)return[o,0];let d=r.HEAPU32[a/4+1],f=[];for(let c=0;c<d;c++){let h=Number(r.getValue(a+8+c*s,"*"));f.push(h!==0?r.UTF8ToString(h):Number(r.getValue(a+8+(c+d)*s,"*")))}return[o,l,f]}finally{r.stackRestore(i),a!==0&&r._OrtFree(a)}},Bn=e=>{let t=Ve(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Zu=async(e,t)=>{var f,c,h;let r,i,a=Ve();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=Bn(e);let s=0,n=0,o=[],l=[],d=[];try{if([n,o]=await ey(t),(t==null?void 0:t.externalData)&&a.mountExternalData){let R=[];for(let E of t.externalData){let M=typeof E=="string"?E:E.path;R.push(Fu(typeof E=="string"?E:E.data).then(T=>{a.mountExternalData(M,T)}))}await Promise.all(R)}for(let R of(t==null?void 0:t.executionProviders)??[])if((typeof R=="string"?R:R.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,typeof R!="string"){let E=R,M=E==null?void 0:E.context,T=E==null?void 0:E.gpuDevice,P=E==null?void 0:E.deviceType,V=E==null?void 0:E.powerPreference;M?a.currentContext=M:T?a.currentContext=await a.webnnCreateMLContext(T):a.currentContext=await a.webnnCreateMLContext({deviceType:P,powerPreference:V})}else a.currentContext=await a.webnnCreateMLContext();break}s=await a._OrtCreateSession(r,i,n),(f=a.webgpuOnCreateSession)==null||f.call(a,s),s===0&&We("Can't create a session."),(c=a.jsepOnCreateSession)==null||c.call(a),a.currentContext&&(a.webnnRegisterMLContext(s,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[b,w]=Wf(s),v=!!(t!=null&&t.enableGraphCapture),k=[],x=[],_=[],I=[],C=[];for(let R=0;R<b;R++){let[E,M,T]=Uo(s,R);E===0&&We("Can't get an input name."),l.push(E);let P=a.UTF8ToString(E);k.push(P),_.push(M===0?{name:P,isTensor:!1}:{name:P,isTensor:!0,type:Tn(M),shape:T})}for(let R=0;R<w;R++){let[E,M,T]=Uo(s,R+b);E===0&&We("Can't get an output name."),d.push(E);let P=a.UTF8ToString(E);x.push(P),I.push(M===0?{name:P,isTensor:!1}:{name:P,isTensor:!0,type:Tn(M),shape:T})}return Tr.set(s,[s,l,d,null,v,!1]),[s,k,x,_,I]}catch(b){throw l.forEach(w=>a._OrtFree(w)),d.forEach(w=>a._OrtFree(w)),s!==0&&a._OrtReleaseSession(s)!==0&&We("Can't release session."),b}finally{a._free(r),n!==0&&a._OrtReleaseSessionOptions(n)!==0&&We("Can't release session options."),o.forEach(b=>a._free(b)),(h=a.unmountExternalData)==null||h.call(a)}},Qu=e=>{var l,d,f;let t=Ve(),r=Tr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,s,n,o]=r;n&&(o&&t._OrtClearBoundOutputs(n.handle)!==0&&We("Can't clear bound outputs."),t._OrtReleaseBinding(n.handle)!==0&&We("Can't release IO binding.")),(l=t.jsepOnReleaseSession)==null||l.call(t,e),(d=t.webnnOnReleaseSession)==null||d.call(t,e),(f=t.webgpuOnReleaseSession)==null||f.call(t,e),a.forEach(c=>t._OrtFree(c)),s.forEach(c=>t._OrtFree(c)),t._OrtReleaseSession(i)!==0&&We("Can't release session."),Tr.delete(e)},Po=async(e,t,r,i,a,s,n=!1)=>{if(!e){t.push(0);return}let o=Ve(),l=o.PTR_SIZE,d=e[0],f=e[1],c=e[3],h=c,b,w;if(d==="string"&&(c==="gpu-buffer"||c==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(n&&c!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(c==="gpu-buffer"){let x=e[2].gpuBuffer;w=oa(sa(d),f);{let _=o.jsepRegisterBuffer;if(!_)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');b=_(i,s,x,w)}}else if(c==="ml-tensor"){let x=e[2].mlTensor;w=oa(sa(d),f);let _=o.webnnRegisterMLTensor;if(!_)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');b=_(i,x,sa(d),f)}else{let x=e[2];if(Array.isArray(x)){w=l*x.length,b=o._malloc(w),r.push(b);for(let _=0;_<x.length;_++){if(typeof x[_]!="string")throw new TypeError(`tensor data at index ${_} is not a string`);o.setValue(b+_*l,Rt(x[_],r),"*")}}else{let _=o.webnnIsGraphInput,I=o.webnnIsGraphOutput;if(d!=="string"&&_&&I){let C=o.UTF8ToString(a);if(_(i,C)||I(i,C)){let R=sa(d);w=oa(R,f),h="ml-tensor";let E=o.webnnCreateTemporaryTensor,M=o.webnnUploadTensor;if(!E||!M)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let T=await E(i,R,f);M(T,new Uint8Array(x.buffer,x.byteOffset,x.byteLength)),b=T}else w=x.byteLength,b=o._malloc(w),r.push(b),o.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,w),b)}else w=x.byteLength,b=o._malloc(w),r.push(b),o.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,w),b)}}let v=o.stackSave(),k=o.stackAlloc(4*f.length);try{f.forEach((_,I)=>o.setValue(k+I*l,_,l===4?"i32":"i64"));let x=o._OrtCreateTensor(sa(d),b,w,k,f.length,ay(h));x===0&&We(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(x)}finally{o.stackRestore(v)}},Xu=async(e,t,r,i,a,s)=>{var G,X,re;let n=Ve(),o=n.PTR_SIZE,l=Tr.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],f=l[1],c=l[2],h=l[3],b=l[4];l[5];let w=t.length,v=i.length,k=0,x=[],_=[],I=[],C=[],R=[],E=n.stackSave(),M=n.stackAlloc(w*o),T=n.stackAlloc(w*o),P=n.stackAlloc(v*o),V=n.stackAlloc(v*o);try{[k,x]=J0(s),Dr("wasm prepareInputOutputTensor");for(let H=0;H<w;H++)await Po(r[H],_,C,e,f[t[H]],t[H],b);for(let H=0;H<v;H++)await Po(a[H],I,C,e,c[i[H]],w+i[H],b);Ur("wasm prepareInputOutputTensor");for(let H=0;H<w;H++)n.setValue(M+H*o,_[H],"*"),n.setValue(T+H*o,f[t[H]],"*");for(let H=0;H<v;H++)n.setValue(P+H*o,I[H],"*"),n.setValue(V+H*o,c[i[H]],"*");(G=n.jsepOnRunStart)==null||G.call(n,d),(X=n.webnnOnRunStart)==null||X.call(n,d);let D;D=await n._OrtRun(d,T,M,w,V,v,P,k),D!==0&&We("failed to call OrtRun().");let Y=[],ae=[];Dr("wasm ProcessOutputTensor");for(let H=0;H<v;H++){let ce=Number(n.getValue(P+H*o,"*"));if(ce===I[H]||R.includes(I[H])){Y.push(a[H]),ce!==I[H]&&n._OrtReleaseTensor(ce)!==0&&We("Can't release tensor.");continue}let J=n.stackSave(),de=n.stackAlloc(4*o),F=!1,j,ee=0;try{n._OrtGetTensorData(ce,de,de+o,de+2*o,de+3*o)!==0&&We(`Can't access output tensor data on index ${H}.`);let Z=o===4?"i32":"i64",Se=Number(n.getValue(de,Z));ee=n.getValue(de+o,"*");let Qe=n.getValue(de+o*2,"*"),De=Number(n.getValue(de+o*3,Z)),Ge=[];for(let Ie=0;Ie<De;Ie++)Ge.push(Number(n.getValue(Qe+Ie*o,Z)));n._OrtFree(Qe)!==0&&We("Can't free memory for tensor dims.");let Me=Ge.reduce((Ie,Oe)=>Ie*Oe,1);j=Tn(Se);let ye=h==null?void 0:h.outputPreferredLocations[i[H]];if(j==="string"){if(ye==="gpu-buffer"||ye==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ie=[];for(let Oe=0;Oe<Me;Oe++){let _e=n.getValue(ee+Oe*o,"*"),le=n.getValue(ee+(Oe+1)*o,"*"),Ze=Oe===Me-1?void 0:le-_e;Ie.push(n.UTF8ToString(_e,Ze))}Y.push([j,Ge,Ie,"cpu"])}else if(ye==="gpu-buffer"&&Me>0){let Ie=n.jsepGetBuffer;if(!Ie)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Oe=Ie(ee),_e=oa(Se,Me);if(_e===void 0||!Vu(j))throw new Error(`Unsupported data type: ${j}`);F=!0,Y.push([j,Ge,{gpuBuffer:Oe,download:n.jsepCreateDownloader(Oe,_e,j),dispose:()=>{n._OrtReleaseTensor(ce)!==0&&We("Can't release tensor.")}},"gpu-buffer"])}else if(ye==="ml-tensor"&&Me>0){let Ie=n.webnnEnsureTensor,Oe=n.webnnIsGraphInputOutputTypeSupported;if(!Ie||!Oe)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(oa(Se,Me)===void 0||!Hu(j))throw new Error(`Unsupported data type: ${j}`);if(!Oe(e,j,!1))throw new Error(`preferredLocation "ml-tensor" for ${j} output is not supported by current WebNN Context.`);let _e=await Ie(e,ee,Se,Ge,!1);F=!0,Y.push([j,Ge,{mlTensor:_e,download:n.webnnCreateMLTensorDownloader(ee,j),dispose:()=>{n.webnnReleaseTensorId(ee),n._OrtReleaseTensor(ce)}},"ml-tensor"])}else if(ye==="ml-tensor-cpu-output"&&Me>0){let Ie=n.webnnCreateMLTensorDownloader(ee,j)(),Oe=Y.length;F=!0,ae.push((async()=>{let _e=[Oe,await Ie];return n.webnnReleaseTensorId(ee),n._OrtReleaseTensor(ce),_e})()),Y.push([j,Ge,[],"cpu"])}else{let Ie=ty(j),Oe=new Ie(Me);new Uint8Array(Oe.buffer,Oe.byteOffset,Oe.byteLength).set(n.HEAPU8.subarray(ee,ee+Oe.byteLength)),Y.push([j,Ge,Oe,"cpu"])}}finally{n.stackRestore(J),j==="string"&&ee&&n._free(ee),F||n._OrtReleaseTensor(ce)}}h&&!b&&(n._OrtClearBoundOutputs(h.handle)!==0&&We("Can't clear bound outputs."),Tr.set(e,[d,f,c,h,b,!1]));for(let[H,ce]of await Promise.all(ae))Y[H][2]=ce;return Ur("wasm ProcessOutputTensor"),Y}finally{(re=n.webnnOnRunEnd)==null||re.call(n,d),n.stackRestore(E),_.forEach(D=>n._OrtReleaseTensor(D)),I.forEach(D=>n._OrtReleaseTensor(D)),C.forEach(D=>n._free(D)),k!==0&&n._OrtReleaseRunOptions(k),x.forEach(D=>n._free(D))}},Yu=e=>{let t=Ve(),r=Tr.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&We("Can't get an profile file name."),t._OrtFree(a)},Ju=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),or,ut,na,ui,li,_n,Lo,$n,Sr,Er,qf,oy,uy,ly,dy,py,cy,fy,hy=Be(()=>{Wr(),sy(),ca(),Wu(),or=()=>!!Fe.wasm.proxy&&typeof document<"u",na=!1,ui=!1,li=!1,$n=new Map,Sr=(e,t)=>{let r=$n.get(e);r?r.push(t):$n.set(e,[t])},Er=()=>{if(na||!ui||li||!ut)throw new Error("worker not ready")},qf=e=>{switch(e.data.type){case"init-wasm":na=!1,e.data.err?(li=!0,Lo[1](e.data.err)):(ui=!0,Lo[0]()),_n&&(URL.revokeObjectURL(_n),_n=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=$n.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},oy=async()=>{if(!ui){if(na)throw new Error("multiple calls to 'initWasm()' detected.");if(li)throw new Error("previous call to 'initWasm()' failed.");if(na=!0,or())return new Promise((e,t)=>{ut==null||ut.terminate(),X0().then(([r,i])=>{try{ut=i,ut.onerror=s=>t(s),ut.onmessage=qf,Lo=[e,t];let a={type:"init-wasm",in:Fe};!a.in.wasm.wasmPaths&&(r||nu)&&(a.in.wasm.wasmPaths={wasm:new URL("/agentic-graph/assets/4e4e53e3b6f4d241a502a5421b94c15bd4b92291/ort-wasm-simd-threaded-DG5OvNve.wasm",import.meta.url).href}),ut.postMessage(a),_n=r}catch(a){t(a)}},t)});try{await qu(Fe.wasm),await ju(Fe),ui=!0}catch(e){throw li=!0,e}finally{na=!1}}},uy=async e=>{if(or())return Er(),new Promise((t,r)=>{Sr("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:Fe}};ut.postMessage(i)});await Ku(Fe,e)},ly=async e=>or()?(Er(),new Promise((t,r)=>{Sr("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};ut.postMessage(i,[e.buffer])})):Bn(e),dy=async(e,t)=>{if(or()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Er(),new Promise((r,i)=>{Sr("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),ut.postMessage(a,s)})}else return Zu(e,t)},py=async e=>{if(or())return Er(),new Promise((t,r)=>{Sr("release",[t,r]);let i={type:"release",in:e};ut.postMessage(i)});Qu(e)},cy=async(e,t,r,i,a,s)=>{if(or()){if(r.some(n=>n[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(n=>n))throw new Error("pre-allocated output tensor is not supported for proxy.");return Er(),new Promise((n,o)=>{Sr("run",[n,o]);let l=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:i,options:s}};ut.postMessage(d,Ju(l))})}else return Xu(e,t,r,i,a,s)},fy=async e=>{if(or())return Er(),new Promise((t,r)=>{Sr("end-profiling",[t,r]);let i={type:"end-profiling",in:e};ut.postMessage(i)});Yu(e)}}),Wo,Gf,my,Zw=Be(()=>{Wr(),hy(),iy(),Lu(),ny(),Wo=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Gf=e=>{switch(e[3]){case"cpu":return new Nt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Vu(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return Nt.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!Hu(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return Nt.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},my=class{async fetchModelAndCopyToWasmMemory(e){return ly(await Fu(e))}async loadModel(e,t){Nr();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await dy(r,t),Mr()}async dispose(){return py(this.sessionId)}async run(e,t,r){Nr();let i=[],a=[];Object.entries(e).forEach(c=>{let h=c[0],b=c[1],w=this.inputNames.indexOf(h);if(w===-1)throw new Error(`invalid input '${h}'`);i.push(b),a.push(w)});let s=[],n=[];Object.entries(t).forEach(c=>{let h=c[0],b=c[1],w=this.outputNames.indexOf(h);if(w===-1)throw new Error(`invalid output '${h}'`);s.push(b),n.push(w)});let o=i.map((c,h)=>Wo(c,()=>`input "${this.inputNames[a[h]]}"`)),l=s.map((c,h)=>c?Wo(c,()=>`output "${this.outputNames[n[h]]}"`):null),d=await cy(this.sessionId,a,o,n,l,r),f={};for(let c=0;c<d.length;c++)f[this.outputNames[n[c]]]=s[c]??Gf(d[c]);return Mr(),f}startProfiling(){}endProfiling(){fy(this.sessionId)}}}),gy={};Mn(gy,{OnnxruntimeWebAssemblyBackend:()=>ou,initializeFlags:()=>su,wasmBackend:()=>yy});var su,ou,yy,Qw=Be(()=>{Wr(),hy(),Zw(),su=()=>{(typeof Fe.wasm.initTimeout!="number"||Fe.wasm.initTimeout<0)&&(Fe.wasm.initTimeout=0);let e=Fe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Fe.wasm.simd=!1),typeof Fe.wasm.proxy!="boolean"&&(Fe.wasm.proxy=!1),typeof Fe.wasm.trace!="boolean"&&(Fe.wasm.trace=!1),typeof Fe.wasm.numThreads!="number"||!Number.isInteger(Fe.wasm.numThreads)||Fe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Fe.wasm.numThreads=1;else{let t=typeof navigator>"u"?zw("node:os").cpus().length:navigator.hardwareConcurrency;Fe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},ou=class{async init(e){su(),await oy(),await uy(e)}async createInferenceSessionHandler(e,t){let r=new my;return await r.loadModel(e,t),r}},yy=new ou});Wr();Wr();Wr();var Xw="1.26.0-dev.20260416-b7804b056c",Yw=H0;{let e=(Qw(),iu(gy)).wasmBackend;wi("cpu",e,10),wi("wasm",e,10)}Object.defineProperty(Fe.versions,"web",{value:Xw,enumerable:!0});const t_=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return Pu},get TRACE(){return On},get TRACE_EVENT_BEGIN(){return Dr},get TRACE_EVENT_END(){return Ur},get TRACE_FUNC_BEGIN(){return Nr},get TRACE_FUNC_END(){return Mr},get Tensor(){return Nt},default:Yw,get env(){return Fe},get registerBackend(){return wi}},Symbol.toStringTag,{value:"Module"}));export{e_ as _,t_ as o};
