const {chromium}=require('playwright'), assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const site=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png'};
const files=['/','/usluge.html','/oprema.html','/brza-procena.html','/galerija.html','/priprema-temelja-i-kablova.html','/nice-road-400.html','/upravjacke-centrale-za-kapije.html','/digitalni-projektant-kapije.html','/kalkulator-ab-kota.html','/kontakt.html','/o-nama.html','/ugradnja-motora-za-kapije.html','/motori-za-klizne-kapije.html','/koliko-kosta-motor-za-kapiju.html','/nice-robo-600.html','/proizvod-nice-too3024.html','/proizvod-genius-g-bat-300-324-faac.html'];
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
 for(const width of [360,390,768,1440]){
 const ctx=await browser.newContext({viewport:{width,height:900}}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',async r=>{
   const u=new URL(r.request().url()),f=path.join(site,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname));
   if(u.hostname==='pericsistemi.rs'&&fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f,contentType:mime[path.extname(f)]||'application/octet-stream'});
   return r.abort();
 });
 await p.goto('https://pericsistemi.rs/'); await p.locator('#ps-analytics-choice [data-choice="yes"]').click();
 for(const file of files){
   await p.goto('https://pericsistemi.rs'+file,{waitUntil:'load'});
   assert.equal(await p.locator('h1').count(),1,file);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),file+' horizontal overflow at '+width);
   const button=p.locator('#ps-savetnik').locator('#start');assert(await button.isVisible(),file+' advisor trigger');
   const dim=await button.boundingBox();assert(dim.width<=50&&dim.height<=50,'compact advisor launcher');
 }
 await p.goto('https://pericsistemi.rs/');
 const offers=p.locator('#paketi-automatike');
 assert(await offers.isVisible());
 assert.equal(await offers.locator('.ps-offer-main li').count(),5);
 assert((await offers.locator('.ps-offer-main').innerText()).includes('550 €'));
 assert((await offers.locator('.ps-offer-main').innerText()).includes('24 meseca garancije na montažu'));
 assert((await offers.locator('.ps-offer-main').innerText()).includes('4 m zupčaste letve'));
 assert((await p.locator('.ps-commercial-hero').innerText()).includes('08–17 h'));
 for (const [model,price,total] of [['nice-road-rd400',550,640],['nice-robo-600-ro600',650,740],['nice-too3024',850,940]]) {
   const card=offers.locator('[data-package="'+model+'"]');
   assert(await card.isVisible());
   assert((await card.innerText()).includes(price+' €'));
   assert((await card.innerText()).includes(total+' €'));
   assert((await card.innerText()).includes('+90 €'));
   assert.equal(await card.locator('.ps-offer-link').getAttribute('href'),'/brza-procena.html?model='+model);
   await card.locator('img').scrollIntoViewIfNeeded();
   assert(await card.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth>0}));
 }
 assert.equal(await offers.locator('.ps-offer-card').count(),4);
 const gbat=offers.locator('[data-package="genius-g-bat-300-324-faac"]');
 assert(await gbat.isVisible());
 for (const label of ['G-BAT 300','230 V','900 €','GSM modul','od 80 €','od 980 €']) assert((await gbat.innerText()).includes(label),label);
 assert((await offers.locator('.ps-commercial-intro').innerText()).includes('100 km od Kostolca'));
 assert((await offers.locator('.ps-commercial-intro').innerText()).includes('Za veće udaljenosti cena je po dogovoru'));
 await gbat.locator('img').scrollIntoViewIfNeeded();
 assert(await gbat.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth>0}));
 await gbat.locator('.ps-offer-link').click();
 await p.waitForFunction(expected=>document.querySelector('#estimate-model')?.value===expected,'genius-g-bat-300-324-faac',{timeout:10000});assert.equal(await p.locator('#estimate-model').inputValue(),'genius-g-bat-300-324-faac');
 assert((await p.locator('.estimate-aside').innerText()).includes('od 980 €'));
 assert((await p.locator('.estimate-aside').innerText()).includes('100 km od Kostolca'));
 await p.goto('https://pericsistemi.rs/');
  await offers.locator('.ps-offer-main .ps-offer-link').click();
 assert.equal(new URL(p.url()).pathname,'/brza-procena.html');
 await p.waitForFunction(expected=>document.querySelector('#estimate-model')?.value===expected,'nice-road-rd400',{timeout:10000});assert.equal(await p.locator('#estimate-model').inputValue(),'nice-road-rd400');
 assert((await p.locator('.estimate-aside').innerText()).includes('24 meseca garancije na montažu'));
  await p.goto('https://pericsistemi.rs/usluge.html');
 assert.equal(await p.locator('.service:has(h2:text-is("Ugradnja motora za krilne kapije")) .fa-door-open').count(),1);
 await p.goto('https://pericsistemi.rs/oprema.html');
 await p.fill('#catalog-search-input','Nice Road');
 assert(await p.locator('#proizvod-nice-road-rd400').isVisible());
 const link=p.locator('#proizvod-nice-road-rd400 .ps-catalog-quote');assert.equal(await link.getAttribute('href'),'/brza-procena.html?model=nice-road-rd400');
 await link.click();await p.waitForFunction(expected=>document.querySelector('#estimate-model')?.value===expected,'nice-road-rd400',{timeout:10000});assert.equal(await p.locator('#estimate-model').inputValue(),'nice-road-rd400');
 assert.equal(await p.locator('#estimate-type').inputValue(),'Klizna kapija');
 await p.fill('#estimate-city','PRIVATE_TEST_CITY');await p.fill('#estimate-phone','0601112223');await p.fill('#estimate-details','PRIVATE_TEST_DETAIL');
 await p.locator('#estimate-form button[type=submit]').click();
 assert(await p.locator('#estimate-preview').isVisible());
 assert.equal(await p.locator('.estimate-aside li').first().evaluate(el=>getComputedStyle(el).color),'rgb(231, 237, 244)');
 assert.equal(await p.locator('.estimate-aside p').first().evaluate(el=>getComputedStyle(el).color),'rgb(231, 237, 244)');
 assert.equal(await p.locator('#estimate-preview-title').evaluate(el=>getComputedStyle(el).marginTop),'0px');
 const msg=await p.locator('#estimate-copy').inputValue();assert(msg.includes('Nice Road RD400')&&msg.includes('PRIVATE_TEST_CITY')&&msg.includes('0601112223'));
 assert((await p.locator('#estimate-status').textContent()).includes('još nije poslat'));
 assert(await p.locator('#estimate-wa').isEnabled()&&await p.locator('#estimate-email').isEnabled());
 assert.equal(await p.locator('#estimate-wa').getAttribute('href'),null);
 await p.evaluate(()=>{window.open=(url)=>{window.__testOpened=url;return null}});
 await p.locator('#estimate-wa').click();
 const opened=await p.evaluate(()=>window.__testOpened);assert(opened.startsWith('https://wa.me/381655764215?text=')&&decodeURIComponent(opened).includes('PRIVATE_TEST_CITY'));
 assert((await p.locator('#estimate-open').getAttribute('href')).startsWith('viber:'));
 const events=await p.evaluate(()=>window.dataLayer.map(a=>Array.from(a)));
 assert(events.some(a=>a[0]==='event'&&a[1]==='estimate_completed'));
 assert(!JSON.stringify(events).includes('PRIVATE_TEST')&&!JSON.stringify(events).includes('0601112223'));
 await p.fill('#estimate-city','');assert(await p.locator('#estimate-preview').isHidden());assert(await p.locator('#estimate-wa').isDisabled());
 // Invalid input cannot produce an outgoing message. Model interpolation must be catalog-only.
 await p.goto('https://pericsistemi.rs/brza-procena.html?model=PRIVATE_TEST_UNKNOWN');
 await p.waitForFunction(()=>document.querySelector('#estimate-model')?.options.length>1);assert.equal(await p.locator('#estimate-model').inputValue(),'');
 await p.locator('#estimate-form button[type=submit]').click();assert(await p.locator('#estimate-preview').isHidden());
 await p.goto('https://pericsistemi.rs/oprema.html?kat=all#catalog-products');
 await p.selectOption('#ps-brand','FAAC');assert(await p.locator('#proizvod-faac-392-c').isVisible());
 assert(await p.locator('#proizvod-genius-g-bat-300-324-faac').isHidden());
 await p.locator('#catalog-reset').click();assert.equal(await p.locator('#ps-brand').inputValue(),'');
 assert.equal(await p.locator('#catalog-search-input').inputValue(),'');
 await p.goto('https://pericsistemi.rs/galerija.html');
 assert((await p.locator('.gallery').first().locator('img').count())>=9);
 assert.equal(await p.locator('.ps-gallery-catalog img').count(),2);
 for(const img of await p.locator('.gallery img').all()){await img.scrollIntoViewIfNeeded();assert(await img.evaluate(async el=>{try{await el.decode();return el.naturalWidth>0}catch{return false}}),'broken gallery image')}
 await p.locator('#ps-savetnik').locator('#start').click();assert(await p.locator('#ps-savetnik').locator('article').isVisible());
 await p.locator('#ps-savetnik').locator('#close').click();assert(await p.locator('#ps-savetnik').locator('#start').isVisible());
 assert.deepEqual(errors,[]);await ctx.close();console.log('PASS',width,files.length,'pages, gallery, catalog, quote, consent and compact advisor');
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
