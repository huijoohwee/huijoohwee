import{a as m,b as g}from"./ocrSource-BcwvR-qz.js";const y=new Set(["paragraph","heading","list","table","formula","figure","unknown"]),u=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:null,a=t=>typeof t=="number"&&Number.isFinite(t)?t:null,f=t=>{const n=a(t);return n===null?void 0:Math.max(0,Math.min(100,n))},w=t=>Array.from(t,n=>{const e=n.charCodeAt(0);return e===9||e===10||e>=32&&e!==127?n:""}).join(""),l=t=>w(String(t??"").replace(/\r\n?/g,`
`)).split(`
`).map(n=>n.replace(/[ \t]+/g," ").trimEnd()).filter(n=>n.trim().length===0||n.length>3||/[\p{L}\p{N}]/u.test(n)).join(`
`).replace(/\n{3,}/g,`

`).trim().slice(0,m),x=t=>{const n=u(t);if(!n)return;const e=a(n.left)??a(n.x0),r=a(n.top)??a(n.y0),o=a(n.width)??(()=>{const i=a(n.x0),s=a(n.x1);return i!==null&&s!==null?s-i:null})(),c=a(n.height)??(()=>{const i=a(n.y0),s=a(n.y1);return i!==null&&s!==null?s-i:null})();if(!(e===null||r===null||o===null||c===null||o<=0||c<=0||e<0||r<0))return{left:e,top:r,width:o,height:c}},h=t=>{const n=u(t);if(!n)return null;const e=l(n.text);return e?{text:e,confidence:f(n.confidence),bbox:x(n.bbox)}:null},A=t=>{const n=String(t||"").toLowerCase();return y.has(n)?n:"unknown"},M=t=>{const n=u(t);if(!n)return null;const e=Array.isArray(n.lines)?n.lines.map(h).filter(o=>!!o).slice(0,g):[],r=l(n.text)||e.map(o=>o.text).join(`
`);return r?{kind:A(n.kind||n.block_type||n.blocktype),text:r,confidence:f(n.confidence),bbox:x(n.bbox),lines:e.length?e:void 0}:null},k=(t,n=2e3)=>Array.isArray(t)?t.map(M).filter(e=>!!e).slice(0,n):[],b=t=>l(t),N=(t,n)=>{const e=new Set;for(const o of n)for(const c of o.lines||[]){const i=c.text.trim(),s=(i.match(/[\p{L}\p{N}]/gu)||[]).length;(c.confidence??100)<25&&s<=2&&e.add(i)}const r=String(t??"").split(/\r\n?|\n/);return l(r.filter(o=>!e.has(o.trim())).join(`
`))},B=t=>{const n=t.filter(r=>Number.isFinite(r)&&r>0).sort((r,o)=>r-o);if(!n.length)return 0;const e=Math.floor(n.length/2);return n.length%2?n[e]:(n[e-1]+n[e])/2},j=t=>t.bbox?t.bbox.top+t.bbox.height:0,d=t=>t.bbox?t.bbox.left+t.bbox.width/2:0,C=(t,n)=>!t.bbox||!n||t.text.length>140||t.bbox.height<n*1.45?"":t.bbox.height>=n*1.9?"# ":"## ",z=(t,n)=>{const e=[];let r=[],o=null;const c=()=>{r.length&&e.push(r.join(" ").replace(/\s+/g," ").trim()),r=[]};for(const i of t){const s=i.text.replace(/\s*\n\s*/g," ").trim();if(!s)continue;const p=C(i,n);if(p){c(),e.push(`${p}${s}`),o=i;continue}(o&&i.bbox&&o.bbox?i.bbox.top-j(o)>Math.max(8,n*.75)||Math.abs(d(i)-d(o))>Math.max(80,n*8):!!(o&&!o.bbox&&!i.bbox&&o.text.endsWith(`
`)))&&c(),r.push(s),o=i}return c(),e.join(`

`)},O=t=>{const n=B(t.flatMap(r=>{var o;return((o=r.lines)==null?void 0:o.map(c=>{var i;return((i=c.bbox)==null?void 0:i.height)||0}))||[]})),e=t.map(r=>{var i;if(r.kind==="table"&&r.text)return r.text;if(r.kind==="formula"&&r.text)return`$$
${r.text}
$$`;const o=(i=r.lines)!=null&&i.length?r.lines:r.text.split(`
`).map(s=>({text:s})),c=z(o,n);return r.kind==="list"?c.split(`
`).map(s=>/^(?:[-*+]\s|\d+[.)]\s)/.test(s)?s:`- ${s}`).join(`
`):c}).filter(Boolean);return l(e.join(`

`))},S=t=>{const n=u(t);if(!n)return[];if(Array.isArray(n.lines))return n.lines.map(h).filter(r=>!!r);const e=l(n.text);return e?[{text:e,confidence:f(n.confidence),bbox:x(n.bbox)}]:[]},T=t=>{const n=u(t);if(!n)return null;const e=Array.isArray(n.paragraphs)?n.paragraphs.flatMap(S):[],r=l(n.text)||e.map(o=>o.text).join(`
`);return!r&&!e.length?null:{kind:"paragraph",text:r,confidence:f(n.confidence),bbox:x(n.bbox),lines:e.length?e:void 0}},_=t=>{const n=u(t);return!n||!Array.isArray(n.blocks)?[]:n.blocks.map(T).filter(e=>!!e).slice(0,2e3)},P=t=>{const n=k(t.blocks),e=b(t.text)||n.map(o=>o.text).join(`

`),r=b(t.markdown)||O(n)||e;return{engine:t.engine,text:e,markdown:r,blocks:n,durationMs:Math.max(0,Math.round(t.durationMs))}};export{b as a,k as b,P as c,N as f,_ as n};
