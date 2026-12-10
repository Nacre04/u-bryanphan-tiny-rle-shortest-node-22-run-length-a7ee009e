a=require('fs'),f=a.readdirSync('/input')+'',s=(a.readFileSync('/input/'+f)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:'')
a.mkdirSync('/output',{recursive:true})
a.writeFileSync('/output/'+f.slice(0,-2)+'out',s)
