import { execSync } from 'node:child_process';
import fs from 'node:fs';
execSync('git checkout HEAD -- src/components/aura/content.ts');
let c=fs.readFileSync('src/components/aura/content.ts','utf8');
const start=c.indexOf('export const HEADER_LINKS');
console.log('decl:',c.slice(start,start+300));
const open=c.indexOf('[',start);
let depth=0,end=-1;
for(let i=open;i<c.length;i++){if(c[i]==='[')depth++;if(c[i]===']'){depth--;if(depth===0){end=i;break;}}}
const links=`[
  { label: "Início", href: "#inicio", inline: true },
  { label: "Especialidades", href: "#tratamentos", inline: true },
  { label: "Resultados", href: "#resultados", inline: true },
  { label: "Como funciona", href: "#como-funciona", inline: true },
  { label: "Sobre", href: "#estrutura", inline: true },
  { label: "Tecnologia", href: "#tecnologia", inline: true },
  { label: "Equipe", href: "#equipe", inline: true },
  { label: "Depoimentos", href: "#depoimentos", inline: false },
  { label: "FAQ", href: "#faq", inline: false },
  { label: "Localização", href: "#localizacao", inline: false },
]`;
c=c.slice(0,open)+links+c.slice(end+1);
fs.writeFileSync('src/components/aura/content.ts',c);
// ancora como-funciona na secao CareMethod JC
let jc=fs.readFileSync('src/components/aura/jc-sections.tsx','utf8');
jc=jc.replace('id="protocolos-cuidados"','id="como-funciona"');
fs.writeFileSync('src/components/aura/jc-sections.tsx',jc);
console.log('DONE fix2');
