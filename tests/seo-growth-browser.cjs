const {chromium}=require('playwright'), assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'),http=require('node:http');
const site=path.resolve(__dirname,'..');
const videos=['nice-robo-600','nice-road-400','faac-740','faac-g-bat','nice-too-3024','nice-robo-600-bidi','nice-spido','cardin-acefast','key-turbo-s'].map(x=>'video-'+x+'.html');
const articles=['otvaranje-kapije-telefonom.html','motor-za-kliznu-kapiju-4m.html','motor-za-jednokrilnu-kapiju.html','izgubljen-daljinski-za-kapiju.html','parking-rampa-za-firme.html','parking-rampa-za-stambenu-zgradu.html','servis-parking-rampi.html','klizna-ili-krilna-kapija.html','zamena-motora-za-kapiju.html','radovi-automatika-klizne-kapije.html'];
const pages=['index.html','automatske-rampe.html','video-radovi.html',...videos,...articles,'vodici-za-automatiku-kapija.html'];
const srv=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost');const p=path.join(site,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname));if(!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404).end();return}res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'})[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res)});
(async()=>{await new Promise(r=>srv.listen(8793,'127.0.0.1',r));const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
const locs=[...fs.readFileSync(path.join(site,'sitemap.xml'),'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
assert.equal(locs.length,new Set(locs).size);assert(locs.length>=166);
for(const x of [...videos,...articles])assert(locs.includes('https://pericsistemi.rs/'+x));
for(const width of [390,1440]){
 const ctx=await browser.newContext({viewport:{width,height:900}});
 const p=await ctx.newPage(),errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8793')?r.continue():r.abort());
 for(const file of pages){
  await p.goto('http://127.0.0.1:8793/'+(file==='index.html'?'':file),{waitUntil:'load'});assert.equal(await p.locator('h1').count(),1,file+' h1');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),file+' overflow '+width);
  assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://pericsistemi.rs/'+(file==='index.html'?'':file));
  const structured=await p.locator('script[type="application/ld+json"]').allTextContents();structured.forEach(JSON.parse);
  assert.equal(await p.locator('img:not([alt])').count(),0,file+' missing alt');
  if(videos.includes(file)){assert.equal(await p.locator('iframe[src^="https://www.instagram.com/reel/"]').count(),1);assert(await p.locator('a[href^="https://www.instagram.com/reel/"]').count()>0)}
  if(file==='video-radovi.html'){for(const img of await p.locator('.ps-watch-photo img').all()){await img.scrollIntoViewIfNeeded();assert(await img.evaluate(async el=>{try{await el.decode();return el.naturalWidth>0}catch{return false}}),'video card image failed '+await img.getAttribute('src'))}await p.evaluate(()=>scrollTo(0,0));assert.equal(await p.locator('.ps-watch-card').count(),9);assert.equal(await p.locator('iframe').count(),0);for(const x of videos)assert(await p.locator('a[href="/'+x+'"]').count()>0)}
  if(['video-radovi.html','video-nice-road-400.html','parking-rampa-za-stambenu-zgradu.html','automatske-rampe.html'].includes(file)){await p.screenshot({path:__dirname+'/seo-'+file.replace('.html','')+'-'+width+'.png',fullPage:true,animations:'disabled'})}
 }
 assert.deepEqual(errs,[]);await ctx.close();console.log('PASS',width,pages.length,'pages, canonical, JSON-LD, alt, embeds and overflow');
}
// Consent and analytics event test on the exact host, routing all requests to the local checked-out site.
const p=await browser.newPage({viewport:{width:1200,height:900}});
await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.hostname==='pericsistemi.rs'){const file=path.join(site,u.pathname);if(fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file,contentType:({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png'})[path.extname(file)]||'application/octet-stream'});}return r.abort()});
await p.goto('https://pericsistemi.rs/dijagnostika-kapije.html',{waitUntil:'load'});
await p.selectOption('#d-model','nice-road-rd400');await p.selectOption('#d-symptom','photo');await p.selectOption('#d-risk','unknown');await p.fill('#d-code','PRIVATE_TEST_CODE');
assert(await p.locator('#gt-form').evaluate(form=>form.checkValidity()),'diagnosis inputs must be valid');
await p.locator('#gt-form').evaluate(form=>form.requestSubmit());
assert.equal(await p.evaluate(()=>typeof window.gtag),'undefined','must not start before consent');
await p.locator('#ps-analytics-choice [data-choice="yes"]').click();
await p.locator('#gt-form button[type=submit]').click();
const events=await p.evaluate(()=>window.dataLayer.map(a=>Array.from(a)));
assert(events.some(a=>a[0]==='event'&&a[1]==='diagnosis_completed'));
assert(!JSON.stringify(events).includes('PRIVATE_TEST_CODE'));
await p.goto('https://pericsistemi.rs/kompatibilnost-opreme.html',{waitUntil:'load'});
await p.selectOption('#c-model','nice-robus-rbs400-2025');await p.selectOption('#c-wifi','bidi');await p.selectOption('#c-board','bust4');await p.locator('#gt-form button[type=submit]').click();
assert(await p.evaluate(()=>window.dataLayer.some(a=>a[0]==='event'&&a[1]==='compatibility_checked')));
await p.goto('https://pericsistemi.rs/digitalni-projektant-kapije.html',{waitUntil:'load'});
await p.fill('#p-length','4');await p.fill('#p-weight','350');await p.selectOption('#p-condition','good');await p.selectOption('#p-wind','open');await p.selectOption('#p-supply','230');await p.locator('#gt-form button[type=submit]').click();
assert(await p.evaluate(()=>window.dataLayer.some(a=>a[0]==='event'&&a[1]==='project_created')));
await p.goto('https://pericsistemi.rs/automatske-rampe.html',{waitUntil:'load'});
await p.locator('#rampa-upit input[name=city]').fill('PRIVATE_TEST_CITY');await p.locator('#rampa-upit input[name=width]').fill('4');
await p.locator('#rampa-upit button[type=submit]').click();assert(await p.locator('#ramp-wa').isVisible());
assert(await p.evaluate(()=>window.dataLayer.some(a=>a[0]==='event'&&a[1]==='ramp_quote_prepared')));
assert(!await p.evaluate(()=>JSON.stringify(window.dataLayer).includes('PRIVATE_TEST_CITY')));
console.log('PASS consent, 4 result events, no form values, ramp quote');
await p.close();
}finally{await browser.close();srv.close()}})().catch(e=>{console.error(e);srv.close();process.exit(1)});
