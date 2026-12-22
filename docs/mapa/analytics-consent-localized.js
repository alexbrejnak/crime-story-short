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
    window.gtag('config', ID, {allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,page_location:location.origin+location.pathname+(new URLSearchParams(location.search).has('lang')?'?lang='+encodeURIComponent(new URLSearchParams(location.search).get('lang')):'')});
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
      #css-cookie-panel {font: 15px/1.5 system-ui,sans-serif;box-sizing:border-box;color:#fff;background:#151515;border:1px solid #666}
      #css-cookie-panel {position:fixed;z-index:10000;bottom:16px;left:16px;right:16px;max-width:620px;padding:20px;margin:auto;border-radius:10px;box-shadow:0 8px 36px #0009}
      #css-cookie-panel[hidden]{display:none!important}
      #css-cookie-panel p {margin:8px 0 12px;color:#eee}
      #css-cookie-panel a {color:#fff;text-decoration:underline}
      #css-cookie-actions {display:flex;flex-wrap:wrap;gap:10px}
      #css-cookie-panel button {cursor:pointer;border:1px solid #aaa;border-radius:6px;padding:10px 16px;font:inherit;color:#fff;background:#252525}
      #css-cookie-panel button:hover {background:#3a3a3a;border-color:#fff}
      #css-cookie-panel button:focus-visible,#css-cookie-settings:focus-visible {outline:3px solid #ff6767;outline-offset:3px}
      .css-cookie-footer {flex-wrap:wrap}
      .css-cookie-footer > a[href^="mailto:"] {margin-inline-start:auto}
      #css-cookie-settings {
        appearance:none; cursor:pointer; padding:6px 0; min-height:32px;
        background:transparent; color:inherit; border:0; border-radius:0;
        font:inherit; text-decoration:underline; text-underline-offset:.22em;
      }
      .social-links #css-cookie-settings {font-size:12px}
      #css-cookie-settings:hover {color:var(--red,#ff6767)}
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
    settings.addEventListener('click', () => {
      show(panel.hidden);
      if (!panel.hidden) {
        panel.tabIndex = -1;
        panel.focus({preventScroll:true});
      }
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && (choice === 'granted' || choice === 'denied')) {
        show(false);
        settings.focus({preventScroll:true});
      }
    });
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
      if (previous === 'granted' || previous === 'denied') {
        settings.focus({preventScroll:true});
      }
    });
    const footer = document.querySelector('body > footer') || document.body.appendChild(document.createElement('footer'));
    footer.classList.add('css-cookie-footer');
    const links = footer.querySelector('.social-links') || footer;
    links.append(settings);
    document.body.append(panel);
    const translations = {"en":["Cookie settings","Privacy and cookies","With your consent, we use Google Analytics to measure visits, content popularity and link clicks. Google receives data about your use of the website. Analytics is not required to use the site. Your choice is stored locally in your browser. You can change it at any time.","Google Privacy Policy","Privacy contact:","Reject","Accept analytics"],"fr":["Paramètres des cookies","Confidentialité et cookies","Avec votre consentement, nous utilisons Google Analytics pour mesurer les visites, la popularité des contenus et les clics sur les liens. Google reçoit des données relatives à votre utilisation du site. L’analyse d’audience n’est pas nécessaire pour utiliser le site. Votre choix est enregistré localement dans votre navigateur. Vous pouvez le modifier à tout moment.","Politique de confidentialité de Google","Contact pour la confidentialité :","Refuser","Accepter les statistiques"],"de":["Cookie-Einstellungen","Datenschutz und Cookies","Mit Ihrer Einwilligung verwenden wir Google Analytics, um Besuche, die Beliebtheit von Inhalten und Linkklicks zu messen. Google erhält Daten über Ihre Nutzung der Website. Die Analyse ist für die Nutzung der Website nicht erforderlich. Ihre Auswahl wird lokal in Ihrem Browser gespeichert. Sie können sie jederzeit ändern.","Datenschutzerklärung von Google","Datenschutzkontakt:","Ablehnen","Analyse akzeptieren"],"es":["Configuración de cookies","Privacidad y cookies","Con tu consentimiento, usamos Google Analytics para medir las visitas, la popularidad del contenido y los clics en enlaces. Google recibe datos sobre tu uso del sitio web. La analítica no es necesaria para utilizar el sitio. Tu elección se guarda localmente en el navegador. Puedes cambiarla en cualquier momento.","Política de privacidad de Google","Contacto de privacidad:","Rechazar","Aceptar analítica"],"ru":["Настройки файлов cookie","Конфиденциальность и файлы cookie","С вашего согласия мы используем Google Analytics для измерения посещений, популярности материалов и переходов по ссылкам. Google получает данные об использовании сайта. Аналитика не обязательна для работы с сайтом. Ваш выбор хранится локально в браузере. Вы можете изменить его в любое время.","Политика конфиденциальности Google","Контакт по вопросам конфиденциальности:","Отклонить","Разрешить аналитику"],"zh":["Cookie 设置","隐私与 Cookie","经您同意，我们使用 Google Analytics 统计访问量、内容受欢迎程度和链接点击次数。Google 会收到有关您使用本网站的数据。使用本网站无需启用分析功能。您的选择保存在浏览器本地，您可以随时更改。","Google 隐私权政策","隐私联系：","拒绝","接受分析"],"ja":["Cookie の設定","プライバシーと Cookie","同意いただいた場合、Google Analytics を使用して訪問数、コンテンツの人気度、リンクのクリック数を測定します。Google はサイトの利用に関するデータを受け取ります。サイトの利用にアクセス解析は必須ではありません。選択はブラウザー内に保存され、いつでも変更できます。","Google プライバシーポリシー","プライバシーに関するお問い合わせ：","拒否する","アクセス解析に同意する"]};
    const polish = [settings.textContent,panel.querySelector('strong').textContent,panel.querySelector('p').textContent,panel.querySelector('a').textContent,'Kontakt w sprawie prywatności:',panel.querySelector('[data-choice="denied"]').textContent,panel.querySelector('[data-choice="granted"]').textContent];
    function localizeConsent() {
      const lang = (document.documentElement.lang || 'pl').split('-')[0];
      const t = translations[lang] || polish;
      settings.textContent = t[0];
      panel.querySelector('strong').textContent = t[1];
      panel.querySelector('p').textContent = t[2];
      const privacy = panel.querySelector('a');
      privacy.textContent = t[3];
      privacy.href = 'https://policies.google.com/privacy?hl=' + encodeURIComponent(lang === 'zh' ? 'zh-CN' : lang);
      privacy.nextSibling.nodeValue = ' · ' + t[4] + ' ';
      panel.querySelector('[data-choice="denied"]').textContent = t[5];
      panel.querySelector('[data-choice="granted"]').textContent = t[6];
    }
    localizeConsent();
    new MutationObserver(localizeConsent).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    show(choice!=='granted' && choice!=='denied');
  }
  if(choice==='granted') start();
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
