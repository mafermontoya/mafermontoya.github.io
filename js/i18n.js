(function () {
  const EN = {
    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'about.seal': 'DATA SCIENCE · MATHEMATICS · TEC DE MONTERREY ·&nbsp;',
    'ugc.kicker': 'What is UGC?',
    'ugc.title': 'Content that feels <em>real</em>',
    'ugc.sub': 'UGC is content made by a real person, not a studio. It feels native in the feed, builds trust and shows how your product is actually used.',
    'u1.t': 'Authentic',
    'u1.p': 'Filmed in real life, not on a set.',
    'u2.t': 'Builds trust',
    'u2.p': 'People trust another person more than an ad.',
    'u3.t': 'Made for social',
    'u3.p': 'Vertical, short and hook-first for TikTok, Reels and Shorts.',
    'u4.t': 'Ad-ready',
    'u4.p': 'Works organically on your profile and as paid media.',
    'cr.kicker': 'Formats',
    'cr.title': 'Content I <em>create</em>',
    'cr.sub': 'Vertical videos for TikTok, Reels, Shorts and ads, ready to post.',
    'c1.t': 'App tutorials',
    'c1.p': 'Step by step, with screen recordings and screenshots.',
    'c2.t': 'Tech tips',
    'c2.p': 'Hidden features explained in under a minute.',
    'c3.t': 'Honest reviews',
    'c3.p': 'The good, the not-so-good and whether it’s really worth it.',
    'c4.t': 'Brand stories',
    'c4.p': 'How a product was born and why it went viral.',
    'c5.t': 'Beauty &amp; lifestyle',
    'c5.p': 'First impressions, routines and products in real use.',
    'c6.t': 'Voiceover &amp; editing',
    'c6.p': 'Script, voice, captions, sound and motion graphics.',
    'pr.kicker': 'How I work',
    'pr.title': 'My <em>process</em>',
    'p1.t': 'Brief',
    'p1.p': 'You tell me about your product, your audience and your goal.',
    'p2.t': 'Script',
    'p2.p': 'I write a strong hook and one clear idea, and share it with you before filming.',
    'p3.t': 'Filming &amp; editing',
    'p3.p': 'I film and edit with captions, sound, screens and motion graphics.',
    'p4.t': 'Delivery',
    'p4.p': 'You get a ready-to-post video, with and without music.',
    'st.videos': 'videos measured',
    'st.face': 'of the time I’m on camera',
    'st.shot': 'average shot length',
    'st.wpm': 'words per minute',
    'why.kicker': 'Why me',
    'why.title': 'Why work <em>with me</em>?',
    'w1.t': 'I think in data',
    'w1.p': 'I measure what holds attention and edit based on it.',
    'w2.t': 'End-to-end',
    'w2.p': 'Script, filming, editing and sound. You just approve.',
    'w3.t': 'I make it simple',
    'w3.p': 'Tech and beauty explained like I’d tell a friend.',
    'w4.t': 'Editing that never drags',
    'w4.p': 'Fast shot changes, clear captions and polished sound.',
    'br.kicker': 'Brands &amp; apps in my videos',
    'br.note': 'Original content, not sponsored.',
    'ct.base': 'Mexico · working remotely',
    'foot.thanks': 'Thank you!',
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
    'f.fmt.v': 'TikTok, Reels, Shorts &amp; ads',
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
    'ct.title': 'Let’s work <em>together</em>',
    'ct.sub': 'Tell me about your brand and your product, and I’ll get back to you with video ideas.',
    'ct.write': 'Email me',
    'ct.copy': 'Copy email',
    'foot.beauty': 'Beauty'
  };

  const UI = {
    es: {
      copied: '¡Copiado!', watch: 'Ver video',
      ctaK: 'Tu marca aquí', ctaT: '¿Creamos <em>el tuyo?</em>', ctaGo: 'Escríbeme',
      kFace: 'de tiempo a cuadro', kShot: 'promedio por toma', kFirst: 'primer corte', kWpm: 'palabras por minuto',
      shot: 'toma', onCam: 'a cuadro', soundOn: 'Activar sonido', soundOff: 'Silenciar',
      nums: ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'],
      all: 'En mis {n} videos salgo a cuadro el {f} del tiempo y la toma cambia cada {s} en promedio.'
    },
    en: {
      copied: 'Copied!', watch: 'Watch video',
      ctaK: 'Your brand here', ctaT: 'Shall we make <em>yours?</em>', ctaGo: 'Get in touch',
      kFace: 'of the time on camera', kShot: 'average shot length', kFirst: 'first cut', kWpm: 'words per minute',
      shot: 'shot', onCam: 'on camera', soundOn: 'Turn sound on', soundOff: 'Mute',
      nums: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'],
      all: 'Across my {n} videos I’m on camera {f} of the time and the shot changes every {s} on average.'
    }
  };

  const ARIA = { 'aria.menu': 'Menu', 'aria.close': 'Close', 'aria.filter': 'Filter videos', 'aria.pick': 'Choose a video' };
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
