// One FIFO line. Compare arrivals with scheduled service starts in tenths of seconds.
function modelQueue(counts,seconds,lanes,space){
 const free=Array(lanes).fill(0),starts=[],peaks=[0,0,0];
 let head=0,total=0,longest=0;
 counts.forEach((n,period)=>{
  for(let i=0;i<n;i++){
   const arrival=3000*(period+i/n);
   const lane=free.indexOf(Math.min(...free));
   const start=Math.max(arrival,free[lane]);
   free[lane]=start+Math.round(seconds*10);
   starts.push(start);
   while(head<starts.length&&starts[head]<=arrival+1e-7)head++;
   peaks[period]=Math.max(peaks[period],starts.length-head);
   total+=start-arrival;
   longest=Math.max(longest,start-arrival);
  }
 });
 const peak=Math.max(...peaks);
 return {peak,peaks,meters:peak*space,mean:total/(starts.length||1)/10,max:longest/10,extra:Math.max(0,Math.max(...free)-9000)/10};
}
if(typeof module!=='undefined')module.exports=modelQueue;
if(typeof document!=='undefined')(()=>{
 const $=id=>document.getElementById(id),form=$('peak'),result=$('result');
 const keys=['n1','n2','n3','sa','la','sb','lb','road','car'];
 const field=k=>form.elements.namedItem(k);
 const fmt=n=>n.toLocaleString('sr-Latn-RS',{maximumFractionDigits:1});
 let shared='';
 function show(){
  result.hidden=true;
  if(!form.checkValidity())return;
  const values=keys.map(k=>Number(field(k).value));
  const [a,b,c,sa,la,sb,lb,road,car]=values;
  if(!a&&!b&&!c){field('n1').setCustomValidity('Unesite bar jedan dolazak.');return}
  const counts=[a,b,c],A=modelQueue(counts,sa,la,car),B=modelQueue(counts,sb,lb,car);
  const length=q=>q.meters>road+1e-7?'Nedostaje '+fmt(q.meters-road)+' m':'Staje u '+fmt(road)+' m';
  const desc=counts.join(' / ')+' vozila u tri perioda od 5 min. A: '+la+' × '+fmt(sa)+' s. B: '+lb+' × '+fmt(sb)+' s. Red: '+fmt(road)+' m, po vozilu '+fmt(car)+' m.';
  $('inputs').textContent=desc;
  const rows=[['Najviše vozila u redu','peak',''],['Dužina reda','meters',' m'],['Prosečno čekanje','mean',' s'],['Najduže čekanje','max',' s'],['Rad nakon 15. minuta','extra',' s']];
  const scale=Math.max(1,A.peak,B.peak);
  $('figures').innerHTML='<table><thead><tr><th>Pokazatelj</th><th>A</th><th>B</th></tr></thead><tbody>'+rows.map(([label,key,unit])=>'<tr><th scope="row">'+label+'</th>'+[A,B].map(q=>'<td>'+fmt(q[key])+unit+'</td>').join('')+'</tr>').join('')+'</tbody></table><h3>Najveći red po periodu</h3>'+counts.map((n,i)=>'<div class="qbar"><strong>'+i*5+'–'+(i+1)*5+' min</strong><div>'+[A,B].map((q,j)=>'<div><b>'+('AB'[j])+'</b><span style="width:'+q.peaks[i]/scale*70+'%"></span>'+q.peaks[i]+'</div>').join('')+'</div></div>').join('');
  const text='A: '+length(A)+'. B: '+length(B)+'. '+(Math.abs(A.mean-B.mean)<0.05?'Obe varijante imaju približno isto prosečno čekanje.':'Kraće prosečno čekanje ima varijanta '+(A.mean<B.mean?'A':'B')+' za '+fmt(Math.abs(A.mean-B.mean))+' s.');
  $('verdict').textContent=text;
  shared=location.origin+location.pathname+'#ulaz='+values.join(',');
  $('share').textContent='Kopiraj link za poređenje';
  $('qwa').href='https://wa.me/381655764215?text='+encodeURIComponent('Molim procenu parking rampe. Mesto: __. '+desc+' '+text+' '+shared);
  result.hidden=false;
 }
 function update(){field('n1').setCustomValidity('');show()}
 form.oninput=update;
 form.onchange=update;
 form.onsubmit=e=>{e.preventDefault();update();if(!result.hidden)result.focus()};
 form.onreset=()=>setTimeout(()=>{resetTimer();update()},0);
 document.querySelectorAll('[data-load]').forEach(btn=>btn.onclick=()=>{
  btn.dataset.load.split(',').forEach((x,i)=>field(keys[i]).value=x);update()
 });
 $('paper').onclick=()=>window.print();
 $('share').onclick=async()=>{try{await navigator.clipboard.writeText(shared);$('share').textContent='Link je kopiran'}catch{window.prompt('Kopirajte adresu',shared)}};
 let last=null,sum=0,num=0,avg=0;
 function resetTimer(){
  last=null;sum=num=avg=0;$('sample').textContent='Nema merenja.';$('lap').textContent='Pokreni merenje';$('use-time').hidden=true
 }
 $('reset-time').onclick=resetTimer;
 $('lap').onclick=()=>{
  const now=performance.now();
  if(last===null){last=now;$('lap').textContent='Sledeće vozilo';$('sample').textContent='Merenje je u toku.';return}
  const t=(now-last)/1000;
  if(t<1){$('sample').textContent='Sačekajte najmanje jednu sekundu.';return}
  if(t>600){resetTimer();$('sample').textContent='Interval je duži od 10 minuta. Ponovite merenje.';return}
  last=now;sum+=t;num++;avg=Math.round(sum/num*10)/10;
  $('sample').textContent='Broj intervala: '+num+' · Prosek: '+fmt(avg)+' s';$('use-time').hidden=false;
 };
 $('use-time').onclick=()=>{field('sa').value=avg;resetTimer();update()};
 function restore(){
  field('n1').setCustomValidity('');
  const v=location.hash.slice(6).split(',');
  if(location.hash.startsWith('#ulaz=')&&v.length===keys.length&&v.every(x=>/^\d{1,4}(\.\d)?$/.test(x))){
   keys.forEach((k,i)=>field(k).value=v[i]);
   if(!form.checkValidity()||!field('la').value||!field('lb').value||!v.slice(0,3).some(Number))form.reset();
  }
  update();
 }
 window.addEventListener('hashchange',restore);restore();
})();
