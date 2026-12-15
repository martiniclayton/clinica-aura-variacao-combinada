import { execSync } from 'node:child_process';
import fs from 'node:fs';
const run=(c)=>execSync(c,{encoding:'utf8'});
run('git checkout HEAD -- src/routes/index.tsx src/config/clinica.ts');
// config generica correta
let c=fs.readFileSync('src/config/clinica.ts','utf8');
c=c.replace(/whatsappNumber:\s*"[^"]*"/,'whatsappNumber: "5511999999999"')
 .replace(/whatsappDisplay:\s*"[^"]*"/,'whatsappDisplay: "(11) 99999-9999"')
 .replace(/email:\s*"[^"]*"/,'email: "contato@clinicaaura.com.br"');
fs.writeFileSync('src/config/clinica.ts',c);
// composicao final completa ate o rodape
let idx=fs.readFileSync('src/routes/index.tsx','utf8');
const imports=`import { Hero as JcHero, TrustBar, Evaluation, Technology, Team } from "@/components/aura/jc-sections";
import { AvivahSpecialties } from "@/components/aura/avivah-sections";
import { Structure as FusaroStructure } from "@/components/aura/fusaro-sections";
`;
idx=idx.replace(/(import[^;]+;\n)/,'$1'+imports);
const order=`<JcHero />
          <ProceduresStrip />
          <TrustBar />
          <AvivahSpecialties />
          <Results />
          <Evaluation />
          <FusaroStructure />
          <Technology />
          <Team />
          <Testimonials />
          <Faq />
          <FinalCta />
          <Location />
        </main>
        `;
const start=idx.indexOf('<Hero />');
const end=idx.indexOf('<Footer');
console.log('range',start,end);
idx=idx.slice(0,start)+order+idx.slice(end);
fs.writeFileSync('src/routes/index.tsx',idx);
// diagnosticos JC: funcao -> id/h2
const jc=fs.readFileSync('src/components/aura/jc-sections.tsx','utf8');
for(const m of jc.matchAll(/(?:export )?function ([A-Z][A-Za-z]+)\(\) \{([\s\S]*?)(?=\n(?:export )?function [A-Z]|$)/g)){
 const body=m[2]; const id=(body.match(/id="([^"]+)"/)||[])[1]||'';
 const h=(body.match(/<h[12][^>]*>([\s\S]{0,120}?)<\//)||[])[1]?.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()||'';
 console.log('JC',m[1],id,'|',h.slice(0,100));
}
const team=jc.slice(jc.indexOf('function Team')); console.log('TEAM slice:\n',team.slice(0,2000));
const fu=fs.readFileSync('src/components/aura/fusaro-sections.tsx','utf8');
const st=fu.indexOf('export function Structure'); console.log('STRUCTURE:\n',fu.slice(st,st+2200));
console.log('DONE fix');
