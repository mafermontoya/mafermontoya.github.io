/* Rosa polar: r(θ) = cos(kθ) con k racional que va cambiando. */
(function () {
  const KS = [[5, 4], [7, 3], [3, 2], [8, 5], [2, 7], [7, 4], [4, 3], [9, 5]];
  const TAU = Math.PI * 2;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function rosePath(k, turns, steps, R) {
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const th = (i / steps) * TAU * turns;
      const r = Math.cos(k * th) * R;
      d += (i ? 'L' : 'M') + (r * Math.cos(th)).toFixed(4) + ' ' + (r * Math.sin(th)).toFixed(4);
    }
    return d;
  }
  const brand = document.getElementById('brandRose');
  if (brand) brand.setAttribute('d', rosePath(5 / 4, 4, 420, 0.96));
  const fav = document.querySelector('.foot-rose path');
  if (fav) fav.setAttribute('d', rosePath(7 / 3, 3, 420, 0.96));

  const cv = document.getElementById('rose');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const hero = cv.parentElement;
  const eq = document.getElementById('eq');
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0, small = false;
  let avoid = [];
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  let visible = true, raf = 0, last = 0, lastEq = '';

  function layout() {
    const b = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = b.width; H = b.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    small = W < 900;
    avoid = Array.from(hero.querySelectorAll('.hero-copy > *, .anno, .phone')).map(el => {
      const r = el.getBoundingClientRect();
      return [r.left - b.left - 14, r.top - b.top - 12, r.right - b.left + 14, r.bottom - b.top + 12];
    });
    const ph = hero.querySelector('.phone');
    if (ph && !small) {
      const p = ph.getBoundingClientRect();
      cx = p.left - b.left + p.width / 2;
      cy = p.top - b.top + p.height / 2;
      R = Math.min(W * 0.31, H * 0.5);
    } else {
      cx = W * 0.5; cy = H * (small ? 0.3 : 0.5);
      R = Math.min(W * 0.62, H * 0.36);
    }
  }

  function frac(k) {
    for (const [n, d] of KS) if (Math.abs(k - n / d) < 1e-3) return n + 'θ/' + d;
    return k.toFixed(2) + 'θ';
  }

  function grid() {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(246,239,234,0.06)';
    for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(0, 0, R * i / 4, 0, TAU); ctx.stroke(); }
    ctx.setLineDash([2, 6]);
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R * 1.08, Math.sin(a) * R * 1.08); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(246,239,234,0.26)';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (small) { ctx.restore(); return; }
    const lab = [['0', 0], ['π/2', -Math.PI / 2], ['π', Math.PI], ['3π/2', Math.PI / 2]];
    for (const [t, a] of lab) {
      const x = Math.cos(a) * R * 1.16, y = Math.sin(a) * R * 1.16, X = cx + x, Y = cy + y;
      if (X < 24 || X > W - 24 || Y < 90 || Y > H - 24) continue;
      if (avoid.some(r => X + 18 > r[0] && X - 18 < r[2] && Y + 8 > r[1] && Y - 8 < r[3])) continue;
      ctx.fillText(t, x, y);
    }
    ctx.restore();
  }

  function curve(k, turns, rot, alpha, width, steps) {
    const g = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    g.addColorStop(0, `rgba(242,167,195,${alpha})`);
    g.addColorStop(0.55, `rgba(185,166,255,${alpha})`);
    g.addColorStop(1, `rgba(127,227,255,${alpha * 0.8})`);
    ctx.strokeStyle = g; ctx.lineWidth = width;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const th = (i / steps) * TAU * turns;
      const r = Math.cos(k * th) * R;
      const x = cx + r * Math.cos(th + rot), y = cy + r * Math.sin(th + rot);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }

  const HOLD = 4.2, MORPH = 2.6, CYCLE = HOLD + MORPH;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function draw(ts) {
    const t = ts / 1000;
    const idx = Math.floor(t / CYCLE) % KS.length;
    const ph = t % CYCLE;
    const a = KS[idx], b = KS[(idx + 1) % KS.length];
    const ka = a[0] / a[1], kb = b[0] / b[1];
    const m = ph < HOLD ? 0 : ease((ph - HOLD) / MORPH);
    const k = ka + (kb - ka) * m;
    const turns = Math.max(a[1], b[1]) * (m > 0 && m < 1 ? 1 : 1);

    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const ox = cx, oy = cy;
    cx = ox + mx * 18; cy = oy + my * 18;
    grid();
    const rot = reduce ? 0 : t * 0.035;
    const steps = small ? 1400 : 2600;
    ctx.globalCompositeOperation = 'lighter';
    const ribbons = small ? 3 : 5;
    for (let j = 0; j < ribbons; j++) {
      const off = (j - (ribbons - 1) / 2) * 0.0035;
      curve(k + off, turns, rot + off * 2, j === (ribbons - 1) / 2 ? 0.34 : 0.1, j === (ribbons - 1) / 2 ? 1.2 : 0.8, steps);
    }
    if (!reduce) {
      const span = TAU * turns;
      const th = (t * 0.55) % span;
      const r = Math.cos(k * th) * R;
      const x = cx + r * Math.cos(th + rot), y = cy + r * Math.sin(th + rot);
      const gl = ctx.createRadialGradient(x, y, 0, x, y, 16);
      gl.addColorStop(0, 'rgba(255,240,246,0.95)');
      gl.addColorStop(0.25, 'rgba(242,167,195,0.55)');
      gl.addColorStop(1, 'rgba(242,167,195,0)');
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, 16, 0, TAU); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    cx = ox; cy = oy;

    if (eq) {
      const s = 'r(θ) = cos(' + frac(k) + ')';
      if (s !== lastEq && (ts - last > 90 || m === 0)) { eq.textContent = s; lastEq = s; last = ts; }
    }
  }

  function loop(ts) {
    raf = 0;
    if (!visible || document.hidden) return;
    draw(ts);
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }

  layout();
  if (reduce) draw(0); else start();

  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); if (reduce) draw(0); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layout(); if (reduce) draw(0); });
  if (window.I18N) I18N.onChange(() => setTimeout(() => { layout(); if (reduce) draw(0); }, 60));
  setTimeout(() => { layout(); if (reduce) draw(0); }, 1600);
  addEventListener('load', layout);
  hero.addEventListener('pointermove', e => {
    const b = hero.getBoundingClientRect();
    tmx = (e.clientX - b.left) / b.width - 0.5;
    tmy = (e.clientY - b.top) / b.height - 0.5;
  });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start(); }).observe(hero);
  document.addEventListener('visibilitychange', start);
})();
