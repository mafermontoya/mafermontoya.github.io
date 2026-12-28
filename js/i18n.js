(function () {
  const EN = {
    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'hero.port': 'Portfolio',
    'hero.tags': 'Tech · Beauty · Lifestyle',
    'hero.cta': 'See my work',
    'about.kicker': 'About me',
    'about.title': 'Hi, I’m <em>Mafer</em>',
    'about.p1': 'I create UGC videos for tech, beauty and lifestyle brands: short, honest and easy to follow. I show how a product works in real life, step by step, the way I’d explain it to a friend.',
    'about.p2': 'I study Data Science &amp; Mathematics at Tec&nbsp;de&nbsp;Monterrey, so every video has structure: a clear hook, one idea, and every step on screen.',
    'f.study.k': 'Studying',
    'f.study.v': 'Data Science &amp; Mathematics<br>Tec&nbsp;de&nbsp;Monterrey',
    'f.fmt.k': 'Formats',
    'f.fmt.v': 'TikTok · Reels · Shorts · Ads',
    'f.base.k': 'Based in',
    'f.base.v': 'Mexico',
    'work.kicker': 'Portfolio',
    'work.title': 'My <em>work</em>',
    'work.sub': 'Scripted, filmed and edited by me. Tap a video to watch it with sound.',
    'tab.all': 'All',
    'tab.tech': 'Tech',
    'tab.beauty': 'Beauty',
    'nav.analysis': 'Analysis',
    'ana.kicker': 'Analysis',
    'ana.title': 'Every second has a <em>reason</em>',
    'ana.sub': 'As a Data Science student, I measured my own videos frame by frame: when I’m on camera, how often the shot changes and how my voice flows.',
    'ana.t.strip': 'On screen',
    'ana.t.face': 'My face',
    'ana.t.cuts': 'Cuts',
    'ana.t.voice': 'Voice',
    'ana.t.motion': 'Motion',
    'ana.note': 'Measured with Python and computer vision: face recognition so only my face counts (not the celebrities in the clips), scene detection for cuts, frame differencing for motion and RMS energy for voice.',
    'ana.hint': 'Tap the chart to jump to that second.',
    'svc.kicker': 'Services',
    'svc.title': 'What I <em>do</em>',
    'svc.sub': 'Vertical content for TikTok, Reels, Shorts and ads, ready to post.',
    's1.t': 'UGC videos',
    's1.p': '15 to 60-second videos that show your product in real life, with a hook from the very first second.',
    's2.t': 'Demos &amp; tutorials',
    's2.p': 'Apps, gadgets and features explained step by step, with screenshots and screen recordings.',
    's3.t': 'Beauty &amp; lifestyle',
    's3.p': 'Reviews, routines and first impressions with a warm, natural tone.',
    's4.t': 'Script &amp; editing',
    's4.p': 'I write, film and edit. You get versions with different hooks and one without music.',
    'ct.kicker': 'Contact',
    'ct.title': 'Let’s create<br>something <em>together</em>',
    'ct.sub': 'Tell me about your brand and your product, and I’ll get back to you with video ideas.',
    'ct.write': 'Email me',
    'ct.copy': 'Copy email',
    'foot.beauty': 'Beauty'
  };

  const UI = {
    es: {
      copied: '¡Copiado!', watch: 'Ver video',
      kFace: 'de tiempo a cuadro', kShot: 'promedio por toma', kFirst: 'primer corte', kWpm: 'palabras por minuto',
      shot: 'toma', onCam: 'a cuadro', soundOn: 'Activar sonido', soundOff: 'Silenciar',
      nums: ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'],
      all: 'En mis {n} videos salgo a cuadro el {f} del tiempo y la toma cambia cada {s} en promedio.'
    },
    en: {
      copied: 'Copied!', watch: 'Watch video',
      kFace: 'of the time on camera', kShot: 'average shot length', kFirst: 'first cut', kWpm: 'words per minute',
      shot: 'shot', onCam: 'on camera', soundOn: 'Turn sound on', soundOff: 'Mute',
      nums: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'],
      all: 'Across my {n} videos I’m on camera {f} of the time and the shot changes every {s} on average.'
    }
  };

  const ARIA = { 'aria.close': 'Close', 'aria.filter': 'Filter videos', 'aria.pick': 'Choose a video' };
  const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const ES = {};
  nodes.forEach(n => { ES[n.dataset.i18n] = n.innerHTML; });
  const ariaNodes = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  ariaNodes.forEach(n => { n.dataset.ariaEs = n.getAttribute('aria-label') || ''; });

  function pick() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'es') return q;
    try { const s = localStorage.getItem('pf-lang'); if (s === 'en' || s === 'es') return s; } catch (e) {}
    return (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es';
  }

  const listeners = [];
  window.I18N = {
    lang: pick(),
    t(k) { return (UI[this.lang] || UI.es)[k] || k; },
    pick(o) { return o ? (o[this.lang] || o.es) : ''; },
    text(k) { return this.lang === 'en' && EN[k] != null ? EN[k] : ES[k]; },
    onChange(fn) { listeners.push(fn); },
    apply(fade) {
      const lang = this.lang;
      document.documentElement.lang = lang === 'en' ? 'en' : 'es-MX';
      document.querySelectorAll('.lang button[data-lang]').forEach(b =>
        b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'));
      const changed = [];
      nodes.forEach(n => {
        const v = lang === 'en' ? EN[n.dataset.i18n] : ES[n.dataset.i18n];
        if (v != null && n.innerHTML !== v) { n.innerHTML = v; changed.push(n); }
      });
      ariaNodes.forEach(n => n.setAttribute('aria-label', lang === 'en' ? (ARIA[n.dataset.i18nAria] || n.dataset.ariaEs) : n.dataset.ariaEs));
      listeners.forEach(fn => { try { fn(lang, fade); } catch (e) { console.error(e); } });
      if (fade) {
        changed.forEach(n => n.classList.remove('i18n-fade'));
        void document.body.offsetWidth;
        changed.forEach(n => {
          n.classList.add('i18n-fade');
          n.addEventListener('animationend', () => n.classList.remove('i18n-fade'), {once: true});
        });
      }
    },
    set(lang) {
      if (lang === this.lang) return;
      this.lang = lang;
      try { localStorage.setItem('pf-lang', lang); } catch (e) {}
      const u = new URL(location.href);
      if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      history.replaceState(null, '', u);
      this.apply(true);
    }
  };

  document.querySelectorAll('.lang button[data-lang]').forEach(b =>
    b.addEventListener('click', () => I18N.set(b.dataset.lang)));
})();
