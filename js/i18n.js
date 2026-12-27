(function () {
  const EN = {
    'proc.banner': 'behind the scenes',
    'proc.sub': 'A pipeline, data-science style: every step has an input, an output and a review.',
    'about.cap': 'editing mode',
    'st.data': 'Data Science &amp; Mathematics · Tec',
    'hero.role': 'Tech UGC · Portfolio',
    'nav.work': 'Work',
    'nav.anatomy': 'Anatomy',
    'nav.method': 'Method',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.cta': 'Let’s work',
    'hero.eyebrow': 'UGC creator · Tech, apps & AI · Mexico',
    'hero.title': 'Tech content people <em>get</em>, <em>feel</em> and <em>finish</em>.',
    'hero.lead': 'I study Data Science &amp; Mathematics at Tec de Monterrey, and I make Spanish-language videos that explain apps, AI and gadgets the way a friend would: no jargon, every step on screen.',
    'hero.cta1': 'See my videos',
    'hero.cta2': 'Let’s work together :-)',
    'kpi.first': 'avg. first cut',
    'kpi.cpm': 'cuts per minute',
    'kpi.shot': 'average shot length',
    'kpi.inhouse': 'in‑house script + edit',
    'anno.hook': 'the hook lands in frame&nbsp;1',
    'fig.1': 'fig. 1 —',
    'marquee': '<span>Apps</span><i>✦</i><span>Artificial intelligence</span><i>✦</i><span>Smartphones</span><i>✦</i><span>Fintech</span><i>✦</i><span>Mobile photography</span><i>✦</i><span>Navigation</span><i>✦</i><span>Productivity</span><i>✦</i><span>Gadgets</span><i>✦</i><span>Study tools</span><i>✦</i>',
    'work.kicker': 'Portfolio',
    'work.title': 'Videos people <em>get</em>',
    'work.sub': 'Scripted, filmed and edited by me. Hover (or tap) for a preview; click to watch in full, with sound and English subtitles of the Spanish audio.',
    'ana.kicker': 'Anatomy of a video',
    'ana.title': 'Every second has a <em>reason</em>',
    'ana.sub': 'I measured my own videos with computer vision and audio analysis. Here’s what’s under the hood: where the shot changes, how much the frame moves, when I’m talking and when I’m on camera.',
    'ana.note': '* Real data, measured frame by frame: cuts via scene detection (ffmpeg), face on screen via YuNet (OpenCV), motion via frame differencing, voice via RMS energy. Click or tap the chart to jump to that moment.',
    'method.kicker': 'Method',
    'method.title': 'I think like an analyst, talk like your <em>friend</em>',
    'th1.n': 'Theorem 1',
    'th1.of': '(on hooks)',
    'th1.s': 'Every hook is a hypothesis.',
    'th1.p': '<i>Proof.</i> That’s why every video ships with three different openings: you test them in ads and the data decides which one stays.',
    'th2.n': 'Lemma 2',
    'th2.of': '(on clarity)',
    'th2.s': 'If it doesn’t land on mute, it doesn’t land.',
    'th2.p': '<i>Proof.</i> Captions, a zoom on every button and one step per shot: your app looks easy even on mute, on a packed bus.',
    'th3.n': 'Corollary 3',
    'th3.of': '(on verification)',
    'th3.s': 'No step ships untested.',
    'th3.p': '<i>Proof.</i> I try every menu path on my own phone and check it against the official help docs before filming. Zero broken tutorials.',
    'th4.n': 'Axiom 4',
    'th4.of': '(on production)',
    'th4.s': 'Everything is made in-house.',
    'th4.p': '<i>Proof.</i> Script, filming, editing, motion graphics, sound design and captions: one point of contact and one consistent style.',
    'svc.kicker': 'Services',
    'svc.title': 'What you <em>get</em>',
    'svc.sub': 'Packages tailored to your campaign. Tell me what you need and I’ll send you a proposal.',
    'svc1.t': '9:16 UGC videos',
    'svc1.d': 'Tutorials, app walkthroughs, problem&nbsp;→ solution, unboxings, POV and storytime. 15 to 60 seconds.',
    'svc2.t': 'Three hooks per video',
    'svc2.d': 'The same video with three different openings, ready to A/B test in ads.',
    'svc3.t': 'Every version you need',
    'svc3.d': 'With music, without music (so you can add a trending sound) and a caption-free cut for your team.',
    'svc4.t': 'Raw footage',
    'svc4.d': 'Original takes and screen recordings, so your team can cut more variations.',
    'svc5.t': 'Researched script',
    'svc5.d': 'I research, fact-check every claim and write the script. You approve it before I film.',
    'svc6.t': 'Motion & sound',
    'svc6.d': 'Animated screens, zooms on buttons, sound effects and charts whenever there’s data to show.',
    'chip.ads': '9:16 ads',
    'svc.cta': 'Request a proposal',
    'chip.lang': 'Mexican / LATAM Spanish',
    'chip.us': 'US Hispanic market',
    'proc.kicker': 'Process',
    'proc.title': 'My <em>process</em>',
    'p1.t': 'Brief',
    'p1.d': 'your goal and your audience',
    'p2.t': 'Research',
    'p2.d': 'I test the app and fact-check everything',
    'p3.t': 'Script + 3 hooks',
    'p3.d': 'you approve it',
    'p4.t': 'Filming',
    'p4.d': 'on camera + screen capture',
    'p5.t': 'Editing',
    'p5.d': 'motion, sound, captions',
    'p6.t': 'Delivery',
    'p6.d': 'every version, ready to post',
    'proc.loop': 'revisions: not quite right? It loops back to editing',
    'about.kicker': 'About',
    'about.title': 'Hi, I’m <em>Mafer</em>',
    'about.p1': 'I study Data Science &amp; Mathematics at Tec de Monterrey. By day I analyze data; by night I turn complicated things into 40‑second videos anyone can follow.',
    'about.p2': 'I love the moment technology becomes genuinely useful: the app that saves you money, the trick that saves you time, the AI that sorts out dinner. I create in Spanish for Mexico, Latin America and the US Hispanic community.',
    'ct.kicker': 'Contact',
    'ct.title': 'Let’s <em>collaborate</em>',
    'ct.sub': 'Tell me about your brand, product and timeline. I’ll reply with hook ideas.',
    'ct.copy': 'Copy email',
    'ct.write': 'Email me :-)',
    'ct.cap': 'shall we talk over coffee?',
    'hero.cap': 'on set',
    'foot.made': 'Handmade with HTML, coffee and a bit of calculus.',
    'v.transcript': 'Transcript · English translation',
    'foot.eqn': 'lim<sub>t→∞</sub> curiosity(t) = content'
  };

  const UI = {
    es: {
      all: 'Todos', watch: 'Ver video', demo: 'muestra', copied: '¡Copiado!', close: 'Cerrar',
      play: 'Reproducir', pause: 'Pausa', sound: 'Sonido', cuts: 'cortes', motion: 'movimiento',
      voice: 'voz', face: 'cara', color: 'color', s: 's', firstCut: 'primer corte', cpm: 'cortes/min',
      avgShot: 'toma media', faceOn: 'cara en pantalla', wpm: 'palabras/min', loud: 'volumen',
      noTranscript: 'La transcripción aparece aquí.', at: 'en', min: 'min', seeAnatomy: 'Ver anatomía'
    },
    en: {
      all: 'All', watch: 'Watch', demo: 'sample', copied: 'Copied!', close: 'Close',
      play: 'Play', pause: 'Pause', sound: 'Sound', cuts: 'cuts', motion: 'motion',
      voice: 'voice', face: 'face', color: 'color', s: 's', firstCut: 'first cut', cpm: 'cuts/min',
      avgShot: 'avg shot', faceOn: 'face on screen', wpm: 'words/min', loud: 'loudness',
      noTranscript: 'Transcript will appear here.', at: 'at', min: 'min', seeAnatomy: 'See anatomy'
    }
  };

  const ARIA = {'aria.platforms': 'platforms', 'aria.close': 'close', 'aria.sound': 'sound', 'aria.prev': 'previous video', 'aria.next': 'next video'};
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
      const box = document.querySelector('.lang');
      if (box) {
        box.classList.toggle('en', lang === 'en');
        box.querySelectorAll('button[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'));
      }
      const changed = [];
      nodes.forEach(n => {
        const k = n.dataset.i18n;
        const v = lang === 'en' ? EN[k] : ES[k];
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
