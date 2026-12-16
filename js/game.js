{
const W = window.WORLD;
const KEY = 'normopolis.v1';
const app = document.getElementById('app');
const modal = document.getElementById('modal');
let S = { done: {} };

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.done) S = v; } catch (e) {} };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const isl = id => W.islands.find(i => i.id === id);
const playable = W.islands.filter(i => !i.soon);
const typeName = { sort: 'Clasificar', order: 'Ordenar', audit: 'Auditar' };

function score() {
  let got = 0, max = 0;
  playable.forEach(i => i.levels.forEach((l, k) => { max += 3; got += S.done[i.id + '-' + k] || 0; }));
  document.getElementById('score').textContent = `${got} / ${max} estrellas`;
}
function toast(t) {
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d); setTimeout(() => d.remove(), 2200);
}

/* ---------- Dibujos del mapa ---------- */
const B = {
  lighthouse: c => `<rect x="-14" y="-70" width="28" height="64" fill="#fff"/><rect x="-14" y="-52" width="28" height="12" fill="${c}"/><rect x="-14" y="-28" width="28" height="12" fill="${c}"/><rect x="-18" y="-84" width="36" height="16" rx="4" fill="#ffd84a"/><path d="M-20 -84 L0 -100 L20 -84Z" fill="${c}"/><path d="M18 -78 L90 -100 L90 -56Z" fill="#ffd84a" opacity=".35"/>`,
  factory: c => `<rect x="-46" y="-40" width="92" height="36" fill="#fff"/><path d="M-46 -40 L-26 -56 L-26 -40 L-6 -56 L-6 -40 L14 -56 L14 -40Z" fill="${c}"/><rect x="22" y="-80" width="14" height="44" fill="${c}"/><circle cx="34" cy="-92" r="8" fill="#fff" opacity=".8"/><circle cx="46" cy="-104" r="11" fill="#fff" opacity=".6"/><rect x="-36" y="-26" width="14" height="14" fill="${c}" opacity=".5"/><rect x="-12" y="-26" width="14" height="14" fill="${c}" opacity=".5"/>`,
  castle: c => `<rect x="-40" y="-56" width="80" height="52" fill="#9aa7bd"/><rect x="-52" y="-74" width="24" height="70" fill="${c}"/><rect x="28" y="-74" width="24" height="70" fill="${c}"/><path d="M-52 -74h6v-8h6v8h6v-8h6v8" fill="${c}"/><path d="M28 -74h6v-8h6v8h6v-8h6v8" fill="${c}"/><rect x="-12" y="-44" width="24" height="26" rx="4" fill="#ffd84a"/><path d="M-7 -44 v-7 a7 7 0 0 1 14 0 v7" fill="none" stroke="#ffd84a" stroke-width="4"/><circle cx="0" cy="-33" r="3" fill="${c}"/>`,
  turbine: c => `<rect x="22" y="-96" width="5" height="90" fill="#fff"/><g transform="translate(24 -96)"><path d="M0 0 L-4 -40 L4 -40Z" fill="#fff"/><path d="M0 0 L36 18 L32 24Z" fill="#fff"/><path d="M0 0 L-34 22 L-30 16Z" fill="#fff"/><circle r="5" fill="${c}"/></g><rect x="-34" y="-34" width="6" height="28" fill="#7a5230"/><circle cx="-31" cy="-46" r="22" fill="${c}"/><circle cx="-14" cy="-30" r="14" fill="${c}" opacity=".8"/>`,
  helmet: c => `<rect x="-30" y="-70" width="60" height="66" fill="#fff"/><path d="M-30 -58 L30 -58" stroke="${c}" stroke-width="6"/><path d="M-30 -40 L30 -40" stroke="${c}" stroke-width="6" stroke-dasharray="10 8"/><path d="M-40 -70 a40 34 0 0 1 80 0Z" fill="${c}"/><rect x="-46" y="-74" width="92" height="8" rx="4" fill="${c}"/><rect x="-6" y="-104" width="12" height="18" rx="4" fill="${c}"/>`,
  lens: c => `<rect x="-14" y="-60" width="28" height="56" fill="#fff"/><circle cx="0" cy="-78" r="26" fill="#cfe8ff" stroke="${c}" stroke-width="9"/><path d="M-8 -86 a12 12 0 0 1 12 -6" stroke="#fff" stroke-width="4" fill="none"/><rect x="16" y="-60" width="10" height="34" rx="4" fill="${c}" transform="rotate(-40 16 -60)"/>`,
  soon: () => `<rect x="-24" y="-46" width="48" height="40" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><path d="M-24 -46 L24 -6 M24 -46 L-24 -6" stroke="#fff" stroke-width="3" opacity=".6"/>`
};

function islandSvg(i) {
  const s = i.soon ? .7 : 1;
  const done = i.soon ? 0 : i.levels.reduce((a, l, k) => a + (S.done[i.id + '-' + k] ? 1 : 0), 0);
  const label = i.soon ? 'Próximamente' : `${done}/${i.levels.length} niveles`;
  return `<g class="isl${i.soon ? ' soon' : ''}" data-id="${i.id}" tabindex="0" role="button" aria-label="${i.code} ${i.name}" transform="translate(${i.x} ${i.y}) scale(${s})">
    <ellipse cx="6" cy="12" rx="118" ry="44" fill="var(--deep)" opacity=".55"/>
    <ellipse cx="0" cy="0" rx="112" ry="44" fill="var(--sand)"/>
    <ellipse cx="0" cy="6" rx="112" ry="38" fill="var(--sand2)" opacity=".6"/>
    <ellipse cx="-4" cy="-6" rx="88" ry="30" fill="${i.soon ? '#8fa4c0' : 'var(--grass)'}"/>
    <g transform="translate(0 0)">${B[i.soon ? 'soon' : i.kind](i.color)}</g>
    <rect class="plate" x="-92" y="26" width="184" height="62" rx="14" fill="var(--panel)" stroke="${i.soon ? '#8fa4c0' : i.color}" stroke-width="3"/>
    <text x="0" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="var(--ink)">${i.code}</text>
    <text x="0" y="78" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="16" fill="var(--soft)">${label}</text>
  </g>`;
}

function viewMap() {
  const route = playable.map(i => `${i.x},${i.y}`).join(' ');
  const waves = Array.from({ length: 18 }, (_, k) => {
    const x = (k * 157) % 980 + 10, y = (k * 97) % 600 + 30;
    return `<path d="M${x} ${y} q8 -8 16 0 q8 8 16 0" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>`;
  }).join('');
  app.innerHTML = `<section class="map">
    <div class="intro"><div><h1>Aprende las normas ISO jugando</h1>
      <p>Cada isla es una norma. Clasifica, ordena y audita casos reales en vez de leer manuales. Empieza por el Puerto Estructura: lo que aprendas ahí sirve para todas.</p></div></div>
    <svg class="mapsvg" viewBox="0 0 1000 660" role="img" aria-label="Mapa del archipiélago de normas">
      ${waves}
      <polyline points="${route}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" opacity=".8"/>
      ${W.islands.map(islandSvg).join('')}
    </svg>
    <div class="legend">${W.islands.map(i => `<button data-id="${i.id}" style="--c:${i.soon ? '#8fa4c0' : i.color}"><i></i>${i.code} <small>${i.soon ? 'próximamente' : i.name}</small></button>`).join('')}</div>
  </section>`;
  const go = id => { const i = isl(id); if (i.soon) toast(`${i.code} (${i.name}) está en construcción`); else location.hash = 'isla-' + id; };
  app.querySelectorAll('[data-id]').forEach(el => {
    el.addEventListener('click', () => go(el.dataset.id));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(el.dataset.id); } });
  });
}

function viewIsland(i) {
  app.innerHTML = `<section class="island" style="--c:${i.color}">
    <div><a class="back" href="#mapa">← Volver al mapa</a>
      <div class="card0"><span class="tag">${i.code}</span><h1>${i.name}</h1><p>${i.what}</p>
      <ul>${i.facts.map(f => `<li>${f}</li>`).join('')}</ul></div></div>
    <div class="lvls" style="padding-top:30px">${i.levels.map((l, k) => `<button class="lvbtn" data-k="${k}">
      <span class="n">${k + 1}</span><span><b>${l.title}</b><small>${typeName[l.type]}</small></span>
      <span class="st">${starStr(S.done[i.id + '-' + k] || 0)}</span></button>`).join('')}</div>
  </section>`;
  app.querySelectorAll('.lvbtn').forEach(b => b.addEventListener('click', () => location.hash = `nivel-${i.id}-${b.dataset.k}`));
}

/* ---------- Nivel ---------- */
const mentorSvg = `<svg viewBox="0 0 72 90" width="72" height="90" aria-hidden="true">
  <ellipse cx="36" cy="86" rx="24" ry="4" fill="rgba(0,0,0,.15)"/>
  <path d="M12 86 q0 -30 24 -30 q24 0 24 30Z" fill="#ff6b4a"/>
  <rect x="40" y="60" width="22" height="26" rx="3" fill="#c9a66b"/><rect x="43" y="64" width="16" height="20" fill="#fff"/>
  <path d="M46 70h10M46 75h10M46 80h6" stroke="#9aa7bd" stroke-width="2"/>
  <circle cx="36" cy="34" r="20" fill="#f1c7a2"/>
  <path d="M15 34 q0 -24 21 -24 q22 0 22 22 q-12 2 -22 -10 q-8 12 -21 12Z" fill="#3b2a20"/>
  <circle cx="29" cy="37" r="6" fill="none" stroke="#14213d" stroke-width="2"/><circle cx="43" cy="37" r="6" fill="none" stroke="#14213d" stroke-width="2"/>
  <path d="M35 37h2" stroke="#14213d" stroke-width="2"/><circle cx="29" cy="37" r="2" fill="#14213d"/><circle cx="43" cy="37" r="2" fill="#14213d"/>
  <path d="M30 47 q6 5 12 0" stroke="#14213d" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;

function viewLevel(i, k) {
  const L = i.levels[k];
  const g = { errors: 0 };
  app.innerHTML = `<section class="lvl" style="--c:${i.color}">
    <aside class="brief">
      <a class="back" href="#isla-${i.id}" style="color:var(--soft)">← ${i.code} · nivel ${k + 1} de ${i.levels.length}</a>
      <h2>${L.title}</h2>
      <div class="mentor">${mentorSvg}<div class="say" id="say"></div></div>
      <p class="goal">${L.goal}</p>
      <p class="meta" id="errs">Errores: 0</p>
      <div class="actions" id="acts"></div>
    </aside>
    <div class="board" id="board"></div>
  </section>`;
  const board = document.getElementById('board');
  const acts = document.getElementById('acts');
  const say = (h, mood) => { const s = document.getElementById('say'); s.innerHTML = h; s.className = 'say ' + (mood || ''); };
  const miss = () => { g.errors++; document.getElementById('errs').textContent = 'Errores: ' + g.errors; };
  const win = () => {
    const st = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
    const id = i.id + '-' + k;
    S.done[id] = Math.max(S.done[id] || 0, st); save(); score();
    const next = k + 1 < i.levels.length;
    const cols = ['#ff6b4a', '#ffd84a', '#7b5cff', '#2e9e5b', '#2f7de1'];
    modal.innerHTML = `<div class="confetti" aria-hidden="true">${Array.from({ length: 48 }, (_, n) =>
      `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * .8).toFixed(2)}s;background:${cols[n % 5]};--r:${(Math.random() * 720 - 360) | 0}deg"></i>`).join('')}</div>
      <div class="win" role="dialog" aria-modal="true" aria-labelledby="wint">
      <h2 id="wint">¡Nivel superado!</h2><div class="big" aria-label="${st} de 3 estrellas">${starStr(st)}</div>
      <p class="meta">${g.errors === 0 ? 'Sin errores. Auditoría impecable.' : `Terminaste con ${g.errors} error${g.errors > 1 ? 'es' : ''}.`}</p>
      <div class="take"><h3>Lo que te llevas</h3><p style="margin:0">${L.lesson}</p></div>
      <div class="actions"><button class="btn ghost" id="mRetry">Repetir</button>
      <button class="btn" id="mNext">${next ? 'Siguiente nivel' : 'Volver al mapa'}</button></div></div>`;
    modal.hidden = false;
    document.getElementById('mNext').focus();
    document.getElementById('mRetry').onclick = () => { modal.hidden = true; viewLevel(i, k); };
    document.getElementById('mNext').onclick = () => { modal.hidden = true; location.hash = next ? `nivel-${i.id}-${k + 1}` : 'mapa'; };
  };
  say(L.brief);
  ({ sort: playSort, order: playOrder, audit: playAudit })[L.type](L, { board, acts, say, miss, win });
}

/* ---------- Arrastrar tarjetas (ratón y táctil) ---------- */
// Una tarjeta se arrastra si el puntero se mueve más de 6 px; si no, cuenta como toque (seleccionar).
let drag = null, eatClick = false;
function dragify(root, onDrop) {
  root.addEventListener('pointerdown', e => {
    const c = e.target.closest('.card');
    if (!c || e.button > 0 || c.closest('.ghost')) return;
    drag = { c, i: +c.dataset.i, x: e.clientX, y: e.clientY, ghost: null, over: null, onDrop };
  });
  root.addEventListener('click', e => { if (eatClick) { e.stopPropagation(); eatClick = false; } }, true);
}
const targetAt = (x, y) => document.elementFromPoint(x, y)?.closest('[data-drop]') || null;
window.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.ghost) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    const r = drag.c.getBoundingClientRect();
    drag.ox = drag.x - r.left; drag.oy = drag.y - r.top;
    drag.ghost = drag.c.cloneNode(true);
    drag.ghost.className = 'card ghost';
    drag.ghost.style.width = r.width + 'px';
    document.body.appendChild(drag.ghost);
    drag.c.classList.add('lift');
    document.body.classList.add('dragging');
  }
  e.preventDefault();
  drag.ghost.style.transform = `translate(${e.clientX - drag.ox}px,${e.clientY - drag.oy}px) rotate(3deg) scale(1.05)`;
  const t = targetAt(e.clientX, e.clientY);
  if (t !== drag.over) { drag.over?.classList.remove('over'); t?.classList.add('over'); drag.over = t; }
}, { passive: false });
const endDrag = e => {
  if (!drag) return;
  const d = drag; drag = null;
  if (!d.ghost) return;
  const t = e.type === 'pointerup' ? targetAt(e.clientX, e.clientY) : null;
  d.over?.classList.remove('over');
  d.ghost.remove(); d.c.classList.remove('lift');
  document.body.classList.remove('dragging');
  eatClick = true; setTimeout(() => eatClick = false, 0);
  d.onDrop(d.i, t);
};
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);

function playSort(L, u) {
  const cards = shuffle(L.cards.map((c, i) => ({ ...c, i })));
  const place = {}, mark = {};
  let sel = null, fresh = null;
  const card = c => `<button class="card ${sel === c.i ? 'sel' : ''} ${mark[c.i] || ''} ${fresh === c.i ? 'pop' : ''}" data-i="${c.i}">${c.t}</button>`;
  const cycle = L.layout === 'cycle';
  const draw = () => {
    const left = cards.filter(c => place[c.i] == null);
    u.board.innerHTML = `<div class="pool" data-drop data-bin="">${left.map(card).join('') || '<p class="empty">Todo colocado. Pulsa Comprobar.</p>'}</div>
      <div class="bins${cycle ? ' cycle' : ''}">${L.bins.map(b => `<div class="bin ${sel != null ? 'hot' : ''}" data-drop data-bin="${b.id}"${cycle ? ` style="grid-area:${b.id}"` : ''}><h3>${b.label}</h3><small>${b.hint || ''}</small>
      <div class="drop">${cards.filter(c => place[c.i] === b.id).map(card).join('')}</div></div>`).join('')}
      ${cycle ? `<div class="hub" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40"/><path d="M50 10 l8 -6 M50 10 l8 6 M90 50 l6 8 M90 50 l-6 8 M50 90 l-8 6 M50 90 l-8 -6 M10 50 l-6 -8 M10 50 l6 -8"/></svg><span>Mejora<br>continua</span></div>` : ''}</div>`;
    fresh = null;
  };
  const put = (i, bin) => { if (bin) place[i] = bin; else delete place[i]; delete mark[i]; sel = null; fresh = i; draw(); };
  u.board.onclick = e => {
    const c = e.target.closest('.card'), b = e.target.closest('[data-bin]');
    if (c) { const i = +c.dataset.i; if (place[i] != null) put(i, null); else { sel = sel === i ? null : i; draw(); } return; }
    if (b && sel != null) put(sel, b.dataset.bin || null);
  };
  dragify(u.board, (i, t) => { if (t) put(i, t.dataset.bin || null); else { sel = null; draw(); } });
  u.acts.innerHTML = `<button class="btn" id="chk">Comprobar</button>`;
  document.getElementById('chk').onclick = () => {
    const left = cards.filter(c => place[c.i] == null).length;
    if (left) { u.say(`Aún te quedan <b>${left}</b> tarjeta${left > 1 ? 's' : ''} por colocar.`); return; }
    const wrong = cards.filter(c => place[c.i] !== c.bin);
    cards.forEach(c => mark[c.i] = place[c.i] === c.bin ? 'good' : 'bad');
    draw();
    if (!wrong.length) return u.win();
    u.miss();
    u.say(`${wrong.length === 1 ? 'Casi. Hay 1 tarjeta' : `Hay ${wrong.length} tarjetas`} en el lugar equivocado (en rojo). Pista: ${wrong[0].why}`, 'bad');
  };
  draw();
}

function playOrder(L, u) {
  const items = L.items.map((t, i) => ({ ...t, i }));
  const pool = shuffle(items);
  const slots = items.map(() => null), mark = {};
  let fresh = null;
  const card = it => `<button class="card ${mark[it.i] || ''} ${fresh === it.i ? 'pop' : ''}" data-i="${it.i}">${it.t}</button>`;
  const draw = () => {
    const used = new Set(slots.filter(s => s != null));
    u.board.innerHTML = `<div class="pool" data-drop data-slot="">${pool.filter(it => !used.has(it.i)).map(card).join('') || '<p class="empty">Secuencia completa. Pulsa Comprobar.</p>'}</div>
      <div class="slots">${slots.map((s, p) => `<div class="slot"><div class="hole" data-drop data-slot="${p}">${s != null ? card(items[s]) : ''}</div></div>`).join('')}</div>`;
    fresh = null;
  };
  u.board.onclick = e => {
    const c = e.target.closest('.card'); if (!c) return;
    const i = +c.dataset.i, at = slots.indexOf(i);
    if (at >= 0) slots[at] = null; else { const f = slots.indexOf(null); if (f >= 0) slots[f] = i; }
    delete mark[i]; fresh = i; draw();
  };
  // Arrastrar a un hueco: si está ocupado, las tarjetas se intercambian.
  dragify(u.board, (i, t) => {
    if (!t) return draw();
    const from = slots.indexOf(i);
    if (t.dataset.slot === '') { if (from >= 0) slots[from] = null; }
    else {
      const to = +t.dataset.slot, prev = slots[to];
      if (from >= 0) slots[from] = prev; else if (prev != null) delete mark[prev];
      slots[to] = i;
      if (prev != null) delete mark[prev];
    }
    delete mark[i]; fresh = i; draw();
  });
  u.acts.innerHTML = `<button class="btn" id="chk">Comprobar</button><button class="btn ghost" id="clr">Vaciar</button>`;
  document.getElementById('clr').onclick = () => { slots.fill(null); for (const k in mark) delete mark[k]; draw(); };
  document.getElementById('chk').onclick = () => {
    if (slots.includes(null)) { u.say('Completa todos los pasos antes de comprobar.'); return; }
    const bad = slots.map((s, p) => s !== p ? p : -1).filter(p => p >= 0);
    slots.forEach((s, p) => mark[s] = s === p ? 'good' : 'bad');
    draw();
    if (!bad.length) return u.win();
    u.miss();
    const first = items[slots[bad[0]]];
    u.say(`${bad.length} paso${bad.length > 1 ? 's están' : ' está'} fuera de lugar. Toca los rojos para devolverlos. Pista sobre “${first.t}”: ${first.why}`, 'bad');
  };
  draw();
}

function playAudit(L, u) {
  let n = 0;
  const run = () => {
    const C = L.cases[n];
    const ev = C.evidence.map((e, i) => ({ ...e, i }));
    const state = {}; let phase = 'find';
    const draw = () => {
      u.board.innerHTML = `<div class="case"><h3>Caso ${n + 1} de ${L.cases.length}: ${C.place}</h3>
        <p class="meta">${phase === 'find' ? 'Toca la evidencia que muestra un incumplimiento.' : 'Bien visto. Ahora elige el requisito incumplido.'}</p></div>
        <div class="evs">${ev.map((e, i) => `<button class="ev ${state['e' + i] || ''}" data-e="${i}" ${phase !== 'find' ? 'disabled' : ''}><b>Evidencia ${'ABCD'[i]}</b>${e.t}</button>`).join('')}</div>
        ${phase !== 'find' ? `<p class="q">¿Qué requisito se incumple?</p><div class="opts">${C.options.map((o, j) => `<button class="opt ${state['o' + j] || ''}" data-o="${j}" ${state['o' + j] || phase === 'done' ? 'disabled' : ''}><code>${o.c}</code><span>${o.t}</span></button>`).join('')}</div>` : ''}`;
    };
    u.board.onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.e != null) {
        const x = ev[+b.dataset.e];
        if (x.nc) { state['e' + x.i] = 'hit'; phase = 'clause'; u.say('Esa es. Un hallazgo siempre debe apoyarse en un requisito concreto: ¿cuál?', 'ok'); }
        else { state['e' + x.i] = 'good'; u.miss(); u.say(`No es un hallazgo. ${x.why}`, 'bad'); }
        draw();
      } else if (b.dataset.o != null) {
        const j = +b.dataset.o, o = C.options[j];
        if (o.ok) {
          state['o' + j] = 'good'; phase = 'done';
          const last = n + 1 >= L.cases.length;
          u.say(`<b>${o.c} ${o.t}.</b> ${o.why}`, 'ok');
          u.acts.innerHTML = `<button class="btn" id="nx">${last ? 'Terminar auditoría' : 'Siguiente caso'}</button>`;
          document.getElementById('nx').onclick = () => { if (last) u.win(); else { n++; run(); } };
        } else { state['o' + j] = 'bad'; u.miss(); u.say(`<b>${o.c}</b> no encaja. ${o.why}`, 'bad'); }
        draw();
      }
    };
    u.acts.innerHTML = '';
    if (n > 0) u.say('Siguiente área. Busca el incumplimiento.');
    draw();
  };
  run();
}

/* ---------- Rutas ---------- */
function route() {
  modal.hidden = true;
  const h = location.hash.slice(1);
  let m;
  if ((m = h.match(/^isla-(\w+)$/)) && isl(m[1]) && !isl(m[1]).soon) viewIsland(isl(m[1]));
  else if ((m = h.match(/^nivel-(\w+)-(\d+)$/)) && isl(m[1]) && isl(m[1]).levels && isl(m[1]).levels[+m[2]]) viewLevel(isl(m[1]), +m[2]);
  else viewMap();
  window.scrollTo(0, 0);
}

function start(data) {
  load();
  if (data && data.done) S = data;
  window.claude?.hot?.snapshot?.(() => S);
  score();
  window.addEventListener('hashchange', route);
  route();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
