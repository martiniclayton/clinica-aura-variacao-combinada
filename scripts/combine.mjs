/* Montagem da variacao combinada: base Aura + secoes JC/Avivah/Fusaro (somente leitura). */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const run=(c,opts={})=>execSync(c,{encoding:'utf8',maxBuffer:64*1024*1024,...opts});
try{run('git clone --quiet https://github.com/martiniclayton/clinica-aura-variacao-estrutural.git /tmp/refs');}catch{}
run('git -C /tmp/refs fetch --quiet origin');
const B={JC:'feat/estrutura-referencia-jc',AV:'feat/ref-clinica-avivah',FU:'feat/ref-renato-fusaro'};
const show=(br,f)=>run(`git -C /tmp/refs show origin/${br}:${f}`);
const write=(f,t)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,t);console.log('write',f,t.length);};
function generic(t){
 return t
  .replace(/wa\.me\/\d+/g,'wa.me/5511999999999')
  .replace(/api\.whatsapp\.com\/send\?phone=\d+/g,'wa.me/5511999999999')
  .replace(/Cl[ií]nica Avivah/g,'Clínica Aura')
  .replace(/Avivah/g,'Aura')
  .replace(/Renato Fusaro/g,'Clínica Aura')
  .replace(/Dr\.? Renato/g,'equipe Aura')
  .replace(/Fusaro/g,'Aura')
  .replace(/Cl[ií]nica JC/g,'Clínica Aura')
  .replace(/JC Est[eé]tica/g,'Clínica Aura');
}
// Assets das variantes que ainda nao existem na base
for(const br of Object.values(B)){
 let list=[]; try{list=run(`git -C /tmp/refs ls-tree -r --name-only origin/${br} src/assets public`).trim().split('\n');}catch{}
 for(const f of list){ if(!f||fs.existsSync(f)) continue;
  try{const buf=execSync(`git -C /tmp/refs show origin/${br}:${f}`,{maxBuffer:64*1024*1024});
  fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,buf);console.log('asset',f,buf.length);}catch(e){console.log('asset fail',f)}
 }
}
// 1 Header JC + icone whatsapp
write('src/components/aura/site-nav.tsx',generic(show(B.JC,'src/components/aura/site-nav.tsx')));
try{write('src/components/aura/whatsapp-icon.tsx',generic(show(B.JC,'src/components/aura/whatsapp-icon.tsx')));}catch{}
// 2/4/7/9/10 secoes JC (arquivo inteiro, renderizamos so as pedidas)
write('src/components/aura/jc-sections.tsx','/* eslint-disable */\n'+generic(show(B.JC,'src/components/aura/reference-structure.tsx')));
// 5 Especialidades Avivah: extrai a secao tratamentos do monolito
{
 const src=generic(show(B.AV,'src/components/aura/avivah-structure.tsx'));
 const fnIdx=src.search(/(export )?function AvivahStructure/);
 const prelude=src.slice(0,fnIdx);
 const idIdx=src.indexOf('id="tratamentos"');
 const secStart=src.lastIndexOf('<section',idIdx);
 const secEnd=src.indexOf('<section',idIdx+10);
 const slice=src.slice(secStart,secEnd);
 console.log('AVIVAH slice',secStart,secEnd,slice.slice(0,300));
 const comp='/* eslint-disable */\n'+prelude+'\nexport function AvivahSpecialties(){\n const booking=(()=>{try{return useBooking();}catch{return {openBooking:()=>{}};}})();\n const openBooking=booking.openBooking;\n return (\n'+slice+'\n );\n}\n';
 write('src/components/aura/avivah-sections.tsx',comp);
}
// 8 Sobre: estrutura Fusaro (exporta Structure), textos Aura via generic + config base
{
 let src=generic(show(B.FU,'src/components/aura/renato-structure.tsx'));
 src=src.replace(/function Structure\(/,'export function Structure(');
 const i=src.indexOf('export function Structure');
 console.log('FUSARO Structure slice:\n',src.slice(i,i+2500));
 write('src/components/aura/fusaro-sections.tsx','/* eslint-disable */\n'+src);
}
// Diagnosticos de composicao/config/build
for(const [k,br] of Object.entries(B)){
 try{const idx=show(br,'src/routes/index.tsx');console.log(k+' INDEX JSX:',[...idx.matchAll(/<([A-Z][A-Za-z]+) \/>/g)].map(m=>m[1]).join(' > '));}catch{}
}
try{console.log('CONFIG base:\n',fs.readFileSync('src/config/clinica.ts','utf8'));}catch(e){console.log('no config',e.message)}
try{const p=JSON.parse(fs.readFileSync('package.json','utf8'));console.log('SCRIPTS',p.scripts);}catch{}
try{console.log('VITE:\n',fs.readFileSync('vite.config.ts','utf8'));}catch{}
// Dados genericos na config
try{
 let c=fs.readFileSync('src/config/clinica.ts','utf8');
 c=generic(c)
  .replace(/(whatsapp[^:]*:\s*)["'`][^"'`]*["'`]/gi,'$1"https://wa.me/5511999999999"')
  .replace(/(phone|telefone|celular)([^:]*:\s*)["'`][^"'`]*["'`]/gi,'$1$2"(11) 99999-9999"')
  .replace(/(email[^:]*:\s*)["'`][^"'`]*["'`]/gi,'$1"contato@clinicaaura.example"');
 write('src/config/clinica.ts',c);
}catch{}
// Links do header para as ancoras finais
try{
 let c=fs.readFileSync('src/components/aura/content.ts','utf8');
 const links=`export const HEADER_LINKS = [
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
];`;
 if(/export const HEADER_LINKS = \[[\s\S]*?\n\];/.test(c)) c=c.replace(/export const HEADER_LINKS = \[[\s\S]*?\n\];/,links);
 else c+='\n'+links+'\n';
 write('src/components/aura/content.ts',c);
}catch(e){console.log('content fail',e.message)}
// Composicao final na rota base (mantem componentes internos da base)
{
 let idx=fs.readFileSync('src/routes/index.tsx','utf8');
 const imports=`import { Hero as JcHero, TrustBar, Evaluation, Technology, Team } from "@/components/aura/jc-sections";
import { AvivahSpecialties } from "@/components/aura/avivah-sections";
import { Structure as FusaroStructure } from "@/components/aura/fusaro-sections";
`;
 if(!idx.includes('jc-sections')) idx=idx.replace(/(import[^;]+;\n)/,'$1'+imports);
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
        `;
 const start=idx.indexOf('<Hero />');
 const end=idx.indexOf('</main>');
 console.log('INDEX replace range',start,end,idx.slice(start,start+200));
 if(start>0&&end>start) idx=idx.slice(0,start)+order+idx.slice(end);
 write('src/routes/index.tsx',idx);
}
// Netlify + ajustes globais minimos
write('netlify.toml','[build]\n  command = "npm run build"\n  publish = "dist"\n\n[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200\n');
try{
 let s=fs.readFileSync('src/styles.css','utf8');
 if(!s.includes('combinada-overflow')) s+='\n/* combinada-overflow */\nhtml,body{overflow-x:clip;} section[id]{scroll-margin-top:7rem;}\n';
 write('src/styles.css',s);
}catch{}
console.log('DONE combine');
