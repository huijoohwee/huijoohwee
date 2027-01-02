const r=(h,g,i)=>{const t=h.replace(/\r\n?/g,`
`).split(`
`),l=g.split(`
`);let e=0,n=0;for(;e<t.length&&e<l.length&&t[e]===l[e];)e+=1;for(;n<t.length-e&&n<l.length-e&&t[t.length-1-n]===l[l.length-1-n];)n+=1;e===t.length&&e===l.length||(e===t.length-n&&(e>0?e-=1:n-=1),i({startLine:e+1,endLine:t.length-n,replacementLines:l.slice(e,l.length-n)}))};export{r};
