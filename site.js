// Mood Roost website. No libraries: small helpers for the birds, the branches and the scroll reveals.
const BRANCH = {"a":{"h":0.0898,"top":0.0052,"thick":0.0228,"tops":[0.0049,0.0046,0.0046,0.0052,0.0059,0.0059,0.0065,0.0065,0.0065,0.0065,0.0059,0.0046,0.0039,0.0033,0.0026,0.002,0.0013,0.0007,0.0007,0.0007,0.002,0.0026,0.0033,0.0046,0.0052,0.0059,0.0065,0.0065,0.0065,0.0065,0.0059,0.0046,0.0039,0.0026,0.0026,0.0026,0.0039,0.0046,0.0059,0.0059,0.0065,0.0065,0.0065,0.0059,0.0059,0.0046,0.0046,0.0039,0.0026,0.0026,0.002,0.002,0.0013,0.0013,0.0013,0.002,0.002,0.0026,0.0039,0.0046,0.0059,0.0065,0.0065,0.0078,0.0078,0.0085,0.0085,0.0085,0.0085,0.0078,0.0072,0.0065,0.0059,0.0052,0.0046,0.0039,0.0026,0.0026,0.002,0.0007,0.0007,0.0007,0.0007,0.0013,0.002,0.0026,0.0039,0.0046,0.0059,0.0065,0.0078,0.0085,0.0085,0.0085,0.0085,0.0085,0.0078,0.0072,0.0065,0.0059,0.0046,0.0046,0.0039,0.0026,0.0026,0.0026,0.0026,0.0026,0.0039,0.0039,0.0046,0.0059,0.0065,0.0078,0.0078,0.0085,0.0085,0.0085,0.0085,0.0085,0.0078,0.0078,0.0072,0.0065,0.0065,0.0059,0.0059,0.0052,0.0046]},"b":{"h":0.056,"top":0.0059,"thick":0.0221,"tops":[0.0049,0.0046,0.0039,0.0039,0.0026,0.0026,0.0026,0.0026,0.0026,0.0026,0.0039,0.0046,0.0052,0.0065,0.0065,0.0078,0.0078,0.0078,0.0065,0.0065,0.0059,0.0052,0.0046,0.0039,0.0039,0.0033,0.0026,0.0026,0.0039,0.0046,0.0046,0.0065,0.0065,0.0078,0.0085,0.0085,0.0085,0.0085,0.0078,0.0078,0.0072,0.0065,0.0065,0.0065,0.0059,0.0059,0.0052,0.0046,0.0046,0.0039,0.0033,0.0026,0.002,0.0013,0.0007,0.0,0.0,0.0,0.0007,0.0007,0.002,0.0026,0.0039,0.0046,0.0059,0.0065,0.0078,0.0085,0.0085,0.0085,0.0085,0.0085,0.0078,0.0078,0.0065,0.0065,0.0065,0.0065,0.0059,0.0059,0.0065,0.0065,0.0072,0.0078,0.0078,0.0085,0.0085,0.0085,0.0078,0.0072,0.0065,0.0059,0.0046,0.0039,0.0026,0.002,0.002,0.002,0.0026,0.0039,0.0046,0.0059,0.0065,0.0065,0.0059,0.0059,0.0052,0.0046,0.0046,0.0046,0.0046,0.0046,0.0046,0.0059,0.0059,0.0065,0.0078,0.0078,0.0078,0.0078,0.0072,0.0065,0.0065,0.0059,0.0059,0.0052,0.0052,0.0052,0.0052]},"c":{"h":0.0807,"top":0.0039,"thick":0.0221,"tops":[0.0039,0.0039,0.0039,0.0039,0.0039,0.0039,0.0039,0.0039,0.0039,0.0046,0.0052,0.0059,0.0059,0.0065,0.0065,0.0065,0.0072,0.0065,0.0065,0.0059,0.0052,0.0046,0.0039,0.0026,0.002,0.0007,0.0007,0.0,0.0,0.0,0.0007,0.0013,0.0026,0.0033,0.0046,0.0046,0.0059,0.0059,0.0059,0.0059,0.0059,0.0046,0.0046,0.0039,0.0026,0.0026,0.002,0.002,0.0007,0.0007,0.0007,0.0007,0.0,0.0,0.0007,0.0007,0.0007,0.0007,0.002,0.002,0.0026,0.0033,0.0039,0.0046,0.0052,0.0059,0.0065,0.0065,0.0072,0.0078,0.0078,0.0078,0.0078,0.0078,0.0072,0.0065,0.0065,0.0059,0.0046,0.0039,0.0033,0.0026,0.002,0.0013,0.0007,0.0007,0.0013,0.002,0.002,0.0026,0.0026,0.0026,0.0013,0.0007,0.0,0.0007,0.002,0.0033,0.0046,0.0046,0.0052,0.0052,0.0046,0.0046,0.0039,0.0033,0.0026,0.0026,0.002,0.002,0.002,0.002,0.002,0.0026,0.0033,0.0039,0.0046,0.0059,0.0065,0.0065,0.0065,0.0065,0.0059,0.0059,0.0052,0.0046,0.0039,0.0039,0.0039]}};
const LIGHTS = {"bulbs":[[0.0339,0.0399,"#e8d689"],[0.9651,0.04,"#e9bdb7"],[0.3228,0.0438,"#e9d78b"],[0.6766,0.0436,"#eabdb8"],[0.3927,0.0595,"#e8bcb5"],[0.6091,0.0595,"#e8d68a"],[0.1043,0.0622,"#e9beb8"],[0.8949,0.0623,"#e8d68b"],[0.2503,0.0658,"#b9dab9"],[0.7489,0.0659,"#d0c0d7"],[0.177,0.0725,"#cfc0d6"],[0.8225,0.0725,"#bcdbbb"],[0.4644,0.0768,"#d0c0d7"],[0.5371,0.0768,"#bbdbbb"]]};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// the nav gets a hairline once the page has scrolled
const nav = $('.nav');
if (nav) addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });

// things ease in as they come into view
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: 0.18 });
$$('.reveal, .perch').forEach((el) => seen.observe(el));

// ---- birds on a branch -------------------------------------------------------------------------
// Each .perch lists its birds with data-x (where along the page, 0 to 1). The branch wobbles, so
// every bird is stood on the wood right under its own feet, with a soft shadow inside the wood.
function woodTop(B, u) {
  const n = B.tops.length - 1, k = Math.min(n - 0.001, Math.max(0, u * n)), i = Math.floor(k), f = k - i;
  return B.tops[i] * (1 - f) + B.tops[i + 1] * f;
}
function layout(el) {
  const B = BRANCH[el.dataset.branch || 'a'];
  const W = el.clientWidth, small = W < 700;
  const size = Number((small && el.dataset.sizeM) || el.dataset.size || 170);
  const bw = Math.max(W * 1.2, small ? 760 : 1100);
  const base = size + 14;
  const left = (W - bw) / 2 + Number(el.dataset.shift || 0) * bw, top = base - B.top * bw;
  let branch = $('.branch', el);
  if (!branch) { branch = new Image(); branch.className = 'branch'; branch.alt = ''; branch.src = `img/branch-${el.dataset.branch || 'a'}.webp`; el.prepend(branch); }
  Object.assign(branch.style, { width: bw + 'px', left: left + 'px', top: top + 'px' });
  el.style.height = base + B.thick * bw + 58 + 'px';
  $$('.bird', el).forEach((b, i) => {
    const fx = small && b.dataset.xm !== undefined ? b.dataset.xm : b.dataset.x;
    if (fx === 'off') { b.style.display = 'none'; if (b._shadow) b._shadow.style.display = 'none'; return; }
    b.style.display = '';
    const x = Number(fx) * W, local = woodTop(B, (x - left) / bw);
    const foot = top + local * bw + bw * 0.0045, w = size * 1.1;
    const tall = size * Number(b.dataset.tall || 1);
    b.style.setProperty('--i', i);
    b.style.setProperty('--tag', B.thick * bw + 8 + 'px');
    Object.assign(b.style, { left: x - w / 2 + 'px', top: foot - tall + 'px', width: w + 'px', height: tall + 'px' });
    const img = $('img', b); img.style.height = tall + 'px'; img.style.width = 'auto';
    b._x = x; b._head = foot - size * 0.72; b._size = size;
    if (!b._shadow) { b._shadow = new Image(); b._shadow.className = 'shadow'; b._shadow.alt = ''; b._shadow.src = 'img/perch-shadow.png'; el.insertBefore(b._shadow, b); }
    const sw = size * 0.74, sh = B.thick * bw * 0.86;
    Object.assign(b._shadow.style, { display: '', width: sw + 'px', height: sh + 'px', left: x - sw / 2 + 'px', top: top + (local + B.thick / 2) * bw - sh / 2 + 'px' });
  });
}
const perches = $$('.perch');
const relayout = () => perches.forEach(layout);
relayout(); addEventListener('resize', relayout); addEventListener('load', relayout);

// ---- sending a hello ----------------------------------------------------------------------------
// Every hello travels in its own way: hearts drift over in a little flock, the paper plane loops
// the loop, the high five winds up and smacks. Each is drawn frame by frame so it can leave a
// sparkle trail behind it, then something happens where it lands.
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const outBack = (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const el = (parent, cls, css) => { const d = document.createElement('div'); d.className = cls; Object.assign(d.style, css || {}); parent.appendChild(d); return d; };
const pic = (parent, src, cls, css) => { const i = new Image(); i.alt = ''; i.src = src; i.className = cls; Object.assign(i.style, css || {}); parent.appendChild(i); return i; };

function sparkle(perch, x, y, color, size) {
  const d = el(perch, 'spark', { left: x - size / 2 + 'px', top: y - size / 2 + 'px', width: size + 'px', height: size + 'px', background: color });
  d.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.2) translateY(10px)' }], { duration: 520, easing: 'ease-out' }).onfinish = () => d.remove();
}
function burst(perch, x, y, colors, n, reach) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4, r = reach * (0.6 + (i % 3) * 0.25), s = 7 + (i % 3) * 3;
    const d = el(perch, 'spark', { left: x - s / 2 + 'px', top: y - s / 2 + 'px', width: s + 'px', height: s + 'px', background: colors[i % colors.length] });
    d.animate([{ opacity: 1, transform: 'translate(0,0) scale(.4)' }, { opacity: 1, transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(1.2)`, offset: 0.55 }, { opacity: 0, transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r * 1.2 + 14}px) scale(.2)` }], { duration: 760, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => d.remove();
  }
}
function ring(perch, x, y, color, k = 1) {
  const d = el(perch, 'ring', { left: x - 50 + 'px', top: y - 50 + 'px', background: color });
  d.animate([{ opacity: 0.55, transform: `scale(${0.2 * k})` }, { opacity: 0, transform: `scale(${1.5 * k})` }], { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => d.remove();
}
function littleHearts(perch, x, y, n, k = 1) {
  for (let i = 0; i < n; i++) {
    const s = (16 + (i % 3) * 6) * k, off = (i - (n - 1) / 2) * 20 * k;
    const h = pic(perch, 'img/g-heart.webp', 'fly', { width: s + 'px', height: s + 'px', left: x - s / 2 + 'px', top: y - s / 2 + 'px' });
    h.animate([{ opacity: 0, transform: 'translate(0,0) scale(.3)' }, { opacity: 1, transform: `translate(${off * 0.6}px,${-22 * k}px) scale(1.1)`, offset: 0.3 }, { opacity: 0, transform: `translate(${off}px,${-78 * k}px) scale(.8) rotate(${off / k}deg)` }], { duration: 1100 + i * 90, delay: i * 70, easing: 'ease-out', fill: 'backwards' }).onfinish = () => h.remove();
  }
}
const PINK = ['#F7A1B5', '#FFD3DC', '#FF6F8E'], GOLD = ['#F6D27A', '#B9A6F0', '#FFE9A8'];
// arc: a simple hop over. Each move returns where the icon is (relative to its start), its turn and its size at time t.
// the lift grows with the distance flown, so a long flight is a real arc, never a flat line
const lift = (h, c) => Math.min(Math.max(h * c.k, Math.abs(c.dx) * 0.34), c.top);
const arc = (h) => (t, c) => { const e = ease(t); return [c.dx * e, c.dy * e - lift(h, c) * Math.sin(Math.PI * e)]; };
const MOVES = {
  heart: { n: 3, ms: 1050, gap: 120, trail: PINK, path: (t, c) => arc(90 + c.i * 34)(t, c), size: (t) => 1 + 0.14 * Math.sin(t * Math.PI * 6), turn: (t, c) => Math.sin(t * Math.PI * 2) * 10, land: 'hearts' },
  kiss: { ms: 1250, trail: PINK, path: (t, c) => { const [x, y] = arc(110)(t, c); return [x + Math.sin(t * Math.PI * 5) * 12 * c.k, y]; }, size: (t) => 1 + 0.5 * Math.sin(t * Math.PI), turn: (t) => Math.sin(t * Math.PI * 5) * 12, land: 'hearts' },
  flower: { ms: 1500, trail: PINK, path: (t, c) => { const [x, y] = arc(150)(t, c); return [x + Math.sin(t * Math.PI * 3) * 16 * c.k, y]; }, size: (t) => 0.8 + 0.6 * Math.sin(t * Math.PI), turn: (t) => ease(t) * 360, land: 'bloom' },
  wave: { ms: 1100, trail: GOLD, path: arc(96), size: (t) => 1 + 0.25 * Math.sin(t * Math.PI), turn: (t) => Math.sin(t * Math.PI * 7) * 22, land: 'wave' },
  // winds up, then goes like it means it
  highfive: { ms: 760, trail: GOLD, path: (t, c) => { const back = t < 0.28 ? -Math.sin((t / 0.28) * Math.PI) * 0.08 : 0, go = t < 0.28 ? 0 : Math.pow((t - 0.28) / 0.72, 2.6); return [c.dx * (go + back), c.dy * go - lift(60, c) * 0.55 * Math.sin(Math.PI * go)]; }, size: (t) => (t < 0.28 ? 1 + 0.25 * (t / 0.28) : 1.25 + 0.35 * ((t - 0.28) / 0.72)), turn: (t, c) => (t < 0.28 ? -20 * c.dir * (t / 0.28) : -20 * c.dir + 26 * c.dir * ((t - 0.28) / 0.72)), land: 'slap' },
  // tumbles over and bounces twice where it lands
  luck: { ms: 1500, trail: ['#7BC96F', '#F6D27A', '#B9E4A6'], path: (t, c) => { const f = Math.min(1, t / 0.7), e = ease(f); const bounce = t > 0.7 ? -Math.abs(Math.sin(((t - 0.7) / 0.3) * Math.PI * 2)) * 26 * c.k * (1 - (t - 0.7) / 0.3) : 0; return [c.dx * e, c.dy * e - lift(120, c) * Math.sin(Math.PI * e) + bounce]; }, size: () => 1.1, turn: (t) => Math.min(1, t / 0.7) * 720, land: 'sparks' },
  // the sun comes up high and warm, then sets on the other bird
  morning: { ms: 1700, trail: ['#FFD86B', '#FFE9A8', '#F6B93B'], path: arc(230), size: (t) => 1 + 0.7 * Math.sin(t * Math.PI), turn: (t) => t * 200, glow: true, land: 'rays' },
  fistbump: { ms: 820, trail: GOLD, path: (t, c) => { const e = Math.pow(t, 2.2); return [c.dx * e, c.dy * e - lift(70, c) * 0.6 * Math.sin(Math.PI * e)]; }, size: (t) => 1 + 0.35 * t, turn: (t, c) => -10 * c.dir * (1 - t), land: 'slap' },
  stars: { ms: 1500, trail: ['#FFCB1F', '#FFE9A8', '#B9A6F0'], path: arc(170), size: (t) => 1 + 0.45 * Math.sin(t * Math.PI), turn: (t) => ease(t) * 220, land: 'rays' },
  proud: { ms: 1400, trail: GOLD, path: arc(150), size: (t) => 1 + 0.3 * Math.sin(t * Math.PI), turn: (t) => ease(t) * 360, land: 'sparks' },
  thanks: { ms: 1250, trail: ['#B9A6F0', '#D9CCF7', '#F1EDFC'], path: arc(130), size: (t) => 1 + 0.25 * Math.sin(t * Math.PI), turn: (t) => Math.sin(t * Math.PI * 3) * 8, land: 'sparks' },
  // the paper plane: takes off, loops the loop coming towards you, banks and glides in
  missyou: { ms: 2100, trail: ['#D9CCF7', '#B9A6F0', '#FFD3DC'], plane: true,
    path: (t, c) => {
      const e = t < 0.5 ? 0.5 * Math.pow(t * 2, 1.6) : 1 - 0.5 * Math.pow((1 - t) * 2, 1.9);
      let x = c.dx * e, y = c.dy * e - Math.min(70 * c.k, c.top * 0.3) * Math.sin(Math.PI * e);
      if (t > 0.3 && t < 0.72) { const p = ((t - 0.3) / 0.42) * Math.PI * 2, R = c.loop; x -= R * Math.sin(p) * c.dir * 0.9; y -= R * (1 - Math.cos(p)); }
      return [x, y + (t > 0.9 ? Math.sin(((t - 0.9) / 0.1) * Math.PI) * -8 * c.k : 0)];
    },
    size: (t) => (t > 0.3 && t < 0.72 ? 1 + 0.75 * Math.sin(((t - 0.3) / 0.42) * Math.PI) : 1), land: 'sparks' },
};
function send(perch, from, to, kind, label) {
  if (!from || !to || from.style.display === 'none' || to.style.display === 'none') return;
  const M = MOVES[kind] || { ms: 950, trail: GOLD, path: arc(90), size: () => 1, turn: () => 0, land: 'sparks' };
  const big = to._size || 120, k = Math.max(1, Math.min(1.6, big / 118)); // how big these birds are next to a phone's
  const S = Math.max(36, Math.min(66, big * 0.31));
  // it leaves from one bird's head and arrives just above the other's, never across its face
  const aim = to._head - big * 0.2;
  const dx = to._x - from._x, dy = aim - from._head, dir = Math.sign(dx) || 1;
  from.classList.remove('hop'); void from.offsetWidth; from.classList.add('hop');
  const n = M.n || 1; let landed = 0;
  for (let i = 0; i < n; i++) {
    // how high it may fly: no further than the clear air above this perch, so it never crosses the words above
    const top = Math.min(from._head, aim) + Number(perch.dataset.air || 50);
    const c = { dx, dy, dir, i, k, top, loop: Math.min(110 * k, Math.abs(dx) * 0.2 + 46 * k, top / 2.7) };
    const s = n > 1 ? S * 0.8 : S;
    const fly = pic(perch, `img/g-${kind}.webp`, 'fly', { width: s + 'px', height: s + 'px', left: from._x - s / 2 + 'px', top: from._head - s / 2 + 'px', opacity: 0 });
    if (M.glow) fly.style.filter = 'drop-shadow(0 0 14px rgba(255,205,80,.9))';
    const t0 = performance.now() + i * (M.gap || 0); let last = 0, prev = M.path(0, c);
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / (calm ? 1 : M.ms));
      if (t < 0) return requestAnimationFrame(frame);
      const [x, y] = M.path(t, c);
      const pop = t < 0.1 ? outBack(t / 0.1) : t > 0.94 ? 1 - (t - 0.94) / 0.06 * 0.4 : 1;
      let turn = M.turn ? M.turn(t, c) : 0, flipX = 1;
      if (M.plane) { // nose follows the way it is flying; the picture points up and to the right
        const vx = x - prev[0], vy = y - prev[1];
        if (Math.abs(vx) + Math.abs(vy) > 0.01) turn = (Math.atan2(vy, vx) * 180) / Math.PI + 38;
        else turn = fly._turn || 0;
        fly._turn = turn;
      }
      prev = [x, y];
      fly.style.opacity = t > 0.96 ? String(1 - (t - 0.96) / 0.04) : '1';
      fly.style.transform = `translate(${x}px,${y}px) scale(${M.size(t, c) * pop * flipX},${M.size(t, c) * pop}) rotate(${turn}deg)`;
      if (M.trail && now - last > 46 && t > 0.06 && t < 0.95) { last = now; sparkle(perch, from._x + x + (Math.random() - 0.5) * 8, from._head + y + (Math.random() - 0.5) * 8, M.trail[Math.floor(Math.random() * M.trail.length)], 5 + Math.random() * 6); }
      if (t < 1) return requestAnimationFrame(frame);
      fly.remove();
      if (++landed === n) arrive();
    };
    requestAnimationFrame(frame);
  }
  function arrive() {
    const x = to._x, y = aim;
    to.classList.remove('hop'); void to.offsetWidth; to.classList.add('hop');
    if (M.land === 'hearts') { ring(perch, x, to._head + 20, '#F7A1B5', k); littleHearts(perch, x, y - 6, 5, k); }
    else if (M.land === 'bloom') { ring(perch, x, to._head + 20, '#F7A1B5', k); burst(perch, x, y, PINK, 10, 60 * k); stay(1.25, [0, 14, -8, 0]); }
    else if (M.land === 'wave') { stay(1.2, [0, 24, -18, 22, -14, 16, 0]); }
    else if (M.land === 'slap') { ring(perch, x, to._head + 10, '#F6D27A', k); burst(perch, x + dir * -30, y, GOLD, 12, 70 * k); stay(1.5, [-10 * dir, 6 * dir, 0], 700); }
    else if (M.land === 'rays') { ring(perch, x, to._head + 10, '#FFD86B', k); burst(perch, x, y - 10, ['#FFD86B', '#FFE9A8'], 14, 84 * k); stay(1.3, [0, 40, 80]); }
    else { ring(perch, x, to._head + 16, '#D9CCF7', k); burst(perch, x, y, M.trail || GOLD, 9, 56 * k); stay(1.2, [-12, 6, 0], 800); }
    if (label) {
      const tag = el(perch, 'fromtag'); tag.textContent = label;
      Object.assign(tag.style, { left: x - tag.offsetWidth / 2 + 'px', top: y - 92 + 'px' });
      tag.animate([{ opacity: 0, transform: 'translateY(8px) scale(.7)' }, { opacity: 1, transform: 'none', offset: 0.2 }, { opacity: 1, transform: 'none', offset: 0.8 }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 1700, easing: 'ease-out' }).onfinish = () => tag.remove();
    }
  }
  // the icon settles beside the bird for a moment (the hand waves, the flower bobs) before it goes
  function stay(scale, turns, ms = 1100) {
    // beside the bird's head, clear of its body however big the bird is drawn
    const s = S * scale, x = to._x - dir * (big * 0.5 + s * 0.3), y = to._head - big * 0.16;
    const k = pic(perch, `img/g-${kind}.webp`, 'fly', { width: s + 'px', height: s + 'px', left: x - s / 2 + 'px', top: y - s / 2 + 'px' });
    const frames = [{ opacity: 0, transform: `scale(.3) rotate(${turns[0]}deg)` }, ...turns.map((r, i) => ({ opacity: 1, transform: `scale(1) rotate(${r}deg)`, offset: 0.14 + (0.66 * i) / Math.max(1, turns.length - 1) })), { opacity: 0, transform: `scale(.6) rotate(${turns[turns.length - 1]}deg) translateY(-10px)` }];
    k.animate(frames, { duration: ms, easing: 'cubic-bezier(.3,.8,.3,1)' }).onfinish = () => k.remove();
  }
}

// The mega hug: one big heart beats its way over, squeezes the bird twice, then the whole screen fills with hearts.
function megaHug(perch, from, to) {
  if (!from || !to) return;
  const S = Math.max(64, Math.min(96, perch.clientWidth * 0.1));
  const dx = to._x - from._x, dy = to._head - from._head;
  from.classList.remove('hop'); void from.offsetWidth; from.classList.add('hop');
  const big = pic(perch, 'img/g-heart.webp', 'fly', { width: S + 'px', height: S + 'px', left: from._x - S / 2 + 'px', top: from._head - S / 2 + 'px', filter: 'drop-shadow(0 6px 16px rgba(255,90,120,.45))' });
  const t0 = performance.now(), fly = 1300, hold = 1000;
  const frame = (now) => {
    const ms = now - t0;
    if (ms < fly) {
      const t = ms / fly, e = ease(t), beat = 1 + 0.16 * Math.max(0, Math.sin(t * Math.PI * 9));
      big.style.transform = `translate(${dx * e}px,${dy * e - 130 * Math.sin(Math.PI * e)}px) scale(${(0.4 + 0.8 * Math.min(1, t * 4)) * beat})`;
      if (Math.random() < 0.5) sparkle(perch, from._x + dx * e, from._head + dy * e - 130 * Math.sin(Math.PI * e), PINK[Math.floor(Math.random() * 3)], 6 + Math.random() * 6);
      return requestAnimationFrame(frame);
    }
    if (ms < fly + hold) { // two slow heartbeats over the bird
      const t = (ms - fly) / hold, beat = 1.2 + 0.55 * Math.pow(Math.max(0, Math.sin(t * Math.PI * 2)), 2) + t * 0.5;
      big.style.transform = `translate(${dx}px,${dy}px) scale(${beat})`;
      to.querySelector('.body').style.transform = `scale(${(to.classList.contains('flip') ? -1 : 1) * (1 - 0.1 * Math.max(0, Math.sin(t * Math.PI * 2)))},${1 + 0.06 * Math.max(0, Math.sin(t * Math.PI * 2))})`;
      return requestAnimationFrame(frame);
    }
    to.querySelector('.body').style.transform = '';
    big.remove(); to.classList.remove('hop'); void to.offsetWidth; to.classList.add('hop');
    flood();
  };
  requestAnimationFrame(frame);
}
function flood() {
  const f = el(document.body, 'flood');
  const glow = el(f, 'floodglow');
  glow.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: 2600, easing: 'ease-out' });
  const W = innerWidth, H = innerHeight, n = Math.round(Math.min(70, 26 + W / 26));
  for (let i = 0; i < n; i++) {
    const s = 26 + Math.random() * Math.min(120, W * 0.12), x = Math.random() * W, drift = (Math.random() - 0.5) * 160;
    const h = pic(f, i % 3 ? 'img/g-heart.webp' : 'img/fx-heart.webp', '', { position: 'absolute', width: s + 'px', height: 'auto', left: x - s / 2 + 'px', top: H + 'px' });
    h.animate([{ transform: `translate(0,0) scale(.4) rotate(${drift / 8}deg)`, opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.7 }, { transform: `translate(${drift}px,${-(H + s + 80)}px) scale(1.1) rotate(${-drift / 6}deg)`, opacity: 0 }], { duration: 2200 + Math.random() * 1500, delay: Math.random() * 700, easing: 'cubic-bezier(.25,.6,.3,1)', fill: 'both' });
  }
  setTimeout(() => f.remove(), 4600);
}
const inView = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 80 && r.top < innerHeight - 80; };

// the hero: now and then somebody sends somebody something
const hero = $('#hero-perch');
if (hero && !calm) {
  const pairs = [[0, 3, 'heart'], [4, 1, 'missyou'], [2, 0, 'fistbump'], [3, 4, 'stars'], [1, 2, 'wave'], [0, 4, 'morning'], [4, 2, 'proud'], [1, 3, 'flower']];
  let n = 0;
  setTimeout(function tick() {
    const birds = $$('.bird', hero).filter((b) => b.style.display !== 'none');
    const [a, b, g] = pairs[n++ % pairs.length];
    // on a narrow screen there are fewer birds, so make sure nobody ends up sending to themselves
    const from = a % birds.length, to = b % birds.length === from ? (from + 1) % birds.length : b % birds.length;
    if (birds.length > 1 && inView(hero) && document.visibilityState === 'visible') send(hero, birds[from], birds[to], g);
    setTimeout(tick, 3600);
  }, 2400);
}

// "Send a little hello": tap an icon and it flies
const hello = $('#hello-perch');
if (hello) {
  const order = ['heart', 'missyou', 'fistbump', 'stars', 'wave', 'proud', 'morning', 'thanks', 'flower', 'highfive'];
  let touched = false, turn = 0, busy = false;
  const go = (g) => {
    const [a, b] = $$('.bird', hello), from = turn % 2 ? b : a, to = turn % 2 ? a : b, who = 'from ' + (turn % 2 ? 'Nana' : 'Sam');
    if (g === 'mega') { if (busy) return; busy = true; megaHug(hello, from, to); setTimeout(() => (busy = false), 5200); } else send(hello, from, to, g, who);
    turn++;
  };
  $$('.gbtn').forEach((btn) => btn.addEventListener('click', () => { touched = true; go(btn.dataset.g); }));
  if (!calm) setInterval(() => { if (!touched && !busy && inView(hello) && document.visibilityState === 'visible') go(order[turn % order.length]); }, 3800);
}

// ---- special days: the roost dresses up -----------------------------------------------------------
const scene = $('#days');
if (scene) {
  const fx = $('.fx', scene), perch = $('.perch', scene), note = $('.daynote', scene);
  const HATS = { santa: { 0: ['img/cardinal-santa.webp', 0.944], 2: ['img/bluejay-santa.webp', 0.913] }, party: { 1: ['img/owl-party.webp', 1.115] } };
  const PLAIN = ['img/cardinal-joyful.webp', 'img/owl-okay.webp', 'img/bluejay-joyful.webp'];
  const DAYS = {
    balloons: ['Hot air balloons', 'Two balloons drift up behind the roost, slowly.'],
    kites: ['Kites', 'A couple of kites ride the wind.'],
    clouds: ['Clouds', 'Soft clouds cross the sky.'],
    fireflies: ['Fireflies', 'A few fireflies wander about and glow.'],
    seeds: ['Dandelion seeds', 'Dandelion seeds float past.'],
    petals: ['Petals', 'Petals come down, a few at a time.'],
    pines: ['Pines', 'A quiet row of pines along the bottom.'],
    christmas: ['Christmas', 'Twinkle lights across the top, and a few birds in Santa hats.'],
    valentines: ["Valentine's Day", 'Soft pink hearts float up behind everyone.'],
    birthday: ['A birthday', 'The birthday bird wears a party hat, so nobody forgets.'],
    snow: ['A snow day', 'A couple of days each winter, it snows in the roost.'],
    newyear: ["New Year's Day", 'Slow confetti to start the year.'],
    july4: ['Fourth of July', 'Quiet fireworks behind the birds.'],
    thanksgiving: ['Thanksgiving', 'A few leaves come down.'],
  };
  let rnd = 7; const R = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  const drift = (src, n, dir, size, opacity, spin, color) => {
    for (let i = 0; i < n; i++) {
      const s = size[0] + R() * (size[1] - size[0]), dur = 9 + R() * 8;
      const d = el(fx, dir > 0 ? 'fall' : 'rise', { left: R() * 100 + '%', width: s + 'px', animationDuration: dur + 's', animationDelay: -R() * dur + 's', opacity: opacity[0] + R() * (opacity[1] - opacity[0]) });
      const w = el(d, 'sway', { animationDuration: 3 + R() * 3 + 's' });
      if (src) { const im = pic(w, src, spin ? 'spin' : '', { width: '100%', animationDuration: 10 + R() * 14 + 's' }); void im; }
      else el(w, 'tumble', { width: s + 'px', height: (i % 3 ? s * 1.5 : s) + 'px', borderRadius: (i % 3 ? 2 : s) + 'px', background: color[i % color.length], animationDuration: 1.6 + R() * 2.4 + 's' });
    }
  };
  const show = (day) => {
    rnd = 11; fx.innerHTML = '';
    $$('.bird', perch).forEach((b, i) => {
      const hat = day === 'christmas' ? HATS.santa[i] : day === 'birthday' ? HATS.party[i] : null;
      $('img', b).src = hat ? hat[0] : PLAIN[i]; b.dataset.tall = hat ? hat[1] : 1;
    });
    layout(perch);
    if (day === 'valentines') drift('img/fx-heart.webp', 8, -1, [50, 120], [0.34, 0.5]);
    // the weekly surprises: fewer, paler and slower than a holiday
    if (day === 'balloons') [['lilac', 10, 150, 52000, -20000], ['mustard', 74, 118, 64000, -41000]].forEach(([c, x, sz, dur, wait]) => { const d = el(fx, '', { position: 'absolute', left: x + '%', top: '100%', width: sz + 'px', opacity: 0.55 }); pic(el(d, 'sway', { animationDuration: '7s' }), `img/fx-balloon-${c}.webp`, '', { width: '100%' }); d.animate([{ transform: 'translateY(0)' }, { transform: `translateY(-${fx.clientHeight + sz * 1.3}px)` }], { duration: calm ? 1 : dur, delay: wait, iterations: Infinity }); });
    if (day === 'kites') [['blue', 7, 10, 104, 6], ['mustard', 84, 4, 88, 8]].forEach(([c, x, y, sz, dur]) => { const d = el(fx, 'hang', { left: x + '%', top: y + '%', width: sz + 'px', opacity: 0.6, animationDuration: dur * 2 + 's' }); pic(el(d, 'sway', { animationDuration: dur + 's' }), `img/fx-kite-${c}.webp`, '', { width: '100%' }); });
    if (day === 'clouds') [['a', 4, 170, 70, -14], ['b', 30, 130, 90, -52], ['a', 52, 110, 110, -84]].forEach(([c, y, sz, dur, wait]) => pic(fx, `img/fx-cloud-${c}.webp`, 'glide', { top: y + '%', width: sz + 'px', animationDuration: dur + 's', animationDelay: wait + 's', opacity: 0.5 }));
    if (day === 'seeds') for (let i = 0; i < 11; i++) { const s = 26 + R() * 22, dur = 26 + R() * 22; const d = el(fx, 'glide', { top: 6 + R() * 70 + '%', width: s + 'px', animationDuration: dur + 's', animationDelay: -R() * dur + 's', opacity: 0.8 }); pic(el(d, 'sway', { animationDuration: 3 + R() * 3 + 's' }), 'img/fx-seed.webp', '', { width: '100%' }); }
    if (day === 'petals') { drift('img/fx-petal-a.webp', 7, 1, [20, 34], [0.4, 0.65], true); drift('img/fx-petal-b.webp', 6, 1, [18, 30], [0.4, 0.6], true); }
    if (day === 'fireflies') for (let i = 0; i < 10; i++) { const s = 34 + R() * 26; const d = el(fx, 'firefly', { left: 6 + R() * 86 + '%', top: 8 + R() * 70 + '%', width: s + 'px', animationDuration: 9 + R() * 8 + 's', animationDelay: -R() * 9 + 's' }); pic(d, 'img/fx-glow.webp', 'flicker', { width: '100%', animationDuration: 2.4 + R() * 2.2 + 's', animationDelay: -R() * 3 + 's' }); }
    if (day === 'pines') el(fx, '', { position: 'absolute', left: 0, right: 0, bottom: 0, height: '78%', opacity: 0.3, background: 'url(img/fx-pines.webp) repeat-x center bottom / auto 100%' });
    if (day === 'snow') drift('img/fx-snow.webp', 24, 1, [14, 36], [0.4, 0.75], true);
    if (day === 'thanksgiving') drift('img/fx-leaf.webp', 12, 1, [28, 54], [0.55, 0.75], true);
    if (day === 'newyear') drift(null, 60, 1, [7, 13], [0.7, 0.85], false, ['#B9A6F0', '#E0A526', '#D9CCF7', '#EDC96E']);
    if (day === 'july4') [[14, 26, 190], [70, 18, 220], [44, 58, 160], [8, 66, 150], [88, 56, 170], [50, 22, 130]].forEach(([x, y, s], i) => pic(fx, 'img/fx-firework.webp', 'bloom', { left: `calc(${x}% - ${s / 2}px)`, top: `calc(${y}% - ${s / 2}px)`, width: s + 'px', animationDelay: i * 0.9 + 's' }));
    if (day === 'christmas') {
      const L = el(fx, 'lights', { position: 'absolute', left: 0, right: 0, top: '6px' });
      pic(L, 'img/lights.webp', '', { width: '100%' });
      const w = fx.clientWidth;
      LIGHTS.bulbs.forEach(([x, y, c], i) => { const s = Math.max(18, w * 0.045); const g = el(L, 'glow', { width: s + 'px', height: s + 'px', left: x * w - s / 2 + 'px', top: y * w - s / 2 + 'px', background: `radial-gradient(circle, ${c} 0%, ${c}88 40%, transparent 70%)`, animationDuration: 1.1 + ((i * 37) % 10) / 7 + 's', animationDelay: -(i * 0.4) + 's' }); L.prepend(g); });
    }
    note.innerHTML = `<b>${DAYS[day][0]}.</b> ${DAYS[day][1]}`;
    $$('.daychip', scene).forEach((c) => c.setAttribute('aria-pressed', c.dataset.day === day));
  };
  let touched = false, k = 0; const chips = $$('.daychip', scene);
  chips.forEach((c) => c.addEventListener('click', () => { touched = true; show(c.dataset.day); }));
  show('balloons'); addEventListener('resize', () => show($('.daychip[aria-pressed=true]', scene).dataset.day));
  if (!calm) setInterval(() => { if (!touched && inView(scene)) { k = (k + 1) % chips.length; show(chips[k].dataset.day); } }, 5200);
}

// the mood picker: tap a mood and the bird changes
const stage = $('.stage');
if (stage) {
  const pick = (m, label) => {
    $$('.big img', stage).forEach((i) => i.classList.toggle('on', i.dataset.m === m));
    $('.feel', stage).textContent = label;
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.m === m));
  };
  let touched = false, k = 0; const chips = $$('.chip');
  chips.forEach((c) => c.addEventListener('click', () => { touched = true; pick(c.dataset.m, c.textContent); }));
  if (!calm) setInterval(() => { if (!touched && inView(stage)) { k = (k + 1) % chips.length; pick(chips[k].dataset.m, chips[k].textContent); } }, 2200);
}


// The small 'Get the app' button in the header goes to Google Play on an Android phone, the App Store everywhere else.
(function(){var b=document.getElementById('get-app');if(b&&/Android/i.test(navigator.userAgent))b.href='https://play.google.com/store/apps/details?id=com.moodroost.app';})();
