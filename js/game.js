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
const levelKey = (i, k) => i.levels[k].progressKey || `${i.id}-${k}`;
const playable = W.islands.filter(i => !i.soon);
const typeName = { sort: 'Clasificar', order: 'Ordenar', audit: 'Auditar', fishbone: 'Crear diagrama' };
const escapeTip = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const studyGuides = window.STUDY_GUIDES;
const studyGuideChapters = window.STUDY_GUIDE_CHAPTERS;
function currentIsland() {
  if (S.currentIsland && isl(S.currentIsland)) return isl(S.currentIsland);
  let latest = null;
  playable.forEach(i => i.levels.forEach((l, k) => {
    const started = S.started?.[levelKey(i, k)] || 0;
    if (started > (latest?.started || 0)) latest = { island: i, started };
  }));
  return latest?.island || isl('base');
}

function score() {
  let got = 0, max = 0;
  playable.forEach(i => i.levels.forEach((l, k) => { max += 3; got += S.done[levelKey(i, k)] || 0; }));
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
  toolbox: c => `<rect x="-42" y="-42" width="84" height="48" rx="8" fill="${c}"/><path d="M-18 -42v-12h36v12" fill="none" stroke="#fff" stroke-width="6"/><path d="M-42 -24h84M-8 -27v6h16v-6" fill="none" stroke="#fff" stroke-width="4"/><circle cx="26" cy="-2" r="4" fill="#ffd84a"/>`,
  fishbone: c => `<path d="M-48 -24H36M-34 -24l-14 -20M-14 -24L-28 -4M6 -24L-8 -44M26 -24L12 -4" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M36 -24l20 -15v30Z" fill="${c}"/><circle cx="-34" cy="-24" r="4" fill="#ffd84a"/>`,
  soon: () => `<rect x="-24" y="-46" width="48" height="40" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><path d="M-24 -46 L24 -6 M24 -46 L-24 -6" stroke="#fff" stroke-width="3" opacity=".6"/>`
};

function islandSvg(i) {
  const s = i.soon ? .7 : 1;
  const done = i.soon ? 0 : i.levels.reduce((a, l, k) => a + (S.done[levelKey(i, k)] ? 1 : 0), 0);
  const progress = i.soon ? 'Próximamente' : `${done}/${i.levels.length} niveles`;
  const delay = -(W.islands.indexOf(i) % 6) * .55;
  const cloud = i.id === 'base' || i.id === 'tools' || i.id === 'lab';
  const current = currentIsland();
  const marker = current?.id === i.id ? `<g class="player-marker" transform="translate(-125 -77)" aria-label="Tu personaje está aquí">
    <ellipse cx="22" cy="58" rx="18" ry="3" fill="rgba(0,0,0,.2)"/>
    ${mascotSvg('map-mascot')}
    <rect x="5" y="58" width="34" height="14" rx="7" fill="#ffd84a" stroke="#fff" stroke-width="2"/>
    <text x="22" y="68" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9" font-weight="800" fill="#14213d">TÚ</text>
  </g>` : '';
  return `<g class="isl${i.soon ? ' soon' : ''}" data-id="${i.id}" tabindex="0" role="button" aria-label="${i.code} ${i.name}" transform="translate(${i.x} ${i.y}) scale(${s})">
    <g class="island-float" style="--float-delay:${delay}s">
    ${cloud ? `<ellipse cx="5" cy="17" rx="108" ry="30" fill="var(--deep)" opacity=".35"/>
    <path class="cloud-platform" d="M-96 15 C-118 12 -116 -16 -96 -23 C-94 -48 -61 -59 -42 -40 C-25 -70 15 -72 32 -43 C56 -56 83 -40 83 -17 C106 -17 115 10 95 24 L-82 24Z"/>
    <path d="M-74 -25 C-70 -41 -54 -48 -40 -37 M-20 -50 C-8 -64 12 -61 22 -47 M48 -37 C64 -39 75 -29 76 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"/>` : `
    <ellipse cx="6" cy="12" rx="118" ry="44" fill="var(--deep)" opacity=".55"/>
    <ellipse cx="0" cy="0" rx="112" ry="44" fill="var(--sand)"/>
    <ellipse cx="0" cy="6" rx="112" ry="38" fill="var(--sand2)" opacity=".6"/>
    <ellipse cx="-4" cy="-6" rx="88" ry="30" fill="${i.soon ? '#8fa4c0' : 'var(--grass)'}"/>`}
    <g transform="translate(0 0)">${B[i.soon ? 'soon' : i.kind](i.color)}</g>
    <rect class="plate" x="-99" y="26" width="198" height="68" rx="14" fill="var(--panel)" stroke="${i.soon ? '#8fa4c0' : i.color}" stroke-width="3"/>
    <text x="0" y="49" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="21" fill="var(--ink)">${i.code}</text>
    <text x="0" y="69" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="var(--soft)">${i.name}</text>
    <text x="0" y="87" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="12" fill="var(--soft)">${progress}</text>
    </g>${marker}
  </g>`;
}

function mascotSvg(className) {
  return mentorSvg
    .replace('class="ines"', `class="ines ${className}"`)
    .replace('width="72" height="90"', 'width="44" height="55"');
}

function viewProgress() {
  const levels = playable.flatMap(i => i.levels.map((l, k) => ({
    island: i, level: l, index: k, key: levelKey(i, k),
    stars: S.done[levelKey(i, k)] || 0,
    started: S.started?.[levelKey(i, k)] || 0
  })));
  const completed = levels.filter(l => l.stars > 0).length;
  const inProgress = levels.filter(l => l.started && !l.stars).length;
  const notStarted = levels.length - completed - inProgress;
  const recent = levels.filter(l => l.started).sort((a, b) => b.started - a.started).slice(0, 5);
  const current = currentIsland();
  const recentHtml = recent.length
    ? recent.map(l => `<button class="history-item" data-history-island="${l.island.id}" data-history-level="${l.index}">
        <span class="history-mark" style="--c:${l.island.color}"></span>
        <span class="history-copy"><b>${l.level.title}</b><small>${l.island.code} · ${l.island.name}</small></span>
        <span class="history-state">${l.stars ? `Superado · ${starStr(l.stars)}` : 'Empezado · abrir'}</span>
      </button>`).join('')
    : '<p class="history-empty">Aún no has empezado ningún nivel. Elige una isla del mapa para comenzar.</p>';
  return `<section class="progress-panel" aria-labelledby="progress-title">
    <div class="progress-heading"><div><h2 id="progress-title">Tu recorrido</h2><p>Niveles que empezaste y superaste recientemente.</p></div>
      <div class="progress-traveler">${mascotSvg('journey-mascot')}<span><b>Vas por ${current.name}</b><small>Tu personaje avanza contigo.</small></span></div>
    </div>
    <div class="progress-stats">
      <div><strong>${completed}</strong><span>Superados</span></div>
      <div><strong>${inProgress}</strong><span>Empezados</span></div>
      <div><strong>${notStarted}</strong><span>Pendientes</span></div>
    </div>
    <div class="history"><h3>Actividad reciente</h3>${recentHtml}</div>
  </section>`;
}

function viewMap() {
  const routeOrder = ['base', '45001', '37001', '50001', '14001', '27001', '9001', '42001', '19011', '22301', 'lab', 'tools'];
  const route = routeOrder.map(id => isl(id)).filter(i => i && !i.soon).map(i => `${i.x},${i.y}`).join(' ');
  const skyClouds = [[45, 16, .42], [220, 30, .34], [390, 20, .46], [560, 38, .36], [730, 14, .4],
    [890, 32, .42], [995, 20, .3], [120, 45, .27], [470, 50, .28], [810, 42, .3]]
    .map(([x, y, s], k) => `<g transform="translate(${x} ${y})"><g class="sky-cloud" style="--cloud-delay:${-(k % 5) * 1.7}s" transform="scale(${s})">
      <path d="M-100 22 C-120 18 -117 -9 -96 -15 C-93 -43 -58 -52 -39 -31 C-20 -63 19 -60 34 -32 C58 -47 87 -31 84 -8 C108 -8 117 20 94 32 L-82 32Z"/>
    </g></g>`).join('');
  app.innerHTML = `<section class="map">
    <div class="intro"><div><h1>Aprende las normas ISO jugando</h1>
      <p>Explora las islas de normas, practica en el Taller y crea tus propios análisis en el Laboratorio de Calidad.</p></div></div>
    <svg class="mapsvg" viewBox="0 0 1000 920" role="img" aria-label="Mapa del archipiélago de normas">
      ${skyClouds}
      <polyline points="${route}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" opacity=".8"/>
      ${W.islands.map(islandSvg).join('')}
    </svg>
    ${viewProgress()}
  </section>`;
  const go = id => {
    const i = isl(id);
    if (i.soon) toast(`${i.code} (${i.name}) está en construcción`);
    else { playIslandSound(i.id); location.hash = 'isla-' + id; }
  };
  app.querySelectorAll('[data-id]').forEach(el => {
    el.addEventListener('click', () => go(el.dataset.id));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(el.dataset.id); } });
  });
  app.querySelectorAll('[data-history-island]').forEach(el => {
    el.addEventListener('click', () => {
      location.hash = `nivel-${el.dataset.historyIsland}-${el.dataset.historyLevel}`;
    });
  });
}

function viewIsland(i) {
  S.currentIsland = i.id;
  save();
  app.innerHTML = `<section class="island" style="--c:${i.color}">
    <div><a class="back" href="#mapa">← Volver al mapa</a>
      <div class="card0"><span class="tag">${i.code}</span><h1>${i.name}</h1><p>${i.what}</p>
      <ul>${i.facts.map(f => `<li>${f}</li>`).join('')}</ul>
      ${studyGuides[i.id] ? `<a class="btn study-island-link" href="#estudio-${i.id}">Guía de estudio</a>` : ''}</div></div>
    <div class="lvls" style="padding-top:30px">${i.levels.map((l, k) => `<button class="lvbtn" data-k="${k}">
      <span class="n">${k + 1}</span><span><b>${l.title}</b><small>${typeName[l.type]}</small></span>
      <span class="st">${starStr(S.done[levelKey(i, k)] || 0)}</span></button>`).join('')}</div>
  </section>`;
  app.querySelectorAll('.lvbtn').forEach(b => b.addEventListener('click', () => location.hash = `nivel-${i.id}-${b.dataset.k}`));
}

function viewStudyIndex() {
  const islands = Object.keys(studyGuides).map(id => isl(id)).filter(Boolean);
  app.innerHTML = `<section class="study-index">
    <a class="back" href="#mapa">← Volver al mapa</a>
    <header class="study-intro"><h1>Guías de estudio</h1>
      <p>Repasa el propósito y los temas principales de cada norma antes de practicar en sus islas.</p>
      <p class="study-disclaimer">Son resúmenes educativos en palabras propias. No sustituyen la norma oficial ni una asesoría de certificación; confirma siempre la edición vigente.</p>
    </header>
    <div class="study-cards">${islands.map(i => `<a class="study-card" style="--c:${i.color}" href="#estudio-${i.id}">
      <span class="tag">${i.code}</span><h2>${i.name}</h2><p>${i.what}</p>
      <small>${studyGuides[i.id].edition}</small><strong>Estudiar guía →</strong>
    </a>`).join('')}</div>
    <p class="study-source">Consulta la publicación oficial en <a href="https://www.iso.org/standards.html" target="_blank" rel="noopener noreferrer">el catálogo de ISO</a>.</p>
  </section>`;
}

function viewStudyGuide(i) {
  const guide = studyGuides[i.id];
  if (!guide) return viewStudyIndex();
  const sections = guide.topics
    ? guide.topics.map((topic, k) => `<article class="study-chapter">
        <span class="study-chapter-number">${k + 1}</span>
        <div><h2>${topic.title}</h2><p>${topic.summary}</p>
          <p class="study-question"><strong>Pregunta para repasar:</strong> ${topic.question}</p></div>
      </article>`).join('')
    : studyGuideChapters.map(chapter => `<article class="study-chapter">
        <span class="study-chapter-number">${chapter.number}</span>
        <div><h2>${chapter.title}</h2><p class="study-chapter-summary">${chapter.summary}</p>
          <p class="study-application"><strong>En ${i.code}:</strong> ${guide.focus[chapter.number]}</p>
          <p class="study-question"><strong>Pregunta para repasar:</strong> ${chapter.question}</p></div>
      </article>`).join('');
  app.innerHTML = `<section class="study-guide" style="--c:${i.color}">
    <div class="study-guide-nav"><a class="back" href="#estudio">← Todas las guías</a><a class="back" href="#isla-${i.id}">Volver a ${i.name} →</a></div>
    <header class="study-guide-header"><span class="tag">${i.code}</span><span class="study-edition">${guide.edition}</span>
      <h1>${i.name}</h1><p>${guide.intro}</p></header>
    <section class="study-highlights" aria-label="Conceptos importantes">
      <h2>Qué conviene recordar</h2><ul>${guide.keyIdeas.map(idea => `<li>${idea}</li>`).join('')}</ul>
    </section>
    <aside class="study-example"><h2>Ejemplo para aterrizarlo</h2><p>${guide.example}</p>
      <small>Es una situación ilustrativa; analiza cada caso según su contexto y evidencia.</small>
    </aside>
    <section class="study-chapters" aria-labelledby="study-chapters-title">
      <h2 id="study-chapters-title">${guide.topics ? 'Temas de estudio' : 'Recorrido por los capítulos 4–10'}</h2>
      ${sections}
    </section>
    <aside class="study-practice"><h2>Llévalo a la práctica</h2><p>${guide.practice}</p>
      <div class="study-level-links">${i.levels.map((level, k) => `<a class="lvbtn" href="#nivel-${i.id}-${k}">
        <span class="n">${k + 1}</span><span><b>${level.title}</b><small>${typeName[level.type]}</small></span><span aria-hidden="true">→</span>
      </a>`).join('')}</div>
    </aside>
    <p class="study-disclaimer">Resumen educativo redactado en palabras propias; no reproduce el texto de la norma. Para aplicar o auditar requisitos, consulta la edición oficial y las fuentes pertinentes. <a href="https://www.iso.org/standards.html" target="_blank" rel="noopener noreferrer">Catálogo de ISO</a>.</p>
  </section>`;
}

/* ---------- Nivel ---------- */
const mentorSvg = `<svg class="ines" viewBox="0 0 72 90" width="72" height="90" aria-hidden="true">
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
  if (!S.started || typeof S.started !== 'object') S.started = {};
  S.started[levelKey(i, k)] = Date.now();
  S.currentIsland = i.id;
  save();
  app.innerHTML = `<section class="lvl" style="--c:${i.color}">
    <aside class="brief">
      <a class="back" href="#isla-${i.id}" style="color:var(--soft)">← ${i.code} · nivel ${k + 1} de ${i.levels.length}</a>
      <h2>${L.title}</h2>
      <div class="mentor">${mentorSvg}<div class="say" id="say"></div></div>
      <p class="goal">${L.goal}</p>
      <p class="meta" id="errs" ${L.type === 'fishbone' ? 'hidden' : ''}>Errores: 0</p>
      <div class="actions" id="acts"></div>
    </aside>
    <div class="board" id="board"></div>
  </section>`;
  const board = document.getElementById('board');
  const acts = document.getElementById('acts');
  // La mentora salta cuando aciertas y niega con la cabeza cuando fallas.
  const say = (h, mood) => {
    const s = document.getElementById('say'); s.innerHTML = h; s.className = 'say ' + (mood || '');
    anim(s, 'popin');
    if (mood) anim(app.querySelector('.ines'), mood === 'ok' ? 'jump' : 'nope');
  };
  const miss = () => { g.errors++; document.getElementById('errs').textContent = 'Errores: ' + g.errors; };
  const win = () => {
    const st = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
    const id = levelKey(i, k);
    S.done[id] = Math.max(S.done[id] || 0, st); save(); score();
    const next = k + 1 < i.levels.length;
    const cols = ['#ff6b4a', '#ffd84a', '#7b5cff', '#2e9e5b', '#2f7de1'];
    modal.innerHTML = `<div class="confetti" aria-hidden="true">${Array.from({ length: 48 }, (_, n) =>
      `<i style="left:${Math.random() * 100}%;animation-delay:${(Math.random() * .8).toFixed(2)}s;background:${cols[n % 5]};--r:${(Math.random() * 720 - 360) | 0}deg"></i>`).join('')}</div>
      <div class="win" role="dialog" aria-modal="true" aria-labelledby="wint">
      <h2 id="wint">¡Nivel superado!</h2><div class="big" aria-label="${st} de 3 estrellas">${[0, 1, 2].map(n =>
        `<span class="${n < st ? 'on' : ''}" style="animation-delay:${.35 + n * .35}s">${n < st ? '★' : '☆'}</span>`).join('')}</div>
      <p class="meta">${L.type === 'fishbone' ? 'Diagrama revisado con la rúbrica de práctica.' : g.errors === 0 ? 'Sin errores. Auditoría impecable.' : `Terminaste con ${g.errors} error${g.errors > 1 ? 'es' : ''}.`}</p>
      <div class="take"><h3>Lo que te llevas</h3><p style="margin:0">${L.lesson}</p></div>
      <div class="actions"><button class="btn ghost" id="mRetry">Repetir</button>
      <button class="btn" id="mNext">${next ? 'Siguiente nivel' : 'Volver al mapa'}</button></div></div>`;
    modal.hidden = false;
    sfx('win');
    for (let n = 0; n < st; n++) setTimeout(() => sfx('star', 1 + n * .15), 350 + n * 350 + 150);
    document.getElementById('mNext').focus();
    document.getElementById('mRetry').onclick = () => { modal.hidden = true; viewLevel(i, k); };
    document.getElementById('mNext').onclick = () => { modal.hidden = true; location.hash = next ? `nivel-${i.id}-${k + 1}` : 'mapa'; };
  };
  say(L.brief);
  ({ sort: playSort, order: playOrder, audit: playAudit, fishbone: playFishbone })[L.type](L, {
    board, acts, say, miss, win, key: levelKey(i, k), restart: () => viewLevel(i, k)
  });
}

/* ---------- Efectos: sonido, partículas, movimiento ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)');
let ac = null;
function playIslandSound(id) {
  if (S.mute) return;
  const tunes = {
    base: { notes: [392, 523, 392], wave: 'sine' },
    '9001': { notes: [523, 659, 784], wave: 'triangle' },
    '27001': { notes: [196, 392, 294], wave: 'sine' },
    '14001': { notes: [392, 494, 392], wave: 'triangle' },
    '45001': { notes: [294, 294, 440], wave: 'square' },
    '19011': { notes: [587, 440, 659], wave: 'sine' },
    '22301': { notes: [330, 523, 392], wave: 'triangle' },
    '42001': { notes: [440, 660, 554], wave: 'sine' },
    '50001': { notes: [262, 392, 523], wave: 'triangle' },
    '37001': { notes: [392, 349, 523], wave: 'sine' },
    tools: { notes: [523, 392, 784], wave: 'square' },
    lab: { notes: [523, 659, 587], wave: 'triangle' }
  };
  const tune = tunes[id];
  if (!tune) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    let t = ac.currentTime;
    for (const f of tune.notes) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = tune.wave;
      o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(.055, t + .015);
      g.gain.exponentialRampToValueAtTime(.0001, t + .14);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + .16);
      t += .12;
    }
  } catch (e) {}
}
// Sonidos sintetizados (sin archivos). p = multiplicador de tono.
function sfx(kind, p = 1) {
  if (S.mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const seq = {
      pick: [[520, .05]], drop: [[392, .06], [784, .09]], tick: [[660, .07]],
      good: [[660, .08], [990, .14]], bad: [[180, .2, 'sawtooth']],
      win: [[523, .1], [659, .1], [784, .1], [1047, .3]], star: [[880, .12], [1320, .16]]
    }[kind];
    let t = ac.currentTime;
    for (const [f, d, w] of seq) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = w || 'triangle'; o.frequency.value = f * p;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(w ? .06 : .16, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02);
      t += d * .8;
    }
  } catch (e) {}
}
// Chispas que salen del centro de un elemento.
function burst(el, color, n = 12) {
  if (still.matches || !el) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let k = 0; k < n; k++) {
    const d = document.createElement('i');
    d.className = 'spark'; d.style.background = color; d.style.left = x + 'px'; d.style.top = y + 'px';
    document.body.appendChild(d);
    const a = Math.PI * 2 * k / n + Math.random() * .5, v = 40 + Math.random() * 50;
    d.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * v}px),calc(-50% + ${Math.sin(a) * v}px)) scale(0)`, opacity: 0 }],
      { duration: 550 + Math.random() * 200, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => d.remove();
  }
}
// Texto flotante (+1, ¡Bien!, etc.)
function floatText(el, txt, color) {
  if (!el) return;
  const r = el.getBoundingClientRect(), d = document.createElement('b');
  d.className = 'floaty'; d.textContent = txt; d.style.color = color;
  d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + 'px';
  document.body.appendChild(d);
  d.animate([{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-26px) scale(1.15)', opacity: 1, offset: .3 },
    { transform: 'translate(-50%,-60px) scale(1)', opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => d.remove();
}
const anim = (el, name) => { if (!el || still.matches) return; el.classList.remove(name); void el.offsetWidth; el.classList.add(name); };
// FLIP: redibuja y hace que cada tarjeta viaje desde donde estaba hasta su nuevo lugar.
function flip(root, fn, from = {}) {
  const before = {};
  root.querySelectorAll('.card[data-i]').forEach(c => before[c.dataset.i] = c.getBoundingClientRect());
  Object.assign(before, from);
  fn();
  if (still.matches) return;
  root.querySelectorAll('.card[data-i]').forEach(c => {
    const a = before[c.dataset.i]; if (!a) return;
    const b = c.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) + Math.abs(dy) < 2) return;
    const big = c.dataset.i in from;
    c.animate([{ transform: `translate(${dx}px,${dy}px) ${big ? 'rotate(4deg) scale(1.05)' : ''}` }, { transform: 'none' }],
      { duration: big ? 380 : 450, easing: 'cubic-bezier(.2,.9,.3,1.25)' });
  });
}
// Revela resultados uno por uno con tono ascendente.
function reveal(root, els, isGood, done) {
  root.style.pointerEvents = 'none';
  let k = 0;
  els.forEach((el, n) => setTimeout(() => {
    const ok = isGood(el);
    el.classList.add(ok ? 'good' : 'bad'); anim(el, ok ? 'hop' : 'wobble');
    if (ok) { sfx('tick', 1 + k++ * .07); burst(el, 'var(--ok)', 6); } else sfx('bad');
  }, n * 120));
  setTimeout(() => { root.style.pointerEvents = ''; done(); }, els.length * 120 + 350);
}

/* ---------- Arrastrar tarjetas (ratón y táctil) ---------- */
// Una tarjeta se arrastra si el puntero se mueve más de 6 px; si no, cuenta como toque (seleccionar).
let drag = null, eatClick = false;
function dragify(root, onDrop) {
  root.addEventListener('pointerdown', e => {
    const c = e.target.closest('.card');
    if (!c || e.button > 0) return;
    drag = { c, i: +c.dataset.i, x: e.clientX, y: e.clientY, lx: e.clientX, rot: 0, ghost: null, over: null, onDrop };
  });
  root.addEventListener('click', e => { if (eatClick) { e.stopPropagation(); eatClick = false; } }, true);
}
const targetAt = (x, y) => document.elementFromPoint(x, y)?.closest('[data-drop]') || null;
window.addEventListener('pointermove', e => {
  if (!drag) return;
  // Si el botón ya no está pulsado, el "soltar" se perdió (p. ej. fuera de la ventana): cancelar.
  if (e.buttons === 0) return endDrag({ type: 'cancel' });
  drag.t = performance.now();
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
    sfx('pick');
  }
  e.preventDefault();
  // La tarjeta se inclina según la velocidad horizontal, como si colgara del dedo.
  const tilt = Math.max(-18, Math.min(18, (e.clientX - drag.lx) * 1.4));
  drag.rot = drag.rot * .75 + tilt * .25; drag.lx = e.clientX;
  drag.ghost.style.transform = `translate(${e.clientX - drag.ox}px,${e.clientY - drag.oy}px) rotate(${drag.rot.toFixed(1)}deg) scale(1.08)`;
  const t = targetAt(e.clientX, e.clientY);
  if (t !== drag.over) { drag.over?.classList.remove('over'); t?.classList.add('over'); drag.over = t; }
}, { passive: false });
// Si arrastras cerca del borde superior o inferior, la página se desplaza sola.
let lastPt = null;
window.addEventListener('pointermove', e => { lastPt = { x: e.clientX, y: e.clientY }; });
(function autoScroll() {
  // Solo con el puntero dentro de la ventana y moviéndose hace poco; así nunca deja la página clavada.
  const live = drag?.ghost && lastPt && performance.now() - drag.t < 1200 &&
    lastPt.y >= 0 && lastPt.y <= innerHeight && lastPt.x >= 0 && lastPt.x <= innerWidth;
  if (live) {
    const m = 90, h = innerHeight, y = lastPt.y;
    const v = y < m + 60 ? -(m + 60 - y) / 5 : y > h - m ? (y - (h - m)) / 5 : 0;
    if (v) {
      scrollBy(0, v);
      const t = targetAt(lastPt.x, lastPt.y);
      if (t !== drag.over) { drag.over?.classList.remove('over'); t?.classList.add('over'); drag.over = t; }
    }
  }
  requestAnimationFrame(autoScroll);
})();
const endDrag = e => {
  if (!drag) return;
  const d = drag; drag = null;
  if (!d.ghost) return;
  const t = e.type === 'pointerup' ? targetAt(e.clientX, e.clientY) : null;
  const rect = d.ghost.getBoundingClientRect();
  d.over?.classList.remove('over');
  d.ghost.remove(); d.c.classList.remove('lift');
  document.body.classList.remove('dragging');
  eatClick = true; setTimeout(() => eatClick = false, 0);
  d.onDrop(d.i, t, rect);
};
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
const cancelDrag = () => endDrag({ type: 'cancel' });
window.addEventListener('blur', cancelDrag);
document.addEventListener('visibilitychange', cancelDrag);
document.documentElement.addEventListener('mouseleave', cancelDrag);
window.addEventListener('keydown', e => { if (e.key === 'Escape') cancelDrag(); });

// Efecto al aterrizar una tarjeta en su caja o hueco.
function land(root, i, sel) {
  const c = root.querySelector(`.card[data-i="${i}"]`), box = c?.closest(sel);
  if (!c || !box) return;
  setTimeout(() => { anim(box, 'gulp'); burst(c, 'var(--accent)', 8); }, still.matches ? 0 : 300);
}

let chapterTip = null;
function showChapterTip(el) {
  if (!el?.dataset.tip) return;
  if (!chapterTip) {
    chapterTip = document.createElement('div');
    chapterTip.className = 'chapter-tip';
    chapterTip.setAttribute('role', 'tooltip');
    document.body.appendChild(chapterTip);
  }
  chapterTip.textContent = el.dataset.tip;
  chapterTip.hidden = false;
  const r = el.getBoundingClientRect();
  const tipRect = chapterTip.getBoundingClientRect();
  let left = r.left + r.width / 2 - tipRect.width / 2;
  left = Math.max(12, Math.min(left, innerWidth - tipRect.width - 12));
  let top = r.bottom + 8;
  if (top + tipRect.height > innerHeight - 12) top = r.top - tipRect.height - 8;
  top = Math.max(12, top);
  chapterTip.style.left = `${left}px`;
  chapterTip.style.top = `${top}px`;
}
function hideChapterTip() {
  if (chapterTip) chapterTip.hidden = true;
}
function bindChapterTips(root) {
  root.querySelectorAll('[data-tip]').forEach(el => {
    el.addEventListener('pointerenter', () => showChapterTip(el));
    el.addEventListener('pointerleave', hideChapterTip);
    el.addEventListener('focus', () => showChapterTip(el));
    el.addEventListener('blur', hideChapterTip);
    el.addEventListener('click', e => {
      e.stopPropagation();
      showChapterTip(el);
    });
  });
}
window.addEventListener('resize', hideChapterTip);
window.addEventListener('scroll', hideChapterTip, { passive: true });
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('[data-tip]')) hideChapterTip();
});

function playSort(L, u) {
  const cards = shuffle(L.cards.map((c, i) => ({ ...c, i })));
  const place = {}, mark = {};
  let sel = null, first = true;
  const cycle = L.layout === 'cycle';
  const turtle = L.layout === 'turtle';
  const fishbone = L.layout === 'fishbone';
  const layout = cycle ? ' cycle' : turtle ? ' turtle' : fishbone ? ' fishbone' : '';
  const card = (c, n) => {
    const meter = L.layout === 'pareto' ? `<span class="pareto-meter" aria-hidden="true"><i style="width:${c.value / L.total * 100}%"></i></span>` : '';
    return `<button class="card ${sel === c.i ? 'sel' : ''} ${mark[c.i] || ''} ${first ? 'deal' : ''}" style="--d:${n * 45}ms" data-i="${c.i}">${c.t}${meter}</button>`;
  };
  const draw = () => {
    const left = cards.filter(c => place[c.i] == null);
    const focus = L.focus && !turtle && !fishbone ? `<div class="tool-focus"><strong>${L.focusTitle || 'Escenario'}</strong><span>${L.focus}</span></div>` : '';
    u.board.innerHTML = `${focus}<div class="pool" data-drop data-bin="">${left.map(card).join('') || '<p class="empty">Todo colocado. Pulsa Comprobar.</p>'}</div>
      <div class="bins${layout}">${L.bins.map(b => `<div class="bin ${sel != null ? 'hot' : ''}" data-drop data-bin="${b.id}"${cycle || turtle ? ` style="grid-area:${b.id}"` : ''}><h3${b.tooltip ? ` data-tip="${escapeTip(b.tooltip)}" tabindex="0"` : ''}>${b.label}</h3><small>${b.hint || ''}</small>
      <div class="drop">${cards.filter(c => place[c.i] === b.id).map(card).join('')}</div></div>`).join('')}
      ${fishbone ? `<svg class="fishbone-flow" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <path class="fish-tail" d="M75 250 28 208l13 42-13 42Z"/>
        <path class="fish-spine" d="M62 250H790"/>
        <path class="fish-rib" d="M190 250 125 155M405 250 375 155M620 250 625 155"/>
        <path class="fish-rib" d="M190 250 125 345M405 250 375 345M620 250 625 345"/>
      </svg>
      ${L.focus ? `<div class="tool-focus fishbone-effect"><svg class="fish-mascot" viewBox="0 0 180 120" aria-hidden="true">
        <path d="M30 60 6 36l8 24-8 24Z" fill="#ffb15e" stroke="#a94e31" stroke-width="4" stroke-linejoin="round"/>
        <path d="M25 60c16-28 53-39 91-25 16 6 27 16 37 25-10 9-21 19-37 25-38 14-75 3-91-25Z" fill="#ffcc68" stroke="#a94e31" stroke-width="4"/>
        <path d="M75 38 88 20l15 19M75 82l13 18 15-19" fill="#ff9b50" stroke="#a94e31" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="132" cy="50" r="4" fill="#49345f"/><path d="M138 70q7 4 12 0M51 47q-7 13 0 26" fill="none" stroke="#a94e31" stroke-width="3" stroke-linecap="round"/>
      </svg><strong>${L.focusTitle || 'Efecto que analizamos'}</strong><span>${L.focus}</span></div>` : ''}` : ''}
      ${turtle ? `<svg class="turtle-flow" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
        <defs><marker id="turtle-arrow" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" refX="12" refY="7" orient="auto"><path d="M0 0 14 7 0 14Z" fill="#fff"/></marker></defs>
        <path class="flow-arrow" d="M260 275 C330 260 360 270 400 285"/>
        <path class="flow-arrow" d="M600 285 C640 270 670 260 740 275"/>
        <path class="flow-arrow" d="M500 145 C500 165 500 180 500 198"/>
        <path d="M260 445 C335 400 380 370 425 340"/>
        <path d="M740 445 C665 400 620 370 575 340"/>
        <path d="M500 350 C500 390 500 415 500 445"/>
      </svg>` : ''}
      ${cycle ? `<div class="hub" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40"/><path d="M50 10 l8 -6 M50 10 l8 6 M90 50 l6 8 M90 50 l-6 8 M50 90 l-8 6 M50 90 l-8 -6 M10 50 l-6 -8 M10 50 l6 -8"/></svg><span>Mejora<br>continua</span></div>` : turtle ? `<div class="hub turtle-hub" style="grid-area:process"><span>
        <svg class="turtle-art" viewBox="0 0 160 110" aria-hidden="true">
          <g class="turtle-body">
            <path d="M34 59 20 68l17 5M48 76l-7 17 20-9m35-8 9 17 12-18m-6-25 16 11-19 4" fill="#80d68b" stroke="#286b52" stroke-width="4" stroke-linejoin="round"/>
            <ellipse cx="76" cy="59" rx="43" ry="30" fill="#397fdb" stroke="#2054a3" stroke-width="5"/>
            <path d="M76 30v58M34 59h84M48 39l28 20 28-20M48 79l28-20 28 20" fill="none" stroke="#b8d7ff" stroke-width="3" opacity=".9"/>
            <g class="turtle-head"><path d="M113 52c10-9 22-10 30-3 8 7 6 18-3 22-8 4-17 1-24-4" fill="#80d68b" stroke="#286b52" stroke-width="4"/><circle cx="135" cy="54" r="2.5" fill="#173e39"/><path d="M132 64q6 4 11 0" fill="none" stroke="#286b52" stroke-width="2" stroke-linecap="round"/></g>
            <path d="M24 64 14 60l4 10" fill="#80d68b" stroke="#286b52" stroke-width="4" stroke-linejoin="round"/>
          </g>
        </svg>
        <strong>Proceso</strong><small>${L.focus}</small></span></div>` : ''}</div>`;
    first = false;
    bindChapterTips(u.board);
  };
  const put = (i, bin, from) => {
    if (bin) place[i] = bin; else delete place[i];
    delete mark[i]; sel = null;
    flip(u.board, draw, from ? { [i]: from } : {});
    sfx('drop', bin ? 1 : .8);
    if (bin) land(u.board, i, '.bin');
  };
  u.board.onclick = e => {
    const c = e.target.closest('.card'), b = e.target.closest('[data-bin]');
    if (c) { const i = +c.dataset.i; if (place[i] != null) put(i, null); else { sel = sel === i ? null : i; sfx('pick'); draw(); } return; }
    if (b && sel != null) put(sel, b.dataset.bin || null);
  };
  dragify(u.board, (i, t, r) => { if (t) put(i, t.dataset.bin || null, r); else { sel = null; flip(u.board, draw, { [i]: r }); } });
  u.acts.innerHTML = `<button class="btn" id="chk">Comprobar</button>`;
  document.getElementById('chk').onclick = () => {
    const left = cards.filter(c => place[c.i] == null).length;
    if (left) { u.say(`Aún te quedan <b>${left}</b> tarjeta${left > 1 ? 's' : ''} por colocar.`); anim(u.board.querySelector('.pool'), 'nudge'); return; }
    const wrong = cards.filter(c => place[c.i] !== c.bin);
    cards.forEach(c => mark[c.i] = place[c.i] === c.bin ? 'good' : 'bad');
    const byI = Object.fromEntries(cards.map(c => [c.i, c]));
    reveal(u.board, [...u.board.querySelectorAll('.bin .card')], el => mark[el.dataset.i] === 'good', () => {
      if (!wrong.length) return u.win();
      u.miss();
      const fb = u.board.querySelector('.card.bad');
      fb?.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' });
      u.say(`<b>${cards.length - wrong.length} bien, ${wrong.length} por corregir.</b> ${wrong.length === 1 ? 'La tarjeta roja va' : 'Las tarjetas rojas van'} en otra fase: tócalas para devolverlas o arrástralas. Pista: ${byI[wrong[0].i].why}`, 'bad');
    });
  };
  draw();
}

function playOrder(L, u) {
  const items = L.items.map((t, i) => ({ ...t, i }));
  const pool = shuffle(items);
  const slots = items.map(() => null), mark = {};
  let first = true;
  const card = (it, n) => `<button class="card ${mark[it.i] || ''} ${first ? 'deal' : ''}" style="--d:${(n || 0) * 45}ms" data-i="${it.i}">${it.t}</button>`;
  const draw = () => {
    const used = new Set(slots.filter(s => s != null));
    u.board.innerHTML = `<div class="pool" data-drop data-slot="">${pool.filter(it => !used.has(it.i)).map(card).join('') || '<p class="empty">Secuencia completa. Pulsa Comprobar.</p>'}</div>
      <div class="slots">${slots.map((s, p) => `<div class="slot"><div class="hole" data-drop data-slot="${p}">${s != null ? card(items[s]) : ''}</div></div>`).join('')}</div>`;
    first = false;
  };
  const after = (i, from) => {
    flip(u.board, draw, from ? { [i]: from } : {});
    sfx('drop', slots.includes(i) ? 1 : .8);
    if (slots.includes(i)) land(u.board, i, '.hole');
  };
  u.board.onclick = e => {
    const c = e.target.closest('.card'); if (!c) return;
    const i = +c.dataset.i, at = slots.indexOf(i);
    if (at >= 0) slots[at] = null; else { const f = slots.indexOf(null); if (f >= 0) slots[f] = i; }
    delete mark[i]; after(i);
  };
  // Arrastrar a un hueco: si está ocupado, las tarjetas se intercambian.
  dragify(u.board, (i, t, r) => {
    if (!t) return flip(u.board, draw, { [i]: r });
    const from = slots.indexOf(i);
    if (t.dataset.slot === '') { if (from >= 0) slots[from] = null; }
    else {
      const to = +t.dataset.slot, prev = slots[to];
      if (from >= 0) slots[from] = prev;
      slots[to] = i;
      if (prev != null) delete mark[prev];
    }
    delete mark[i]; after(i, r);
  });
  u.acts.innerHTML = `<button class="btn" id="chk">Comprobar</button><button class="btn ghost" id="clr">Vaciar</button>`;
  document.getElementById('clr').onclick = () => { slots.fill(null); for (const k in mark) delete mark[k]; flip(u.board, draw); sfx('drop', .7); };
  document.getElementById('chk').onclick = () => {
    if (slots.includes(null)) { u.say('Completa todos los pasos antes de comprobar.'); anim(u.board.querySelector('.slots'), 'nudge'); return; }
    const bad = slots.map((s, p) => s !== p ? p : -1).filter(p => p >= 0);
    slots.forEach((s, p) => mark[s] = s === p ? 'good' : 'bad');
    reveal(u.board, [...u.board.querySelectorAll('.hole .card')], el => mark[el.dataset.i] === 'good', () => {
      if (!bad.length) return u.win();
      u.miss();
      const fb = u.board.querySelector('.card.bad');
      fb?.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' });
      const f = items[slots[bad[0]]];
      u.say(`${bad.length} paso${bad.length > 1 ? 's están' : ' está'} fuera de lugar. Arrastra los rojos para corregirlos. Pista sobre “${f.t}”: ${f.why}`, 'bad');
    });
  };
  draw();
}

function playAudit(L, u) {
  const cases = shuffle(L.cases);
  let n = 0;
  const maxLives = L.lives || 0;
  let lives = maxLives, gameOver = false;
  const fail = () => {
    gameOver = true;
    u.board.innerHTML = `<div class="case audit-over"><h3>Se agotaron las vidas</h3>
      <p>La auditoría vuelve al inicio. Repasa los hallazgos y prueba otra vez desde el primer caso.</p></div>`;
    u.acts.innerHTML = '<button class="btn" id="restartAudit">Reiniciar auditoría</button>';
    document.getElementById('restartAudit').onclick = u.restart;
  };
  const loseLife = () => {
    u.miss();
    if (!maxLives) return false;
    lives--;
    if (lives <= 0) { fail(); return true; }
    return false;
  };
  const run = () => {
    const C = cases[n];
    const shuffleAway = (items, goodIndex) => {
      if (goodIndex < 0) return shuffle(items);
      const shuffled = shuffle(items);
      const good = items[goodIndex];
      const shuffledGood = shuffled.indexOf(good);
      if (shuffledGood === goodIndex) {
        const other = (goodIndex + 1) % shuffled.length;
        [shuffled[shuffledGood], shuffled[other]] = [shuffled[other], shuffled[shuffledGood]];
      }
      return shuffled;
    };
    const ev = shuffleAway(C.evidence, C.evidence.findIndex(e => e.nc));
    const options = shuffleAway(C.options, C.options.findIndex(o => o.ok));
    const state = {}; let phase = 'find', dealE = true, dealO = true;
    const draw = () => {
      u.board.innerHTML = `${maxLives ? `<div class="audit-hud" role="status" aria-live="polite">
        <div class="audit-hud-line"><strong>Caso ${n + 1} de ${cases.length}</strong><span class="audit-hearts" role="img" aria-label="${lives} vidas restantes de ${maxLives}">${'♥'.repeat(lives)}<span class="lost">${'♡'.repeat(maxLives - lives)}</span></span></div>
        <progress max="${cases.length}" value="${n + 1}" aria-label="Progreso de la auditoría"></progress></div>` : ''}
        <div class="case ${dealE ? 'deal' : ''}"><h3>Caso ${n + 1} de ${cases.length}: ${C.place}</h3>
        <p class="meta">${phase === 'find' ? (L.findPrompt || 'Toca la evidencia que muestra un incumplimiento.') : (L.choicePrompt || 'Bien visto. Ahora elige el requisito incumplido.')}</p></div>
        <div class="evs">${ev.map((e, i) => `<button class="ev ${state['e' + i] || ''} ${dealE ? 'deal' : ''}" style="--d:${120 + i * 110}ms" data-e="${i}" ${phase !== 'find' || (maxLives && state['e' + i] === 'bad') ? 'disabled' : ''}><b>Evidencia ${'ABCD'[i]}</b>${e.t}</button>`).join('')}</div>
        ${phase !== 'find' ? `<p class="q">${L.auditQuestion || '¿Qué requisito se incumple?'}</p><div class="opts">${options.map((o, j) => `<button class="opt ${state['o' + j] || ''} ${dealO ? 'deal' : ''}" style="--d:${j * 90}ms" data-o="${j}" ${state['o' + j] || phase === 'done' ? 'disabled' : ''}><code>${o.c}</code><span>${o.t}</span></button>`).join('')}</div>` : ''}`;
      dealE = false;
      if (phase !== 'find') dealO = false;
    };
    const fx = (sel, cls, ok) => {
      const el = u.board.querySelector(sel);
      anim(el, cls);
      if (ok) { burst(el, 'var(--accent)', 16); floatText(el, ok, 'var(--ok)'); }
    };
    u.board.onclick = e => {
      if (gameOver) return;
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.e != null) {
        const i = +b.dataset.e;
        const x = ev[i];
        if (x.nc) { state['e' + i] = 'hit'; phase = 'clause'; sfx('good'); u.say(L.hitMessage || '¡Ahí está! Un hallazgo siempre debe apoyarse en un requisito concreto: ¿cuál?', 'ok'); }
        else {
          state['e' + i] = maxLives ? 'bad' : 'good';
          const ended = loseLife();
          sfx('bad'); u.say(`No es un hallazgo. ${x.why}`, 'bad');
          if (ended) return;
        }
        draw();
        fx(`[data-e="${i}"]`, x.nc ? 'stamp' : 'wobble', x.nc ? (L.hitLabel || '¡Hallazgo!') : '');
      } else if (b.dataset.o != null) {
        const j = +b.dataset.o, o = options[j];
        if (o.ok) {
          state['o' + j] = 'good'; phase = 'done'; sfx('good', 1.2);
          const last = n + 1 >= cases.length;
          u.say(`<b>${o.c} ${o.t}.</b> ${o.why}`, 'ok');
          u.acts.innerHTML = `<button class="btn" id="nx">${last ? 'Terminar auditoría' : 'Siguiente caso'}</button>`;
          document.getElementById('nx').onclick = () => { if (last) u.win(); else { n++; run(); } };
        } else {
          state['o' + j] = 'bad';
          const ended = loseLife();
          sfx('bad'); u.say(`<b>${o.c}</b> no encaja. ${o.why}`, 'bad');
          if (ended) return;
        }
        draw();
        fx(`[data-o="${j}"]`, o.ok ? 'hop' : 'wobble', o.ok ? '¡Correcto!' : '');
      }
    };
    u.acts.innerHTML = '';
    if (n > 0) u.say('Siguiente área. Busca el incumplimiento.');
    draw();
  };
  run();
}

function playFishbone(L, u) {
  if (!S.drafts || typeof S.drafts !== 'object') S.drafts = {};
  u.board.innerHTML = `<section class="fishbone-workspace" aria-labelledby="fishbone-title">
    <div class="fishbone-effect-field">
      <label for="fishbone-effect"><strong id="fishbone-title">Problema o efecto que quieres investigar</strong>
        <small>Descríbelo de forma concreta, sin adelantar una causa ni una solución.</small>
      </label>
      <textarea id="fishbone-effect" maxlength="180" rows="2" placeholder="Ej.: Los pedidos de la planta norte llegan tarde al cliente"></textarea>
    </div>
    <div class="fishbone-branches" role="group" aria-label="Ramas para proponer causas">
      ${L.branches.map(b => `<label class="fishbone-branch" for="cause-${b.id}">
        <strong>${b.label}</strong><small>${b.hint}</small>
        <textarea id="cause-${b.id}" class="fishbone-causes" maxlength="800" rows="3" placeholder="Una causa posible por línea"></textarea>
      </label>`).join('')}
    </div>
    <p class="fishbone-note">Las 6M son una guía: no todas las ramas tienen que aplicar. La puntuación revisa la estructura del borrador; no confirma causas ni certifica cumplimiento ISO. Contrasta las hipótesis con evidencia y con los requisitos aplicables. El borrador se guarda en este dispositivo.</p>
    <div class="fishbone-actions"><button class="btn" id="reviewFishbone">Revisar diagrama</button><button class="btn secondary-fishbone" id="clearFishbone">Limpiar</button></div>
    <section class="fishbone-review" id="fishbone-review" role="status" aria-live="polite" hidden></section>
  </section>`;
  u.acts.innerHTML = '';

  const saved = S.drafts[u.key];
  if (saved && typeof saved === 'object') {
    document.getElementById('fishbone-effect').value = typeof saved.effect === 'string' ? saved.effect : '';
    L.branches.forEach(branch => {
      const value = saved.branches?.[branch.id];
      document.getElementById(`cause-${branch.id}`).value = typeof value === 'string' ? value : '';
    });
  }
  const saveDraft = () => {
    const branches = {};
    L.branches.forEach(branch => { branches[branch.id] = document.getElementById(`cause-${branch.id}`).value; });
    S.drafts[u.key] = { effect: document.getElementById('fishbone-effect').value, branches };
    save();
  };
  u.board.addEventListener('input', saveDraft);

  const review = document.getElementById('fishbone-review');
  document.getElementById('reviewFishbone').onclick = () => {
    const effect = document.getElementById('fishbone-effect').value.trim();
    const effectWords = effect ? effect.split(/\s+/).length : 0;
    const branchCauses = L.branches.map(branch => ({
      branch,
      causes: document.getElementById(`cause-${branch.id}`).value.split(/\r?\n/).map(cause => cause.trim()).filter(Boolean)
    }));
    const causes = branchCauses.flatMap(branch => branch.causes);
    const filledBranches = branchCauses.filter(branch => branch.causes.length).length;
    const normalized = causes.map(cause => cause.toLocaleLowerCase().replace(/[.,;:!?¿¡]/g, '').replace(/\s+/g, ' ').trim());
    const duplicates = normalized.length - new Set(normalized).size;
    const clearEffect = effectWords >= 3 && effect.length >= 12;
    const enoughCauses = causes.length >= 4;
    const variedBranches = filledBranches >= 3;
    const noDuplicates = duplicates === 0;
    const score = Math.round(
      (clearEffect ? 25 : effect ? 10 : 0) +
      Math.min(causes.length / 4, 1) * 25 +
      Math.min(filledBranches / 3, 1) * 25 +
      (causes.length ? Math.max(0, 25 - duplicates * 10) : 0)
    );
    const checks = [
      [clearEffect, 'El efecto está descrito de forma concreta.'],
      [enoughCauses, 'Hay al menos cuatro causas posibles.'],
      [variedBranches, 'Las hipótesis están distribuidas en tres o más ramas.'],
      [noDuplicates, 'No hay causas repetidas.']
    ];
    const ready = checks.every(([ok]) => ok);
    const suggestions = checks.filter(([ok]) => !ok).map(([, text]) => text);
    review.hidden = false;
    review.innerHTML = `<div class="fishbone-review-heading"><strong>Revisión del borrador</strong><b>${score}/100</b></div>
      <progress max="100" value="${score}" aria-label="Puntuación de estructura"></progress>
      <ul>${checks.map(([ok, text]) => `<li class="${ok ? 'passed' : ''}">${ok ? '✓' : '○'} ${text}</li>`).join('')}</ul>
      <p>${ready ? 'La estructura está lista para seguir investigando. Ahora valida las causas con datos y evidencia.' : `Sugerencias para mejorar: ${suggestions.join(' ')}`}</p>`;
    u.say(ready
      ? '¡Buen borrador! La espina organiza las hipótesis; ahora contrástalas con evidencia.'
      : 'Este es un borrador, no una respuesta incorrecta. Usa la revisión para fortalecer el análisis.');
    if (ready) { sfx('good'); u.win(); }
  };
  document.getElementById('clearFishbone').onclick = () => {
    u.board.querySelectorAll('textarea').forEach(field => { field.value = ''; });
    saveDraft();
    review.hidden = true;
    review.innerHTML = '';
    u.say('Listo. Describe el efecto y agrega las causas posibles en las ramas que apliquen.');
  };
}

/* ---------- Rutas ---------- */
function route() {
  modal.hidden = true;
  const h = location.hash.slice(1);
  let m;
  if ((m = h.match(/^isla-(\w+)$/)) && isl(m[1]) && !isl(m[1]).soon) viewIsland(isl(m[1]));
  else if ((m = h.match(/^nivel-(\w+)-(\d+)$/)) && isl(m[1]) && isl(m[1]).levels && isl(m[1]).levels[+m[2]]) viewLevel(isl(m[1]), +m[2]);
  else if ((m = h.match(/^estudio(?:-(\w+))?$/))) {
    const i = m[1] && isl(m[1]);
    if (i && studyGuides[i.id]) viewStudyGuide(i);
    else viewStudyIndex();
  }
  else viewMap();
  window.scrollTo(0, 0);
}

function start(data) {
  load();
  if (data && data.done) S = data;
  window.claude?.hot?.snapshot?.(() => S);
  score();
  const snd = document.getElementById('snd');
  const paintSnd = () => { snd.textContent = 'Sonido: ' + (S.mute ? 'no' : 'sí'); snd.setAttribute('aria-pressed', String(!S.mute)); };
  snd.onclick = () => { S.mute = !S.mute; save(); paintSnd(); sfx('pick'); };
  paintSnd();
  window.addEventListener('hashchange', route);
  route();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
