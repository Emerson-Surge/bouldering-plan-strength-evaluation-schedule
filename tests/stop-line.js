const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.addInitScript(()=>localStorage.setItem('byp',JSON.stringify({start:'2026-01-05',push:[]})));
await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'));await pg.waitForTimeout(500);
for(const w of [2,4,8]){await pg.evaluate(w=>document.querySelector(`.bar[data-w="${w}"]`).click(),w);await pg.waitForTimeout(150);
console.log('W',w,JSON.stringify(await pg.$$eval('#days .day',ds=>ds.map(d=>d.querySelector('.dt').innerText+': '+(d.innerText.includes('whole session')?'STOP':'-')))))}
await b.close()})();
