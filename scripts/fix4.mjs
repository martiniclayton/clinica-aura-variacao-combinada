import { execSync } from 'node:child_process';
import fs from 'node:fs';
const run=(c)=>execSync(c,{encoding:'utf8',maxBuffer:64*1024*1024});
const branches=['feat/estrutura-referencia-jc','feat/ref-clinica-avivah','feat/ref-renato-fusaro'];
const exportsOf=(t)=>[...t.matchAll(/^export (?:const|function|type|interface|class) ([A-Za-z0-9_]+)/gm)].map(m=>m[1]);
for(const br of branches){
 let files=[]; try{files=run(`git -C /tmp/refs ls-tree -r --name-only origin/${br} src/components/aura`).trim().split('\n');}catch{}
 for(const f of files){
  if(!/\.(tsx|ts)$/.test(f)) continue;
  let src=''; try{src=run(`git -C /tmp/refs show origin/${br}:${f}`);}catch{continue;}
  const local=fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';
  const missing=exportsOf(src).filter(n=>!exportsOf(local).includes(n));
  if(missing.length) console.log(br,f,'missing exports:',missing.join(','));
 }
}
// booking da variante Fusaro (base + BookingForm) substitui a da base
const booking=run('git -C /tmp/refs show origin/feat/ref-renato-fusaro:src/components/aura/booking.tsx');
fs.writeFileSync('src/components/aura/booking.tsx',booking.replace(/wa\.me\/\d+/g,'wa.me/5511999999999'));
console.log('booking exports',exportsOf(booking).join(','));
console.log('DONE fix4');
