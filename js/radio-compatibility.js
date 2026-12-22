/* Radio compatibility: explicit model/protocol matches, not inferred from frequency or brand. */
(() => {
'use strict';
const S={
 niceOne:'https://www.niceforyou.com/sites/default/files/upload/catalogues-brochures/nice_cat_industrial_en.pdf#page=44',
 niceInti:'https://www.niceforyou.com/sites/default/files/upload/catalogues-brochures/nice_gate_door_catalogue_en.pdf#page=200',
 niceOxi:'https://www.niceforyou.com/sites/default/files/upload/manuals/IST228R02.4851.pdf#page=3',
 niceBd:'https://www.niceforyou.com/sites/default/files/upload/manuals/idv0603a01en.pdf#page=3',
 niceRd:'https://partnershop.niceforyou.com/pl_pl/kategoria-podstawowa/rozwi%C4%85zania-do-bram-wjazdowych/zestawy/automatyka-do-bram-przesuwnych/zestaw-road-do-bramy-przesuwnej-do-400kg%2C-wbudowana-centrala-z-radiem%2C-2-piloty-flo2re-rd400kce-prdRD400KCE',
 niceRobo:'https://www.niceforyou.com/sites/default/files/upload/manuals/IDV0772A02SR.pdf#page=27',
 niceRbs:'https://www.niceforyou.com/sites/default/files/upload/manuals/IDV0777A01NLD.pdf#page=55',
 niceRb:'https://www.niceforyou.com/sites/default/files/upload/manuals/idv0629a01en.pdf#page=21',
 niceSbar:'https://www.niceforyou.com/sites/default/files/upload/manuals/ist-sbarr02.4865.pdf#page=17',
 niceMlbar:'https://www.niceforyou.com/sites/default/files/upload/manuals/idv0647a02mm.pdf#page=86',
 niceSpido:'https://www.niceforyou.com/sites/default/files/upload/manuals/IDV0564A02EN.pdf#page=32',
 niceSwing:'https://www.niceforyou.com/sites/default/files/upload/catalogues-brochures/nice_cat_gate_door_en.pdf#page=254',
 niceHyppo:'https://www.niceforyou.com/sites/default/files/upload/catalogues-brochures/nice_gate_door_catalogue_en.pdf#page=94',
 cardinSl524:'https://www.cardin.it/Attachment/zvl515-01.pdf#page=16',
 niceMc:'https://www.niceforyou.com/sites/default/files/upload/manuals/IDV0606A00EN.pdf#page=3',
 faacFds:'https://faac.blob.core.windows.net/web/1/root/xt2-xt4-fds-532382-reva-en.pdf#page=5',
 faacUpgrade:'https://www.faac.co.uk/simply-connect/hardware/fds-upgrade-system',
 faac740:'https://admin.faac.help/api/media-revision-files/file/1764688417245-3c4ef603-503d-482c-8c05-5ddc973d0d10-740D_732697_RevD_PL.pdf#page=4',
 faac034:'https://www.faac.help/products/e034/?filename=1753771915wpdm_E034_532874_RevC_IT.pdf&ind=1753771915295&refresh=68d78610b8bad1758955024&wpdmdl=35644#page=35',
 faac721:'https://admin.faac.help/api/media-revision-files/file/1775657520810-E721_532014_RevF_SV.pdf#page=1',
 faac045:'https://www.faac.help/en/documents/e045s-lc',
 cardin500:'https://www.cardin.it/Attachment/zvl544_03.pdf#page=12',
 cardinRadio:'https://www.cardin.it/en/products/radio-controls/',
 key:'https://www.keyautomation.com/en/support?category=ACCESSORI&faq=20&manuals=80&qg=20',
 keyCt:'https://keyautomation.com/en/products/accessor/accessori/control/ct10224/24v/900ct10324'
};
const remote = (id,name,brand,freq,code,source,url='') => ({id,name,brand,freq,code,source,url});
const remotes=[
 remote('nice-on2e','Nice ON2E','Nice','433,92 MHz','O-Code',S.niceOne,'proizvod-nice-era-one-on2e.html'),
 remote('nice-on4e','Nice ON4E','Nice','433,92 MHz','O-Code',S.niceOne,'proizvod-nice-era-one-on4e-on4efm.html'),
 remote('nice-on4efm','Nice ON4EFM','Nice','868,46 MHz','O-Code FM',S.niceOne,'proizvod-nice-era-one-on4e-on4efm.html'),
 remote('nice-inti','Nice INTI2','Nice','433,92 MHz','O-Code',S.niceInti,'proizvod-nice-era-inti2.html'),
 remote('nice-bd','Nice Era One BD (oznaka ON…BD)','Nice','433,92 MHz','BD',S.niceBd),
 remote('faac-fds2','FAAC XT2 FDS','FAAC','433,92 / 868,35 MHz','FDS',S.faacFds,'proizvod-faac-xt2-fds-xt4-fds-433868.html'),
 remote('faac-fds4','FAAC XT4 FDS','FAAC','433,92 / 868,35 MHz','FDS',S.faacFds,'proizvod-faac-xt2-fds-xt4-fds-433868.html'),
 remote('faac-fdsbd','FAAC XT2 / XT4 FDS BD','FAAC','433,92 / 868,35 MHz','FDS BD',S.faacFds),
 remote('cardin-504c2','Cardin TXQ504C2','Cardin','433 MHz','S504',S.cardin500,'proizvod-cardin-txq504c2.html'),
 remote('cardin-504c4','Cardin TXQ504C4','Cardin','433 MHz','S504',S.cardin500,'proizvod-cardin-s504-s508-4-kanala.html'),
 remote('cardin-508c4','Cardin TXQ508C4','Cardin','868 MHz','S508',S.cardin500,'proizvod-cardin-s504-s508-4-kanala.html'),
 remote('cardin-449','Cardin S449 – 4 kanala','Cardin','433,92 MHz','S449',S.cardinRadio,'proizvod-cardin-s449-4-kanala.html'),
 remote('key-sub','Key SUB R / PLAY R (plavi LED)','Key','433,92 MHz','Rolling code – R',S.key),
 remote('key-subf','Key SUB F / PLAY F (narandžasti LED)','Key','433,92 MHz','Rolling code – F',S.key)
];
const receiver=(id,name,brand,accept,source,notes)=>({id,name,brand,accept,source,notes});
const receivers=[
 receiver('nice-oxi','Nice OXI (433,92 MHz)','Nice',['nice-on2e','nice-on4e','nice-inti'],S.niceOxi,'Proveriti aktivan tip kodiranja i memoriju prijemnika. OXI je priključni, OX2 je žičani prijemnik.'),
 receiver('nice-oxifm','Nice OXIFM (868,46 MHz)','Nice',['nice-on4efm'],S.niceOxi,'Izvedba FM nije kompatibilna s daljincima na 433,92 MHz.'),
 receiver('nice-ox2','Nice OX2 (433,92 MHz, žičani)','Nice',['nice-on2e','nice-on4e','nice-inti'],S.niceOxi,'Spoljašnji žičani prijemnik; montažu i napajanje proveriti po centrali.'),
 receiver('nice-ox2fm','Nice OX2FM (868,46 MHz, žičani)','Nice',['nice-on4efm'],S.niceOxi,'Spoljašnji žičani FM prijemnik; montažu i napajanje proveriti po centrali.'),
 receiver('nice-oxibd','Nice OXIBD (433,92 MHz)','Nice',['nice-on2e','nice-on4e','nice-inti','nice-bd'],S.niceBd,'SM konektor; jednosmerno kodiranje zavisi od prethodno upisanih daljinaca. BD ima posebne uslove i funkcije; OXIBD/A je posebna izvedba.'),
 receiver('nice-robo','Nice RO600 – fabrički ugrađen','Nice',['nice-on2e','nice-on4e','nice-inti'],S.niceRobo,'Uputstvo za ROBO600 navodi O-Code, 433,92 MHz.'),
 receiver('nice-rbs','Nice RBS400 / 600 / 800 – fabrički ugrađen','Nice',['nice-on2e','nice-on4e','nice-inti','nice-bd'],S.niceRbs,'Ugrađeni prijemnik novih RBS modela prema tabeli 33: 433,92 MHz, O-Code i BD.'),
 receiver('nice-spido','Nice SPIDO600 – fabrički ugrađen','Nice',['nice-on2e','nice-on4e','nice-inti'],S.niceSpido,'Ugrađen prijemnik, O-Code 433,92 MHz prema tabeli 21.'),
 receiver('nice-rd','Nice RD400 – fabrički prijemnik kompleta RD400KCE','Nice',['nice-inti','nice-on2e','nice-on4e'],S.niceRd,'Fabrička dokumentacija kompleta navodi OPERA i INTI2; kod starijih revizija proveriti trenutno kodiranje i oznaku prijemnika.'),
 receiver('faac-xrn','FAAC XR2N / XR4N FDS','FAAC',['faac-fds2','faac-fds4','faac-fdsbd'],S.faacFds,'Spoljašnji prijemnik. Funkcije povratne informacije BD zavise od konkretnog prijemnika i centrale.'),
 receiver('faac-rp','FAAC RP FDS / RP2 FDS','FAAC',['faac-fds2','faac-fds4','faac-fdsbd'],S.faacFds,'Petopolni priključni prijemnik. Centrala mora podržavati tačan tip priključka.'),
 receiver('faac-xf','FAAC XF FDS / XF FDS LC','FAAC',['faac-fds2','faac-fds4','faac-fdsbd'],S.faacFds,'Tropolni modul. Proveriti da centrala i njena revizija podržavaju FDS; ne mešati sa starim XF433 / XF868.'),
 receiver('faac-xf433','FAAC XF433 (SLH sistem)','FAAC',['faac-fds2','faac-fds4','faac-fdsbd'],S.faacFds,'Samo uslovno: FDS daljinac može da radi kao sekundarni SLH, kada se podesi po fabričkom postupku za postojeći SLH sistem; nije nativni FDS.'),
 receiver('faac-xf868','FAAC XF868 (SLH sistem)','FAAC',['faac-fds2','faac-fds4','faac-fdsbd'],S.faacFds,'Samo uslovno: FDS daljinac može da radi kao sekundarni SLH, kada se podesi po fabričkom postupku za postojeći SLH sistem; nije nativni FDS.'),
 receiver('cardin-504','Cardin RQM504C1/C2, RQS0504C2, RQC504C1','Cardin',['cardin-504c2','cardin-504c4'],S.cardin500,'Prijemnici serije S504 na 433 MHz. Proveriti tačnu izvedbu i tip konektora.'),
 receiver('cardin-508','Cardin RQM508C1/C2, RQS0508C2, RQC508C1','Cardin',['cardin-508c4'],S.cardin500,'Prijemnici serije S508 na 868 MHz; ne mešati sa S504.'),
 receiver('cardin-449','Cardin prijemnik S449 (433,92 MHz)','Cardin',['cardin-449'],S.cardinRadio,'Ne pretpostavljati međusobnu kompatibilnost sa zasebnim porodicama S504 i S508.'),
 receiver('key-r','Key prijemnik sa potvrđenim SUB / PLAY R kodiranjem','Key',['key-sub'],S.key,'Proveriti tačan model i reviziju; F i druge izvedbe zahtevaju zasebnu proveru.')
];
const byId=Object.fromEntries(receivers.map(x=>[x.id,x]));
const rule=(ids,receiverIds,source,notes)=>({ids,receiverIds,source,notes});
const rules=[
 rule(['nice-robus-rbs400-2025','nice-robus-rbs600-2025','nice-robus-rbs800-2025'],['nice-rbs'],S.niceRbs,'Ugrađen prijemnik u dokumentovanoj RBS generaciji.'),
 rule(['nice-robo-600-ro600'],['nice-robo'],S.niceRobo,'Ugrađen prijemnik u dokumentovanoj RO600 reviziji.'),
 rule(['nice-road-rd400'],['nice-rd'],S.niceRd,'Dokumentovana RD400KCE izvedba.'),
 rule(['nice-mc824h'],['nice-oxi','nice-oxibd','nice-oxifm'],S.niceMc,'Izbor zavisi od tačnog SM prijemnika.'),
 rule(['nice-toona-to4024','nice-toona-to5024','nice-too3024','nice-too4500-too4524','nice-mc424l','nice-mc800'],['nice-oxi'],S.niceSwing,'Fabrička tabela navodi OXI uz odgovarajuću centralu: TOO3024/TOO4524 i standardni TO4024/TO5024 uz MC424L; TOO4500 uz MC800. Proveriti napon, tačnu reviziju i tip centrale.'),
 rule(['nice-hyppo-hy7024'],['nice-oxi','nice-oxibd','nice-oxifm'],S.niceHyppo,'HY7024 sa odgovarajućom MC824H centralom, prema katalogu; radio zavisi od ugrađenog SM prijemnika.'),
 rule(['nice-robus-rb400'],['nice-oxi'],S.niceRb,'Opcioni OXI (SM) prema uputstvu RB400; moguće druge fabričke ili naknadne izvedbe.'),
 rule(['nice-s4bar-s-bar'],['nice-oxi','nice-oxifm'],S.niceSbar,'S4BAR ima SM priključak; tehnička tabela navodi OXI i OXIFM.'),
 rule(['nice-m-bar-m3bar-m5bar-m7bar','nice-l9bar-l-bar'],['nice-oxi','nice-oxifm'],S.niceMlbar,'Dokumentovane M/L-BAR centrale sa opcionalnim SM prijemnikom; proveriti reviziju.'),
 rule(['nice-spido-600'],['nice-spido'],S.niceSpido,'Fabrički integrisani O-Code prijemnik 433,92 MHz.'),
 rule(['cardin-sl524cb'],['cardin-449'],S.cardinSl524,'Za raniju dokumentovanu SL524 reviziju (zvl515-01) sa S449; ako je oznaka CB, druga revizija ili drugi prijemnik, obavezna zasebna potvrda.'),
 rule(['faac-e034','faac-392-c'],['faac-xf','faac-xf433','faac-xf868'],S.faac034,'Za E034 Rev.C: ugrađeni XF FDS ili XF433/XF868 modul određuje radio-sistem; FDS modul ne prihvata stare SLH daljince.'),
 rule(['faac-740d'],['faac-rp'],S.faac740,'740D ima 5-polni J2 priključak za RP prijemnik; potvrditi tačan model i reviziju.'),
 rule(['faac-e045s-lc'],['faac-xf','faac-xf433','faac-xf868'],S.faac045,'Samo E045S LC; E045 bez ove oznake zahteva zasebnu proveru.'),
 rule(['key-ct10324','key-automation-turbo-s-tus6324'],['key-r'],S.keyCt,'CT10324 ima integrisan prijemnik 433,92 MHz. Za tačnu memoriju R kodiranja proveriti konkretni prijemnik.')
];
const catalog=typeof PS_EQUIPMENT_CATALOG==='undefined'?[]:PS_EQUIPMENT_CATALOG;
const centrals=[
 ['nice-mc824h','Nice MC824H'],['nice-mc424l','Nice MC424L'],['nice-mc800','Nice MC800'],['faac-740d','FAAC 740D'],['faac-e034','FAAC E034'],['faac-e721','FAAC E721'],['faac-e781s-lc','FAAC E781S LC'],['faac-e045','FAAC E045'],['faac-e045s-lc','FAAC E045S LC'],['key-ct10324','Key CT10324'],['key-14a','Key 14A']
].map(([id,name])=>({id,name,group:'centrala'}));
const systems=catalog.filter(x=>['sliding','swing','barrier','garage'].includes(x.group)).concat(centrals);
const lookup=(s,r,d)=>{
 const link=rules.find(x=>x.ids.includes(s));
 const chosen=byId[r];
 if(!s&&!r&&!d)return {kind:'unknown',message:'Izaberite motor, centralu, prijemnik ili daljinac.',candidates:[]};
 if(!s&&!r&&d){const candidates=receivers.filter(x=>x.accept.includes(d));return {kind:candidates.length?'info':'unknown',message:candidates.length?'Dokumentovani prijemnici za izabrani daljinac. Potvrdite koji je stvarno ugrađen; navedeni modeli motora važe samo uz odgovarajuću centralu i prijemnik.':'Nema potvrđenog prijemnika za ovaj model; potrebna je provera originalnog uputstva.',candidates};}
 if(s&&!link&&!r)return {kind:'unknown',message:'Za ovaj motor ili centralu nije potvrđen tačan radio prijemnik. Potrebna je oznaka modula; izaberite je ako je poznata.',candidates:[]};
 if(s&&r&&(!link||!link.receiverIds.includes(r)))return {kind:'uncertain',message:'Veza između izabranog motora/centrale i prijemnika nije potvrđena. Proverite priključak i verziju; prikazana radio-kompatibilnost sama po sebi nije potvrda montaže.',candidates:chosen?[chosen]:[],rule:link};
 const candidates=chosen?[chosen]:((link||{}).receiverIds||[]).map(i=>byId[i]);
 if(!d)return {kind:'info',message:'Prikazani su prijemnici i potvrđene porodice daljinaca. Izaberite daljinac za pojedinačnu proveru.',candidates,rule:link};
 const matches=candidates.filter(x=>x.accept.includes(d));
 if(matches.length)return {kind:'conditional',message:'Kompatibilna radio-porodica u navedenoj konfiguraciji; proverite tačnu reviziju, postojeće kodiranje i pravo upisa daljinca.',candidates:matches,rule:link};
 return {kind:'unknown',message:'Nema potvrđene kombinacije za izabrane oznake. Ne kupujte samo na osnovu frekvencije ili brenda.',candidates,rule:link};
};
globalThis.PS_RADIO_COMPAT={remotes,receivers,rules,systems,lookup};
if(typeof document==='undefined')return;
const el=id=>document.getElementById(id);
const system=el('rc-system'),rx=el('rc-receiver'),tx=el('rc-remote'),output=el('rc-result');
if(!system||!rx||!tx||!output)return;
function options(select,data){for(const x of data){const o=document.createElement('option');o.value=x.id;o.textContent=x.name;select.append(o);}}
options(system,systems);options(rx,receivers);options(tx,remotes);
function node(tag,content,cls){const n=document.createElement(tag);if(content)n.textContent=content;if(cls)n.className=cls;return n}
function addLink(parent,url,label){const a=node('a',label);a.href=url;if(url.startsWith('https://')){a.target='_blank';a.rel='noopener'}parent.append(a);}
function render(){
 const result=lookup(system.value,rx.value,tx.value); output.replaceChildren();
 const hdr=node('h3',{'unknown':'Potrebna provera','uncertain':'Radio-porodica, ali montaža nije potvrđena','info':'Moguće dokumentovane konfiguracije','conditional':'Potvrđena radio-porodica – uz uslove'}[result.kind]);
 output.append(hdr,node('p',result.message,'rc-message '+result.kind));
 if(result.rule){output.append(node('p',result.rule.notes));addLink(output,result.rule.source,'Fabričko uputstvo centrale/pogona ↗');}
 const selected=remotes.find(x=>x.id===tx.value);
 if(selected){
 const p=node('p',selected.name+' · '+selected.freq+' · '+selected.code);output.append(p);addLink(output,selected.source,'Fabrički izvor daljinca ↗');
 }
 for(const item of result.candidates){
 const card=node('article','','rc-card');card.append(node('h4',item.name),node('p',item.notes));
 const ul=node('ul');
 for(const d of remotes.filter(x=>item.accept.includes(x.id))){const li=node('li',d.name+' · '+d.freq+' · '+d.code);addLink(li,d.source,' Fabrički izvor ↗');ul.append(li);}
 card.append(ul);
 const linked=rules.filter(r=>r.receiverIds.includes(item.id)).flatMap(r=>r.ids).map(id=>systems.find(s=>s.id===id)).filter(Boolean);
 if(linked.length){const p=node('p');p.append(node('strong','Dokumentovane konfiguracije motora/centrala: '));p.append(document.createTextNode(linked.map(x=>x.name).join(', ')+'. Proveriti verziju i uslove iz uputstva.'));card.append(p);}
 addLink(card,item.source,'Fabrička dokumentacija prijemnika ↗');output.append(card);
 }
 const msg=['Provera kompatibilnosti daljinca','Motor/centrala: '+(system.selectedOptions[0]?.textContent||'Nepoznato'),'Prijemnik: '+(rx.selectedOptions[0]?.textContent||'Nepoznato'),'Daljinac: '+(tx.selectedOptions[0]?.textContent||'Nepoznato')].join('\n');
 el('rc-contact').href='https://wa.me/381655764215?text='+encodeURIComponent(msg);
}
[system,rx,tx].forEach(x=>x.addEventListener('change',render));
el('rc-reset').addEventListener('click',()=>{system.value=rx.value=tx.value='';render()});
const preset=new URLSearchParams(location.search);for(const [select,key] of [[system,'motor'],[rx,'prijemnik'],[tx,'daljinac']]){const v=preset.get(key);if([...select.options].some(o=>o.value===v))select.value=v;}
const q=preset.get('q');if(q){const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');const k=normalize(q);if(k){for(const select of [system,rx,tx]){const all=[...select.options].filter(o=>o.value);const found=all.find(o=>normalize(o.value)===k||normalize(o.textContent)===k)||all.find(o=>normalize(o.textContent).includes(k));if(found){select.value=found.value;break;}}}}
render();
})();
