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


/* Google Analytics — consent-based tracking */
(() => {
  const id = 'G-D1VBEXF44Z';
  const key = 'sc-analytics-consent';

  let choice = null;
  let loaded = false;

  try {
    choice = localStorage.getItem(key);
  } catch (e) {}

  window['ga-disable-' + id] = choice !== 'yes';

  function startAnalytics() {
    if (loaded) return;
    loaded = true;

    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    gtag('consent', 'update', {
      analytics_storage: 'granted'
    });

    gtag('js', new Date());

    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const script = document.createElement('script');
    script.async = true;
    script.src =
      'https://www.googletagmanager.com/gtag/js?id=' + id;

    document.head.appendChild(script);
  }

  const panel = document.createElement('section');

  panel.setAttribute('aria-label', 'Optional visitor analytics');

  panel.style.cssText = `
    position:fixed;
    bottom:16px;
    right:16px;
    width:min(370px,calc(100% - 32px));
    z-index:100;
    background:var(--surface);
    color:var(--ink);
    border:1px solid var(--line);
    border-radius:8px;
    padding:16px;
    box-shadow:var(--shadow);
    font-size:14px;
  `;

  panel.innerHTML = `
    <strong>Visitor analytics</strong>
    <p style="margin:6px 0 12px">
      With your permission, Google Analytics uses cookies
      and receives usage and device information to help
      me understand visits, project views and link clicks.
      The site works without analytics.
      <a href="https://policies.google.com/privacy"
         target="_blank"
         rel="noopener noreferrer"
         style="text-decoration:underline">
         Google privacy policy
      </a>.
    </p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" class="btn outline"
              data-choice="yes">
        Accept analytics
      </button>
      <button type="button" class="btn outline"
              data-choice="no">
        Decline
      </button>
    </div>
  `;

  panel.hidden = choice === 'yes' || choice === 'no';
  document.body.appendChild(panel);

  const preferences = document.createElement('button');

  preferences.type = 'button';
  preferences.textContent = 'Analytics preferences';

  preferences.style.cssText = `
    background:none;
    border:0;
    padding:6px 0;
    color:var(--muted);
    font-size:12px;
    text-decoration:underline;
  `;

  (document.querySelector('footer') || document.body)
    .appendChild(preferences);

  preferences.addEventListener('click', () => {
    panel.hidden = !panel.hidden;

    if (!panel.hidden) {
      panel.querySelector('button').focus();
    }
  });

  panel.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      choice = button.dataset.choice;

      try {
        localStorage.setItem(key, choice);
      } catch (e) {}

      panel.hidden = true;

      if (choice === 'yes') {
        startAnalytics();
        preferences.focus();
        return;
      }

      window['ga-disable-' + id] = true;

      document.cookie
        .split(';')
        .map(c => c.split('=')[0].trim())
        .filter(n => n === '_ga' || n.startsWith('_ga_'))
        .forEach(n => {
          document.cookie = n + '=; Max-Age=0; Path=/';
          document.cookie = n +
            '=; Max-Age=0; Path=/; Domain=' +
            location.hostname;
        });

      if (loaded) {
        location.reload();
      } else {
        preferences.focus();
      }
    });
  });

  if (choice === 'yes') {
    startAnalytics();
  }
})();
