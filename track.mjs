import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
const url='https://geizhals.eu/wishlists/5276405';
const browser=await chromium.launch({headless:false});
let products;
try {
 const page=await browser.newPage({locale:'de-AT'});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>[...document.querySelectorAll('a[href]')].some(a=>/-a\d+\.html/.test(a.href)),{},{timeout:45000});
 await page.waitForTimeout(3000);
 products=await page.evaluate(()=>{
  const result=new Map();
  for(const a of document.querySelectorAll('a[href]')){
   const id=a.href.match(/-a(\d+)\.html/); const name=a.textContent.trim();
   if (!id || name.length < 8) continue;
   if (name.includes('€')) continue;
   if (name.startsWith('Bewertung')) continue;
   if (a.hash) continue;
   let el=a.parentElement;
   for(let i=0;el&&i<7;i++,el=el.parentElement){
    const ids=new Set([...el.querySelectorAll('a[href]')].map(x=>x.href.match(/-a(\d+)\.html/)?.[1]).filter(Boolean));
    if(ids.size>1)break;
    const prices=[...el.innerText.matchAll(/(?:€\s*([\d.]+,\d{2})|([\d.]+,\d{2})\s*€)/g)].map(m=>Number((m[1]||m[2]).replaceAll('.','').replace(',','.')));
    const unique=[...new Set(prices)];
    if (unique.length === 1 && unique[0] > 0) {
       if (!result.has(id[1])) {
           result.set(id[1], {
               id: id[1],
               name,
               url: a.href,
               price: unique[0]
           });
       }
       break;
    }
    if(unique.length>1)break;
   }
  }
  return [...result.values()];
 });
 if(!products.length)throw Error('Keine eindeutigen Produktpreise gefunden; HTML-Selektoren prüfen.');
 console.log(products);
}finally{await browser.close();}
const path='docs/history.json';
const history=JSON.parse(await readFile(path,'utf8'));
history.push({time:new Date().toISOString(),products});
await writeFile(path,JSON.stringify(history,null,2)+'\n');
