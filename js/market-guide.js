/* Local product comparison and inquiry drafting. No storage or external requests until a visitor follows a contact link. */
(() => {
"use strict";
const root=document.querySelector(".ps-market");
if(root){
 const cards=[...root.querySelectorAll("[data-compare-id]")],type=document.querySelector("#cmp-type"),brand=document.querySelector("#cmp-brand"),search=document.querySelector("#cmp-search"),panel=document.querySelector("#cmp-panel"),status=document.querySelector("#cmp-status"),result=document.querySelector("#cmp-result"),count=document.querySelector("#cmp-count"),inquiry=document.querySelector("#cmp-inquiry"),purpose=document.querySelector("#cmp-purpose"),selected=new Set();
 if(cards.length&&type&&brand&&search&&panel){
  root.querySelector(".ps-market-controls").hidden=false;panel.hidden=false;
  const val=(card,field)=>card.querySelector('[data-field="'+field+'"]').textContent;
  const name=card=>card.querySelector("h3").textContent;
  const labels={cap:"Granica primene",voltage:"Napon motora",duty:"Radni režim",note:"Posebnost"};
  function links(){const n=[...selected].map(name).join(" / ");const msg="Poštovanje, interesuje me "+purpose.value.toLowerCase()+". Želim ponudu i savet za izbor: "+n+". Lokacija: __. Dimenzije i način korišćenja: __.";root.querySelector("#cmp-whatsapp").href="https://wa.me/381655764215?text="+encodeURIComponent(msg);root.querySelector("#cmp-email").href="mailto:info@pericsistemi.rs?subject="+encodeURIComponent("Upit za izbor opreme – "+n)+"&body="+encodeURIComponent(msg)}
  function render(message){cards.forEach(card=>{const is=selected.has(card),button=card.querySelector("[data-compare-button]");button.setAttribute("aria-pressed",String(is));button.textContent=is?"Ukloni iz poređenja":"Dodaj za poređenje";card.classList.toggle("is-selected",is);card.querySelector(".ps-market-jump").hidden=!is;});status.textContent=message|| (selected.size===0?"Izaberite 2 ili 3 modela iste kategorije.":selected.size===1?"Izabran je jedan model. Dodajte još jedan radi poređenja.":"Izabrano "+selected.size+" modela. Uporedite podatke i zatražite ponudu.");result.replaceChildren();const grid=document.createElement("div");grid.className="ps-market-results-grid";[...selected].forEach(card=>{const box=document.createElement("article");box.className="ps-market-result-card";const h=document.createElement("h3");h.textContent=name(card);const img=card.querySelector("img").cloneNode(true);img.removeAttribute("id");box.append(img,h);const dl=document.createElement("dl");for(const key of Object.keys(labels)){const row=document.createElement("div"),dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=labels[key];dd.textContent=val(card,key);row.append(dt,dd);dl.append(row);}box.append(dl);const remove=document.createElement("button");remove.type="button";remove.className="ps-market-secondary";remove.textContent="Ukloni "+name(card);remove.addEventListener("click",()=>{selected.delete(card);render();document.querySelector("#cmp-clear").focus()});box.append(remove);grid.append(box);});if(selected.size)result.append(grid);inquiry.hidden=selected.size===0;links()}
  function filter(){const q=search.value.trim().toLocaleLowerCase("sr-Latn");let visible=0;for(const card of cards){const show=(type.value==="all"||card.dataset.category===type.value)&&(brand.value==="all"||card.dataset.brand===brand.value)&&(!q||card.textContent.toLocaleLowerCase("sr-Latn").includes(q));card.hidden=!show;if(show)visible++;}count.textContent=visible+" od "+cards.length+" modela / porodica"+(selected.size?" · Izabrano "+selected.size:"");}
  cards.forEach(card=>{const button=card.querySelector("[data-compare-button]");button.hidden=false;const jump=document.createElement("a");jump.className="ps-market-jump";jump.href="#cmp-panel";jump.textContent="Pogledaj poređenje ↑";jump.hidden=true;button.after(jump);button.addEventListener("click",()=>{if(selected.has(card)){selected.delete(card);render();}else if(selected.size===3){render("Možete izabrati najviše tri modela. Uklonite jedan pre dodavanja.");status.scrollIntoView({block:"center",behavior:"auto"});}else if(selected.size&&[...selected][0].dataset.category!==card.dataset.category){render("Uporedite modele iste kategorije ili očistite prethodni izbor.");status.scrollIntoView({block:"center",behavior:"auto"});}else{selected.add(card);render();}filter();});});
  [type,brand,search].forEach(el=>el.addEventListener(el===search?"input":"change",filter));purpose.addEventListener("change",links);root.querySelector("#cmp-clear").addEventListener("click",()=>{selected.clear();render();filter()});
  const category=new URLSearchParams(location.search).get("kat");if(["klizne","dvokrilne","rampe"].includes(category))type.value=category;render();filter();
 }
}
const ramp=document.querySelector("#rampa-upit");
if(ramp){
 const form=ramp.querySelector("form"),out=ramp.querySelector("#ramp-status"),email=ramp.querySelector("#ramp-email"),wa=ramp.querySelector("#ramp-wa");if(form&&out&&email&&wa){
 const fields=form.elements, city=fields.namedItem("city"), width=fields.namedItem("width");
 const {daily,peak,scope}=fields, preview=form.querySelector("#ramp-preview");
 const draft=preview?.querySelector("textarea");
 const service=()=>scope.value==="Servis i dijagnostika";
 const meters=()=>width.value.trim().replace(",",".");
 function validate(){
  city.setCustomValidity(city.value.trim() ? "" : "Unesite grad ili naselje.");
  width.required=!service();
  width.parentElement.firstChild.textContent="Svetla širina prolaza (m) "+(width.required?"*":"(opciono)");
  const w=meters();
  width.setCustomValidity((!w && !width.required) || (/^\d+(?:\.\d{1,2})?$/.test(w) && +w>=0.5 && +w<=40) ? "" : "Unesite širinu od 0,5 do 40 m, na primer 4,25.");
  peak.setCustomValidity(daily.value && peak.value && +peak.value>+daily.value ? "Broj prolazaka u jednom satu ne može biti veći od dnevnog broja." : "");
 }
 function update(){
  validate();
  const valid=form.checkValidity();
  wa.hidden=email.hidden=!valid;
  if(preview)preview.hidden=!valid;
  if(!valid){
   if(draft)draft.value="";
   wa.removeAttribute("href");email.removeAttribute("href");
   out.textContent="Proverite unete podatke i ponovo pripremite upit.";
   return;
  }
  const data=new FormData(form),get=k=>String(data.get(k)||"").trim();
  const topic=service()?"Servis parking rampe":"Ponuda za parking rampu";
  const msg=[service()?"Poštovanje, potreban mi je servis parking rampe.":"Poštovanje, želim ponudu za parking rampu.",
   "Lokacija: "+get("city"),"Objekat: "+get("object"),
   meters() && "Svetla širina prolaza: "+meters().replace(".",",")+" m",
   get("daily") && "Prolasci dnevno: "+get("daily"),
   get("peak") && "Prolasci u najprometnijem satu: "+get("peak"),
   (!service() || fields.control.selectedIndex>0) && "Kontrola pristupa: "+get("control"),
   "Obim: "+get("scope"),"Napajanje/priprema: "+get("power"),
   get("notes") && "Napomena: "+get("notes")].filter(Boolean).join("\n");
  if(draft)draft.value=msg;
  wa.href="https://wa.me/381655764215?text="+encodeURIComponent(msg);
  email.href="mailto:info@pericsistemi.rs?subject="+encodeURIComponent(topic)+"&body="+encodeURIComponent(msg);
  out.textContent="Poruka je spremna. Još nije poslata.";
 }
 preview?.querySelector("button").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(draft.value);out.textContent="Poruka je kopirana."}
  catch{draft.focus();draft.select();out.textContent="Tekst je označen. Izaberite Kopiraj na svom uređaju."}
 });
 function edit(){if(!wa.hidden)update();else validate()}
 form.addEventListener("input",edit);
 form.addEventListener("change",edit);
 form.addEventListener("submit",event=>{
  event.preventDefault();update();
  if(!wa.hidden)window.dispatchEvent(new CustomEvent("ps-tool-result",{detail:"ramp_quote_prepared"}));
 });
 validate();form.hidden=false;
 }}
})();