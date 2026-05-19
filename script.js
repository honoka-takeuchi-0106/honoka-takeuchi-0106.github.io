/* ===== Night Sky Soft — script.js ===== */
(function () {
  'use strict';

  /* ---------- Sky Canvas ---------- */
  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  // Stars
  let stars = [];
  function initStars() {
    stars = Array.from({ length: 160 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.0004 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));
  }
  initStars();

  // Shooting stars
  let shoots = [];
  function spawnShoot() {
    if (!isDark()) return;
    shoots.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.5,
      len: Math.random() * 120 + 60,
      speed: Math.random() * 6 + 4,
      angle: Math.PI / 5,
      life: 1,
    });
  }
  setInterval(spawnShoot, 2800);

  // Blobs (nebula-like soft circles)
  const blobs = [
    { cx: 0.15, cy: 0.2,  r: 0.18, color: [96, 165, 250] },
    { cx: 0.82, cy: 0.15, r: 0.14, color: [165, 243, 252] },
    { cx: 0.6,  cy: 0.75, r: 0.16, color: [249, 168, 212] },
    { cx: 0.3,  cy: 0.6,  r: 0.12, color: [96, 165, 250] },
  ];

  // Moon & Planets definitions
  const moon = { cx: 0.78, cy: 0.18, r: 54 };
  const planets = [
    { cx: 0.10, cy: 0.30, r: 34, color: '#a5f3fc', ringColor: 'rgba(165,243,252,0.35)', hasRing: true  }, // 左中上・シアン
    { cx: 0.88, cy: 0.58, r: 24, color: '#f9a8d4', ringColor: 'rgba(249,168,212,0.3)',  hasRing: true  }, // 右中・ピンク
    { cx: 0.15, cy: 0.72, r: 18, color: '#c4b5fd', ringColor: null,                     hasRing: false }, // 左下・パープル
    { cx: 0.48, cy: 0.12, r: 14, color: '#fde68a', ringColor: null,                     hasRing: false }, // 上中央・黄
    { cx: 0.65, cy: 0.80, r: 11, color: '#6ee7b7', ringColor: null,                     hasRing: false }, // 下中央右・ミント
  ];

  function drawMoon(W, H, dark) {
    const x = moon.cx * W, y = moon.cy * H, r = moon.r;
    ctx.globalAlpha = dark ? 0.92 : 0.55;

    // Glow
    const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 2.2);
    glow.addColorStop(0, dark ? 'rgba(224,242,254,0.18)' : 'rgba(96,165,250,0.12)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, Math.PI * 2); ctx.fill();

    // Moon body
    const body = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    body.addColorStop(0, dark ? '#e0f2fe' : '#bfdbfe');
    body.addColorStop(1, dark ? '#93c5fd' : '#60a5fa');
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();

    // Crescent shadow
    ctx.globalAlpha = dark ? 0.92 : 0.5;
    ctx.fillStyle = dark ? '#0f172a' : '#dbeafe';
    ctx.beginPath(); ctx.arc(x + r * 0.28, y - r * 0.05, r * 0.82, 0, Math.PI * 2); ctx.fill();

    // Craters
    [[r * 0.28, -r * 0.3, r * 0.1], [-r * 0.15, r * 0.25, r * 0.07], [r * 0.05, r * 0.05, r * 0.05]]
      .forEach(([dx, dy, cr]) => {
        ctx.globalAlpha = dark ? 0.18 : 0.12;
        ctx.fillStyle = dark ? '#7dd3fc' : '#93c5fd';
        ctx.beginPath(); ctx.arc(x + dx, y + dy, cr, 0, Math.PI * 2); ctx.fill();
      });

    ctx.globalAlpha = 1;
  }

  function drawPlanets(W, H, dark, t) {
    planets.forEach((p, i) => {
      const x = p.cx * W;
      const y = p.cy * H + Math.sin(t * 0.0004 + i * 2) * 6;

      // Glow
      const glowColor = dark
        ? p.color.replace(')', ',0.12)').replace('rgb', 'rgba')
        : 'rgba(255,255,255,0.55)';
      const glow = ctx.createRadialGradient(x, y, 0, x, y, p.r * 3);
      glow.addColorStop(0, glowColor);
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = dark ? 0.45 : 0.6;
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y, p.r * 3, 0, Math.PI * 2); ctx.fill();

      // Body gradient
      const grad = ctx.createRadialGradient(x - p.r * 0.3, y - p.r * 0.3, p.r * 0.1, x, y, p.r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.4, dark ? p.color : shadeColor(p.color, 60));
      grad.addColorStop(1, dark ? shadeColor(p.color, -40) : p.color);
      ctx.globalAlpha = dark ? 0.5 : 0.38;
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();

      // Ring
      if (p.hasRing) {
        ctx.globalAlpha = dark ? 0.32 : 0.15;
        ctx.strokeStyle = p.ringColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(x, y, p.r * 2.1, p.r * 0.55, -0.4, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    });
  }

  function shadeColor(hex, amt) {
    // lighten/darken a hex color
    let c = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, (c >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((c >> 8) & 0xff) + amt));
    const b = Math.min(255, Math.max(0, (c & 0xff) + amt));
    return `rgb(${r},${g},${b})`;
  }

  let raf;
  function draw(t) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const dark = isDark();
    const baseAlpha = dark ? 1 : 0.45;

    // Blobs
    blobs.forEach(b => {
      const grd = ctx.createRadialGradient(b.cx * W, b.cy * H, 0, b.cx * W, b.cy * H, b.r * W);
      const a = dark ? 0.07 : 0.05;
      grd.addColorStop(0,   `rgba(${b.color},${a})`);
      grd.addColorStop(1,   `rgba(${b.color},0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.ellipse(b.cx * W, b.cy * H, b.r * W, b.r * W * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Moon & Planets (drawn before stars so stars appear in front)
    drawMoon(W, H, dark);
    drawPlanets(W, H, dark, t);

    // Stars
    stars.forEach(s => {
      const flicker = s.a * (0.7 + 0.3 * Math.sin(t * s.speed * 1000 + s.phase));
      ctx.globalAlpha = flicker * baseAlpha;
      ctx.fillStyle = dark ? '#ffffff' : '#1e293b';
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Shooting stars
    shoots = shoots.filter(s => s.life > 0);
    shoots.forEach(s => {
      ctx.globalAlpha = s.life * 0.8;
      const grd = ctx.createLinearGradient(
        s.x, s.y,
        s.x - Math.cos(s.angle) * s.len,
        s.y - Math.sin(s.angle) * s.len
      );
      grd.addColorStop(0, '#ffffff');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = grd;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
      ctx.stroke();
      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.life -= 0.018;
    });

    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  }

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    // Static single frame only
    requestAnimationFrame(t => draw(t));
  } else {
    raf = requestAnimationFrame(draw);
  }

  /* ---------- Theme ---------- */
  const html = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  const savedTheme = localStorage.getItem('theme')
    || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(savedTheme);

  themeBtn.addEventListener('click', () => {
    applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Language ---------- */
  const langBtn = document.getElementById('lang-toggle');
  let currentLang;

  function applyLang(lang) {
    currentLang = lang;
    html.setAttribute('lang', lang === 'jp' ? 'ja' : 'en');
    localStorage.setItem('lang', lang);
    langBtn.textContent = lang === 'jp' ? 'EN' : 'JP';
    document.querySelectorAll('[data-i18n-jp]').forEach(el => {
      el.textContent = lang === 'jp' ? el.dataset.i18nJp : el.dataset.i18nEn;
    });
  }

  const savedLang = localStorage.getItem('lang')
    || (navigator.language.startsWith('ja') ? 'jp' : 'en');
  applyLang(savedLang);

  langBtn.addEventListener('click', () => applyLang(currentLang === 'jp' ? 'en' : 'jp'));

  /* ---------- Hamburger ---------- */
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('nav-links-mobile');

  hamburger.addEventListener('click', () => {
    const open = !mobileMenu.hidden;
    mobileMenu.hidden = open;
    hamburger.setAttribute('aria-expanded', String(!open));
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.hidden = true;
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- Scroll Reveal ---------- */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
