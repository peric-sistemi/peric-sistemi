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
})();
