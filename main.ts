//runs->nX
const {globSync:G,readFileSync:R,writeFileSync:W}=require('fs')
let p=''+G('/input/*')
let enc=(''+R(p)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:'')
W(p.replace(/in/g,'out'),enc)
