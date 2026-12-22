(function(){
  'use strict';
  const q=document.getElementById('manual-q'),brand=document.getElementById('manual-brand'),group=document.getElementById('manual-group'),kind=document.getElementById('manual-kind'),count=document.getElementById('manual-count'),empty=document.getElementById('manual-empty');
  const cards=Array.from(document.querySelectorAll('.manual-card'));
  const compact=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const normalize=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function render(){
    const search=normalize(q.value),terms=search.split(/\s+/).filter(Boolean);
    let shown=0;
    cards.forEach(card=>{
      const name=normalize(card.querySelector('h2').textContent+' '+card.id+' '+card.dataset.brand);
      const match=!search || name.includes(search) || compact(name).includes(compact(search)) || terms.every(term=>name.includes(term));
      const visible=match&&(!brand.value||card.dataset.brand===brand.value)&&(!group.value||card.dataset.group===group.value)&&(!kind.value||card.dataset.kind===kind.value);
      card.hidden=!visible;
      if(visible) shown++;
    });
    count.textContent='Prikazano '+shown+' od '+cards.length+' stavki.';
    empty.hidden=shown!==0;
  }
  q.value=new URLSearchParams(window.location.search).get('q')||'';
  q.addEventListener('input',render);
  [brand,group,kind].forEach(el=>el.addEventListener('change',render));
  document.getElementById('manual-clear').addEventListener('click',function(){q.value='';brand.value='';group.value='';kind.value='';render();q.focus();});
  render();
})();
