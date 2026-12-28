/* FAAC parts finder. Search stays in the visitor's browser. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('rd'), form = $('rd-form'), input = $('rd-query'), filter = $('rd-line');
  const matches = $('rd-matches'), results = $('rd-results'), status = $('rd-count');
  const more = $('rd-more'), dialog = $('rd-dialog'), qty = $('rd-qty');
  const aliases = {'ћ':'c','ч':'c','џ':'dz','ђ':'dj','ш':'s','ж':'z','љ':'lj','њ':'nj','а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','з':'z','и':'i','ј':'j','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'c','đ':'dj','µ':'u','μ':'u'};
  const key = value => value.toLowerCase().replace(/[а-яђјљњћџđµμ]/gu, c => aliases[c] || c)
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const compact = s => s.replace(/ /g,'');
  const queryKey = value => key(value)
    .replace(/\b(740|741|746|844)(c|er|mc|emc)\b/g,'$1 $2')
    .replace(/\b(24|115|230|400)\s+v\b/g,'$1v')
    .replace(/\b(faac|rezervni|delovi|deo|za|sifra|sifri|ean)\b/g,' ')
    .replace(/\b(centrala|centralu|plocu|elektronika)\b/g,'ploca')
    .replace(/\b(pinjon|zupcanika)\b/g,'zupcanik')
    .replace(/\b(magneti|magnete)\b/g,'magnet')
    .replace(/\b(daljinac|daljinski)\b/g,'daljinski')
    .replace(/\b(odblokiranje|deblokiranje|deblokade|otkljucavanje)\b/g,'deblok')
    .replace(/\s+/g,' ').trim();
  const counted = value => value.toLocaleString('sr-Latn-RS');
  const el = (tag, value, cls) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (value != null) n.textContent = value;
    return n;
  };
  let catalog, lastQuery = 0, nextPage = 0, found = [], timer, selected;
  function readIndex() {
    if (!catalog) catalog = fetch(root.dataset.index)
      .then(r => { if (!r.ok) throw new Error('catalog'); return r.json(); })
      .then(sheets => sheets.flatMap(([line,model,title,href,rows]) => {
        const m = key(model), name = model === title || title.startsWith(model+' ') ? title : model + ' · ' + title;
        return rows.map(([pos,code,ean,replacement,original,quantity,sr,flag]) => {
          const tokens = key([name,code,ean,replacement,sr,original].join(' '));
          return {line,model,m,name,href,pos,code,ean,replacement,original,quantity,sr,flag,tokens,modelWords:key(name).split(' '),sku:[code,ean,replacement].filter(Boolean).map(x => compact(key(x))),short:compact(key(name))};
        });
      })).catch(err => {catalog = null; throw err;});
    return catalog;
  }
  const style=el('style');
  style.textContent=[
    '#rd .rd-row .rd-extra{display:flex;gap:6px 14px;align-items:center;flex-wrap:wrap;margin-top:6px}',
    '#rd .rd-extra button{background:#f4f5f6;color:#222;padding:8px 12px;font-size:14px;border:1px solid #d8dbdd}',
    '#rd .rd-extra button:first-child{background:#20262b;color:white}',
    '#rd .rd-extra .rd-related{width:100%;max-height:300px;overflow:auto;padding:12px;background:#f8f8f6;font-size:14px}',
    '#rd .rd-related a{display:block;padding:8px 0;color:#913900}',
    '#rd .rd-related img{width:180px;max-width:100%;height:135px;object-fit:contain;background:white;border-radius:8px}',
    '#rd .rd-basket{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:10px 0 16px;font-size:14px}',
    '#rd-bag{margin:auto;position:fixed;inset:0;width:min(580px,94vw);max-height:88dvh;overflow:auto;border:0;border-radius:18px;padding:22px;color:#202428;background:white}',
    '#rd-bag::backdrop{background:#141a20aa}#rd-bag article{border-bottom:1px solid #ddd;padding:12px 0}',
    '#rd-bag article button,#rd-bag .rd-close{background:#f5f5f4;color:#232629}#rd-bag input{max-width:86px;min-height:44px;border:1px solid #bbb;border-radius:8px;font-size:16px;padding:8px}',
    '#rd-bag textarea{width:100%;height:135px;font:14px/1.5 system-ui;padding:10px;border:1px solid #ccc;border-radius:8px;background:#fff;color:#222}',
    '#rd .rd-paper button.rd-hot{position:absolute;min-height:0;min-width:0;padding:0;margin:0;border:1.5px solid #ed7a1770;background:#ff8d1717;box-shadow:none;border-radius:4px;z-index:1}',
    '#rd .rd-paper button.rd-hot:is(:hover,:focus-visible,[aria-pressed=true]){background:#ffad2244;border:2px solid #a44200;outline:3px solid #ff981a;outline-offset:1px;z-index:2}',
    '#rd .rd-paper button.rd-hot[aria-pressed=true]{box-shadow:0 0 0 6px #ffbb4455}',
    '#rd .rd-drawing .rd-selection{font-weight:650;line-height:1.4;font-size:16px;margin-bottom:8px;color:#813300}',
    '#rd .rd-row.rd-current{background:#fff5ea;box-shadow:inset 4px 0 #fd8e25}'
  ].join('\n');
  root.append(style);
  function action(title,handler,cls){
    const b=el('button',title,cls); b.type='button';b.onclick=handler;return b;
  }
  const storeKey='ps-delovi-v1';
  let items=[],persistent=true;
  try{
    const saved=JSON.parse(localStorage.getItem(storeKey)||'[]');
    if(Array.isArray(saved))items=saved.filter(i=>i&&['code','name','pos','sr'].every(k=>typeof i[k]==='string'&&i[k].length<320)&&Number.isInteger(i.qty)&&i.qty>=1&&i.qty<=999);
  }catch{persistent=false}
  const bar=el('div',null,'rd-basket'),bag=el('dialog'),notice=el('span');
  bag.id='rd-bag';bag.setAttribute('aria-label','Zajednički upit za delove');
  notice.setAttribute('role','status');
  const viewBag=action('Moj upit',()=>{renderBag();bag.showModal()});
  bar.append(viewBag,notice);form.before(bar,bag);
  function updateBag(msg){
    if(msg)try{localStorage.setItem(storeKey,JSON.stringify(items))}catch{persistent=false}
    viewBag.textContent='Moj upit ('+items.length+')';
    notice.textContent=(msg||'Dodajte više delova u jednu poruku.')+(!persistent?' Lista važi samo na ovoj stranici.':'');
  }
  updateBag();
  function addItem(part,button){
    const {code,name,pos,sr}=part;
    const hit=items.find(i=>i.code===code&&i.name===name&&i.pos===pos);
    if(!hit)items.push({code,name,pos,sr,qty:1});
    updateBag('Šifra '+code+' je u upitu.');
    button.textContent='U upitu · otvori ('+items.length+')';
    button.onclick=()=>items.some(i=>i.code===code&&i.name===name&&i.pos===pos)?viewBag.click():addItem(part,button);
    if(hit)viewBag.click();
  }
  function renderBag(){
    const close=action('Zatvori ×',()=>bag.close(),'rd-close');
    bag.replaceChildren(close,el('h2','Upit za FAAC delove'));
    if(!items.length){bag.append(el('p','Lista je prazna. Izaberite deo na šemi ili u rezultatima pretrage.'));return}
    const content=el('textarea'),info=el('p'),links=el('div',null,'rd-basket');
    content.readOnly=true;content.setAttribute('aria-label','Tekst zajedničkog upita');
    const wa=el('a','WhatsApp ↗','rd-btn'),mail=el('a','E-pošta','rd-btn');
    const copy=action('Kopiraj poruku',async()=>{try{await navigator.clipboard.writeText(content.value);info.textContent='Poruka je kopirana.'}catch{content.select();info.textContent='Izaberite „Kopiraj“ u meniju telefona.'}});
    function composeList(){
      const valid=[...bag.querySelectorAll('input')].every(i=>i.validity.valid);
      content.value=valid?['Molim proveru kompatibilnosti, dostupnosti i ponudu za FAAC delove:',...items.map((i,k)=>(k+1)+'. '+i.name+' · poz. '+i.pos+' · '+i.code+' · '+i.sr+' × '+i.qty+' kom.')].join('\n'):'';
      const body=encodeURIComponent(content.value);
      info.textContent=!valid?'Unesite od 1 do 999 komada za svaku stavku.':body.length>1800?'Za veću listu kopirajte poruku i nalepite je u razgovor.':'Proverite spisak. Poruku šaljete sami u odabranoj aplikaciji.';
      wa.hidden=mail.hidden=!valid||body.length>1800;copy.disabled=!valid;
      wa.href='https://wa.me/381655764215?text='+body;mail.href='mailto:info@pericsistemi.rs?subject=FAAC%20delovi&body='+body;
    }
    for(const i of items){
      const card=el('article'),n=el('input'),line=el('div',null,'rd-basket');
      Object.assign(n,{type:'number',min:'1',max:'999',required:true,value:i.qty});
      n.setAttribute('aria-label','Količina za '+i.code);
      n.oninput=()=>{if(n.validity.valid){i.qty=n.valueAsNumber;updateBag('Količina je izmenjena.')}composeList()};
      line.append('Komada',n,action('Ukloni',()=>{items.splice(items.indexOf(i),1);updateBag('Stavka je uklonjena.');renderBag()}));
      card.append(el('b',i.code+' · '+i.sr),el('p',i.name+' · poz. '+i.pos),line);bag.append(card);
    }
    links.append(wa,mail,copy);bag.append(info,content,links);composeList();
  }
  let photoIndex;
  function enhance(row,part){
    const desc=row.children[1],extra=el('div',null,'rd-extra'),detail=el('div',null,'rd-related');
    const {code}=part;
    if(!code||!desc||desc.querySelector('.rd-extra'))return;
    if(row.querySelector('.rd-ask')){
      const b=action('＋ Dodaj u upit',()=>addItem(part,b));extra.append(b);
    }
    detail.hidden=true;
    const more=action('Modeli i detalji',async()=>{
      detail.hidden=!detail.hidden;more.setAttribute('aria-expanded',String(!detail.hidden));
      if(detail.hidden||detail.dataset.ready)return;
      detail.textContent='Proveravam katalošku šifru…';
      try{
        const all=await readIndex(),seen=new Set();
        const rows=all.filter(r=>r.code===code&&!seen.has(r.href)&&seen.add(r.href));
        detail.replaceChildren(el('b','Šifra '+code+' u fabričkim šemama ('+rows.length+')'),
          el('p','Pre poručivanja proveravamo izvedbu i reviziju. Zamenske šifre nisu uračunate.'));
        for(const r of rows){
          const a=el('a',r.name+' · poz. '+r.pos+' →');a.href=r.href;
          a.search='?poz='+encodeURIComponent(r.pos);detail.append(a);
        }
        detail.dataset.ready='1';
      }catch{detail.textContent='Lista izvedbi trenutno nije dostupna. Proverite šifru sa servisom.'}
    });
    more.setAttribute('aria-expanded','false');extra.append(more,detail);
    desc.append(extra);
    if(!photoIndex)photoIndex=fetch('/js/faac-foto.json').then(r=>r.json()).catch(()=>({}));
    photoIndex.then(ref=>{
      if(!Object.hasOwn(ref,code))return;
      const [url,source]=ref[code];
      const b=action('Fotografija ↗',()=>{
        const box=el('div',null,'rd-related'),img=el('img'),a=el('a','Izvor fotografije · '+new URL(source).hostname.replace(/^www\./,'')+' ↗');
        a.href=source;a.target='_blank';a.rel='noopener noreferrer';
        img.alt='FAAC '+code+' · '+part.sr;img.referrerPolicy='no-referrer';
        img.onerror=()=>{img.remove();a.textContent='Otvori fotografiju kod izvora ↗'};
        img.src=url;box.append(img,a);extra.append(box);
        b.textContent='Sakrij fotografiju';b.onclick=()=>{box.hidden=!box.hidden;b.textContent=box.hidden?'Fotografija ↗':'Sakrij fotografiju'};
      });
      b.title='Učitaj sliku sa '+new URL(source).hostname;detail.before(b);
    });
  }
  function addControls(row,h){
    enhance(row,{name:h.textContent,code:row.querySelector('b').textContent,pos:row.dataset.pos,sr:row.querySelector('strong')?.textContent||''});
  }
  function addGroup(group){
    if(group.open)for(const row of group.querySelectorAll('.rd-row'))addControls(row,row.closest('[data-sheet]').querySelector('h3'));
  }
  for(const g of root.querySelectorAll('details.rd-group')){g.addEventListener('toggle',()=>addGroup(g));addGroup(g)}
  function renderNext() {
    const fragment = document.createDocumentFragment();
    for (const item of found.slice(nextPage,nextPage+30)) {
      const row = el('li',null,'rd-row'), info = el('div'), description = el('div');
      info.append(el('b',item.code),el('small','Poz. '+item.pos));
      const link = el('a',item.name,'rd-model');
      link.href = item.href;
      link.search='?poz='+encodeURIComponent(item.pos);
      description.append(link,el('div',item.sr),el('span',item.original));
      if (item.ean) description.append(el('small','EAN '+item.ean));
      if (item.replacement) description.append(el('em','Zamenska šifra '+item.replacement));
      const ask = el('button','Pošalji upit','rd-ask');
      ask.type = 'button';
      ask.setAttribute('aria-label','Pošalji upit za '+item.code+' – '+item.name);
      ask.addEventListener('click',() => askFor(item));
      row.append(info,description,item.flag ? el('em',item.flag) : ask);
      enhance(row,item);
      fragment.append(row);
    }
    matches.append(fragment);
    nextPage = matches.children.length;
    more.hidden = nextPage >= found.length;
    status.textContent = found.length ? 'Prikazano '+counted(nextPage)+' od '+counted(found.length)+' pozicija' : 'Nema poklapanja. Pokušajte samo sa oznakom modela ili sa šifrom dela.';
  }
  async function lookup() {
    const seq = ++lastQuery;
    const q = queryKey(input.value);
    const line = filter.value;
    results.hidden = !q && (!line || line === root.dataset.line);
    $('rd-browse').hidden = !results.hidden;
    if (results.hidden) return;
    more.hidden = true;
    matches.replaceChildren();
    status.textContent = 'Pretražujem katalog…';
    try {
      const all = await readIndex();
      if (seq !== lastQuery) return;
      const tokens = q.split(/ +/).filter(Boolean), one = compact(q);
      const score = item => {
        if (!one) return 0;
        if (item.sku.includes(one)) return 5;
        if (compact(item.m) === one) return 4;
        if (compact(item.m).startsWith(one)) return 3;
        return item.tokens.includes(q) ? 2 : 1;
      };
      const inScope = item => !line || item.line === line;
      const exactCode = one.length >= 5 && all.some(item => inScope(item) && item.sku.includes(one));
      const modelTokens = new Set(tokens.filter(word => /[0-9]/.test(word) && word.length >= 3 && !/^\d+(?:v|hz|uf|w|mm|m|ph)$/.test(word) &&
        all.some(item => inScope(item) && item.modelWords.includes(word))));
      // Qualifiers belong to the selected model. A letter in a description or
      // an unrelated voltage in a part name must not select another variant.
      const suffixes = new Set();
      if (modelTokens.size) {
        for (const term of tokens) {
          if (/^(?:c|er|emc|mc|rev|ul|ls|l|dx|sx|3ph|bpr|rap|std)$/.test(term)) suffixes.add(term);
          if (/^(?:24|115|230|400)v$/.test(term) && !tokens.includes('c') &&
              all.some(item => inScope(item) && item.modelWords.includes(term) &&
                [...modelTokens].every(word => item.modelWords.includes(word)))) suffixes.add(term);
        }
      }
      found = all.filter(item => inScope(item) && [...suffixes].every(term => item.modelWords.includes(term)) &&
        (exactCode ? item.sku.includes(one) :
        !one || tokens.every(word => modelTokens.has(word) ? item.modelWords.includes(word) :
        item.tokens.includes(word) || item.short.includes(word)) || item.short.includes(one)));
      if (q) {
        found.forEach(item => {item.rank = score(item);});
        found.sort((a,b) => b.rank - a.rank);
      }
      nextPage = 0;
      renderNext();
    } catch {
      if (seq !== lastQuery) return;
      status.textContent = 'Pretraga trenutno nije dostupna. Izaberite model ispod ili nam pošaljite fotografiju oznake.';
      $('rd-browse').hidden = false;
    }
  }
  function compose() {
    const ok = qty.validity.valid && qty.valueAsNumber > 0;
    const body = 'Poštovanje, molim za proveru kompatibilnosti, cenu i rok nabavke.\n' + selected + '\nTražena količina: '+qty.value+'.';
    const wa = $('rd-whatsapp'), email = $('rd-email');
    if (ok) {
      wa.href = 'https://wa.me/381655764215?text='+encodeURIComponent(body);
      email.href = 'mailto:info@pericsistemi.rs?subject='+encodeURIComponent('Upit za FAAC rezervni deo '+$('rd-code').textContent)+'&body='+encodeURIComponent(body);
    } else {
      wa.removeAttribute('href'); email.removeAttribute('href');
    }
  }
  function askFor({name,pos,code,original,replacement,sr}) {
    selected = ['FAAC '+name, 'Pozicija '+pos+' · Šifra '+code, sr, original,
       replacement && 'Zamenska šifra '+replacement].filter(Boolean).join('\n');
    $('rd-code').textContent = code;
    $('rd-data').textContent = selected;
    qty.value = '1';
    compose();
    dialog.showModal();
  }
  $('rd-browse').addEventListener('click',e => {
    const ask = e.target.closest('.rd-ask');
    if (!ask || !dialog.showModal) return;
    e.preventDefault();
    const row = ask.closest('.rd-row');
    askFor({name:row.closest('[data-sheet]').dataset.sheet,pos:row.dataset.pos,code:row.querySelector('b').textContent,
        original:row.querySelector('span').textContent,sr:row.querySelector('strong').textContent,replacement:row.dataset.repl});
  });
  $('rd-close').addEventListener('click',() => dialog.close());
  qty.addEventListener('input', compose);
  for(const a of [$('rd-whatsapp'),$('rd-email')]) a.addEventListener('click',e => {
    if (!qty.reportValidity()) e.preventDefault();
  });
  input.addEventListener('input',()=>{clearTimeout(timer);++lastQuery;timer=setTimeout(lookup,160);});
  filter.addEventListener('change',lookup);
  form.addEventListener('submit',e=>{e.preventDefault();clearTimeout(timer);lookup();});
  $('rd-reset').addEventListener('click',()=>{
    input.value = ''; filter.value = ''; lookup(); input.focus();
  });
  more.addEventListener('click',renderNext);
  function reveal() {
    if (location.hash.length < 2) return;
    const target = $(location.hash.slice(1));
    if (!target || !$('rd-browse').contains(target)) return;
    if ($('rd-browse').hidden) {
      ++lastQuery;
      input.value = '';
      filter.value = root.dataset.line || '';
      results.hidden = true;
      $('rd-browse').hidden = false;
    }
    const group = target.closest('details');
    if (target.matches('h3[id^="d-"]'))return;
    if (group) group.open = true;
    if (group) requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
  }
  window.addEventListener('hashchange',reveal);
  matches.addEventListener('click',event => {
    const a = event.target.closest('a.rd-model');
    if (a && a.pathname === location.pathname && a.hash === location.hash && a.search===location.search) reveal();
  });
  const query = new URLSearchParams(location.search);
  if (query.has('q')) input.value = query.get('q').slice(0,90);
  if (query.has('grupa')) filter.value = query.get('grupa');
  if (input.value || filter.value) lookup();
  else reveal();
  // Use the sheet IDs and parts already present in the category page.
  const sheets = [...root.querySelectorAll('[data-sheet] h3[id]')].filter(h=>/^d-\d+-\d+$/.test(h.id));
  function mountDrawing() {
    const panel = el('section',null,'rd-drawing');
    panel.id = 'rd-drawing';
    panel.innerHTML = `
      <style>
      #rd .rd-drawing{border:1px solid var(--line);border-radius:16px;padding:clamp(12px,2vw,24px);margin-bottom:20px;background:white;scroll-margin-top:110px}
      #rd .rd-drawing select{width:100%;max-width:100%;font-size:16px}
      #rd .rd-tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:12px 0}
      #rd .rd-tools button{padding:6px 14px;min-height:44px;min-width:44px;font-size:18px}
      #rd .rd-tools a{margin-left:auto;font-size:14px}
      #rd .rd-viewport{overflow:auto;position:relative;background:white;border:1px solid var(--line);border-radius:10px;margin-bottom:14px;overscroll-behavior-x:contain}
      #rd .rd-paper{position:relative;overflow:hidden;margin:auto}
      #rd .rd-paper iframe{position:absolute;top:0;left:0;display:block;width:880px;max-width:none;height:1200px;border:none;pointer-events:none;transform-origin:0 0;background:white}
      #rd .rd-drawing .rd-list{margin:10px 0 0}
      #rd .rd-drawing .rd-help{font-size:14px;color:var(--muted);margin:8px 0}
      </style>
      <p class="rd-eyebrow">FAAC · Fabrička šema</p>
      <label for="rd-sheet">1. Izaberi model i izvedbu</label>
      <select id="rd-sheet"></select>
      <div class="rd-tools">
        <button type="button" aria-label="Umanji crtež">−</button>
        <button type="button" aria-label="Prikaži ceo crtež">100%</button>
        <button type="button" aria-label="Uvećaj crtež">+</button>
        <a target="_blank" rel="noopener noreferrer">Otvori original ↗</a>
      </div>
      <p class="rd-help" role="status" id="rd-loading">Učitavam fabričku šemu…</p>
      <div class="rd-viewport" tabindex="0" role="region" aria-label="Fabrički crtež sa brojevima pozicija"><div class="rd-paper"></div></div>
      <label for="rd-position">2. Dodirni označeni broj ili izaberi poziciju</label>
      <select id="rd-position"></select>
      <div aria-live="polite"><ul class="rd-list"></ul></div>
      <p class="rd-help">Uvećaj šemu dugmetom +. Broj pozicije važi samo za izabranu šemu. Za pretragu svih modela koristi polje ispod.</p>`;
    form.before(panel);
    const model = $('rd-sheet'), position = $('rd-position'), list = panel.querySelector('ul');
    const view = panel.querySelector('.rd-viewport'), paper = view.firstChild;
    const [minus,reset,plus] = panel.querySelectorAll('button');
    let zoom = 1, rows = [];
    const marks=fetch('/js/faac-pozicije.json').then(r=>r.json()).catch(()=>({}));
    const summary=el('div',null,'rd-selection');
    summary.setAttribute('role','status');view.after(summary);
    let width=880,height=570;
    function highlight(focus){
      const value=position.value;
      let first;
      for(const b of paper.querySelectorAll('.rd-hot')){
        const on=value===b.value;
        b.setAttribute('aria-pressed',String(on));
        if(on&&!first)first=b;
      }
      if(first&&focus){
        view.scrollLeft=first.offsetLeft+first.offsetWidth/2-view.clientWidth/2;
        view.scrollTop=first.offsetTop+first.offsetHeight/2-view.clientHeight/2;
      }
      for(const r of rows)r.classList.toggle('rd-current',r.dataset.pos===value);
      const one=list.firstElementChild;
      summary.textContent=one&&value!=='all'?'Poz. '+value+' · '+one.querySelector('b').textContent+' · '+(one.querySelector('strong')?.textContent||'')+(list.children.length>1?' · više izvedbi':'')+(!first?' · bez oznake na crtežu':''):'';
    }
    async function overlay(h,frame,numbers){
      const id=h.id.split('-').pop(),data=(await marks)[id];
      if(frame!==paper.firstChild)return;
      const hint=panel.querySelector('.rd-help:last-child');
      if(!data){hint.textContent='Broj izaberite iz liste ispod šeme.';return}
      [width,height]=data;
      frame.style.width=width+'px';
      const canonical=n=>/^\d+$/.test(n)?String(Number(n)):n;
      const anchors=new Map(numbers.map(n=>[canonical(n),n]));
      for(const [key,x,y,w,t] of data[2]){
        const n=anchors.get(canonical(key));
        if(!n)continue;
        const b=action('',()=>{
          position.value=n;showParts(false);
          if(summary.getBoundingClientRect().bottom>innerHeight-85)summary.scrollIntoView({block:'center'});
        },'rd-hot');
        b.value=n;b.title='Pozicija '+n;b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed','false');
        Object.assign(b.style,{left:(x-2)/width*100+'%',top:(y-2)/height*100+'%',width:(w+4)/width*100+'%',height:(t+4)/height*100+'%'});
        paper.append(b);
      }
      resize(zoom);highlight(true);
      for (const dot of paper.querySelectorAll('.rd-hot'))dot.onfocus=()=>dot.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    function resize(z) {
      const w = view.clientWidth;
      if (!w) return;
      const x = (view.scrollLeft+w/2)/(paper.offsetWidth||w);
      const y = (view.scrollTop+view.clientHeight/2)/(paper.offsetHeight||1);
      zoom = Math.max(1,Math.min(5,z));
      const scale = Math.min(1,w/width)*zoom;
      paper.style.width = width*scale+'px';
      paper.style.height = height*scale+'px';
      view.style.height = Math.min(height*scale+2,innerHeight*.68)+'px';
      paper.firstChild.style.transform = 'scale('+scale+')';
      view.scrollLeft = zoom===1 ? 0 : paper.offsetWidth*x-w/2;
      view.scrollTop = zoom===1 ? 0 : paper.offsetHeight*y-view.clientHeight/2;
      reset.textContent = Math.round(zoom*100)+'%';
      minus.disabled = zoom===1;
      plus.disabled = zoom===5;
    }
    minus.onclick=()=>resize(zoom/1.5);
    plus.onclick=()=>resize(zoom*1.5);
    reset.onclick=()=>resize(1);
    // Nearest label on a small screen, without overlapping click areas.
    paper.addEventListener('click',e=>{
      if(e.target!==paper)return;
      let nearest=null,distance=13;
      for(const b of paper.querySelectorAll('.rd-hot')){
        const r=b.getBoundingClientRect();
        const d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));
        if(d<distance){distance=d;nearest=b}
      }
      if(nearest)nearest.click();
    });
    function draw(h) {
      width=880;height=570;summary.textContent='';
      for(const r of rows)r.classList.remove('rd-current');
      model.value = h.id;
      const frame = el('iframe');
      $('rd-loading').hidden = false;
      frame.onload = () => {
        if (frame === paper.firstChild) $('rd-loading').hidden = true;
      };
      frame.title = 'FAAC · '+h.textContent;
      frame.tabIndex = -1;
      frame.setAttribute('sandbox','');
      frame.referrerPolicy = 'no-referrer';
      frame.src = 'https://spareparts.faacgroup.com/accessautomation/spareparts/drawing/'+h.id.split('-').pop();
      panel.querySelector('a').href = frame.src;
      paper.replaceChildren(frame);
      resize(1);
      rows = [...h.parentElement.querySelectorAll('.rd-row')];
      list.replaceChildren();
      position.replaceChildren(new Option('Izaberi poziciju',''),new Option('Sve pozicije sa ove šeme','all'));
      const numbers = [...new Set(rows.map(r=>r.dataset.pos))].sort((a,b)=>Number(a)-Number(b));
      for (const n of numbers) position.add(new Option('Pozicija '+n,n));
      overlay(h,frame,numbers);
      if(location.hash==='#'+h.id&&numbers.includes(query.get('poz'))){position.value=query.get('poz');showParts(true)}
    }
    function showParts(focus){
      list.replaceChildren();
      for(const r of rows) if(position.value==='all'||r.dataset.pos===position.value){
        const c=r.cloneNode(true);
        c.querySelector('.rd-extra')?.remove();c.classList.remove('rd-current');
        addControls(c,$(model.value));list.append(c);
      }
      highlight(focus);
    }
    position.onchange=()=>showParts(true);
    list.onclick=e=>{
      const ask=e.target.closest('.rd-ask');
      if(!ask) return;
      e.preventDefault();
      const row=ask.closest('.rd-row');
      askFor({name:$(model.value).textContent,pos:row.dataset.pos,code:row.querySelector('b').textContent,
        original:row.querySelector('span').textContent,sr:row.querySelector('strong').textContent,replacement:row.dataset.repl});
    };
    for(const h of sheets) model.add(new Option(h.textContent,h.id));
    model.disabled = sheets.length === 1;
    model.onchange=()=>draw($(model.value));
    function followLink(){
      const h=sheets.find(s=>s.id===location.hash.slice(1));
      if(h){draw(h);requestAnimationFrame(()=>panel.scrollIntoView({block:'start',behavior:'instant'}));}
    }
    draw(sheets.find(s=>s.id===location.hash.slice(1))||sheets[0]);
    if(location.hash.startsWith('#d-'))window.addEventListener('load',()=>requestAnimationFrame(()=>panel.scrollIntoView({block:'start',behavior:'instant'})),{once:true});
    window.addEventListener('hashchange',followLink);
    window.addEventListener('resize',()=>resize(zoom));
    for(const h of sheets){
      const btn=el('button','Pogledaj šemu');
      btn.type='button';
      btn.onclick=()=>{draw(h);panel.scrollIntoView({block:'start'});};
      h.after(btn);
    }
  }
  if(sheets.length) mountDrawing();
})();
