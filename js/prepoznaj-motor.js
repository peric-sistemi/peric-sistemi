// Pretraga po slici. Lokalno poređenje sa fotografijama iz javnog kataloga.
(()=>{
  'use strict';
  const panel=document.createElement('dialog');
  panel.id='ps-camera';panel.setAttribute('aria-labelledby','ps-cam-title');
  panel.innerHTML='<style>'+
  '#ps-camera{position:fixed;inset:0;margin:auto;width:min(580px,94vw);max-height:90dvh;overflow:auto;padding:22px;background:#fff;color:#23272c;border:0;border-radius:18px;font:16px/1.45 system-ui;text-align:left}#ps-camera::backdrop{background:#131a22aa}'+
  '#ps-camera *{box-sizing:border-box}#ps-camera h2{font:bold 23px/1.25 system-ui;max-width:75%;margin:0;text-align:left;color:#202328}#ps-camera p{margin:10px 0;text-align:left;color:#373c41;font-size:15px}'+
  '#ps-camera button,#ps-camera input,#ps-camera select{font:inherit;min-height:44px;padding:10px 12px;border:1px solid #ddd;background:#f5f5f4;border-radius:8px;width:100%;color:#212528;margin:4px 0}#ps-camera button{font-weight:600;cursor:pointer;background:#ff9037;border:0}#ps-camera button:first-of-type.close{float:right;width:auto;background:#eee;margin:0}'+
  '#ps-camera img{display:block;object-fit:contain;max-width:100%;margin:auto}#ps-camera article{display:grid;grid-template-columns:76px minmax(0,1fr);gap:14px;align-items:center;padding:12px 0;border-block-start:1px solid #ddd}#ps-camera a{color:#923d00;text-decoration:underline;display:inline-block;padding:6px 0}#ps-camera [hidden]{display:none!important}'+
  '</style><button class="close" type="button">Zatvori</button><h2 id="ps-cam-title">Prepoznaj motor sa slike</h2>'+
  '<p>Fotografišite celo kućište iz bezbedne udaljenosti. Ne otvarajte uređaj. Ako znate tip, suzite izbor.</p>'+
  '<select aria-label="Tip uređaja"><option value="">Sve kategorije</option><option value="sliding">Klizna kapija</option><option value="swing">Krilna kapija</option><option value="barrier">Parking rampa i stubići</option><option value="garage">Garažna vrata</option></select>'+
  '<input aria-label="Fotografija motora" type="file" accept="image/jpeg,image/webp,image/png"><img hidden width="220" height="125" alt="Izabrana fotografija">'+
  '<small>JPG, PNG ili WebP do 12 MB. Slika ostaje na uređaju. Na zahtev se sa jsDelivr i Google Storage učitava model za poređenje.</small>'+
  '<button class="run" type="button">Pronađi slične modele</button><p role="status"></p><div class="suggestions"></div><a href="/dijagnostika-kapije.html">Ne znam model · prijava servisu →</a>';
  document.body.append(panel);
  const $=s=>panel.querySelector(s),photo=$('img'),file=$('input'),notice=$('[role=status]'),results=$('.suggestions'),run=$('.run');
  window.psCamera=()=>panel.showModal();
  $('.close').onclick=()=>panel.close();
  let object='',seq=0,ready;
  function reset(){
    ++seq;run.disabled=false;results.replaceChildren();notice.textContent='';
    photo.hidden=true;photo.removeAttribute('src');
    if(object)URL.revokeObjectURL(object);object='';
  }
  panel.onclose=()=>{reset();file.value=''};
  $('select').onchange=()=>{++seq;results.replaceChildren();notice.textContent='';run.disabled=false};
  file.onchange=async()=>{
    reset();
    const f=file.files[0];if(!f)return;
    if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>12582912){notice.textContent='Izaberite JPG, PNG ili WebP do 12 MB.';return}
    const rev=seq;
    object=URL.createObjectURL(f);photo.src=object;
    try{await photo.decode();if(seq===rev)photo.hidden=false}
    catch{if(seq===rev){reset();notice.textContent='Ne mogu da otvorim ovu sliku.'}}
  };
  async function encoder(url){
    await tf.setBackend('cpu');
    const net=await tf.loadLayersModel(url);
    const feature=tf.model({inputs:net.inputs,outputs:net.getLayer('conv_pw_13_relu').output});
    return img=>tf.tidy(()=>{
      const pixels=tf.browser.fromPixels(img);
      const tensor=tf.image.resizeBilinear(pixels,[224,224],true).toFloat().div(127.5).sub(1).expandDims(0);
      const mean=feature.predict(tensor).mean([1,2]).flatten();
      return Array.from(mean.div(mean.norm().add(1e-8)).dataSync());
    });
  }
  function load(){
    if(!ready)ready=Promise.all([
      fetch('/js/vizuelni-modeli.json').then(r=>r.json()),
      new Promise((resolve,reject)=>{
        if(window.tf)return resolve();
        const s=document.createElement('script');
        s.src='https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js';
        s.crossOrigin='anonymous';s.integrity='sha384-vE8hbVJ4lezako5rlvE7bY0BVzWlFhZncPlckrqNwcUQpVtgbENTgZ8TBbnPjZre';
        s.onload=resolve;s.onerror=reject;document.head.append(s);
      }).then(()=>encoder('https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_0.25_224/model.json'))
    ]).catch(err=>{ready=null;throw err});
    return ready;
  }
  function card(m){
    const a=document.createElement('article'),img=new Image(76,76),info=document.createElement('div'),link=document.createElement('a');
    img.src=m.img;img.alt=m.name;link.textContent=m.name;link.href='/'+m.url.replace(/^\//,'');
    info.append(link);
    const chooser=document.querySelector('#d-model,#c-model');
    if(chooser&&[...chooser.options].some(o=>o.value===m.id)){
      const btn=document.createElement('button');btn.textContent='Potvrđujem oznaku · izaberi';btn.type='button';
      btn.onclick=()=>{const brand=document.querySelector('#d-brand');
        if(brand&&brand.value!==m.brand){brand.value='';brand.dispatchEvent(new Event('change',{bubbles:true}))}
        chooser.value=m.id;chooser.dispatchEvent(new Event('input',{bubbles:true}));chooser.dispatchEvent(new Event('change',{bubbles:true}));panel.close();chooser.focus()};info.append(btn);
    }
    if(m.brand==='FAAC'){
      const details=document.createElement('a');details.href='/faac-rezervni-delovi.html?q='+encodeURIComponent(m.name.replace(/^FAAC /,'').split(' ')[0]);
      details.textContent='Proveri šeme i izvedbe →';info.append(document.createElement('br'),details);
    }
    a.append(img,info);results.append(a);
  }
  run.onclick=async()=>{
    if(photo.hidden){notice.textContent='Prvo izaberite fotografiju kućišta.';return}
    const rev=++seq;run.disabled=true;notice.textContent='Učitavam model i upoređujem fotografiju na ovom uređaju…';results.replaceChildren();
    try{
      const [models,encode]=await load();if(rev!==seq)return;
      const v=encode(photo),group=$('select').value;
      const top=models.filter(m=>!group||m.group===group).map(m=>({...m,similarity:m.v.reduce((a,x,j)=>a+x*v[j]/10000,0)})).sort((a,b)=>b.similarity-a.similarity).slice(0,4);
      if(!top.length||top[0].similarity<.5){notice.textContent='Nema dovoljno sličnog prikaza. Pokušajte sa jasnijom slikom ili proverite spoljnu oznaku.';return}
      notice.textContent='Slična kućišta iz kataloga. Više motora može izgledati isto. Pre izbora proverite punu oznaku na spoljnoj nalepnici.';
      top.filter(m=>m.similarity>=.45&&m.similarity>=top[0].similarity-.19).forEach(card);
    }catch{if(seq===rev)notice.textContent='Poređenje trenutno nije dostupno. Proverite internet vezu ili potražite model po oznaci.'}
    finally{if(seq===rev)run.disabled=false}
  };
  window.psCamera();
})();
