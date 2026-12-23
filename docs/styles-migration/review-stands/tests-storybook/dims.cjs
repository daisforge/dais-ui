const fs=require('fs');const path=require('path');const dir=process.argv[2];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.png')&&!/tablecanvas|organisms-table-|charts-|atoms-notification|organisms-box/.test(f))){const b=fs.readFileSync(path.join(dir,f));console.log(b.readUInt32BE(16)+'x'+b.readUInt32BE(20),b.length,f);}
