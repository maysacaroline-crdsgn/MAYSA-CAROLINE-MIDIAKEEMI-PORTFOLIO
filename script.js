const filters=[...document.querySelectorAll('.filter')];
const projects=[...document.querySelectorAll('.project')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;projects.forEach(p=>p.classList.toggle('hidden',f!=='todos'&&p.dataset.category!==f));}));
const lightbox=document.querySelector('.lightbox');const lightImg=lightbox.querySelector('img');
document.querySelectorAll('.project-image').forEach(btn=>btn.addEventListener('click',()=>{lightImg.src=btn.dataset.full;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightImg.src=''}
lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.classList.contains('close'))closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
const menu=document.querySelector('.menu');menu.addEventListener('click',()=>document.querySelector('.topbar').classList.toggle('nav-open'));document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar').classList.remove('nav-open')));
document.getElementById('year').textContent=new Date().getFullYear();
