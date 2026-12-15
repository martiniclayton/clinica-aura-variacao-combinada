import { execSync } from 'node:child_process';
import fs from 'node:fs';
const run=(c)=>execSync(c,{encoding:'utf8',maxBuffer:64*1024*1024});
let base=fs.readFileSync('src/config/clinica.ts','utf8');
console.log('BASE config head:\n',base.slice(0,1800));
const branches=['feat/estrutura-referencia-jc','feat/ref-clinica-avivah','feat/ref-renato-fusaro'];
for(const br of branches){
 let src=''; try{src=run(`git -C /tmp/refs show origin/${br}:src/config/clinica.ts`);}catch{continue;}
 console.log(br,'config head:\n',src.slice(0,1800));
 for(const line of src.split('\n')) if(line.startsWith('import ')&&!base.includes(line.trim())) base=line+'\n'+base;
 const parts=src.split(/(?=^export (?:const|type|interface|function) )/m);
 for(const part of parts){
  const m=part.match(/^export (?:const|type|interface|function) ([A-Za-z0-9_]+)/);
  if(!m||m[1]==='CLINICA') continue;
  if(new RegExp('export (?:const|type|interface|function) '+m[1]+'\\b').test(base)) continue;
  base+='\n'+part.trim()+'\n'; console.log('added export',br,m[1]);
 }
 // campos de primeiro nivel do CLINICA da variante que faltam na base
 const clin=src.slice(src.indexOf('CLINICA'));
 for(const m of clin.matchAll(/^  ([A-Za-z0-9_]+):\s*([^,\n]+(?:\n[^\n]*?)?),$/gm)){
  if(new RegExp('^  '+m[1]+':','m').test(base)) continue;
  if(m[2].includes('{')||m[2].includes('[')) continue;
  base=base.replace(/(export const CLINICA[^=]*= \{)/,'$1\n  '+m[1]+': '+m[2]+',');
  console.log('added field',br,m[1],m[2]);
 }
}
fs.writeFileSync('src/config/clinica.ts',base);
const jc=fs.readFileSync('src/components/aura/jc-sections.tsx','utf8');
console.log('WhatsAppLink:\n',jc.slice(jc.indexOf('function WhatsAppLink'),jc.indexOf('function WhatsAppLink')+900));
console.log('DONE fix5');
