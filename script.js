const toggle=document.querySelector('.menu-toggle');
const nav=document.getElementById('nav');
if(toggle){toggle.addEventListener('click',()=>{const open=nav.style.display==='flex';nav.style.display=open?'none':'flex';toggle.setAttribute('aria-expanded',String(!open));});}
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href');const el=id&&document.querySelector(id);if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'});if(window.innerWidth<768&&nav){nav.style.display='none';toggle.setAttribute('aria-expanded','false');}}});});
