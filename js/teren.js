(()=>{
'use strict';
const $=s=>document.querySelector(s);
function closeVideo(btn){
 btn.parentElement.querySelector('iframe')?.remove();
 btn.setAttribute('aria-expanded','false');
 btn.textContent='▶ Učitaj Instagram snimak';
}
document.querySelectorAll('[data-reel]').forEach(btn=>btn.onclick=()=>{
 const open=btn.getAttribute('aria-expanded')==='true';
 document.querySelectorAll('[data-reel][aria-expanded=true]').forEach(closeVideo);
 if(open)return;
 const frame=document.createElement('iframe');
 frame.title='Instagram · '+btn.closest('article').querySelector('h2').textContent;
 frame.allowFullscreen=true;
 frame.src=btn.dataset.reel;
 btn.after(frame);
 btn.setAttribute('aria-expanded','true');
 btn.textContent='Zatvori snimak';
});
$('#ps-vfilters')?.addEventListener('click',()=>document.querySelectorAll('[data-reel][aria-expanded=true]').forEach(closeVideo));
$('[data-paper]')?.addEventListener('click',()=>window.print());
$('[data-share]')?.addEventListener('click',async e=>{
 const btn=e.currentTarget;
 try{await navigator.clipboard.writeText(location.origin+location.pathname);btn.textContent='Adresa je kopirana'}catch{btn.textContent=location.origin+location.pathname}
});
const form=$('#ps-logbook');
if(!form)return;
// The record is generated on the device. Never put form values in analytics or page URLs.
const report=$('#ps-report'), calendar=$('#ps-calendar'),request=$('#ps-request');
const date=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
form.querySelectorAll('[data-key]').forEach(el=>el.name=el.dataset.key);
const today=date(new Date());
form.elements.installed.max=today;
form.elements.reminder.min=today;
function clear(){
 report.hidden=true;
 $('#ps-values').textContent='';
 request.removeAttribute('href');
 calendar.removeAttribute('href');
}
form.oninput=form.onreset=clear;
form.onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(form),get=k=>String(data.get(k)||'').trim();
 let warranty='Rok montaže proverite u dokumentaciji.';
 if(get('installed')){
  const [y,m,d]=get('installed').split('-').map(Number);
  const until=date(new Date(y+2,m-1,Math.min(d,new Date(y+2,m,0).getDate())));
  warranty='Montaža: '+get('installed')+'\nOkvirni kraj garancije na montažu: '+until+(until<today?' (rok je prošao)':'');
 }
 const msg='Servis · '+get('model')+'\nMesto: '+(get('city')||'__')+'\nOpis: '+get('issue');
 const when=get('reminder');
 $('#ps-values').textContent=[msg,warranty,'Evidencija:\n'+(get('log')||'Bez zapisa'),when?'Planirani podsetnik: '+when:''].join('\n\n');
 calendar.hidden=!when;
 if(when){
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Peric Sistemi//Servis//SR','BEGIN:VEVENT','UID:'+Date.now()+'@pericsistemi.rs','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+when.replace(/-/g,''),'SUMMARY:Dogovoriti servis automatike - Peric Sistemi','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Dogovoriti pregled','TRIGGER:-P1D','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
  calendar.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);
 }
 request.href='https://wa.me/381655764215?text='+encodeURIComponent(msg);
 report.hidden=false;
 report.scrollIntoView({block:'center'});
};
form.querySelector('button').disabled=false;
})();
