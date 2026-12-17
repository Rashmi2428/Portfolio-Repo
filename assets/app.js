'use strict';
const root = document.documentElement;
const theme = document.querySelector('#theme-toggle');
function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'dark' ? '☼' : '☾';
  theme.setAttribute('aria-label', `Switch to ${value === 'dark' ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#221f25' : '#f6f2eb';
}
try { setTheme(localStorage.getItem('rg-portfolio-editorial-theme') === 'dark' ? 'dark' : 'light'); } catch { setTheme('light'); }
theme.addEventListener('click', () => { const value = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(value); try { localStorage.setItem('rg-portfolio-editorial-theme', value); } catch {} });
const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); menu.textContent='☰'; }
menu.addEventListener('click',()=>{ if(nav.classList.contains('open')){closeMenu();return;} nav.classList.add('open'); menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Close navigation'); menu.textContent='×'; });
nav.addEventListener('click',e=>{if(e.target.closest('a')) closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
const links = [...nav.querySelectorAll('a')], sections = links.map(a=>document.querySelector(a.getAttribute('href')));
let ticking=false;
function updateScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;document.querySelector('.progress').style.width=`${max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0}%`; let active=0; sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=145)active=i;});if(max>0&&window.scrollY>=max-12)active=sections.length-1;links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
const buttons=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('.project-card')], search=document.querySelector('#project-search');let category='All';
function filterProjects(){const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let count=0;cards.forEach(card=>{const matches=(category==='All'||card.dataset.category===category)&&terms.every(t=>card.textContent.toLowerCase().includes(t));card.hidden=!matches;if(matches)count++;});buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));document.querySelector('#results-count').textContent=count===cards.length?`Showing all ${cards.length} projects`:`Showing ${count} of ${cards.length} projects`;document.querySelector('.empty-state').hidden=count!==0;updateScroll();}
buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;filterProjects();}));search.addEventListener('input',filterProjects);
function resetFilters(){category='All';search.value='';filterProjects();}document.querySelector('#reset-filters').addEventListener('click',()=>{resetFilters();search.focus();});
function showLinkedCard(){const id=location.hash.slice(1);if(id.startsWith('project-')&&cards.some(c=>c.id===id)){resetFilters();requestAnimationFrame(()=>document.getElementById(id).scrollIntoView({block:'start'}));}}
window.addEventListener('hashchange',showLinkedCard);showLinkedCard();
// Opening a detail changes the page height, so refresh the progress indicator.
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',updateScroll));
document.querySelector('#copy-email').addEventListener('click',async()=>{const value='rashmiguriya8@gmail.com';const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(value);status.textContent='Email copied.';}catch{status.textContent='Select and copy the email address above.';}});
document.querySelector('#year').textContent=new Date().getFullYear();
