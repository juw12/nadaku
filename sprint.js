// A short recall round, independent of the graded review schedule.
function sprintText(id, en) {
  return state.lang === 'id' ? id : en;
}

function sprintRound() {
  const r = state.sprints?.[state.level];
  if (!r || !Array.isArray(r.words) || r.words.length !== 5 || !Array.isArray(r.queue)
      || !r.queue.length || !r.queue.every(h => r.words.includes(h))
      || !r.words.every(h => BY_HANZI.get(h)?.level === state.level)
      || !Number.isInteger(r.pos) || r.pos < 0 || r.pos > r.queue.length
      || !Array.isArray(r.misses)) return null;
  return r;
}

function sprintStart(previous) {
  const pool = shuffle(wordsAtLevel(state.level)).filter(w => !previous?.words.includes(w.hanzi));
  const due = dueWords(Date.now()).filter(w => w.level === state.level && !previous?.words.includes(w.hanzi));
  const words = [...new Set([...due.slice(0, 3), ...pool].map(w => w.hanzi))].slice(0, 5);
  const round = { words, queue: words, pos: 0, misses: [], first: 0, retry: false, picked: null };
  state.sprints ||= {};
  state.sprints[state.level] = round;
  saveState();
  return round;
}

function sprintLink() {
  const tr = sprintText;
  const r = sprintRound();
  const active = r && r.pos < r.queue.length;
  const fix = !active && r?.misses.length;
  const label = active ? tr('Lanjutkan kilat', 'Resume sprint') : fix ? tr('Ulangi yang salah', 'Retry missed words') : tr('Latihan kilat', 'Quick sprint');
  const sub = active ? `${tr('Soal', 'Question')} ${r.pos + 1}/${r.queue.length}`
    : fix ? `${r.misses.length} ${tr('perlu diulang', 'to practise')}` : tr('5 kata · ±2 menit', '5 words · ~2 min');
  return `<a class="sprint-link" href="#sprint"><span class="sp-seal" aria-hidden="true" lang="zh-CN">练</span>
    <span><b>${label}</b><small>HSK ${state.level} · ${sub}</small></span>${icon('arrow', 20)}</a>`;
}

function sprintChoices(word) {
  // Avoid near-identical answers such as 'to study, learn' and 'to learn'.
  const parts = w => gloss(w).toLowerCase().split(/[,;/]/).map(s => s.trim().replace(/^to /, ''));
  const choices = [word];
  const seen = new Set(parts(word));
  for (const w of shuffle(wordsAtLevel(word.level))) {
    const meanings = parts(w);
    if (w.hanzi === word.hanzi || meanings.some(s => seen.has(s))) continue;
    choices.push(w);
    meanings.forEach(s => seen.add(s));
    if (choices.length === 4) break;
  }
  return shuffle(choices);
}

function sprintRetry(r) {
  r.retry = true;
  r.queue = shuffle(r.misses);
  r.pos = 0;
  r.misses = [];
  saveState();
}

function renderSprint() {
  const tr = sprintText;
  let r = sprintRound();
  if (!r || (r.pos === r.queue.length && !r.misses.length)) r = sprintStart(r);
  if (r.pos === r.queue.length) sprintRetry(r);

  function show() {
    keyHandler = null;
    stopAudio();
    window.scrollTo(0, 0);
    const total = r.queue.length;
    const done = r.pos === total;
    const title = r.retry ? tr('Ulangi yang salah', 'Retry missed words') : tr('Latihan kilat', 'Quick sprint');
    const head = `<header class="sp-head"><h1 tabindex="-1">${title}</h1><a href="#home">${t('home')}</a></header>`;
    if (done) {
      const left = r.misses.length;
      view.innerHTML = `<div class="sprint">${head}<section class="card sp-summary">
        ${mascotSvg(left ? 'encourage' : 'cheer', 76)}
        <h2>${left ? tr('Hampir selesai!', 'Nearly there!') : tr('Semua benar!', 'All five correct!')}</h2>
        <p>${tr('Percobaan pertama', 'First try')}: <b>${r.first}/5</b> · +${r.first * 2} XP</p>
        ${r.retry ? `<p>${tr('Setelah diulang', 'After retries')}: ${5 - left}/5</p>` : ''}
        <button class="btn block" id="sp-more">${left ? tr(`Ulangi ${left} kata`, `Retry missed (${left})`) : tr('5 kata lagi', 'Another 5 words')} ${icon('arrow', 18)}</button>
        </section>${guideNextHtml()}
        <section class="card sp-list"><h2 class="h3">${tr('Dengarkan lagi', 'Listen again')}</h2>${r.words.map(h => {
          const w = BY_HANZI.get(h);
          return `<button data-say="${esc(h)}">${icon('sound', 18)}<span><b lang="zh-CN">${esc(h)}</b> ${esc(w.pinyin)}<small>${esc(gloss(w))}</small></span>${r.misses.includes(h) ? tr('Ulangi', 'Retry') : icon('check')}</button>`;
        }).join('')}</section></div>`;
      bindSay();
      bind('#sp-more', () => {
        if (left) sprintRetry(r);
        else r = sprintStart(r);
        show();
      });
      view.querySelector('h1').focus();
      return;
    }
    const word = BY_HANZI.get(r.queue[r.pos]);
    const reverse = (r.pos % 2 === 1) !== r.retry;
    const picked = BY_HANZI.get(r.picked);
    const correct = picked === word;
    const cue = reverse ? tr('Pilih kata Mandarin', 'Choose the Chinese word') : tr('Apa artinya?', 'What does it mean?');
    const meter = r.queue.map((h, i) => {
      const status = i < r.pos || (i === r.pos && picked) ? (r.misses.includes(h) ? 'miss' : 'hit') : i === r.pos ? 'now' : '';
      return `<i class="${status}"></i>`;
    }).join('');
    const choices = sprintChoices(word);
    const feedback = `${correct ? tr('Benar!', 'Correct!') : tr('Belum tepat', 'Not quite')} ${correct && !r.retry ? '· +2 XP' : ''}`;
    view.innerHTML = `<div class="sprint">${head}
      <div class="sp-count"><b>HSK ${word.level}</b><div aria-hidden="true">${meter}</div><b>${r.pos + 1} / ${total}</b></div>
      ${picked ? `<section class="card sp-feedback"><h2 class="${correct ? 'hit' : 'miss'}" tabindex="-1">${feedback}</h2>
        ${correct ? '' : `<p>${tr('Pilihanmu', 'You chose')}: ${zh(esc(picked.hanzi))} · ${esc(gloss(picked))}</p>`}
        ${wordCardHtml(word, false)}
        <button id="sp-next" class="btn block">${r.pos + 1 === total ? tr('Lihat hasil', 'See results') : tr('Lanjut', 'Next')} ${icon('arrow', 18)}</button>
        <div id="sp-example"></div></section>` : `
      <section class="card sp-prompt"><h2 tabindex="-1">${cue}</h2>
        ${reverse ? `<strong>${esc(gloss(word))}</strong>` : `<strong lang="zh-CN">${esc(word.hanzi)}</strong>
          <button class="btn ghost small" data-say="${esc(word.hanzi)}">${icon('sound', 18)} ${t('listen')}</button>`}
      </section>
      <div class="sp-options">${choices.map((w, i) => `<button class="option" data-index="${i}"><kbd>${i + 1}</kbd>${reverse ? zh(esc(w.hanzi)) : esc(gloss(w))}</button>`).join('')}</div>`}
      </div>`;
    if (picked) {
      // Reuse the learning card's native audio, source attribution and translation flags.
      const card = document.createElement('div');
      card.innerHTML = wordCardHtml(word);
      const example = card.querySelector('.example');
      if (example) {
        const credit = example.nextElementSibling;
        view.querySelector('#sp-example').append(example);
        if (credit) view.querySelector('#sp-example').append(credit);
      }
      bind('#sp-next', () => {
        r.pos++;
        r.picked = null;
        saveState();
        show();
      });
      announce(`${feedback} ${word.hanzi}, ${word.pinyin}, ${gloss(word)}`);
    } else {
      bind('[data-index]', el => {
        if (r.picked || !el.isConnected) return;
        r.picked = choices[Number(el.dataset.index)].hanzi;
        if (r.picked !== word.hanzi) r.misses.push(word.hanzi);
        if (!r.retry && r.picked === word.hanzi) {
          r.first++;
          addXP(2);
        } else saveState();
        show();
      });
    }
    bindSay();
    view.querySelector('h2').focus({ preventScroll: true });
    keyHandler = e => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!picked && /^[1-4]$/.test(e.key)) view.querySelector(`[data-index="${Number(e.key) - 1}"]`)?.click();
      if (picked && e.key === 'Enter' && !e.target.closest('button,a')) view.querySelector('#sp-next')?.click();
    };
  }
  show();
}
