/* ═══════════════════════════════════════════
   NexusGG – main.js
   All interactivity, data, and animations
═══════════════════════════════════════════ */

'use strict';

// ─── DATA ──────────────────────────────────────────────────────────────────

const GAMES = [
  { name: "Valorant",        emoji: "🎯", cat: "fps",    color: "#ff4655" },
  { name: "CS2",             emoji: "💣", cat: "fps",    color: "#e4a82e" },
  { name: "Apex Legends",    emoji: "🔫", cat: "battle", color: "#cd3333" },
  { name: "Fortnite",        emoji: "🏗️", cat: "battle", color: "#00a8fc" },
  { name: "League of Legends",emoji:"⚔️", cat: "moba",   color: "#c89b3c" },
  { name: "Dota 2",          emoji: "🗡️", cat: "moba",   color: "#c23c2a" },
  { name: "Rocket League",   emoji: "🚀", cat: "sport",  color: "#0094d4" },
  { name: "FIFA 25",         emoji: "⚽", cat: "sport",  color: "#00a551" },
  { name: "Overwatch 2",     emoji: "🦸", cat: "fps",    color: "#f99e2a" },
  { name: "PUBG",            emoji: "🪖", cat: "battle", color: "#e2b14e" },
  { name: "SMITE 2",         emoji: "⚡", cat: "moba",   color: "#b28ef5" },
  { name: "Warframe",        emoji: "🤖", cat: "fps",    color: "#52b4d3" },
];

const EVENTS = [
  { day: "02", month: "Apr", title: "Spring Valorant Championship",  meta: "Online  ·  $500 Prize Pool  ·  Solo Ranked",    tag: "live",  tagLabel: "🔴 Registering" },
  { day: "09", month: "Apr", title: "CS2 Weekly Scrimmage Night",    meta: "LAN · Club HQ · 5v5 Format",                   tag: "open",  tagLabel: "Open" },
  { day: "14", month: "Apr", title: "NexusGG Anniversary Bash",      meta: "Club HQ  ·  Party + 1v1 Bracket  ·  Free entry",tag: "open",  tagLabel: "Free" },
  { day: "21", month: "Apr", title: "Rocket League Grand Prix",      meta: "Online  ·  $250 Prize Pool  ·  2v2 Teams",      tag: "soon",  tagLabel: "Soon" },
  { day: "28", month: "Apr", title: "Pro Coaching Workshop #12",     meta: "Online  ·  Zoom  ·  Pro members only",          tag: "soon",  tagLabel: "Pro Only" },
];

const TEAM = [
  { name: "ZeroX",    role: "Founder & Director",     games: "Valorant · CS2",           emoji: "👑", socials: ["🐦","💬","📺"] },
  { name: "Lyra",     role: "Head Coach",              games: "Apex · Overwatch 2",        emoji: "🎓", socials: ["🐦","💬"] },
  { name: "ShadowV",  role: "Tournament Organizer",   games: "League · Dota 2",           emoji: "⚔️", socials: ["🐦","💬","▶"] },
  { name: "Kira",     role: "Community Manager",      games: "Fortnite · Rocket League",  emoji: "🌟", socials: ["🐦","💬"] },
  { name: "Axion",    role: "Streamer & Content Lead",games: "Valorant · PUBG",           emoji: "📡", socials: ["▶","💬","📸"] },
  { name: "NovaByte", role: "Tech & Infrastructure",  games: "CS2 · Warframe",            emoji: "🛠️", socials: ["💬","🐦"] },
];

// ─── NAVBAR SCROLL BEHAVIOUR ────────────────────────────────────────────────

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ─── BURGER MENU ────────────────────────────────────────────────────────────

const burger    = document.getElementById('burger');
const navLinks  = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close menu on any nav link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// ─── ANIMATED COUNTERS ──────────────────────────────────────────────────────

function animateCounter(el) {
  const target   = +el.dataset.target;
  const duration = 1800;
  const start    = performance.now();
  const easeOut  = t => 1 - Math.pow(1 - t, 3);

  (function tick(now) {
    const pct   = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(easeOut(pct) * target).toLocaleString();
    if (pct < 1) requestAnimationFrame(tick);
  })(start);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ─── HERO PARTICLES ─────────────────────────────────────────────────────────

(function spawnParticles() {
  const container = document.getElementById('particles');
  const colors    = ['#7c3aed', '#06b6d4', '#a78bfa', '#f43f5e', '#10b981'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size  = 2 + Math.random() * 5;
    const delay = Math.random() * 14;
    const dur   = 8 + Math.random() * 12;
    const left  = Math.random() * 100;
    const color = colors[Math.floor(Math.random() * colors.length)];
    Object.assign(p.style, {
      width:  size + 'px',
      height: size + 'px',
      left:   left + '%',
      bottom: '-10px',
      background: color,
      boxShadow: `0 0 ${size * 2}px ${color}`,
      animationDuration: dur + 's',
      animationDelay:    delay + 's',
    });
    container.appendChild(p);
  }
})();

// ─── GAMES GRID ─────────────────────────────────────────────────────────────

(function buildGames() {
  const grid = document.getElementById('games-grid');
  GAMES.forEach((g, i) => {
    const card = document.createElement('div');
    card.className = 'game-card reveal';
    card.dataset.cat = g.cat;
    card.style.transitionDelay = (i % 6) * 60 + 'ms';
    card.innerHTML = `
      <div class="game-thumb" style="background: radial-gradient(circle, ${g.color}22 0%, transparent 70%);">
        <span style="font-size:3.2rem;filter:drop-shadow(0 0 12px ${g.color}88)">${g.emoji}</span>
      </div>
      <div class="game-info">
        <div class="game-name">${g.name}</div>
        <span class="game-tag">${g.cat}</span>
      </div>`;
    grid.appendChild(card);
  });
})();

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.game-card').forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !match);
      if (!match) return;
      card.style.animation = 'none';
      card.offsetHeight;               // reflow
      card.style.animation = '';
    });
  });
});

// ─── EVENTS LIST ────────────────────────────────────────────────────────────

(function buildEvents() {
  const list = document.getElementById('events-list');
  EVENTS.forEach((ev, i) => {
    const row = document.createElement('div');
    row.className = 'event-row reveal';
    row.style.transitionDelay = i * 80 + 'ms';
    row.innerHTML = `
      <div class="event-date">
        <div class="event-day">${ev.day}</div>
        <div class="event-month">${ev.month}</div>
      </div>
      <div class="event-body">
        <div class="event-title">${ev.title}</div>
        <div class="event-meta">${ev.meta}</div>
      </div>
      <span class="event-tag tag-${ev.tag}">${ev.tagLabel}</span>`;
    list.appendChild(row);
  });
})();

// ─── TEAM GRID ──────────────────────────────────────────────────────────────

(function buildTeam() {
  const grid = document.getElementById('team-grid');
  TEAM.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'team-card reveal';
    card.style.transitionDelay = i * 80 + 'ms';
    const socBtns = m.socials.map((s, idx) =>
      `<a href="#" class="team-soc-btn" aria-label="social-${idx}" id="team-${m.name.toLowerCase()}-social-${idx}">${s}</a>`
    ).join('');
    card.innerHTML = `
      <div class="team-avatar">${m.emoji}</div>
      <div class="team-name">${m.name}</div>
      <div class="team-role">${m.role}</div>
      <div class="team-games">${m.games}</div>
      <div class="team-socials">${socBtns}</div>`;
    grid.appendChild(card);
  });
})();

// ─── SCROLL REVEAL ──────────────────────────────────────────────────────────

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observeReveals() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}
observeReveals();

// Also observe about-cards which are static DOM
document.querySelectorAll('.about-card, .plan-card, .about-perks li').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = i * 60 + 'ms';
  revealObserver.observe(el);
});

// ─── ACTIVE NAV LINK ON SCROLL ──────────────────────────────────────────────

const sections  = ['home','about','games','events','team','join'];
const navAnchors = document.querySelectorAll('.nav-link:not(.nav-cta)');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id;
    navAnchors.forEach(a => {
      a.style.color   = a.getAttribute('href') === '#' + id ? 'var(--text)' : '';
      a.style.background = a.getAttribute('href') === '#' + id ? 'var(--surface)' : '';
    });
  });
}, { threshold: 0.4 });

sections.forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// ─── PLAN CARD HIGHLIGHT TOGGLE ─────────────────────────────────────────────

document.querySelectorAll('.plan-card').forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('card-glow'));
  card.addEventListener('mouseleave', () => {
    if (!card.classList.contains('plan-popular')) card.classList.remove('card-glow');
  });
});

// ─── SMOOTH JOIN BUTTON RIPPLE ──────────────────────────────────────────────

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect   = btn.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height) * 1.5;
    Object.assign(ripple.style, {
      position: 'absolute', borderRadius: '50%',
      width: size + 'px', height: size + 'px',
      left:  (e.clientX - rect.left - size / 2) + 'px',
      top:   (e.clientY - rect.top  - size / 2) + 'px',
      background: 'rgba(255,255,255,0.18)',
      transform: 'scale(0)', opacity: '1',
      animation: 'ripple .55s ease-out forwards',
      pointerEvents: 'none',
    });
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes ripple { to { transform: scale(1); opacity: 0; } }`;
document.head.appendChild(style);

// ─── HERO CTA TOOLTIP HINT ──────────────────────────────────────────────────

const heroJoin = document.getElementById('hero-join-btn');
if (heroJoin) {
  heroJoin.addEventListener('mouseenter', () => {
    heroJoin.querySelector('span').textContent = '🚀 Join Now!';
  });
  heroJoin.addEventListener('mouseleave', () => {
    heroJoin.querySelector('span').textContent = 'Join the Club';
  });
}

console.log('%cNexusGG 🎮', 'color:#7c3aed;font-size:2rem;font-weight:900;');
console.log('%cWelcome to NexusGG — The Ultimate Gaming Club', 'color:#06b6d4;font-size:1rem;');
