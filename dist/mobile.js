export function installMobileUI({fit,onPaint}){
 let panel='pattern';const buttons=[...document.querySelectorAll('[data-mobile-panel]')],menu=document.getElementById('mobile-menu');
 function show(value){panel=value;document.body.dataset.mobilePanel=panel;buttons.forEach(b=>{b.classList.toggle('selected',b.dataset.mobilePanel===panel);b.setAttribute('aria-current',b.dataset.mobilePanel===panel?'page':'false');});if(matchMedia('(max-width:900px)').matches){window.scrollTo({top:0,behavior:'instant'});if(panel==='pattern')requestAnimationFrame(fit);}}
 buttons.forEach(b=>b.onclick=()=>show(b.dataset.mobilePanel));document.getElementById('mobile-samples').onclick=()=>document.getElementById('samples-open').click();document.getElementById('mobile-more').onclick=()=>menu.showModal();document.getElementById('mobile-menu-close').onclick=()=>menu.close();
 menu.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{menu.close();document.getElementById(b.dataset.action).click();});document.getElementById('mobile-paint-color').onclick=()=>{onPaint();show('pattern');};
 show('pattern');return {show};
}
