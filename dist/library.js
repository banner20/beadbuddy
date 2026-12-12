import {SAMPLES,SAMPLE_CATEGORIES,sampleURL,filterSamples} from './samples.js';
import {escapeXML as esc,STITCHES} from './engine.js';
export function installSampleLibrary(onChoose){
 const dialog=document.getElementById('sample-dialog'),list=document.getElementById('sample-grid'),search=document.getElementById('sample-search');
 let category='all',onlyFavorites=false,sort='recommended',favorites=new Set();try{const ids=JSON.parse(localStorage.getItem('beadpaper-favorites')||'[]');if(Array.isArray(ids))favorites=new Set(ids.filter(id=>SAMPLES.some(s=>s.id===id)));}catch{}
 const categoryCounts=Object.fromEntries(SAMPLE_CATEGORIES.map(c=>[c.id,SAMPLES.filter(s=>s.category===c.id).length]));
 document.querySelectorAll('.sample-total').forEach(el=>el.textContent=SAMPLES.length);
 function saveFavorites(){try{localStorage.setItem('beadpaper-favorites',JSON.stringify([...favorites]));}catch{}}
 function render(){
  document.getElementById('sample-categories').innerHTML=[{id:'all',name:'All samples'},...SAMPLE_CATEGORIES].map(c=>`<button type="button" data-category="${c.id}" class="sample-category ${category===c.id?'selected':''}" aria-pressed="${category===c.id}">${c.name}<span>${c.id==='all'?SAMPLES.length:categoryCounts[c.id]}</span></button>`).join('');
  document.getElementById('sample-categories').querySelectorAll('button').forEach(b=>b.onclick=()=>{category=b.dataset.category;render();dialog.scrollTop=0;});
  let items=filterSamples({category,query:search.value,favorites:onlyFavorites?favorites:null});if(sort==='name')items=[...items].sort((a,b)=>a.name.localeCompare(b.name));
  document.getElementById('sample-result-count').textContent=`${items.length} ${items.length===1?'sample':'samples'}${onlyFavorites?' in your favorites':''}`;
  document.getElementById('sample-favorites').setAttribute('aria-pressed',onlyFavorites);document.getElementById('sample-favorites').classList.toggle('selected',onlyFavorites);
  document.getElementById('sample-favorites-count').textContent=favorites.size;
  list.innerHTML=items.map(s=>`<article class="sample-card"><button type="button" class="sample-use" data-use="${s.id}" aria-label="Use ${esc(s.name)} sample"><span class="sample-art"><img src="${sampleURL(s)}" alt="${esc(s.name)} motif" loading="lazy" decoding="async"></span><span class="sample-card-info"><strong>${esc(s.name)}</strong><span>${s.cols} beads across · ${s.colors} max. colors</span><span class="sample-card-bottom"><span>${esc(STITCHES[s.stitch].name)}</span><span>Use sample</span></span></span></button><button type="button" class="sample-favorite ${favorites.has(s.id)?'saved':''}" data-favorite="${s.id}" aria-pressed="${favorites.has(s.id)}" aria-label="${favorites.has(s.id)?'Remove':'Add'} ${esc(s.name)} ${favorites.has(s.id)?'from':'to'} favorites">${favorites.has(s.id)?'♥':'♡'}</button></article>`).join('');
  document.getElementById('sample-empty').hidden=items.length>0;document.getElementById('sample-empty-description').textContent=onlyFavorites?'Save motifs with the heart on each sample, or turn off the favorites filter.':'Try a different name, team, or ingredient, or choose another category.';
  list.querySelectorAll('[data-favorite]').forEach(b=>b.onclick=()=>{const id=b.dataset.favorite;if(favorites.has(id))favorites.delete(id);else favorites.add(id);saveFavorites();render();});
  list.querySelectorAll('[data-use]').forEach(b=>b.onclick=async()=>{const s=SAMPLES.find(s=>s.id===b.dataset.use);dialog.close();try{if(await onChoose(s)===false)dialog.showModal();}catch(error){dialog.showModal();document.getElementById('sample-result-count').textContent='Could not load this sample. Please try again.';console.error(error);}});
 }
 function open(){render();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;if(!matchMedia('(max-width:900px)').matches)search.focus({preventScroll:true});}
 ['samples-open','reset-demo'].forEach(id=>document.getElementById(id).onclick=open);
 search.oninput=()=>{render();dialog.scrollTop=0;};document.getElementById('sample-sort').onchange=e=>{sort=e.target.value;render();dialog.scrollTop=0;};document.getElementById('sample-favorites').onclick=()=>{onlyFavorites=!onlyFavorites;render();dialog.scrollTop=0;};document.getElementById('sample-clear-filters').onclick=()=>{search.value='';category='all';onlyFavorites=false;render();dialog.scrollTop=0;};
 document.getElementById('sample-close').onclick=()=>dialog.close();
 return {open};
}
