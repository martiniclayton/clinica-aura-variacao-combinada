import fs from 'node:fs';
fs.writeFileSync('netlify.toml',`[build]
  command = "NITRO_PRESET=netlify npm run build"
  publish = ".output/public"
`);
fs.mkdirSync('docs/screenshots',{recursive:true});
fs.writeFileSync('scripts/shots.mjs',`
import { chromium } from 'playwright';
const browser=await chromium.launch();
for(const [name,w,h] of [['desktop',1440,900],['mobile',390,844]]){
 const page=await browser.newPage({viewport:{width:w,height:h}});
 await page.goto('http://localhost:5173/',{waitUntil:'networkidle',timeout:60000});
 await page.waitForTimeout(2500);
 await page.screenshot({path:'docs/screenshots/'+name+'.png',fullPage:true});
 await page.screenshot({path:'docs/screenshots/'+name+'-hero.png'});
 console.log(name,'ok');
}
await browser.close();
`);
console.log('DONE final');
