(() => {
  'use strict';

  /* ================================ DATA ================================ */
  const TOPICS = window.TOPICS;
  const GUIDES = window.GUIDES;
  const QB = window.QB;
  const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  const counters = {};
  QB.forEach((q) => { counters[q.topic] = (counters[q.topic] || 0) + 1; q.id = `${q.topic}-${counters[q.topic]}`; });
  const QID = Object.fromEntries(QB.map((q) => [q.id, q]));
  const inTopic = (t) => QB.filter((q) => q.topic === t);
  const inGroup = (g) => QB.filter((q) => TOPIC[q.topic].group === g);
  const STATS_T = TOPICS.filter((t) => t.group === 'stats');
  const CALC_T = TOPICS.filter((t) => t.group === 'calc');
  const DIFF_LABEL = ['', 'Warm-up', 'Core', 'Test-level', 'Challenge', 'Competition'];
  const VALUES = [100, 200, 300, 400, 500];
  const LETTERS = 'ABCD';

  /* ================================ UTIL ================================ */
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const KATEX_OPTS = {
    delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
    throwOnError: false,
  };
  function typeset(el) {
    if (window.renderMathInElement) { try { window.renderMathInElement(el, KATEX_OPTS); } catch (e) { /* raw text fallback */ } }
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('nesbc:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('nesbc:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };
  function shuffledChoices(q) {
    return shuffle(q.choices.map((c, i) => (i === 0 ? { html: c, correct: true } : { html: c[0], why: c[1], correct: false })));
  }
  const dots = (d) => '●'.repeat(d) + '○'.repeat(5 - d);
  const stepsHTML = (q) => `<ol class="steps">${q.sol.map((s) => `<li>${s}</li>`).join('')}</ol>`;

  /* ================================ STATE ================================ */
  const S = {
    view: store.get('view', 'practice'),
    prog: store.get('prog', {}),
    level: store.get('level', 'all'),
    teams: store.get('teams', null) || [{ name: 'Team 1', score: 0 }, { name: 'Team 2', score: 0 }],
    jpBoard: store.get('jpBoard', 'prob'),
    boards: store.get('boards', {}),
    timer: store.get('timer', 45),
  };
  if (!['practice', 'learn', 'jeopardy'].includes(S.view)) S.view = 'practice';
  function save() { ['view', 'prog', 'level', 'teams', 'jpBoard', 'boards', 'timer'].forEach((k) => store.set(k, S[k])); }

  const mainEl = $('#main');
  const modalEl = $('#modal');
  const modalBody = $('#modalBody');
  const guideEl = $('#guideModal');
  const guideBody = $('#guideBody');

  function topicStats(t) {
    const qs = inTopic(t);
    let mastered = 0, tried = 0;
    qs.forEach((q) => { const g = S.prog[q.id]; if (g) { tried++; if (g.last) mastered++; } });
    return { total: qs.length, mastered, tried };
  }
  function groupStats(g) {
    let total = 0, mastered = 0;
    TOPICS.filter((t) => t.group === g).forEach((t) => { const s = topicStats(t.id); total += s.total; mastered += s.mastered; });
    return { total, mastered };
  }
  function overall() {
    let n = 0, c = 0;
    Object.values(S.prog).forEach((g) => { n += g.n; c += g.c; });
    return { n, c };
  }
  const missedIds = () => QB.filter((q) => S.prog[q.id] && S.prog[q.id].last === false).map((q) => q.id);

  /* ================================ ROUTER ================================ */
  function render() {
    document.querySelectorAll('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.view === S.view));
    if (S.view === 'practice') renderPractice();
    else if (S.view === 'learn') renderLearn();
    else renderJeopardy();
    typeset(mainEl);
  }

  /* ============================== PRACTICE ============================== */
  let P = { mode: 'home' };

  function buildQueue(pool, n) {
    const min = S.level === 'mid' ? 3 : S.level === 'hard' ? 4 : 1;
    let p = pool.filter((q) => q.diff >= min);
    if (p.length < Math.min(n, 4)) p = pool.slice();
    const rank = (q) => { const g = S.prog[q.id]; return !g ? 0 : g.last === false ? 1 : 2; };
    p = shuffle(p.slice()).sort((a, b) => rank(a) - rank(b)).slice(0, n);
    return p.map((q) => ({ q, k: q.diff + Math.random() * 1.6 })).sort((a, b) => a.k - b.k).map((x) => ({ id: x.q.id, retry: false }));
  }

  function startSession(kind) {
    let queue, title;
    if (kind === 'stats') { queue = buildQueue(inGroup('stats'), 15); title = 'Stats cram'; }
    else if (kind === 'calc') { queue = buildQueue(inGroup('calc'), 15); title = 'Calculus mix'; }
    else if (kind === 'mix') {
      const a = buildQueue(inGroup('stats'), 14), b = buildQueue(inGroup('calc'), 6);
      queue = [...a, ...b].map((x) => ({ x, k: QID[x.id].diff + Math.random() * 1.6 })).sort((u, v) => u.k - v.k).map((y) => y.x);
      title = 'Everything mix';
    } else if (kind === 'missed') {
      queue = shuffle(missedIds()).slice(0, 25).map((id) => ({ id, retry: false }));
      title = 'Missed questions';
    } else if (kind.startsWith('topic:')) {
      const t = kind.slice(6);
      queue = buildQueue(inTopic(t), 10);
      title = TOPIC[t].name;
    }
    if (!queue || !queue.length) return;
    P = { mode: 'session', title, kind, queue, idx: 0, results: [], retried: new Set() };
    loadCur();
    S.view = 'practice';
    save();
    render();
    window.scrollTo({ top: 0 });
  }

  function loadCur() {
    const item = P.queue[P.idx];
    const q = QID[item.id];
    P.cur = { q, retry: item.retry, choices: shuffledChoices(q), answered: false, picked: null, hint: false };
  }

  function renderPractice() {
    if (P.mode === 'session') return renderQuestion();
    if (P.mode === 'summary') return renderSummary();
    renderPracticeHome();
  }

  function topicCard(t) {
    const s = topicStats(t.id);
    const pct = s.total ? Math.round((100 * s.mastered) / s.total) : 0;
    return `<div class="tcard">
      <div class="tc-top"><b>${esc(t.name)}</b><span class="muted">${s.mastered}/${s.total}</span></div>
      <div class="bar" title="${pct}% mastered"><span style="width:${pct}%"></span></div>
      <div class="tc-act">
        <button type="button" class="btn small primary" data-start="topic:${t.id}">Practice</button>
        <button type="button" class="btn small" data-guide="${t.id}">Lesson</button>
      </div></div>`;
  }

  function renderPracticeHome() {
    const o = overall();
    const sg = groupStats('stats'), cg = groupStats('calc');
    const missed = missedIds().length;
    const acc = o.n ? Math.round((100 * o.c) / o.n) + '%' : '—';
    mainEl.innerHTML = `
      <section class="hero">
        <div>
          <h2>Cram practice</h2>
          <p>Answer a question and get instant feedback. Every wrong answer explains <b>exactly</b> what went wrong, walks through the solution, and links to a lesson. Missed questions come back later in the session.</p>
        </div>
        <div class="tiles">
          <div class="tile"><span>${o.n}</span><small>answered</small></div>
          <div class="tile"><span>${acc}</span><small>accuracy</small></div>
          <div class="tile"><span>${sg.mastered}/${sg.total}</span><small>stats mastered</small></div>
          <div class="tile"><span>${cg.mastered}/${cg.total}</span><small>calc mastered</small></div>
        </div>
      </section>
      <section class="quick">
        <button type="button" class="qs main" data-start="stats"><b>Stats cram</b><small>15 questions from all 12 stats topics</small></button>
        <button type="button" class="qs" data-start="mix"><b>Everything mix</b><small>20 questions · 70% stats, 30% calc</small></button>
        <button type="button" class="qs" data-start="calc"><b>Calculus mix</b><small>15 questions · Calc BC + Analysis</small></button>
        <button type="button" class="qs" data-start="missed" ${missed ? '' : 'disabled'}><b>Retry missed</b><small>${missed ? missed + ' question' + (missed === 1 ? '' : 's') + ' to fix' : 'Nothing missed yet'}</small></button>
      </section>
      <div class="level-row"><span>Difficulty</span>
        <div class="seg" role="group" aria-label="Difficulty">
          ${[['all', 'All levels'], ['mid', 'Test-level +'], ['hard', 'Challenge only']].map(([k, l]) => `<button type="button" data-level="${k}" class="${S.level === k ? 'on' : ''}">${l}</button>`).join('')}
        </div>
        <span class="muted small">Questions you haven't seen or got wrong are picked first.</span>
      </div>
      <h3 class="grp">Statistics &amp; Probability <span class="muted">· ${STATS_T.length} topics</span></h3>
      <div class="tgrid">${STATS_T.map(topicCard).join('')}</div>
      <h3 class="grp">Calculus <span class="muted">· ${CALC_T.length} topics</span></h3>
      <div class="tgrid">${CALC_T.map(topicCard).join('')}</div>
      ${o.n ? '<p class="reset-line"><button type="button" class="linkbtn" data-act="resetprog">Reset all my progress</button></p>' : ''}`;
  }

  function renderQuestion() {
    const c = P.cur, q = c.q, t = TOPIC[q.topic];
    const done = P.results.length;
    const right = P.results.filter((r) => r.correct).length;
    const pct = Math.round((100 * P.idx) / P.queue.length);
    const choiceCls = (ch, i) => {
      if (!c.answered) return '';
      if (ch.correct) return 'right';
      if (i === c.picked) return 'wrong';
      return 'dim';
    };
    mainEl.innerHTML = `
      <div class="sess-top">
        <button type="button" class="btn small" data-act="endsess">← End</button>
        <div class="sess-prog">
          <div class="bar"><span style="width:${pct}%"></span></div>
          <span class="muted small">${esc(P.title)} · Question ${P.idx + 1} of ${P.queue.length} · ${right}/${done} correct</span>
        </div>
      </div>
      <article class="qcard">
        <div class="q-meta">
          <button type="button" class="chip" data-guide="${t.id}" title="Open lesson">${esc(t.name)}</button>
          <span class="diff d${q.diff}" title="Difficulty">${dots(q.diff)} ${DIFF_LABEL[q.diff]}</span>
          ${c.retry ? '<span class="chip warn">Second try</span>' : ''}
        </div>
        <div class="clue-text">${q.q}</div>
        <div class="choices">
          ${c.choices.map((ch, i) => `<button type="button" class="choice ${choiceCls(ch, i)}" data-choice="${i}" ${c.answered ? 'disabled' : ''}>
            <span class="letter">${LETTERS[i]}</span><span class="ctext">${ch.html}</span></button>`).join('')}
        </div>
        ${!c.answered && !c.hint ? '<div class="q-actions"><button type="button" class="btn" data-act="hint">Need a hint?</button><span class="muted small">Keys: A–D to answer, H for hint</span></div>' : ''}
        ${c.hint ? `<div class="hint"><b>Hint:</b> ${q.hint}</div>` : ''}
        ${c.answered ? feedbackHTML(c) : ''}
      </article>`;
  }

  function feedbackHTML(c) {
    const q = c.q, t = TOPIC[q.topic];
    const ch = c.choices[c.picked];
    const correct = c.choices.find((x) => x.correct);
    const nextLabel = P.idx + 1 >= P.queue.length ? 'See results →' : 'Next question →';
    if (ch.correct) {
      return `<div class="fb good">
        <div class="fb-title">✓ Correct!</div>
        ${c.hint ? '<p class="muted small">You used a hint, so this one will count as "mastered" but try a similar problem without it.</p>' : ''}
        <details class="sol"><summary>See the full solution</summary>${stepsHTML(q)}</details>
        <div class="fb-actions">
          <button type="button" class="btn small" data-guide="${t.id}">${esc(t.name)} lesson</button>
          <button type="button" class="btn primary" data-act="next" autofocus>${nextLabel}</button>
        </div></div>`;
    }
    return `<div class="fb bad">
      <div class="fb-title">✗ Not quite. Here's what happened.</div>
      <div class="fb-why">
        <div class="fb-label">Why your answer isn't right</div>
        <div class="fb-picked">You chose: ${ch.html}</div>
        <p>${ch.why}</p>
      </div>
      <div class="fb-label">Correct answer: <span class="fb-correct">${correct.html}</span></div>
      <div class="fb-label">How to solve it, step by step</div>
      ${stepsHTML(q)}
      <div class="learn-box">
        <div><b>Learn the concept</b><br><span class="muted small">Read the ${esc(t.name)} lesson: key formulas, a worked example, and common traps.</span></div>
        <button type="button" class="btn small" data-guide="${t.id}">Open lesson</button>
      </div>
      ${c.retry ? '' : '<p class="muted small">This question will come back later in this session so you can lock it in.</p>'}
      <div class="fb-actions">
        <button type="button" class="btn" data-act="more">Try another like this</button>
        <button type="button" class="btn primary" data-act="next" autofocus>${nextLabel}</button>
      </div></div>`;
  }

  function answer(i) {
    const c = P.cur;
    if (c.answered) return;
    c.answered = true;
    c.picked = i;
    const ok = c.choices[i].correct;
    const g = S.prog[c.q.id] || { n: 0, c: 0, last: false };
    g.n++; if (ok) g.c++; g.last = ok;
    S.prog[c.q.id] = g;
    P.results.push({ id: c.q.id, correct: ok, retry: c.retry });
    if (!ok && !P.retried.has(c.q.id)) {
      P.retried.add(c.q.id);
      const at = Math.min(P.idx + 4, P.queue.length);
      P.queue.splice(at, 0, { id: c.q.id, retry: true });
    }
    save();
    render();
    const fb = $('.fb', mainEl);
    if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function nextQ() {
    P.idx++;
    if (P.idx >= P.queue.length) { P.mode = 'summary'; render(); window.scrollTo({ top: 0 }); return; }
    loadCur();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function moreLikeThis() {
    const t = P.cur.q.topic;
    const upcoming = new Set(P.queue.slice(P.idx + 1).map((x) => x.id));
    const seen = new Set(P.results.map((r) => r.id));
    let cands = inTopic(t).filter((q) => q.id !== P.cur.q.id && !upcoming.has(q.id) && !seen.has(q.id));
    if (!cands.length) cands = inTopic(t).filter((q) => q.id !== P.cur.q.id && !upcoming.has(q.id));
    if (!cands.length) { nextQ(); return; }
    const rank = (q) => { const g = S.prog[q.id]; return !g ? 0 : g.last === false ? 1 : 2; };
    cands = shuffle(cands).sort((a, b) => rank(a) - rank(b) || Math.abs(a.diff - P.cur.q.diff) - Math.abs(b.diff - P.cur.q.diff));
    P.queue.splice(P.idx + 1, 0, { id: cands[0].id, retry: false });
    nextQ();
  }

  function renderSummary() {
    const first = P.results.filter((r) => !r.retry);
    const right = first.filter((r) => r.correct).length;
    const pct = first.length ? Math.round((100 * right) / first.length) : 0;
    const byTopic = {};
    first.forEach((r) => { const t = QID[r.id].topic; byTopic[t] = byTopic[t] || { n: 0, c: 0 }; byTopic[t].n++; if (r.correct) byTopic[t].c++; });
    const weak = Object.entries(byTopic).filter(([, v]) => v.c < v.n).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n);
    const missedNow = [...new Set(first.filter((r) => !r.correct).map((r) => r.id))];
    const msg = pct >= 90 ? 'Outstanding. You are competition-ready on this set.' : pct >= 70 ? 'Solid work. Review the topics below to close the gaps.' : pct >= 50 ? 'Good start. The lessons below will help a lot.' : 'Tough set, which is exactly how you learn. Read the lessons, then retry.';
    mainEl.innerHTML = `
      <section class="summary">
        <div class="score-ring" style="--p:${pct}"><span>${pct}%</span></div>
        <div>
          <h2>${esc(P.title)}: done!</h2>
          <p><b>${right} of ${first.length}</b> correct on the first try. ${msg}</p>
          <div class="fb-actions left">
            ${missedNow.length ? '<button type="button" class="btn primary" data-act="retrymissed">Retry the ones I missed</button>' : ''}
            <button type="button" class="btn ${missedNow.length ? '' : 'primary'}" data-start="${esc(P.kind)}">New set like this</button>
            <button type="button" class="btn" data-act="home">Back to topics</button>
          </div>
        </div>
      </section>
      ${weak.length ? `<h3 class="grp">Study these next</h3>
        <div class="tgrid">${weak.map(([t, v]) => `<div class="tcard"><div class="tc-top"><b>${esc(TOPIC[t].name)}</b><span class="muted">${v.c}/${v.n}</span></div>
          <div class="tc-act"><button type="button" class="btn small primary" data-guide="${t}">Read lesson</button><button type="button" class="btn small" data-start="topic:${t}">Practice topic</button></div></div>`).join('')}</div>` : ''}
      <h3 class="grp">Question review</h3>
      <div class="review">${first.map((r) => {
        const q = QID[r.id];
        return `<details class="rv ${r.correct ? 'ok' : 'no'}"><summary><span class="rv-mark">${r.correct ? '✓' : '✗'}</span><span class="rv-q">${q.q}</span></summary>
          <div class="rv-body"><div class="fb-label">Answer: <span class="fb-correct">${q.choices[0]}</span></div>${stepsHTML(q)}</div></details>`;
      }).join('')}</div>`;
  }

  /* ================================ LEARN ================================ */
  let L = { guide: null };

  function guideHTML(id, inModal) {
    const t = TOPIC[id];
    const n = inTopic(id).length;
    return `<div class="guide">
      <div class="g-head">
        ${inModal ? '' : '<button type="button" class="btn small" data-act="learnhome">← All lessons</button>'}
        <span class="chip">${t.group === 'stats' ? 'Statistics & Probability' : 'Calculus'}</span>
      </div>
      <h2>${esc(t.name)}</h2>
      ${GUIDES[id] || '<p>Lesson coming soon.</p>'}
      <div class="g-foot">
        <button type="button" class="btn primary" data-start="topic:${id}">Practice ${esc(t.name)} (${n} questions)</button>
        ${inModal ? '<button type="button" class="btn" data-close="guide">Back to the question</button>' : ''}
      </div></div>`;
  }

  function formulaSheet(group) {
    return TOPICS.filter((t) => t.group === group).map((t) => {
      const boxes = (GUIDES[t.id] || '').match(/<div class="g-box">[\s\S]*?<\/div>/g) || [];
      return `<section class="fs-sec"><h3><button type="button" class="linkbtn" data-guide-inline="${t.id}">${esc(t.name)}</button></h3>${boxes.join('')}</section>`;
    }).join('');
  }

  function renderLearn() {
    if (L.guide === 'sheet-stats' || L.guide === 'sheet-calc') {
      const g = L.guide === 'sheet-stats' ? 'stats' : 'calc';
      mainEl.innerHTML = `<div class="guide">
        <div class="g-head"><button type="button" class="btn small" data-act="learnhome">← All lessons</button><button type="button" class="btn small" data-act="print">Print</button></div>
        <h2>${g === 'stats' ? 'Stats & probability' : 'Calculus'} formula sheet</h2>
        <p class="g-lead">Every key formula from the lessons on one page. Click a topic name for the full lesson.</p>
        <div class="fs">${formulaSheet(g)}</div></div>`;
      return;
    }
    if (L.guide) { mainEl.innerHTML = guideHTML(L.guide, false); return; }
    const card = (t) => {
      const s = topicStats(t.id);
      return `<button type="button" class="lcard" data-guide-inline="${t.id}"><b>${esc(t.name)}</b><small>${s.total} practice questions · ${s.mastered} mastered</small></button>`;
    };
    mainEl.innerHTML = `
      <section class="hero"><div><h2>Lessons</h2><p>Short lessons in the spirit of Khan Academy: the big idea, key formulas, a worked example, the mistakes people actually make, and competition shortcuts. Each lesson ends with a practice button.</p></div>
        <div class="fs-btns"><button type="button" class="btn primary" data-act="sheet-stats">Stats formula sheet</button><button type="button" class="btn" data-act="sheet-calc">Calc formula sheet</button></div></section>
      <h3 class="grp">Statistics &amp; Probability</h3>
      <div class="lgrid">${STATS_T.map(card).join('')}</div>
      <h3 class="grp">Calculus</h3>
      <div class="lgrid">${CALC_T.map(card).join('')}</div>`;
  }

  function openGuide(id) {
    guideBody.innerHTML = guideHTML(id, true);
    typeset(guideBody);
    guideEl.hidden = false;
    guideEl.scrollTop = 0;
    $('.panel', guideEl).scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function closeGuide() {
    guideEl.hidden = true;
    if (modalEl.hidden) document.body.style.overflow = '';
  }

  /* ================================ JEOPARDY ================================ */
  const JBOARDS = {
    prob: { name: 'Probability', blurb: 'Counting, probability rules, Bayes, expected value, distributions, and geometric probability.', topics: ['count', 'prob', 'cond', 'ev', 'binom', 'geo'] },
    stat: { name: 'Statistics', blurb: 'Describing data, the normal curve, regression, sampling distributions, inference, and study design.', topics: ['desc', 'normal', 'reg', 'samp', 'inf', 'design'] },
    smix: { name: 'Stats Mix', blurb: 'Six random stats topics. Hit "New board" for a different mix.', random: { stats: 6 } },
    calc: { name: 'Calculus', blurb: 'Six random calculus topics from Calc BC and Analysis.', random: { calc: 6 } },
    grand: { name: 'Grand Mix', blurb: 'Four stats topics and two calculus topics, like a real competition round.', random: { stats: 4, calc: 2 } },
  };

  function buildBoard(key) {
    const def = JBOARDS[key];
    let cats;
    if (def.topics) cats = def.topics.slice();
    else {
      cats = [];
      if (def.random.stats) cats.push(...shuffle(STATS_T.map((t) => t.id)).slice(0, def.random.stats));
      if (def.random.calc) cats.push(...shuffle(CALC_T.map((t) => t.id)).slice(0, def.random.calc));
      cats = shuffle(cats);
    }
    const clues = cats.map((t) => VALUES.map((_, ri) => {
      const d = ri + 1;
      const qs = inTopic(t);
      let c = qs.filter((q) => q.diff === d);
      if (!c.length) c = qs.slice().sort((a, b) => Math.abs(a.diff - d) - Math.abs(b.diff - d)).slice(0, 1);
      return pick(c).id;
    }));
    const onBoard = new Set(clues.flat());
    const groups = new Set(cats.map((t) => TOPIC[t].group));
    let fin = QB.filter((q) => cats.includes(q.topic) && q.diff === 5 && !onBoard.has(q.id));
    if (!fin.length) fin = QB.filter((q) => groups.has(TOPIC[q.topic].group) && q.diff >= 4 && !onBoard.has(q.id));
    return { cats, clues, used: [], dd: `${Math.floor(Math.random() * 6)}-${1 + Math.floor(Math.random() * 4)}`, final: pick(fin).id };
  }
  function curBoard() {
    if (!JBOARDS[S.jpBoard]) S.jpBoard = 'prob';
    let b = S.boards[S.jpBoard];
    const valid = b && Array.isArray(b.clues) && b.clues.length === 6 && b.clues.every((col) => col.every((id) => QID[id])) && QID[b.final];
    if (!valid) { b = S.boards[S.jpBoard] = buildBoard(S.jpBoard); save(); }
    return b;
  }

  function renderJeopardy() {
    const def = JBOARDS[S.jpBoard];
    const b = curBoard();
    const used = new Set(b.used);
    const left = 30 - used.size;
    mainEl.innerHTML = `
      <nav class="tabs" aria-label="Choose a board">${Object.entries(JBOARDS).map(([k, v]) => `<button type="button" data-board="${k}" class="${k === S.jpBoard ? 'on' : ''}">${v.name}</button>`).join('')}</nav>
      <section class="intro">
        <div><h2>${esc(def.name)}</h2><p>${esc(def.blurb)}</p></div>
        <div class="actions">
          <label class="timer-sel">Timer <select id="timerSel">${[0, 30, 45, 60, 90, 120].map((v) => `<option value="${v}" ${v === S.timer ? 'selected' : ''}>${v ? v + 's' : 'Off'}</option>`).join('')}</select></label>
          <button type="button" class="btn" data-act="newboard">New board</button>
          <button type="button" class="btn" data-act="resetscores">Reset scores</button>
        </div>
      </section>
      <section class="teams">${S.teams.map((t, i) => `
        <div class="team"><input type="text" data-team="${i}" value="${esc(t.name)}" maxlength="24" aria-label="Team ${i + 1} name">
          <div class="tscore ${t.score < 0 ? 'neg' : ''}">${t.score}</div>
          ${S.teams.length > 1 ? `<button type="button" class="tdel" data-del="${i}" aria-label="Remove ${esc(t.name)}">×</button>` : ''}</div>`).join('')}
        ${S.teams.length < 6 ? '<button type="button" class="btn add-team" data-act="addteam">+ Team</button>' : ''}
      </section>
      <div class="board">
        ${b.cats.map((t) => `<div class="cat"><span>${esc(TOPIC[t].name)}</span></div>`).join('')}
        ${VALUES.map((v, ri) => b.cats.map((t, ci) => {
          const u = used.has(`${ci}-${ri}`);
          return `<button type="button" class="cell${u ? ' used' : ''}" data-ci="${ci}" data-ri="${ri}" aria-label="${esc(TOPIC[t].name)} for ${v}${u ? ', played' : ''}">${v}</button>`;
        }).join('')).join('')}
      </div>
      <div class="board-foot"><span>${left} of 30 clues left${left === 0 ? ' · Time for Final Jeopardy!' : ''} · Played clues can be reopened to review.</span>
        <button type="button" class="btn gold" data-act="final">Final Jeopardy →</button></div>
      <details class="howto"><summary>How to run a game</summary><div class="howto-body">
        <p>Read the clue aloud and start the timer. Teams work on paper and call out a letter. Click the letter they chose: the site shows whether it's right, explains the mistake if it isn't, and walks through the solution. Award points with ✓/✗. Each board hides one Daily Double, and Final Jeopardy uses a competition-level question.</p>
        <p>"New board" draws fresh questions, so you can replay a board without repeats.</p></div></details>`;
  }

  /* ---------- clue modal ---------- */
  let M = null, tick = null;

  function showModal() { modalEl.hidden = false; document.body.style.overflow = 'hidden'; $('.panel', modalEl).scrollTop = 0; }
  function closeModal() {
    stopTimer();
    if (M && M.type === 'clue' && !M.used && (M.revealed || Object.values(M.awarded).some(Boolean))) {
      const b = curBoard();
      if (!b.used.includes(M.key)) b.used.push(M.key);
      save();
    }
    M = null;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (S.view === 'jeopardy') render();
  }

  function openClue(ci, ri) {
    const b = curBoard();
    const key = `${ci}-${ri}`;
    const used = b.used.includes(key);
    const q = QID[b.clues[ci][ri]];
    M = { type: 'clue', key, q, value: VALUES[ri], used, isDD: !used && b.dd === key, wagerTeam: 0, wager: 0,
      choices: shuffledChoices(q), picked: null, revealed: used, hint: false, awarded: {},
      total: S.timer, left: S.timer, running: false };
    if (M.isDD) drawDD(); else drawClue();
    showModal();
  }

  function openFinal() {
    const b = curBoard();
    const q = QID[b.final];
    const T = S.timer ? Math.max(90, S.timer) : 0;
    M = { type: 'final', q, step: 'wager', wagers: {}, awarded: {}, choices: shuffledChoices(q), picked: null, revealed: false, hint: false, total: T, left: T, running: false };
    drawFinal();
    showModal();
  }

  function drawDD() {
    modalBody.innerHTML = `<div class="dd-splash">
      <div class="m-cat">${esc(TOPIC[M.q.topic].name)}</div>
      <div class="dd-title">Daily Double!</div>
      <p class="muted">One team answers alone and wagers up to their score (or up to 500 if they have less).</p>
      <div class="dd-form">
        <label>Team<select id="ddTeam">${S.teams.map((t, i) => `<option value="${i}">${esc(t.name)}</option>`).join('')}</select></label>
        <label>Wager<input type="number" id="ddWager" min="0" step="50" value="${M.value}"></label>
        <button type="button" class="btn primary" data-m="ddgo">Show the clue</button>
      </div></div>`;
  }

  function timerHTML() {
    if (!M.total) return '';
    const cls = M.left === 0 ? 'out' : M.left <= 5 ? 'low' : '';
    const label = M.running ? 'Pause' : M.left === 0 ? 'Restart' : M.left === M.total ? 'Start timer' : 'Resume';
    return `<div class="timer ${cls}"><div class="tbar"><span style="width:${(100 * M.left) / M.total}%"></span></div>
      <span class="tnum">${M.left === 0 ? 'Time!' : M.left + 's'}</span><button type="button" class="btn small" data-m="timer">${label}</button></div>`;
  }
  function updateTimer() {
    const el = modalBody.querySelector('.timer');
    if (!el || !M) return;
    const tmp = document.createElement('div'); tmp.innerHTML = timerHTML(); el.replaceWith(tmp.firstElementChild);
  }
  function stopTimer() { if (tick) { clearInterval(tick); tick = null; } if (M) M.running = false; }
  function toggleTimer() {
    if (M.running) { stopTimer(); updateTimer(); return; }
    if (M.left === 0) M.left = M.total;
    M.running = true;
    tick = setInterval(() => { if (!M) return stopTimer(); M.left = Math.max(0, M.left - 1); if (M.left === 0) stopTimer(); updateTimer(); }, 1000);
    updateTimer();
  }

  function scoreRow(i, amt, val) {
    return `<div class="score-row"><span class="tname">${esc(S.teams[i].name)}</span>
      <button type="button" class="btn small ok ${val > 0 ? 'on' : ''}" data-award="${i}" data-amt="${amt}">✓ +${amt}</button>
      <button type="button" class="btn small no ${val < 0 ? 'on' : ''}" data-award="${i}" data-amt="${-amt}">✗ −${amt}</button></div>`;
  }

  function clueBodyHTML() {
    const q = M.q;
    const cls = (ch, i) => !M.revealed ? '' : ch.correct ? 'right' : i === M.picked ? 'wrong' : 'dim';
    let fb = '';
    if (M.revealed) {
      const correct = M.choices.find((x) => x.correct);
      const pickedCh = M.picked != null ? M.choices[M.picked] : null;
      fb = `<div class="fb ${pickedCh ? (pickedCh.correct ? 'good' : 'bad') : 'neutral'}">
        ${pickedCh ? (pickedCh.correct ? '<div class="fb-title">✓ Correct!</div>' : `<div class="fb-title">✗ Not quite.</div><div class="fb-why"><div class="fb-label">Why that's wrong</div><p>${pickedCh.why}</p></div>`) : ''}
        <div class="fb-label">Answer: <span class="fb-correct">${correct.html}</span></div>
        <details class="sol" ${pickedCh && pickedCh.correct ? '' : 'open'}><summary>Step-by-step solution</summary>${stepsHTML(q)}</details>
        <div class="fb-actions left"><button type="button" class="btn small" data-guide="${q.topic}">${esc(TOPIC[q.topic].name)} lesson</button></div>
      </div>`;
    }
    return `
      <div class="clue-text">${q.q}</div>
      ${M.revealed ? '' : timerHTML()}
      <div class="choices">${M.choices.map((ch, i) => `<button type="button" class="choice ${cls(ch, i)}" data-jchoice="${i}" ${M.revealed ? 'disabled' : ''}>
        <span class="letter">${LETTERS[i]}</span><span class="ctext">${ch.html}</span></button>`).join('')}</div>
      <div class="m-actions">
        ${M.hint || M.revealed ? '' : '<button type="button" class="btn" data-m="hint">Show hint</button>'}
        ${M.revealed ? '' : '<button type="button" class="btn" data-m="reveal">Just reveal the answer</button>'}
        ${M.revealed ? '' : '<span class="muted small">Click the letter the team chose.</span>'}
      </div>
      ${M.hint ? `<div class="hint"><b>Hint:</b> ${q.hint}</div>` : ''}
      ${fb}`;
  }

  function drawClue() {
    const badge = M.isDD ? `<span class="m-val dd">Daily Double · ${esc(S.teams[M.wagerTeam].name)} wagers ${M.wager}</span>` : `<span class="m-val">${M.value}</span>`;
    let scoring = '';
    if (M.revealed && !M.used) {
      const rows = M.isDD ? scoreRow(M.wagerTeam, M.wager, M.awarded[M.wagerTeam] || 0) : S.teams.map((_, i) => scoreRow(i, M.value, M.awarded[i] || 0)).join('');
      scoring = `<div class="scoring"><div class="score-title">Award points (click again to undo)</div>${rows}</div>`;
    }
    modalBody.innerHTML = `
      <div class="m-head"><span class="m-cat">${esc(TOPIC[M.q.topic].name)}</span>${badge}
        <span class="diff d${M.q.diff}">${dots(M.q.diff)}</span>${M.used ? '<span class="muted small">already played (review)</span>' : ''}</div>
      ${clueBodyHTML()}
      ${scoring}
      <div class="m-foot"><button type="button" class="btn ${M.revealed ? 'primary' : ''}" data-m="done">${M.revealed ? 'Back to board' : 'Close (save for later)'}</button></div>`;
    typeset(modalBody);
  }

  function drawFinal() {
    if (M.step === 'wager') {
      modalBody.innerHTML = `<div class="dd-splash"><div class="m-cat">Final Jeopardy</div>
        <div class="dd-title small-title">${esc(TOPIC[M.q.topic].name)}</div>
        <p class="muted">Each team writes down a wager (0 up to their score) before seeing the clue.</p></div>
        <div class="scoring">${S.teams.map((t, i) => `<div class="score-row"><span class="tname">${esc(t.name)} <span class="muted">(${t.score})</span></span>
          <input type="number" min="0" max="${Math.max(0, t.score)}" step="50" value="${M.wagers[i] || 0}" data-wager="${i}" aria-label="${esc(t.name)} wager"></div>`).join('')}</div>
        <div class="m-foot"><button type="button" class="btn primary" data-m="lockwagers">Lock wagers &amp; show clue</button></div>`;
      return;
    }
    let scoring = '';
    if (M.revealed) {
      scoring = `<div class="scoring"><div class="score-title">Who got it?</div>${S.teams.map((_, i) => scoreRow(i, M.wagers[i] || 0, M.awarded[i] || 0)).join('')}</div>
        <div class="standings"><b>Standings</b><ol>${S.teams.slice().sort((a, b) => b.score - a.score).map((t) => `<li>${esc(t.name)}: ${t.score}</li>`).join('')}</ol></div>`;
    }
    modalBody.innerHTML = `<div class="m-head"><span class="m-cat">Final Jeopardy · ${esc(TOPIC[M.q.topic].name)}</span></div>
      ${clueBodyHTML()}${scoring}
      <div class="m-foot"><button type="button" class="btn" data-m="done">Close</button></div>`;
    typeset(modalBody);
  }
  const redraw = () => { if (!M) return; if (M.type === 'final') drawFinal(); else drawClue(); };

  function award(i, amt) {
    const prev = M.awarded[i] || 0;
    S.teams[i].score -= prev;
    if (prev === amt) M.awarded[i] = 0; else { M.awarded[i] = amt; S.teams[i].score += amt; }
    save();
    mainEl.querySelectorAll('.team').forEach((el, k) => {
      const sc = el.querySelector('.tscore');
      if (sc && S.teams[k]) { sc.textContent = S.teams[k].score; sc.classList.toggle('neg', S.teams[k].score < 0); }
    });
  }

  /* ================================ EVENTS ================================ */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, a[data-guide]');
    if (!t) {
      if (e.target === modalEl) closeModal();
      if (e.target === guideEl) closeGuide();
      return;
    }
    const d = t.dataset;

    if (d.close === 'guide') return closeGuide();
    if (d.close === 'modal') return closeModal();
    if (d.view) {
      S.view = d.view; save();
      if (d.view === 'learn') L.guide = null;
      render(); window.scrollTo({ top: 0 }); return;
    }
    if (d.start) { closeGuide(); if (!modalEl.hidden) closeModal(); return startSession(d.start); }
    if (d.guide) return openGuide(d.guide);
    if (d.guideInline) { S.view = 'learn'; L.guide = d.guideInline; save(); render(); window.scrollTo({ top: 0 }); return; }
    if (d.level) { S.level = d.level; save(); render(); return; }
    if (d.choice != null) return answer(+d.choice);
    if (d.board) { S.jpBoard = d.board; save(); render(); return; }
    if (d.ci != null && t.classList.contains('cell')) return openClue(+d.ci, +d.ri);
    if (d.del != null) {
      const i = +d.del;
      if (S.teams[i].score !== 0 && !confirm(`Remove ${S.teams[i].name} (score ${S.teams[i].score})?`)) return;
      S.teams.splice(i, 1); save(); render(); return;
    }
    if (d.award != null && M) { award(+d.award, +d.amt); redraw(); return; }
    if (d.jchoice != null && M && !M.revealed) { stopTimer(); M.picked = +d.jchoice; M.revealed = true; redraw(); return; }

    switch (d.act) {
      case 'hint': P.cur.hint = true; render(); return;
      case 'next': return nextQ();
      case 'more': return moreLikeThis();
      case 'endsess':
        if (P.results.length) { P.mode = 'summary'; } else P = { mode: 'home' };
        render(); return;
      case 'home': P = { mode: 'home' }; render(); window.scrollTo({ top: 0 }); return;
      case 'retrymissed': {
        const ids = [...new Set(P.results.filter((r) => !r.correct && !r.retry).map((r) => r.id))];
        P = { mode: 'session', title: 'Retry missed', kind: 'missed', queue: shuffle(ids).map((id) => ({ id, retry: false })), idx: 0, results: [], retried: new Set() };
        loadCur(); render(); window.scrollTo({ top: 0 }); return;
      }
      case 'resetprog':
        if (!confirm('Erase all your practice progress on this device?')) return;
        S.prog = {}; save(); render(); return;
      case 'learnhome': L.guide = null; render(); window.scrollTo({ top: 0 }); return;
      case 'sheet-stats': case 'sheet-calc': L.guide = d.act; render(); window.scrollTo({ top: 0 }); return;
      case 'print': window.print(); return;
      case 'addteam': S.teams.push({ name: `Team ${S.teams.length + 1}`, score: 0 }); save(); render(); return;
      case 'newboard':
        if (curBoard().used.length && !confirm('Draw a new board? Clues played on this one will be cleared.')) return;
        S.boards[S.jpBoard] = buildBoard(S.jpBoard); save(); render(); return;
      case 'resetscores':
        if (!confirm('Set every team score to 0?')) return;
        S.teams.forEach((tm) => (tm.score = 0)); save(); render(); return;
      case 'final': return openFinal();
    }

    const m = d.m;
    if (!m || !M) return;
    if (m === 'hint') { M.hint = true; redraw(); }
    else if (m === 'reveal') { stopTimer(); M.revealed = true; redraw(); }
    else if (m === 'timer') toggleTimer();
    else if (m === 'done') closeModal();
    else if (m === 'ddgo') {
      const ti = +$('#ddTeam').value;
      const max = Math.max(S.teams[ti].score, 500);
      M.wagerTeam = ti;
      M.wager = Math.min(Math.max(Math.round(+$('#ddWager').value || 0), 0), max);
      drawClue();
    } else if (m === 'lockwagers') {
      modalBody.querySelectorAll('[data-wager]').forEach((inp) => {
        const i = +inp.dataset.wager;
        M.wagers[i] = Math.min(Math.max(Math.round(+inp.value || 0), 0), Math.max(0, S.teams[i].score));
      });
      M.step = 'clue'; drawFinal();
    }
  });

  mainEl.addEventListener('input', (e) => {
    const i = e.target.dataset.team;
    if (i == null) return;
    S.teams[+i].name = e.target.value || `Team ${+i + 1}`;
    save();
  });
  mainEl.addEventListener('change', (e) => { if (e.target.id === 'timerSel') { S.timer = +e.target.value; save(); } });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!guideEl.hidden) { e.preventDefault(); closeGuide(); return; }
      if (!modalEl.hidden) { e.preventDefault(); closeModal(); return; }
    }
    if (!guideEl.hidden || !modalEl.hidden) return;
    const tgt = e.target && e.target.matches ? e.target : document.body;
    if (tgt.matches('input, select, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (S.view === 'practice' && P.mode === 'session' && P.cur) {
      const k = e.key.toLowerCase();
      const idx = 'abcd'.indexOf(k) >= 0 ? 'abcd'.indexOf(k) : '1234'.indexOf(k);
      if (!P.cur.answered && idx >= 0 && idx < P.cur.choices.length) { e.preventDefault(); answer(idx); }
      else if (!P.cur.answered && k === 'h') { P.cur.hint = true; render(); }
      else if (P.cur.answered && (k === 'enter' || k === 'n') && !tgt.matches('button')) { e.preventDefault(); nextQ(); }
    }
  });

  render();
})();
