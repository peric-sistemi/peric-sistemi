/* Local comparison only; selected products can be shared through URL parameters.
 * No remote request until visitor follows a product, source or contact link. */
(() => {
'use strict';
const root=document.querySelector('.ps-market');
if(!root) return;
const q=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const cards=all('[data-compare-id]'), type=q('#cmp-type'), brand=q('#cmp-brand'), search=q('#cmp-search'),
 panel=q('#cmp-panel'), status=q('#cmp-status'), result=q('#cmp-result'), count=q('#cmp-count'), inquiry=q('#cmp-inquiry'),
 purpose=q('#cmp-purpose'), diff=q('#cmp-diff'), options=q('#cmp-options');
if(!cards.length || !type || !panel) return;
const {psQuery,psFlat,psExact,psCodes}=window.psCatalogTools;
const labels={sku:'Oznaka / šifra',brand:'Proizvođač',frequency:'Frekvencija',channels:'Kanali / funkcije',range:'Domet',material:'Materijal',spec:'Podaci iz kataloga',mass:'Maks. masa krila',length:'Maks. dužina krila / kraka',area:'Površina vrata',speed:'Brzina / vreme otvaranja',power:'Snaga',duty:'Radni režim',voltage:'Napon motora',supply:'Mrežno napajanje',controller:'Centrala / elektronika',wifi:'Wi-Fi modul / aplikacija',protection:'IP zaštita',temperature:'Radna temperatura',dimensions:'Dimenzije / masa pogona',note:'Napomena za izbor',details:'Ostali tehnički podaci'};
const selected=new Set();
const val=(card,key)=>key==='sku'?psCodes[card.dataset.compareId].join(' / '):key==='brand'?card.dataset.brand:card.querySelector('[data-field="'+key+'"]')?.textContent || 'Nije potvrđeno';
const name=card=>card.querySelector('h3').textContent;
function elt(tag,text,cls){const e=document.createElement(tag); if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
function links(){
 const n=[...selected].map(name).join(' / ');
 const msg='Poštovanje, interesuje me '+purpose.value.toLowerCase()+'. Želim ponudu i savet za izbor: '+n+'. Lokacija: __. Dimenzije i način korišćenja: __.';
 q('#cmp-whatsapp').href='https://wa.me/381655764215?text='+encodeURIComponent(msg);
 q('#cmp-email').href='mailto:info@pericsistemi.rs?subject='+encodeURIComponent('Upit za izbor opreme – '+n)+'&body='+encodeURIComponent(msg);
}
function share(){
 try{sessionStorage.setItem('ps-compare-v2',JSON.stringify([...selected].map(c=>c.dataset.compareId)))}catch{}
 const url=new URL(location.href);
 url.searchParams.delete('model');
 selected.forEach(card=>url.searchParams.append('model',card.dataset.compareId));
 try{history.replaceState(null,'',url)}catch(e){/* local file or sandbox */}
}
function rowKeys(category){
 if(!['klizne','dvokrilne','garazne','stubici','rampe'].includes(category)){
  return ['sku','brand','frequency','channels','range','material','protection','spec'].filter(k=>[...selected].some(c=>val(c,k)!=='Nije potvrđeno'));
 }
 const exclude=category==='garazne'?['mass']:category==='stubici'||category==='rampe'?['mass','area']:['area'];
 return Object.keys(labels).filter(key=>!exclude.includes(key)&&!['frequency','channels','range','material','spec'].includes(key));
}
function render(message){
 const models=[...selected]; cards.forEach(card=>{
  const is=selected.has(card),button=card.querySelector('[data-compare-button]');
  button.setAttribute('aria-pressed',String(is));button.textContent=is?'Ukloni iz poređenja':'Dodaj za poređenje';
  card.classList.toggle('is-selected',is);card.querySelector('.ps-market-jump').hidden=!is;
 });
 status.textContent=message||(models.length===0?'Izaberite od 2 do 4 modela iste kategorije.':models.length===1?'Izabran je jedan model. Dodajte još jedan radi poređenja.':'Izabrano '+models.length+' modela. Parametri su poravnati po redovima.');
 result.replaceChildren();
 options.hidden=!models.length;diff.disabled=models.length<2;
 if(models.length){
  const wrap=elt('div',undefined,'cmp-table-scroll');wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Tabela izabranih modela, horizontalno pomeranje');
  const table=elt('table',undefined,'cmp-table');table.dataset.models=String(models.length);
  const caption=elt('caption','Tehničko poređenje izabranih modela');table.append(caption);
  const thead=elt('thead'),header=elt('tr'),parameter=elt('th','Karakteristika');parameter.scope='col';header.append(parameter);
  models.forEach(card=>{
   const th=elt('th');th.scope='col';const pic=card.querySelector('img').cloneNode(true);pic.removeAttribute('id');pic.loading='eager';
   const link=card.querySelector('h3 a').cloneNode(true);link.className='cmp-head-link';
   const remove=elt('button','Ukloni','ps-market-secondary cmp-remove');remove.type='button';remove.setAttribute('aria-label','Ukloni '+name(card));remove.addEventListener('click',()=>{selected.delete(card);render();filter();share();q('#cmp-clear').focus()});
   th.append(pic, link,remove);header.append(th);
  });thead.append(header);table.append(thead);
  const tbody=elt('tbody');
  let visible=0;
  rowKeys(models[0].dataset.category).forEach(key=>{
   const values=models.map(c=>val(c,key));
   const same=values.every(v=>v===values[0]);
   if(diff.checked&&!diff.disabled&&same)return;
   visible++;
   const tr=elt('tr');const th=elt('th',labels[key]);th.scope='row';tr.append(th);
   values.forEach(value=>{
    const td=elt('td');
    if(key==='details'){
     const det=elt('details'),sum=elt('summary','Prikaži tehničke podatke'),p=elt('p',value);det.append(sum,p);td.append(det);
    }else{td.textContent=value;if(/^(Nije potvrđeno|Prema reviziji)/.test(value))td.className='cmp-unknown';}
    tr.append(td);
   });tbody.append(tr);
  });
  if(!visible){const tr=elt('tr'),td=elt('td','Nema razlika u prikazanim poljima.');td.colSpan=models.length+1;tr.append(td);tbody.append(tr);}
  const sourceRow=elt('tr'),st=elt('th','Dokumentacija i detalji');st.scope='row';sourceRow.append(st);
  models.forEach(card=>{const td=elt('td');card.querySelectorAll('.cmp-source-list a').forEach(a=>td.append(a.cloneNode(true)));sourceRow.append(td)});tbody.append(sourceRow);
  table.append(tbody);wrap.append(table);result.append(wrap);
 }
 inquiry.hidden=!models.length;links();
}
function filter(){
 const term=psQuery(search.value),exact=psExact(term);let visible=0;
 cards.forEach(card=>{const show=(type.value==='all'||card.dataset.category===type.value)&&(brand.value==='all'||card.dataset.brand===brand.value)&&(exact.length?exact.includes(card.dataset.compareId):!term||term.split(' ').every(w=>card.dataset.terms.includes(w))||psFlat(card.dataset.terms).includes(psFlat(term)));card.hidden=!show;if(show)visible++});
 count.textContent=visible+' od '+cards.length+' modela / porodica'+(selected.size?' · Izabrano '+selected.size:'');
}
q('.ps-market-controls').hidden=false;panel.hidden=false;
cards.forEach(card=>{
 const button=card.querySelector('[data-compare-button]');button.hidden=false;
 const codes=psCodes[card.dataset.compareId].join(' / ');
 card.dataset.terms=psQuery(card.textContent+' '+codes);
 card.querySelector('h3').after(elt('small','Oznaka · '+codes));
 const jump=elt('a','Pogledaj poređenje ↑','ps-market-jump');jump.href='#cmp-panel';jump.hidden=true;button.after(jump);
 button.addEventListener('click',()=>{
  if(selected.has(card)) selected.delete(card);
  else if(selected.size===4){render('Možete izabrati najviše četiri modela. Uklonite jedan pre dodavanja.');status.scrollIntoView({block:'center'});return}
  else if(selected.size&&[...selected][0].dataset.category!==card.dataset.category){render('Uporedite modele iste kategorije ili očistite prethodni izbor.');status.scrollIntoView({block:'center'});return}
  else selected.add(card);
  render();filter();share();
 });
});
[type,brand,search].forEach(el=>el.addEventListener(el===search?'input':'change',filter));
purpose.addEventListener('change',links);diff.addEventListener('change',()=>render());
q('#cmp-clear').addEventListener('click',()=>{selected.clear();render();filter();share()});
q('#cmp-copy').addEventListener('click',async()=>{
 const url=new URL(location.href);url.hash='cmp-panel';
 try{await navigator.clipboard.writeText(url.href);status.textContent='Link poređenja je kopiran.'}
 catch{window.prompt('Kopirajte link poređenja',url.href)}
});
const params=new URLSearchParams(location.search),category=params.get('kat');
if([...type.options].some(o=>o.value===category)) type.value=category;
for(const id of params.getAll('model').flatMap(v=>v.split(','))){
 const card=cards.find(c=>c.dataset.compareId===id);
 if(card&&selected.size<4&&(!selected.size||[...selected][0].dataset.category===card.dataset.category))selected.add(card);
}
if(selected.size){type.value=[...selected][0].dataset.category;share()}
render();filter();
})();
