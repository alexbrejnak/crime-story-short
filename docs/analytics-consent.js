(() => {
  'use strict';
  const ID = 'G-0W6BV4VK3J';
  const KEY = 'css_analytics_consent_v1';
  // Keep the GitHub Pages test host out of production analytics.
  const production = location.hostname === 'crimestoryshort.us.ci';
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch {}
  let started = false;
  function start() {
    if (!production) return;
    if (started) {
      window['ga-disable-' + ID] = false;
      window.gtag('consent','update',{analytics_storage:'granted'});
      return;
    }
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window['ga-disable-' + ID] = false;
    window.gtag('consent', 'default', {analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js', new Date());
    window.gtag('config', ID, {allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,page_location:location.origin+location.pathname});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(tag);
  }
  function clearAnalyticsCookies() {
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', location.hostname, '.'+location.hostname]) {
        document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+(domain?'; Domain='+domain:'');
      }
    }
  }
  function mount() {
    if (document.getElementById('css-cookie-panel')) return;
    const style=document.createElement('style');
    style.textContent=`
      #css-cookie-panel,#css-cookie-settings {font: 15px/1.5 system-ui,sans-serif;box-sizing:border-box;color:#fff;background:#151515;border:1px solid #666}
      #css-cookie-panel {position:fixed;z-index:10000;bottom:16px;left:16px;right:16px;max-width:620px;padding:20px;margin:auto;border-radius:10px;box-shadow:0 8px 36px #0009}
      #css-cookie-panel[hidden]{display:none!important}
      #css-cookie-panel p {margin:8px 0 12px;color:#eee}
      #css-cookie-panel a {color:#fff;text-decoration:underline}
      #css-cookie-actions {display:flex;flex-wrap:wrap;gap:10px}
      #css-cookie-panel button,#css-cookie-settings {cursor:pointer;border:1px solid #aaa;border-radius:6px;padding:10px 16px;font:inherit;color:#fff;background:#252525}
      #css-cookie-panel button:hover,#css-cookie-settings:hover {background:#3a3a3a;border-color:#fff}
      #css-cookie-panel button:focus-visible,#css-cookie-settings:focus-visible {outline:3px solid #ff6767;outline-offset:3px}
      #css-cookie-settings {position:fixed;bottom:8px;right:8px;z-index:9999;font-size:12px;padding:6px 10px}
    `;
    document.head.append(style);
    const panel=document.createElement('section');
    panel.id='css-cookie-panel';
    panel.setAttribute('aria-labelledby','css-cookie-heading');
    panel.innerHTML='<strong id="css-cookie-heading">Prywatność i pliki cookies</strong><p>Za Twoją zgodą używamy Google Analytics do pomiaru odwiedzin, popularności treści i kliknięć w linki. Google otrzymuje dane dotyczące korzystania z witryny. Analityka nie jest konieczna do korzystania ze strony. Twój wybór zapisujemy lokalnie w przeglądarce. Możesz go zmienić w dowolnym momencie.</p><p><a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer">Polityka prywatności Google</a> · Kontakt w sprawie prywatności: <a href="mailto:crimestoryshort@gmail.com">crimestoryshort@gmail.com</a></p><div id="css-cookie-actions"><button type="button" data-choice="denied">Odrzucam</button><button type="button" data-choice="granted">Akceptuję analitykę</button></div>';
    const settings=document.createElement('button');
    settings.id='css-cookie-settings';
    settings.type='button';
    settings.textContent='Ustawienia cookies';
    settings.setAttribute('aria-controls',panel.id);
    function show(open) {panel.hidden=!open;settings.setAttribute('aria-expanded',String(open));}
    settings.addEventListener('click',()=>show(panel.hidden));
    panel.addEventListener('click',e=>{
      const next=e.target.dataset.choice;
      if(next!=='granted' && next!=='denied') return;
      const previous=choice;
      choice=next;
      try{localStorage.setItem(KEY,next);}catch{}
      show(false);
      if(next==='granted') start();
      else {
        window['ga-disable-'+ID]=true;
        clearAnalyticsCookies();
        if(started || previous==='granted') {
          if(typeof window.gtag==='function') window.gtag('consent','update',{analytics_storage:'denied'});
          // Reload only if the refusal was persisted; otherwise disable tracking in place.
          try{if(localStorage.getItem(KEY)==='denied') location.reload();}catch{}
        }
      }
      settings.focus();
    });
    document.body.append(settings,panel);
    show(choice!=='granted' && choice!=='denied');
  }
  if(choice==='granted') start();
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
