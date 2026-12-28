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
  function renderNext() {
    const fragment = document.createDocumentFragment();
    for (const item of found.slice(nextPage,nextPage+30)) {
      const row = el('li',null,'rd-row'), info = el('div'), description = el('div');
      info.append(el('b',item.code),el('small','Poz. '+item.pos));
      const link = el('a',item.name,'rd-model');
      link.href = item.href;
      description.append(link,el('div',item.sr),el('span',item.original));
      if (item.ean) description.append(el('small','EAN '+item.ean));
      if (item.replacement) description.append(el('em','Zamenska šifra '+item.replacement));
      const ask = el('button','Pošalji upit','rd-ask');
      ask.type = 'button';
      ask.setAttribute('aria-label','Pošalji upit za '+item.code+' – '+item.name);
      ask.addEventListener('click',() => askFor(item));
      row.append(info,description,item.flag ? el('em',item.flag) : ask);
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
    if (group) group.open = true;
    if (group) requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
  }
  window.addEventListener('hashchange',reveal);
  matches.addEventListener('click',event => {
    const a = event.target.closest('a.rd-model');
    if (a && a.pathname === location.pathname && a.hash === location.hash) reveal();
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
      <label for="rd-position">2. Pronađi deo po broju sa crteža</label>
      <select id="rd-position"></select>
      <div aria-live="polite"><ul class="rd-list"></ul></div>
      <p class="rd-help">Broj pozicije važi samo za izabranu šemu. Za pretragu svih modela koristi polje ispod.</p>`;
    form.before(panel);
    const model = $('rd-sheet'), position = $('rd-position'), list = panel.querySelector('ul');
    const view = panel.querySelector('.rd-viewport'), paper = view.firstChild;
    const [minus,reset,plus] = panel.querySelectorAll('button');
    let zoom = 1, rows = [];
    function resize(z) {
      const w = view.clientWidth;
      if (!w) return;
      const x = (view.scrollLeft+w/2)/(paper.offsetWidth||w);
      const y = (view.scrollTop+view.clientHeight/2)/(paper.offsetHeight||1);
      zoom = Math.max(1,Math.min(5,z));
      const scale = Math.min(1,w/880)*zoom;
      paper.style.width = 880*scale+'px';
      paper.style.height = 570*scale+'px';
      view.style.height = Math.min(570*scale+2,innerHeight*.68)+'px';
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
    function draw(h) {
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
    }
    position.onchange=()=>{
      list.replaceChildren();
      for(const r of rows) if(position.value==='all'||r.dataset.pos===position.value) list.append(r.cloneNode(true));
    };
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
      if(h) draw(h);
    }
    draw(sheets.find(s=>s.id===location.hash.slice(1))||sheets[0]);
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
