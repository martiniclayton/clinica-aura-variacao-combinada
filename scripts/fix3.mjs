import { execSync } from 'node:child_process';
import fs from 'node:fs';
const run=(c)=>execSync(c,{encoding:'utf8',maxBuffer:64*1024*1024});
let base=fs.readFileSync('src/components/aura/content.ts','utf8');
const branches=['feat/estrutura-referencia-jc','feat/ref-clinica-avivah','feat/ref-renato-fusaro'];
for(const br of branches){
 let src=''; try{src=run(`git -C /tmp/refs show origin/${br}:src/components/aura/content.ts`);}catch{continue;}
 // imports que faltam
 for(const line of src.split('\n')){
  if(line.startsWith('import ')&&!base.includes(line.trim())){base=line+'\n'+base;console.log('import',br,line);}
 }
 // blocos export const NAME = ...; (ate o proximo export no inicio da linha)
 const parts=src.split(/(?=^export (?:const|type|interface) )/m);
 for(const part of parts){
  const m=part.match(/^export (?:const|type|interface) ([A-Za-z0-9_]+)/);
  if(!m) continue;
  if(new RegExp('export (?:const|type|interface) '+m[1]+'\\b').test(base)) continue;
  base+='\n'+part.trim()+'\n';
  console.log('added',br,m[1]);
 }
}
fs.writeFileSync('src/components/aura/content.ts',base);
console.log('DONE fix3');
