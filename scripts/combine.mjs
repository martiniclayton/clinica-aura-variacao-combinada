import { execSync } from 'node:child_process';
import fs from 'node:fs';
const run=(c)=>execSync(c,{stdio:'pipe',encoding:'utf8'});
try{run('git clone --quiet https://github.com/martiniclayton/clinica-aura-variacao-estrutural.git /tmp/refs');}catch{}
run('git -C /tmp/refs fetch --quiet origin');
const branches={JC:'feat/estrutura-referencia-jc',AV:'feat/ref-clinica-avivah',FU:'feat/ref-renato-fusaro'};
const files=['src/routes/index.tsx','src/components/aura/site-nav.tsx','src/components/aura/content.ts','src/components/aura/reference-structure.tsx','src/components/aura/avivah-structure.tsx','src/components/aura/renato-structure.tsx','src/styles.css','package.json','vite.config.ts'];
function show(label,path,text){
 const lines=text.split('\n');
 console.log('\n=== '+label+' '+path+' lines='+lines.length);
 lines.forEach((l,i)=>{
  const t=l.trim();
  if(/^import /.test(t)||/^(export )?(async )?function [A-Z]/.test(t)||/^export (const|function|default)/.test(t)||/^const [A-Z_a-z]+ ?[:=]/.test(t)&&t.length<120) console.log((i+1)+': '+t.slice(0,180));
  const id=l.match(/<(section|header|footer|main|div)[^>]*\bid="([^"]+)"/); if(id) console.log((i+1)+': ID '+id[2]+' :: '+t.slice(0,160));
  const h=l.match(/<(h1|h2|h3)[^>]*>([^<{]{3,90})</); if(h) console.log((i+1)+': '+h[1].toUpperCase()+' '+h[2].trim());
 });
}
for(const [label,br] of Object.entries(branches)){
 for(const f of files){
  try{const txt=run(`git -C /tmp/refs show origin/${br}:${f}`); show(label,f,txt);}catch{}
 }
 try{console.log(label+' ASSETS: '+run(`git -C /tmp/refs ls-tree -r --name-only origin/${br} src/assets public`).split('\n').join(', '));}catch{}
}
for(const f of ['src/routes/index.tsx','src/components/aura/content.ts','src/components/aura/site-nav.tsx','package.json','vite.config.ts','src/styles.css']){
 try{show('BASE',f,fs.readFileSync(f,'utf8'));}catch(e){console.log('BASE missing '+f)}
}
console.log('BASE ASSETS: '+run('find src/assets public -type f').split('\n').join(', '));
