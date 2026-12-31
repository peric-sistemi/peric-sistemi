/* Local, rule-based tools. No personal data or photo uploaded. Manufacturer documents and
   exact control-unit revisions are authoritative. No command to operate a gate. */
(() => {
'use strict';
const root=document.querySelector('.gt-shell');if(!root)return;
const $=s=>root.querySelector(s), el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const set=(id)=>$(id)?.value||'', form=$('#gt-form'), out=$('#gt-result');
const catalog=typeof PS_EQUIPMENT_CATALOG!=='undefined'?PS_EQUIPMENT_CATALOG:[], details=typeof PS_GATE_DETAILS!=='undefined'?PS_GATE_DETAILS:{};
const models=catalog.filter(m=>details[m.id]); const modelBy=id=>models.find(m=>m.id===id);
const label=id=>$(id)?.selectedOptions?.[0]?.textContent||set(id);
const src=(href,title='Fabrički izvor')=>{const a=el('a',title);a.href=href;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}return a;};
function modelOptions(sel){if(!sel)return;const groups={sliding:'Klizne kapije',swing:'Krilne kapije',barrier:'Rampe',garage:'Garažna vrata',bollard:'Stubići'};for(const g of [...new Set(models.map(m=>m.group))]){const group=el('optgroup');group.label=groups[g]||g;models.filter(m=>m.group===g).forEach(m=>{const o=el('option',m.name);o.value=m.id;group.append(o)});sel.append(group)}}
function add(tag,text,cls){const n=el(tag,text,cls);out.append(n);return n;}
function list(items){const l=el('ul');items.forEach(t=>l.append(el('li',t)));out.append(l)}
function heading(title,state,message){out.replaceChildren();const brand=el('div',undefined,'gt-report-brand'),logo=el('img');logo.src='/images/responsive/logo-192.webp';logo.alt='Perić Sistemi';logo.width=52;logo.height=52;brand.append(logo,el('span','PERIĆ SISTEMI · pericsistemi.rs · 065 576 4215'));out.append(brand);add('h2',title);add('span',message,'gt-status '+state)}
function linkRow(m,extra=[]){const line=el('div',undefined,'gt-actions');if(m){line.append(src('/'+m.url.replace(/^\//,''),'Detalji modela →'));(details[m.id]?.sources||[]).slice(0,4).forEach((u,i)=>line.append(src(u,'Fabrički izvor '+(i+1)+' ↗')))}extra.forEach(([u,t])=>line.append(src(u,t)));if(line.childNodes.length)out.append(line)}
function actions(msg,isPrint=true){const nav=el('div',undefined,'gt-actions');const wa=src('https://wa.me/381655764215?text='+encodeURIComponent(msg),'Pošalji na WhatsApp');wa.className='gt-primary';const mail=src('mailto:info@pericsistemi.rs?subject='+encodeURIComponent('Perić Sistemi – tehnički upit')+'&body='+encodeURIComponent(msg),'Pošalji email');mail.className='gt-secondary';nav.append(wa,mail);if(isPrint){const b=el('button','Štampaj / sačuvaj PDF','gt-secondary');b.type='button';b.addEventListener('click',()=>window.print());nav.append(b)}out.append(nav);out.hidden=false;const resultEvent={diagnosis:'diagnosis_completed',compat:'compatibility_checked',project:'project_created'}[root.dataset.tool];if(resultEvent&&typeof CustomEvent==='function'&&typeof window.dispatchEvent==='function')window.dispatchEvent(new CustomEvent('ps-tool-result',{detail:resultEvent}));out.focus({preventScroll:true});out.scrollIntoView({block:'start',behavior:'auto'})}
if(root.dataset.tool==='diagnosis'){
 const brand=$('#d-brand'),model=$('#d-model'),sym=$('#d-symptom'),risk=$('#d-risk'),media=$('#d-media');
 modelOptions(model);
 for(const name of [...new Set([...models.map(m=>m.brand),'FAAC','Nice','Cardin','Key','BFT','Genius','Hörmann','Videx'])].sort())brand.add(new Option(name,name));
 brand.add(new Option('Drugi proizvođač','Drugi'));
 brand.onchange=()=>{
   model.value='';
   for(const o of model.options) if(o.value)o.disabled=o.hidden=!!brand.value&&modelBy(o.value).brand!==brand.value;
   for(const g of model.querySelectorAll('optgroup'))g.hidden=![...g.children].some(o=>!o.hidden);
 };
 model.onchange=()=>{if(model.value&&!brand.value){const v=model.value;brand.value=modelBy(v).brand;brand.onchange();model.value=v}};
 const observations={
 remote:'Pogledajte da li je kućište daljinca oštećeno. Ako već znate da li problem ima samo jedan daljinac, upišite to u napomenu.',
 close:'Sa bezbednog mesta pogledajte da li nešto zaklanja fotoćelije ili se na njima vidi prljavština. Ne ulazite u prolaz.',
 dead:'Da li je i u ostatku objekta nestala struja? Zabeležite šta ste već primetili, bez otvaranja ormara.',
 stop:'Navedite gde je kapija stala i da li se to ranije ponavljalo.',
 reverse:'Navedite na kom delu puta se smer promenio. Ne izazivajte ponovo isti kvar.',
 lamp:'Opišite boju i ritam signalne lampe samo ako su već vidljivi spolja.',
 err:'Prepišite oznaku samo sa spolja vidljivog ekrana. Tumačenje zavisi od modela i verzije centrale.',
 noise:'Opišite zvuk koji se čuo pre zaustavljanja. Ne pokušavajte da pomerite krilo.',
 irregular:'Navedite da li ste promenu primetili posle mraza, kiše ili dužeg rada.',
 power:'Navedite približno vreme prekida i povratka napajanja. Ne resetujte uređaj.',
 obstacle:'Samo pogledajte da li predmet zaklanja prolaz ili je spoljašnji deo fotoćelije zaprljan. Ne prilazite pokretnim delovima.'
 };
 const red='Obustavite korišćenje',orange='Potreban je servis',green='Samo vizuelna provera';
 const urgent='Udaljite se i upozorite druge da ne prilaze. Ne dodirujte uređaj i ne pokušavajte da ga pokrenete. Ako postoji neposredna opasnost po ljude ili požar, odmah pozovite hitne službe.';
 function level(){
   const s=(set('#d-note')+' '+set('#d-code')).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
   if(risk.value==='yes'||['photo','danger','smoke'].includes(sym.value)||/\bdim|\bgori\b|gorevin|paljevin|varnic|iskri|pozar|udara|prignjec|povred|zgnjec|otkin|nekontrol|sam[ao] se|sam[ao] (otvara|zatvara)|ne staje|ne zaustav|ostecen|пожар|дим|паљевин|варнич|неконтрол|удара|оштећ|не стаје|сам[ао] се|искри|гори|прегор|пригњеч|zaglav|pokidan|polom|zapin|ne rad[iеe].*foto|foto.*ne rad[ie]|не рад[ие].*фото|фото.*не рад[ие]|senzor.*ne radi|bez senzora|bez foto|ne reaguje na prepreku/.test(s))return red;
   return risk.value==='no'&&['remote','obstacle'].includes(sym.value)&&!s.trim()?green:orange;
 }
 function refresh(){
   out.hidden=true;out.replaceChildren();
   $('#d-alert').hidden=level()!==red;
   $('#d-attach').hidden=level()===red;
   if(level()===red)media.value='';
 }
 form.addEventListener('input',refresh);
 refresh();
 form.onsubmit=e=>{
  e.preventDefault();
  const l=level(), high=l===red,m=modelBy(model.value);
  const device=[m?.name||brand.value||'Nepoznat proizvođač',set('#d-other').trim()].filter(Boolean).join(' · ');
  const info=['Molim za dogovor o terminu servisa.','Procena hitnosti — '+l,'Uređaj — '+device,'Simptom — '+label('#d-symptom'),'Rizik — '+label('#d-risk'),'Početak — '+label('#d-when')];
  for(const [id,name] of [['code','Signal'],['city','Mesto'],['note','Opis'],['time','Željeni termin']])if(set('#d-'+id).trim())info.push(name+' — '+set('#d-'+id).trim());
  const msg=info.join('\n');
  heading('Prijava kvara',high?'bad':l===green?'good':'warn',l);
  add('h3',device+' · '+label('#d-symptom'));
  add('p',high?urgent:observations[sym.value]);
  if(!high)add('p','Ne pokrećite sistem radi provere. Ne otvarajte kućište i ne menjajte podešavanja. Ako postoji sumnja u zaštitu, udaljite se i obustavite upotrebu.');
  add('p','Ovo je procena po opisu. Ispravnost i uzrok kvara potvrđuje serviser.');
  const call=src('tel:+381655764215','Pozovite servis · 065 576 4215');call.className='gt-primary';out.append(call);
  add('h3','Zatražite termin servisa');
  add('p','Pregledajte podatke pre slanja. Termin važi nakon potvrde servisera.');
  const summary=add('p',msg);summary.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';
  const files=Array.from(media.files);
  if(files.length&&!high){
    add('p','Izabrano priloga — '+files.length+'. WhatsApp i e-pošta ispod otvaraju samo tekst. Dodajte priloge u razgovoru pre slanja.');
    if(navigator.canShare?.({files,text:msg})){
     const share=add('button','Podelite prijavu sa prilozima','gt-secondary');share.type='button';
     share.onclick=async()=>{try{await navigator.share({files,text:msg})}catch(err){if(err.name!=='AbortError')add('p','Dodajte snimak ručno u poruku.')}};
    }
  }
  actions(msg);
 };
}
const niceWifi='https://www.niceforyou.com/sites/default/files/upload/manuals/IDV0785A00EN.pdf#page=3', keyWifi='https://keyautomation.com/en/news/novita-2026-47', faacWifi='https://www.faac.biz/simply-connect', nicePhoto='https://www.niceforyou.com/sites/default/files/upload/catalogues-brochures/nice_cat_gate_door_en.pdf#page=201', faacPhoto='https://www.faac.help/en/products/xp-20-d', keyPhoto='https://www.keyautomation.com/media/area-download/pdf/000CATG000E25_REV03_Low1707603098.pdf#page=111';
const photoTypes={epmb:['Nice EPMB / EPMOB','blue',nicePhoto],xp20bd:['FAAC XP 20B D','bus2',faacPhoto],xp20d:['FAAC XP 20 D','classic',faacPhoto],ft43pb:['Key FT43PB','powerbus',keyPhoto]};
const systems={blue:'Nice BlueBUS',bus2:'FAAC BUS 2easy',powerbus:'Key PowerBUS',classic:'Klasično povezivanje (odvojeno napajanje / signal)',unknown:'Nije potvrđeno'};
const options=(id,lab,items)=>{const d=el('div',undefined,'gt-field'),l=el('label',lab);l.htmlFor=id;const s=el('select');s.id=id;items.forEach(([v,t])=>{let n=el('option',t);n.value=v;s.append(n)});d.append(l,s);return d};
if(root.dataset.tool==='compat'){modelOptions($('#c-model'));const extra=$('#c-extra');function fields(){extra.replaceChildren();if(set('#c-kind')==='wifi'){extra.append(options('c-wifi','Modul',[['auto','Prikaži šta je dokumentovano za model'],['bidi','Nice BiDi-WiFi'],['simply','FAAC Simply Connect'],['kubew','Key KUBEW'],['integrated','Ugrađeni Wi-Fi']]),options('c-board','Potvrđena centrala / priključak',[['unknown','Nije potvrđeno'],['bust4','Nice: slobodan kompatibilan BusT4 (IBT4N)'],['RJ11','Nice: RJ11 / zauzet BusT4'],['ma24k','Key: 14A sa MA24K (plava nalepnica)'],['ct20324','Key: CT20324'],['ct10324','Key: CT10324'],['ct20224','Key: CT20224'],['faacc','FAAC: tačno potvrđena C izvedba']]))}
else if(set('#c-kind')==='photo'){extra.append(options('c-protocol','Potvrđena vrsta ulaza centrale',Object.entries(systems).sort(([a],[b])=>a==='unknown'?-1:b==='unknown'?1:0)),options('c-photo','Fotoćelija', [['','Izaberite uređaj'],...Object.entries(photoTypes).map(([k,v])=>[k,v[0]])]))}
else {extra.append(el('p',set('#c-kind')==='radio'?'Za potpunu proveru koristite postojeći alat za radio-prijemnike, kodiranje i daljince.':'Za zamenu centrale proverite oznaku ploče, reviziju, motor, enkoder, krajnje prekidače i bezbednosne ulaze.'))}}
fields();$('#c-kind').addEventListener('change',()=>{fields();out.hidden=true});form.addEventListener('submit',e=>{e.preventDefault();const m=modelBy(set('#c-model')),d=m?details[m.id]:{},k=set('#c-kind');let state='warn', status='Potrebna stručna provera', msg='', links=[];
if(k==='wifi'){const w=set('#c-wifi'),b=set('#c-board'),dw=d.wifi||'Nije potvrđeno; potreban tačan model i centrala.';msg='Podatak za izabrani model: '+dw+'. ';if(w==='auto'){msg+='Pronađite tačnu varijantu, centralu i slobodan priključak pre kupovine.'}
else if(w==='bidi'){links.push([niceWifi,'Nice BiDi-WiFi – originalno uputstvo ↗']);if(b==='RJ11'){state='bad';status='Nije direktno kompatibilno';msg+='RJ11 ili zauzet BusT4 ne ispunjava uslove iz fabričkog uputstva.'}else if(m?.brand==='Nice'&&/BiDi-WiFi/i.test(dw)&&b==='bust4'){state='good';status='Dokumentovani uslovi ispunjeni prema unosu';msg+='Potvrdite tačnu reviziju i kompatibilnost aplikacije pre instalacije.'}else msg+='Potreban je potvrđen kompatibilan slobodan BusT4 (IBT4N), ne samo Nice marka.'}
else if(w==='simply'){links.push([faacWifi,'FAAC Simply Connect ↗']);if(m?.brand==='FAAC'&&/Simply Connect/i.test(dw)&&b==='faacc'){state='good';status='Dokumentovana podrška uz potvrđenu C izvedbu';msg+='Proveriti konkretan Simply Connect modul i uslove aktivacije.'}else msg+='Simply Connect zahteva podržanu centralu i modul; E i C verzije nisu iste.'}
else if(w==='kubew'){links.push([keyWifi,'Key Automation – fabrička KUBEW objava ↗']);if(b==='ct20224'){state='warn';msg+='Za navedenu stariju centralu CT20224 nije potvrđena retrokompatibilnost; ne naručujte modul bez provere.'}else if(m?.brand==='Key'&&((/SUN/.test(m.name)&&b==='ma24k')||(/STAR/.test(m.name)&&b==='ct20324')||(/TURBO/.test(m.name)&&['ct10324','ct20324'].includes(b)))){state='good';status='Dokumentovan uslov za izabranu centralu';msg+='KUBEW zahteva podržanu elektroniku i Wi-Fi 2,4 GHz.'}else msg+='KUBEW podržava određene 24 V centrale; za starije 14A traži se MA24K, uz CT10324 i CT20324 prema proizvođaču. Proveriti model i reviziju.'}
else if(w==='integrated'){msg+='Kod porodice modela Wi-Fi zavisi od konkretne izvedbe. Proverite punu oznaku (npr. Spider 800W nije isto što i 800).';if(m?.name==='Nice Spider 1200BLW'&&/Ugrađen Wi-Fi/i.test(dw)){state='good';status='Dokumentovan ugrađen Wi-Fi'}}}
else if(k==='photo'){const p=photoTypes[set('#c-photo')],b=set('#c-protocol');if(!p){msg='Izaberite konkretnu fotoćeliju i potvrđeni protokol centrale.'}else{links.push([p[2],'Fabrički dokument fotoćelije ↗']);msg=p[0]+' – '+systems[p[1]]+'. ';if(b==='unknown'){msg+='Nije poznata vrsta ulaza centrale; nema potvrde kompatibilnosti.'}else if(b!==p[1]){state='bad';status='Nije direktno kompatibilno';msg+='Uneto: '+systems[b]+'. Protokoli ili način povezivanja nisu isti. Ne povezujte direktno.'}else{state='warn';status='Tip sistema se podudara – potrebna završna provera';msg+='Potvrdite da tačna centrala podržava uređaj, napajanje, broj uređaja, povezivanje i sigurnosne funkcije po uputstvu.'}}}
else if(k==='radio'){msg='Ne birajte daljinac po marki i frekvenciji. Koristite detaljnu proveru stvarnog prijemnika i radio-protokola.';links.push(['/kompatibilnost-daljinaca.html','Proveri daljinac i prijemnik →'])}
else{msg='Podatak iz kataloga o centrali: '+(d.controller||'Nije potvrđeno')+'. Zamena zahteva proveru pune oznake, revizije, načina upravljanja motorom, enkodera i zaštita. Nemojte naručiti zamenu na osnovu naziva motora.';}
heading('Rezultat provere',state,status);add('h3',m?.name||'Tačan model nije poznat');add('p',msg);linkRow(m,links);add('p','Rezultat ne zamenjuje fabričku dokumentaciju, stručnu proveru i test svih zaštita nakon montaže.');actions(['PERIĆ SISTEMI – provera kompatibilnosti','Model: '+(m?.name||'Nepoznat'),'Oprema: '+label('#c-kind'), 'Izbor: '+(k==='wifi'?label('#c-wifi')+' / '+label('#c-board'):k==='photo'?label('#c-photo')+' / '+label('#c-protocol'):'Potrebna provera'),status,msg].join('\n'))})}
if(root.dataset.tool==='project'){
 const type=$('#p-type'),leaves=$('#p-leaves'),geo=$('#p-geometry'),photo=$('#p-photo'),img=$('#p-image'),stage=$('#p-stage');let photoUrl='',points=[];
 function geometry(group,len){
   const swing=group==='swing',two=swing&&leaves.value==='2',right=set('#p-side')==='right';
   const gap=Number(set('#p-gap'))||null,space=set('#p-space')===''?null:Number(set('#p-space'));
   const angle=Number(set('#p-angle'))||0,rad=angle*Math.PI/180;
   const depth=swing&&angle?len*Math.sin(Math.min(rad,Math.PI/2)):len;
   const n=v=>Number(v.toFixed(3)).toLocaleString('sr-Latn-RS')+' m';
   const notes=[],warnings=[];
   if(gap)notes.push('Svetli otvor '+n(gap));
   if(space!==null)notes.push((swing?'Dubina dvorišta ':'Prostor za povlačenje ')+n(space));
   if(!two)notes.push((swing?'Šarka ':'Povlačenje ')+(right?'desno':'levo')+' gledano iz dvorišta');
   for(const [field,title,u] of [['post','Širina stuba',' mm'],['depth','Dubina stuba',' mm'],['feed','Trasa dovoda',' m'],['cross','Trasa između stubova',' m'],['note','Napomena','']]){
     const v=set('#p-'+field);if(v)notes.push(title+': '+v+u);
   }
   if(space!==null&&(!swing||angle)&&space+1e-6<depth)warnings.push('Uneti prostor je manji od putanje krila za '+n(depth-space)+'. Potrebna je druga geometrija ili novo merenje.');
   if(!swing&&gap&&gap>len)warnings.push('Krilo je kraće od svetlog otvora. Proverite meru krila i način preklapanja.');
   if(swing&&gap&&Math.abs(gap-len*Number(leaves.value))>.001)notes.push('Razlika između otvora i ukupne dužine krila: '+n(gap-len*Number(leaves.value))+'. Proveriti zazore i položaj osa šarki.');
   if(gap&&set('#p-cross')&&Number(set('#p-cross'))<gap)warnings.push('Trasa između stubova kraća je od svetlog otvora. Proverite mere.');
   if(swing&&angle)notes.push('Dubina koju opisuje krilo do '+angle+'° iznosi '+n(depth)+' od ose šarke, bez sigurnosnih razmaka.');
   if(swing&&angle>90)notes.push('Proveriti slobodan prostor iza linije stuba za ugao preko 90°.');
   if(!swing&&space!==null)notes.push('Prostor za povlačenje umanjen za dužinu krila: '+n(space-len)+'. Proveriti zadnji deo krila, graničnike i potrebne razmake.');
   return {notes,warnings,draw(){
     add('h3','Osnova kretanja · pogled odozgo');
     if(swing&&!angle){add('p','Unesite ugao otvaranja za prikaz luka kretanja.');return}
     const opening=gap||(two?2:1)*len;
     const scale=swing?Math.min(218/len,480/(opening+2*len*Math.max(0,-Math.cos(rad))),480/((two?2:1)*len)):460/(len+Math.max(opening,len));
     const span=opening*scale,L=len*scale,base=65,x0=swing?300-span/2:right?70:70+L;
     const lines=[],line=(x,y,u,v,col,dash='',weight=6)=>lines.push('<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" stroke-width="'+weight+'" stroke-dasharray="'+dash+'" />');
     const ink='#26333e',orange='#cb5703';
     line(x0,30,x0+span,30,ink,'',1.5);
     for(const x of [x0,x0+span]){
       line(x,24,x,38,ink,'',2);
       lines.push('<rect x="'+(x-7)+'" y="50" width="14" height="30" fill="#8c99a4" rx="2"/>');
     }
     if(swing){
       for(const dir of (two?[1,-1]:[right?-1:1])){
         const x=dir===1?x0:x0+span,end=x+dir*L*Math.cos(rad),z=base+L*Math.sin(rad);
         line(x,base,x+dir*L,base,ink);
         lines.push('<path d="M '+(x+dir*L)+' '+base+' A '+L+' '+L+' 0 0 '+(dir===1?1:0)+' '+end+' '+z+'" fill="none" stroke="'+orange+'" stroke-dasharray="6 5" stroke-width="2"/>');
         line(x,base,end,z,orange);
       }
     }else{
       const start=right?x0:x0+span-L,end=right?x0+span:x0-L;
       line(start,base,start+L,base,ink);line(end,106,end+L,106,orange);
       const tip=end+L/2;
       line(start+L/2,90,tip,90,orange,'7 4',2);
       for(const d of [-1,1])line(tip,90,tip+(right?-9:9),90+d*5,orange,'',2);
     }
     const fig=add('div');
     fig.innerHTML='<svg style="width:100%;max-width:680px;height:auto;display:block;background:#f5f6f7;border-radius:12px;margin:14px auto" viewBox="0 0 600 '+(swing?310:137)+'" role="img" aria-label="Putanja krila prema unetim merama">'+lines.join('')+'</svg>';
     add('p','Tamno – zatvoreno. Narandžasto – otvoreno. '+(gap?'Svetli otvor '+n(gap)+'.':'Otvor je skiciran prema dužini krila. Unesite svetli otvor radi provere.')+' Oznake stubova su simbolične. Skica ne predstavlja izvođački crtež.');
     if(warnings.length){add('h3','Proverite mere pre izbora pogona');list(warnings)}
     add('h3','Za dogovor sa izvođačem');
     list(['Bravar – potvrditi geometriju, zazore, stabilnost i ručni hod pre izbora automatike.',
       swing?'Projektant – potvrditi ose šarki, ugao, kote A/B, nosače i opterećenje vetrom.':'Projektant – potvrditi povlačenje celog krila, položaj zupčaste letve, oslonaca i temelja.',
       'Elektroizvođač – ucrtati napajanje, signalne trase i položaj zaštita prema fabričkoj dokumentaciji. Dužine trasa nisu dužine kablova.']);
     linkRow(null,[['/priprema-temelja-i-kablova.html#'+(swing?'krilna':'klizna'),'Priprema i fabrički crteži →'],['/priprema-temelja-i-kablova.html#kablovi','Trase i instalacije →'],[swing?'/kalkulator-vetra-za-krilne-kapije.html':'/priprema-temelja-i-kablova.html#beton',swing?'Procena vetra →':'Temelj pogona →']]);
   }};
 }
 function updateType(){const swing=type.value==='swing';geo.hidden=!swing;$('#p-space-label').textContent=swing?'Slobodna dubina od linije šarki (m)':'Slobodan prostor za povlačenje (m)';$('#p-side').disabled=swing&&leaves.value==='2';leaves.disabled=!swing;if(!swing)leaves.value='1';}updateType();type.addEventListener('change',updateType);leaves.addEventListener('change',updateType);
 function clearPoints(){points=[];stage.querySelectorAll('.gt-marker').forEach(n=>n.remove());$('#p-photo-status').textContent=photoUrl?'Fotografija je lokalno učitana. Obeležite do tri tačke.':''}
 function removePhoto(){if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl='';img.removeAttribute('src');photo.value='';$('#p-preview').hidden=true;clearPoints()}
 photo.addEventListener('change',()=>{const f=photo.files?.[0];if(!f)return;if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>15*1024*1024){removePhoto();$('#p-photo-status').textContent='Izaberite JPG, PNG ili WebP do 15 MB.';return}if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl=URL.createObjectURL(f);img.src=photoUrl;$('#p-preview').hidden=false;clearPoints()});img.addEventListener('error',()=>{removePhoto();$('#p-photo-status').textContent='Fotografija nije mogla da se otvori.'});
 stage.addEventListener('click',e=>{if(e.target!==img||points.length>=3)return;const r=img.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;points.push([x,y]);const n=el('span',String(points.length),'gt-marker');n.style.left=x+'%';n.style.top=y+'%';stage.append(n);$('#p-photo-status').textContent=points.length+' od 3 tačke obeleženo.'});$('#p-clear').addEventListener('click',clearPoints);$('#p-remove').addEventListener('click',removePhoto);
 function hourlyMax(m,len){switch(m.id){case 'nice-robus-rbs400-2025':case 'nice-robus-rbs800-2025':return len<=4?35:20;case 'nice-robus-rbs600-2025':return len<=4?40:20;case 'nice-robo-600-ro600':return len<=4?40:len<=6?25:20;case 'faac-740-c-740-e':case 'faac-741-c-741-e':return 56;default:return null}}
 function matches(m,kg,len){const vs=m.variants||[m],known=vs.filter(v=>Number.isFinite(v.maxKg)&&Number.isFinite(v.maxM));const passing=known.filter(v=>kg<=v.maxKg&&len<=v.maxM);if(passing.length)return {m,variant:m.variants?passing.map(v=>v.label).join(' / '):'',cap:Math.min(...passing.map(v=>v.maxKg))};return null}
 form.addEventListener('submit',e=>{e.preventDefault();if(form.contains(document.activeElement))document.activeElement.blur();const group=type.value,kg=Number(set('#p-weight')),len=Number(set('#p-length')),cycles=Number(set('#p-cycles')),condition=set('#p-condition'),brand=set('#p-brand'),supply=set('#p-supply'),wind=set('#p-wind'),use=set('#p-use'),known=kg>0&&len>0;
 const plan=geometry(group,len);
 const pool=catalog.filter(m=>m.group===group&&(!brand||m.brand===brand||(brand==='FAAC'&&m.brand==='Genius'))), candidates=[],review=[],excluded=[];
 if(known&&condition!=='bad'&&!plan.warnings.length)for(const m of pool){const v=matches(m,kg,len);const d=details[m.id]||{};if(/3PH/.test(m.name)&&supply!=='400'){continue}if(v){const limit=hourlyMax(m,len);if(cycles>0&&limit!==null&&cycles>limit){excluded.push(m.name+' – deklarisano najviše '+limit+' ciklusa/h za ovaj opseg ili najbolju varijantu');continue}if(group==='swing'||use!=='home'||cycles>0||wind!=='open'||condition!=='good'||supply==='unknown'||kg===v.cap)review.push(v);else candidates.push(v)}else if(!m.variants&&(!Number.isFinite(m.maxKg)||!Number.isFinite(m.maxM))&&(!Number.isFinite(m.maxKg)||kg<=m.maxKg)&&(!Number.isFinite(m.maxM)||len<=m.maxM))review.push({m,variant:'',cap:Infinity,missing:true})}
 const sorted=a=>a.sort((a,b)=>a.cap-b.cap||a.m.name.localeCompare(b.m.name,'sr'));sorted(candidates);sorted(review);
 heading('Preliminarni projekat automatike','warn',condition==='bad'?'Prvo popravka mehanike':!known?'Potrebna masa krila':'Za konačan izbor potrebna stručna provera');
 const summary=['Tip: '+label('#p-type'),'Krila: '+leaves.value,'Dužina krila: '+len+' m','Masa: '+(kg?kg+' kg':'nepoznata'),'Namena: '+label('#p-use'),'Vršni ciklusi/h: '+(cycles||'nepoznato'),'Mehanika: '+label('#p-condition'),'Vetar / obloga: '+label('#p-wind'),'Napajanje: '+label('#p-supply'),'Željena marka: '+(brand||'sve'),'Grad: '+(set('#p-city')||'nije unet')];if(group==='swing')summary.push('Ugao: '+(set('#p-angle')||'nije unet')+'°','A/B: '+(set('#p-a')||'nepoznato')+' / '+(set('#p-b')||'nepoznato')+' mm (samo prema crtežu tačnog modela)');summary.push(...plan.notes);add('div',summary.join('\n'),'gt-summary');summary.push(...plan.warnings);plan.draw();
 if(condition==='bad')add('p','Automatizacija oštećene ili blokirane kapije nije preporučena. Potreban je pregled mehanike pre odabira pogona.');else if(plan.warnings.length)add('p','Predizbor modela je zaustavljen dok ne proverite unete mere.');else if(!known)add('p','Bez mase krila ne izdvajamo konkretne modele. Pošaljite dimenzije i fotografiju za procenu.');else {
 const render=(arr,title,desc)=>{if(!arr.length)return;add('h3',title);add('p',desc);const grid=el('div',undefined,'gt-candidates');arr.forEach(v=>{const m=v.m,d=details[m.id]||{},card=el('article',undefined,'gt-candidate'),pic=el('img');pic.src=m.img;pic.alt=m.alt||m.name;pic.width=76;pic.height=76;pic.loading='lazy';const div=el('div'),h=el('h3');h.append(src('/'+m.url.replace(/^\//,''),m.name+(v.variant?' – '+v.variant:'')));div.append(h,el('p','Masa / dužina: '+(d.mass||'nije potvrđeno')+' / '+(d.length||'nije potvrđeno')),el('p',m.reason||'Potrebna provera fabričkog dijagrama i uslova korišćenja.'));if(v.missing)div.append(el('p','Deo granica nije deklarisan – model nije automatski preporučen.'));if(d.duty)div.append(el('p','Radni režim: '+d.duty));if(d.sources?.[0])div.append(src(d.sources[0],'Fabrički izvor ↗'));card.append(pic,div);grid.append(card)});out.append(grid)}
 render(candidates,'Kandidati prema poznatim merama','Ovo je predizbor po pojedinačnim deklarisanim granicama, ne potvrda da su kombinovane dozvoljene.');
 render(review,'Kandidati za dodatnu stručnu proveru','Zbog geometrije, korišćenja, vetra, napajanja, granica ili nepotpunih podataka ne može se doneti automatska odluka.');if(!candidates.length&&!review.length)add('p','Nema potvrđenog kandidata sa unetim parametrima u izabranom katalogu. Zatražite individualnu procenu.');if(excluded.length){add('h3','Izostavljeno zbog deklarisanog broja ciklusa');list(excluded)}}
 add('h3','Spisak elemenata za procenu');const extras=[...root.querySelectorAll('[name=extra]:checked')].map(x=>x.value);const kit=[group==='sliding'?'Pogon i zupčasta letva prema tačnoj dužini i konstrukciji.':'Pogon za svako krilo, odgovarajući nosači i centrala; fabrička geometrija.', 'Sigurnosni uređaji (fotoćelije, zaštitne ivice prema proceni rizika), signalizacija i komande.','Odgovarajuće napajanje, mehanički graničnici, potrebna montažna oprema i test zaštita.',...extras.map(x=>x+' – proveriti podršku i tačnu opremu.')];list(kit);if(group==='swing')linkRow(null,[['/kalkulator-ab-kota.html','Proveri fabričke A/B kote →']]);add('p','Cena se ne generiše bez potvrđenih cena opreme, montaže i uslova na terenu. Zatražite konkretnu ponudu.');
 if(photoUrl){add('h3','Fotografija – lokalna skica');const clone=stage.cloneNode(true);clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));out.append(clone);add('p','Skica ne meri dužinu niti masu. Fotografija neće biti automatski poslata. Priložite je ručno uz poruku.')};
 const names=[...candidates,...review].map(v=>v.m.name+(v.variant?' '+v.variant:'')).slice(0,10);const code='PS-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
 const ref=el('p','Oznaka upita: '+code+' · '+new Date().toLocaleDateString('sr-Latn-RS'));
 out.querySelector('.gt-report-brand').after(ref);
 add('h3','Za proveru pre montaže');
 add('p','Priložite fotografije celog prolaza, '+(group==='sliding'?'prostora za povlačenje i šine ili nosača.':'stubova, šarki i prostora za otvaranje.')+' Garancija Perić Sistema na radove montaže je 24 meseca. Konačan izbor potvrđuje monter.');
 const msg=['PERIĆ SISTEMI – zahtev za projekat i ponudu',code,...summary,'Kandidati za proveru: '+(names.join(', ')||'individualna procena'),'Dodatne želje: '+(extras.join(', ')||'standardna oprema'),'Fotografija: '+(photoUrl?'priložiću ručno':'nije priložena'),'Molim stručnu procenu, cenu opreme i montaže.'].join('\n');actions(msg);
 });
}
form.addEventListener('input',()=>{if(!out.hidden)out.hidden=true});if(root.dataset.tool!=='diagnosis')form.addEventListener('change',()=>{if(!out.hidden)out.hidden=true});
})();
