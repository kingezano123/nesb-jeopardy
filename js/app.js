(() => {
  'use strict';

  const B = window.BOARDS;
  const VALUES = [100, 200, 300, 400, 500];
  const BOARD_KEYS = ['bc', 'an', 'st', 'mix'];
  const TAB_LABELS = { bc: 'AP Calc BC', an: 'Analysis 1B', st: 'Stats & Probability', mix: 'Mixed' };

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* ---------- math rendering ---------- */
  const KATEX_OPTS = {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false },
    ],
    throwOnError: false,
  };
  function typeset(el) {
    if (window.renderMathInElement) {
      try { window.renderMathInElement(el, KATEX_OPTS); } catch (e) { /* show raw text */ }
    }
  }

  /* ---------- storage (safe) ---------- */
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem('nesbj:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set(k, v) {
      try { localStorage.setItem('nesbj:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ }
    },
  };

  const S = {
    board: store.get('board', 'bc'),
    mode: store.get('mode', 'game'),
    teams: store.get('teams', null) || [{ name: 'Team 1', score: 0 }, { name: 'Team 2', score: 0 }],
    used: store.get('used', {}),
    dd: store.get('dd', {}),
    mix: store.get('mix', null),
    marks: store.get('marks', {}),
    timer: store.get('timer', 30),
    filter: 'all',
  };
  if (!BOARD_KEYS.includes(S.board)) S.board = 'bc';
  if (S.mode !== 'game' && S.mode !== 'study') S.mode = 'game';

  function save() {
    ['board', 'mode', 'teams', 'used', 'dd', 'mix', 'marks', 'timer'].forEach((k) => store.set(k, S[k]));
  }

  /* ---------- boards ---------- */
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function newMix() {
    const cats = [];
    ['bc', 'an', 'st'].forEach((k) => {
      shuffle([...B[k].categories.keys()]).slice(0, 2).forEach((i) => cats.push([k, i]));
    });
    S.mix = { cats: shuffle(cats), final: ['bc', 'an', 'st'][Math.floor(Math.random() * 3)] };
    S.used.mix = [];
    delete S.dd.mix;
    save();
  }
  function getBoard(key = S.board) {
    if (key === 'mix') {
      if (!S.mix || !Array.isArray(S.mix.cats) || S.mix.cats.length !== 6) newMix();
      return {
        name: 'Mixed Review',
        blurb: 'Two random categories from each subject, the way a real competition jumps between topics.',
        categories: S.mix.cats.map(([k, i]) => ({ ...B[k].categories[i], src: k, si: i, from: B[k].short })),
        final: { ...B[S.mix.final].final, src: S.mix.final },
      };
    }
    const b = B[key];
    return {
      ...b,
      categories: b.categories.map((c, i) => ({ ...c, src: key, si: i })),
      final: { ...b.final, src: key },
    };
  }
  const markId = (cat, ri) => `${cat.src}:${cat.si}:${ri}`;
  const finalMarkId = (fin) => `${fin.src}:final`;
  const usedList = () => (S.used[S.board] = S.used[S.board] || []);

  function ddFor(key) {
    if (!S.dd[key]) {
      S.dd[key] = `${Math.floor(Math.random() * 6)}-${1 + Math.floor(Math.random() * 4)}`;
      save();
    }
    return S.dd[key];
  }

  /* ---------- elements ---------- */
  const tabsEl = $('#tabs');
  const introEl = $('#intro');
  const teamsEl = $('#teams');
  const mainEl = $('#main');
  const modalEl = $('#modal');
  const bodyEl = $('#modalBody');

  /* ---------- render ---------- */
  function renderAll() {
    document.querySelectorAll('.mode button').forEach((b) => b.classList.toggle('on', b.dataset.mode === S.mode));
    renderTabs();
    renderIntro();
    renderTeams();
    if (S.mode === 'game') renderBoard(); else renderStudy();
  }

  function renderTabs() {
    tabsEl.innerHTML = BOARD_KEYS.map((k) =>
      `<button type="button" data-board="${k}" class="${k === S.board ? 'on' : ''}" aria-pressed="${k === S.board}">${esc(TAB_LABELS[k])}</button>`
    ).join('');
  }

  function studyCounts() {
    const b = getBoard();
    let total = 0, got = 0, review = 0;
    const tally = (id) => { total++; if (S.marks[id] === 'got') got++; else if (S.marks[id] === 'review') review++; };
    b.categories.forEach((c) => c.clues.forEach((_, ri) => tally(markId(c, ri))));
    tally(finalMarkId(b.final));
    return { total, got, review };
  }

  function renderIntro() {
    const b = getBoard();
    let actions = '';
    if (S.mode === 'game') {
      actions =
        (S.board === 'mix' ? '<button type="button" class="btn" data-act="newmix">New mix</button>' : '') +
        `<label class="timer-sel">Timer <select id="timerSel">${[0, 15, 30, 45, 60, 90, 120]
          .map((v) => `<option value="${v}" ${v === S.timer ? 'selected' : ''}>${v ? v + 's' : 'Off'}</option>`)
          .join('')}</select></label>` +
        '<button type="button" class="btn" data-act="reset">Reset board &amp; scores</button>';
    } else {
      const { total, got, review } = studyCounts();
      actions =
        `<span class="progress"><b>${got}</b>/${total} got it · <b>${review}</b> to review</span>` +
        `<div class="seg" role="group" aria-label="Filter">${[['all', 'All'], ['review', 'Needs review'], ['new', 'Not tried']]
          .map(([k, l]) => `<button type="button" data-filter="${k}" class="${S.filter === k ? 'on' : ''}">${l}</button>`)
          .join('')}</div>` +
        '<button type="button" class="btn small" data-act="clearmarks">Clear marks</button>';
    }
    introEl.innerHTML = `<div><h2>${esc(b.name)}</h2><p>${esc(b.blurb)}</p></div><div class="actions">${actions}</div>`;
  }

  function renderTeams() {
    if (S.mode !== 'game') { teamsEl.hidden = true; teamsEl.innerHTML = ''; return; }
    teamsEl.hidden = false;
    teamsEl.innerHTML =
      S.teams.map((t, i) => `
        <div class="team">
          <input type="text" data-team="${i}" value="${esc(t.name)}" maxlength="24" aria-label="Team ${i + 1} name">
          <div class="tscore ${t.score < 0 ? 'neg' : ''}">${t.score}</div>
          ${S.teams.length > 1 ? `<button type="button" class="tdel" data-del="${i}" aria-label="Remove ${esc(t.name)}">×</button>` : ''}
        </div>`).join('') +
      (S.teams.length < 6 ? '<button type="button" class="btn add-team" data-act="addteam">+ Team</button>' : '');
  }

  function refreshScores() {
    teamsEl.querySelectorAll('.team').forEach((el, i) => {
      const sc = el.querySelector('.tscore');
      if (sc && S.teams[i]) { sc.textContent = S.teams[i].score; sc.classList.toggle('neg', S.teams[i].score < 0); }
    });
  }

  function renderBoard() {
    const b = getBoard();
    const used = new Set(usedList());
    let html = '<div class="board" role="grid">';
    b.categories.forEach((c) => {
      html += `<div class="cat" role="columnheader" title="${esc(c.from ? c.from + ' · ' + c.name : c.name)}"><span>${esc(c.name)}</span></div>`;
    });
    for (let ri = 0; ri < 5; ri++) {
      b.categories.forEach((c, ci) => {
        const k = `${ci}-${ri}`;
        const u = used.has(k);
        html += `<button type="button" class="cell${u ? ' used' : ''}" data-ci="${ci}" data-ri="${ri}"
          aria-label="${esc(c.name)} for ${VALUES[ri]}${u ? ', already played' : ''}">${VALUES[ri]}</button>`;
      });
    }
    html += '</div>';
    const left = 30 - used.size;
    html += `<div class="board-foot"><span>${left} of 30 clues left${left === 0 ? ' — time for Final Jeopardy!' : ''} · Played clues can be reopened to review.</span>
      <button type="button" class="btn gold" data-act="final">Final Jeopardy →</button></div>`;
    mainEl.innerHTML = html;
  }

  function cardHTML(clue, id, label) {
    const m = S.marks[id] || '';
    return `<article class="card ${m}" data-id="${esc(id)}">
      <div class="card-top"><span class="pts">${esc(label)}</span>${m ? `<span class="badge ${m}">${m === 'got' ? 'Got it' : 'Review'}</span>` : ''}</div>
      <div class="clue-text">${clue.q}</div>
      <div class="m-actions">
        <button type="button" class="btn small" data-card="hint">Hint</button>
        <button type="button" class="btn small primary" data-card="sol">Show answer</button>
      </div>
      <div class="hint" hidden><b>Hint:</b> ${clue.hint}</div>
      <div class="answer" hidden>
        <div class="ans-label">Answer</div>
        <div class="ans">${clue.a}</div>
        <details class="sol" open><summary>Worked solution</summary><ol>${clue.sol.map((s) => `<li>${s}</li>`).join('')}</ol></details>
        <div class="self">How did it go?
          <button type="button" class="btn small ok ${m === 'got' ? 'on' : ''}" data-mark="got">✓ Got it</button>
          <button type="button" class="btn small no ${m === 'review' ? 'on' : ''}" data-mark="review">↻ Review again</button>
        </div>
      </div>
    </article>`;
  }

  function passes(id) {
    const m = S.marks[id];
    if (S.filter === 'review') return m === 'review';
    if (S.filter === 'new') return !m;
    return true;
  }

  function renderStudy() {
    const b = getBoard();
    let html = '<div class="study">';
    let shown = 0;
    b.categories.forEach((c) => {
      const cards = c.clues.map((cl, ri) => ({ cl, ri, id: markId(c, ri) })).filter((x) => passes(x.id));
      if (!cards.length) return;
      shown += cards.length;
      html += `<section class="s-cat"><h2>${esc(c.name)}${c.from ? `<small>${esc(c.from)}</small>` : ''}</h2><div class="cards">` +
        cards.map((x) => cardHTML(x.cl, x.id, VALUES[x.ri])).join('') + '</div></section>';
    });
    const fid = finalMarkId(b.final);
    if (passes(fid)) {
      shown++;
      html += `<section class="s-cat"><h2>Final Jeopardy<small>${esc(b.final.category)}</small></h2><div class="cards">${cardHTML(b.final, fid, 'FINAL')}</div></section>`;
    }
    if (!shown) {
      html += `<div class="empty">${S.filter === 'review' ? 'Nothing marked for review. Nice work!' : 'You have tried every card on this board.'}<br><br>
        <button type="button" class="btn" data-filter="all">Show all cards</button></div>`;
    }
    html += '</div>';
    mainEl.innerHTML = html;
    typeset(mainEl);
  }

  /* ---------- modal ---------- */
  let M = null;
  let tick = null;
  let lastFocus = null;

  function showModal() {
    lastFocus = document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => { const f = bodyEl.querySelector('[autofocus]') || $('#modalClose'); f && f.focus(); }, 0);
  }
  function closeModal() {
    stopTimer();
    if (M && M.type === 'clue' && !M.used && (M.revealed || Object.values(M.awarded).some((v) => v))) {
      if (!usedList().includes(M.key)) usedList().push(M.key);
      save();
    }
    M = null;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (S.mode === 'game') renderBoard();
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function openClue(ci, ri) {
    const b = getBoard();
    const cat = b.categories[ci];
    const key = `${ci}-${ri}`;
    const used = usedList().includes(key);
    M = {
      type: 'clue', ci, ri, key, cat, clue: cat.clues[ri], value: VALUES[ri], used,
      isDD: !used && ddFor(S.board) === key, ddReady: false, wagerTeam: 0, wager: 0,
      awarded: {}, revealed: used, hint: false,
      total: S.timer, left: S.timer, running: false,
    };
    if (M.isDD) drawDD(); else drawClue();
    showModal();
  }

  function drawDD() {
    const opts = S.teams.map((t, i) => `<option value="${i}">${esc(t.name)}</option>`).join('');
    bodyEl.innerHTML = `
      <div class="dd-splash">
        <div class="m-cat">${esc(M.cat.name)}</div>
        <div class="dd-title" id="m-title">Daily Double!</div>
        <p class="muted">One team answers alone and wagers up to their score (or up to 500 if they have less).</p>
        <div class="dd-form">
          <label>Team<select id="ddTeam" autofocus>${opts}</select></label>
          <label>Wager<input type="number" id="ddWager" min="0" step="50" value="${M.value}"></label>
          <button type="button" class="btn primary" data-m="ddgo">Show the clue</button>
        </div>
        <p class="muted" id="ddMax"></p>
      </div>`;
    const upd = () => {
      const t = S.teams[+$('#ddTeam').value];
      $('#ddMax').textContent = `Max wager for ${t.name}: ${Math.max(t.score, 500)}`;
    };
    $('#ddTeam').addEventListener('change', upd);
    upd();
  }

  function timerHTML() {
    if (!M.total) return '';
    const pct = (100 * M.left) / M.total;
    const cls = M.left === 0 ? 'out' : M.left <= 5 ? 'low' : '';
    const label = M.running ? 'Pause' : M.left === 0 ? 'Restart' : M.left === M.total ? 'Start timer' : 'Resume';
    return `<div class="timer ${cls}"><div class="bar"><span style="width:${pct}%"></span></div>
      <span class="tnum">${M.left === 0 ? "Time!" : M.left + 's'}</span>
      <button type="button" class="btn small" data-m="timer">${label}</button></div>`;
  }
  function updateTimer() {
    const el = bodyEl.querySelector('.timer');
    if (!el || !M) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = timerHTML();
    el.replaceWith(tmp.firstElementChild);
  }
  function stopTimer() { if (tick) { clearInterval(tick); tick = null; } if (M) M.running = false; }
  function toggleTimer() {
    if (M.running) { stopTimer(); updateTimer(); return; }
    if (M.left === 0) M.left = M.total;
    M.running = true;
    tick = setInterval(() => {
      if (!M) return stopTimer();
      M.left = Math.max(0, M.left - 1);
      if (M.left === 0) stopTimer();
      updateTimer();
    }, 1000);
    updateTimer();
  }

  function answerHTML(clue) {
    return `<div class="answer">
      <div class="ans-label">Answer</div>
      <div class="ans">${clue.a}</div>
      <details class="sol" open><summary>Worked solution</summary><ol>${clue.sol.map((s) => `<li>${s}</li>`).join('')}</ol></details>
    </div>`;
  }

  function scoreRow(i, amt, awardedVal) {
    return `<div class="score-row"><span class="tname">${esc(S.teams[i].name)}</span>
      <button type="button" class="btn small ok ${awardedVal > 0 ? 'on' : ''}" data-award="${i}" data-amt="${amt}">✓ +${amt}</button>
      <button type="button" class="btn small no ${awardedVal < 0 ? 'on' : ''}" data-award="${i}" data-amt="${-amt}">✗ −${amt}</button></div>`;
  }

  function drawClue() {
    const { cat, clue } = M;
    const valBadge = M.isDD
      ? `<span class="m-val dd">Daily Double · ${esc(S.teams[M.wagerTeam].name)} wagers ${M.wager}</span>`
      : `<span class="m-val">${M.value}</span>`;
    let scoring = '';
    if (M.revealed && !M.used) {
      const rows = M.isDD
        ? scoreRow(M.wagerTeam, M.wager, M.awarded[M.wagerTeam] || 0)
        : S.teams.map((_, i) => scoreRow(i, M.value, M.awarded[i] || 0)).join('');
      scoring = `<div class="scoring"><div class="score-title">Who got it? (click again to undo)</div>${rows}</div>`;
    }
    bodyEl.innerHTML = `
      <div class="m-head"><span class="m-cat" id="m-title">${esc(cat.name)}</span>${valBadge}${M.used ? '<span class="muted">· already played (review)</span>' : ''}</div>
      <div class="clue-text">${clue.q}</div>
      ${M.revealed ? '' : timerHTML()}
      <div class="m-actions">
        ${M.hint ? '' : '<button type="button" class="btn" data-m="hint">Show hint</button>'}
        ${M.revealed ? '' : '<button type="button" class="btn primary" data-m="reveal" autofocus>Reveal answer</button>'}
      </div>
      ${M.hint ? `<div class="hint"><b>Hint:</b> ${clue.hint}</div>` : ''}
      ${M.revealed ? answerHTML(clue) : ''}
      ${scoring}
      <div class="m-foot"><button type="button" class="btn ${M.revealed ? 'primary' : ''}" data-m="done">${M.revealed ? 'Back to board' : 'Close — save for later'}</button></div>`;
    typeset(bodyEl);
  }

  function award(i, amt) {
    const prev = M.awarded[i] || 0;
    S.teams[i].score -= prev;
    if (prev === amt) { M.awarded[i] = 0; } else { M.awarded[i] = amt; S.teams[i].score += amt; }
    save();
    refreshScores();
  }

  /* ---------- final jeopardy ---------- */
  function openFinal() {
    const b = getBoard();
    M = { type: 'final', fin: b.final, step: 'wager', wagers: {}, awarded: {}, revealed: false, hint: false,
      total: S.timer ? Math.max(60, S.timer) : 0, left: S.timer ? Math.max(60, S.timer) : 0, running: false };
    drawFinal();
    showModal();
  }
  function drawFinal() {
    const f = M.fin;
    if (M.step === 'wager') {
      bodyEl.innerHTML = `
        <div class="dd-splash">
          <div class="m-cat">Final Jeopardy</div>
          <div class="dd-title" id="m-title" style="font-size:clamp(30px,6vw,48px)">${esc(f.category)}</div>
          <p class="muted">Each team secretly writes a wager (0 up to their score) before seeing the clue.</p>
        </div>
        <div class="scoring">${S.teams.map((t, i) => `<div class="score-row"><span class="tname">${esc(t.name)} <span class="muted">(${t.score})</span></span>
          <input type="number" min="0" max="${Math.max(0, t.score)}" step="50" value="${M.wagers[i] || 0}" data-wager="${i}" aria-label="${esc(t.name)} wager"></div>`).join('')}</div>
        <div class="m-foot"><button type="button" class="btn primary" data-m="lockwagers" autofocus>Lock wagers &amp; show clue</button></div>`;
      return;
    }
    let scoring = '';
    if (M.revealed) {
      scoring = `<div class="scoring"><div class="score-title">Who got it?</div>${S.teams.map((_, i) => scoreRow(i, M.wagers[i] || 0, M.awarded[i] || 0)).join('')}</div>`;
      const ranked = S.teams.map((t) => t).slice().sort((a, b) => b.score - a.score);
      scoring += `<div class="standings"><b>Standings</b><ol>${ranked.map((t) => `<li>${esc(t.name)}: ${t.score}</li>`).join('')}</ol></div>`;
    }
    bodyEl.innerHTML = `
      <div class="m-head"><span class="m-cat" id="m-title">Final Jeopardy · ${esc(f.category)}</span></div>
      <div class="clue-text">${f.q}</div>
      ${M.revealed ? '' : timerHTML()}
      <div class="m-actions">
        ${M.hint ? '' : '<button type="button" class="btn" data-m="hint">Show hint</button>'}
        ${M.revealed ? '' : '<button type="button" class="btn primary" data-m="reveal" autofocus>Reveal answer</button>'}
      </div>
      ${M.hint ? `<div class="hint"><b>Hint:</b> ${f.hint}</div>` : ''}
      ${M.revealed ? answerHTML(f) : ''}
      ${scoring}
      <div class="m-foot"><button type="button" class="btn" data-m="done">Close</button></div>`;
    typeset(bodyEl);
  }

  function redraw() { if (!M) return; if (M.type === 'final') drawFinal(); else drawClue(); }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) {
      if (e.target === modalEl) closeModal();
      return;
    }

    if (t.dataset.mode) { S.mode = t.dataset.mode; save(); renderAll(); return; }
    if (t.dataset.board) { S.board = t.dataset.board; save(); renderAll(); return; }
    if (t.dataset.filter) { S.filter = t.dataset.filter; renderIntro(); renderStudy(); return; }
    if (t.dataset.ci != null && t.classList.contains('cell')) { openClue(+t.dataset.ci, +t.dataset.ri); return; }
    if (t.dataset.del != null) {
      const i = +t.dataset.del;
      if (S.teams[i].score !== 0 && !confirm(`Remove ${S.teams[i].name} (score ${S.teams[i].score})?`)) return;
      S.teams.splice(i, 1); save(); renderTeams(); return;
    }
    if (t.dataset.award != null && M) { award(+t.dataset.award, +t.dataset.amt); redraw(); return; }
    if (t.dataset.mark) {
      const card = t.closest('.card');
      const id = card.dataset.id;
      S.marks[id] = S.marks[id] === t.dataset.mark ? undefined : t.dataset.mark;
      if (!S.marks[id]) delete S.marks[id];
      save();
      const m = S.marks[id] || '';
      card.classList.remove('got', 'review');
      if (m) card.classList.add(m);
      card.querySelectorAll('[data-mark]').forEach((b) => b.classList.toggle('on', b.dataset.mark === m));
      const top = card.querySelector('.card-top');
      const badge = top.querySelector('.badge');
      if (badge) badge.remove();
      if (m) top.insertAdjacentHTML('beforeend', `<span class="badge ${m}">${m === 'got' ? 'Got it' : 'Review'}</span>`);
      renderIntro();
      return;
    }
    if (t.dataset.card) {
      const card = t.closest('.card');
      const sel = t.dataset.card === 'hint' ? '.hint' : '.answer';
      const el = card.querySelector(sel);
      el.hidden = !el.hidden;
      if (t.dataset.card === 'sol') t.textContent = el.hidden ? 'Show answer' : 'Hide answer';
      else t.textContent = el.hidden ? 'Hint' : 'Hide hint';
      return;
    }

    if (t.id === 'modalClose') { closeModal(); return; }

    const act = t.dataset.act;
    if (act === 'addteam') { S.teams.push({ name: `Team ${S.teams.length + 1}`, score: 0 }); save(); renderTeams(); return; }
    if (act === 'reset') {
      if (!confirm('Reset this board (all clues unplayed) and set every score to 0?')) return;
      S.used[S.board] = []; delete S.dd[S.board]; S.teams.forEach((tm) => (tm.score = 0)); save(); renderAll(); return;
    }
    if (act === 'newmix') {
      if (usedList().length && !confirm('Start a new mixed board? Played clues on this one will be cleared.')) return;
      newMix(); renderAll(); return;
    }
    if (act === 'final') { openFinal(); return; }
    if (act === 'clearmarks') {
      if (!confirm('Clear all Got it / Review marks for this board?')) return;
      const b = getBoard();
      b.categories.forEach((c) => c.clues.forEach((_, ri) => delete S.marks[markId(c, ri)]));
      delete S.marks[finalMarkId(b.final)];
      save(); renderAll(); return;
    }

    const m = t.dataset.m;
    if (!m || !M) return;
    if (m === 'hint') { M.hint = true; redraw(); }
    else if (m === 'reveal') { stopTimer(); M.revealed = true; redraw(); }
    else if (m === 'timer') { toggleTimer(); }
    else if (m === 'done') { closeModal(); }
    else if (m === 'ddgo') {
      const ti = +$('#ddTeam').value;
      const max = Math.max(S.teams[ti].score, 500);
      let w = Math.round(+$('#ddWager').value || 0);
      w = Math.min(Math.max(w, 0), max);
      M.wagerTeam = ti; M.wager = w; M.ddReady = true;
      drawClue();
    } else if (m === 'lockwagers') {
      bodyEl.querySelectorAll('[data-wager]').forEach((inp) => {
        const i = +inp.dataset.wager;
        const max = Math.max(0, S.teams[i].score);
        M.wagers[i] = Math.min(Math.max(Math.round(+inp.value || 0), 0), max);
      });
      M.step = 'clue';
      drawFinal();
    }
  });

  teamsEl.addEventListener('input', (e) => {
    const i = e.target.dataset.team;
    if (i == null) return;
    S.teams[+i].name = e.target.value || `Team ${+i + 1}`;
    save();
  });

  introEl.addEventListener('change', (e) => {
    if (e.target.id === 'timerSel') { S.timer = +e.target.value; save(); }
  });

  document.addEventListener('keydown', (e) => {
    if (modalEl.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
  });

  renderAll();
})();
