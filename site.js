(()=>{
  const q=(s)=>document.querySelector(s), qa=(s)=>Array.from(document.querySelectorAll(s));
  const root=document.documentElement, theme=q('.theme');
  function refreshTheme(){theme.textContent=root.dataset.theme==='dark'?'☀':'◐';theme.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme')}
  if(!root.dataset.theme)root.dataset.theme='light';refreshTheme();
  theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('sc-theme',root.dataset.theme)}catch(e){}refreshTheme()});
  const menu=q('.menu'), nav=q('.nav nav');
  menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.textContent=opened?'×':'☰'});
  qa('.nav nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
  const filters=qa('[data-filter]');filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});qa('[data-category]').forEach(c=>c.hidden=b.dataset.filter!=='All'&&c.dataset.category!==b.dataset.filter)}));
  const dialog=q('.lightbox'),items=qa('[data-full]');let current=0,lastFocus=null;const prev=q('.prev-image'),next=q('.next-image'),img=dialog.querySelector('img'),caption=dialog.querySelector('p'),orig=q('.original-image');
  function show(i){current=(i+items.length)%items.length;const x=items[current];img.src=x.dataset.full;img.alt=x.dataset.caption;caption.textContent=x.dataset.caption;orig.href=x.dataset.full;prev.disabled=items.length<2;next.disabled=items.length<2;}
  items.forEach((b,i)=>b.addEventListener('click',()=>{lastFocus=b;show(i);if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';q('.close-lightbox').focus()}));
  q('.close-lightbox').addEventListener('click',()=>dialog.close());prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));dialog.addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus)lastFocus.focus()});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}});
})();
