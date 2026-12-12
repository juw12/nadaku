// HSK 6 mini drills run independently of a saved paper. Open answers are self-checked.
const SIX_SKILLS = [
  ['listen', 'Mendengar', 'Listening', 0, 3],
  ['book', 'Membaca', 'Reading', 3, 3],
  ['pen', 'Menulis', 'Writing', 6, 2],
  ['mic', 'HSKK · Bicara', 'HSKK · Speaking', 8, 3],
];
const SIX_DRILLS = [
  {
    title: ['Pilih pernyataan', 'Match the statement'],
    audio: ['摄影课的学费并不贵，我差点儿放弃，是因为老师讲得太快了。'],
    q: '哪句话符合录音内容？',
    options: ['他已经退课了。', '他很难跟上老师的进度。', '他觉得学费太高了。'], answer: 1,
    why: ['并不贵 menyangkal harga. 太快才是原因。', '并不贵 rules out cost. The teacher spoke too quickly.']
  },
  {
    title: ['Detail rekaman', 'Listen for details'],
    audio: ['原定周五举行的讲座推迟到了周日。', '时间还是下午两点，地点改在图书馆。'],
    q: '什么没有变化？', options: ['日期', '地点', '开始的时刻'], answer: 2,
    why: ['还是 berarti tetap pukul dua.', '还是 signals what stayed the same: 2 pm.']
  },
  {
    title: ['Wawancara', 'Interview'],
    audio: ['女：您开书店是为了赚钱吗？', '男：能维持经营就够了。我最希望的是让附近的孩子有个读书的地方。'],
    q: '店主最看重什么？', options: ['让孩子有地方看书', '扩大经营规模', '提高收入'], answer: 0,
    why: ['Dengarkan jawaban setelah 最希望.', 'The interviewer mentions money. Listen for the owner’s priority after 最希望.']
  },
  {
    title: ['Pilih kata', 'Word choice'], q: '为了防止类似事件再次发生，学校立即采取了有效的____。',
    options: ['现象', '措施', '态度'], answer: 1,
    why: ['采取措施 berarti mengambil tindakan.', '采取措施 is the fixed pairing for “take measures”.']
  },
  {
    title: ['Lengkapi kalimat', 'Sentence gap'], q: '以前，村民要走两个小时才能到镇上。____。这座桥把路程缩短到了二十分钟。',
    options: ['去年，河上建起了一座桥', '如今，镇上的商店更多了', '他从来没去过镇上'], answer: 0,
    why: ['这座桥 mengacu pada jembatan yang baru disebut.', '这座桥 needs a bridge introduced in the missing sentence.']
  },
  {
    title: ['Gagasan utama', 'Main idea'], q: '有人把每天坐在书桌前的时间当作努力的证明。可是，如果从不检查自己错在哪里，再长的学习时间也可能只是重复错误。作者强调什么？',
    options: ['学习必须有固定的地点', '时间越长越好', '反思比单纯延长时间更重要'], answer: 2,
    why: ['可是 menandai pendapat penulis.', '可是 introduces the author’s point: review mistakes, not just hours.']
  },
  {
    title: ['Pesan praktis', 'Practical writing'], q: '你因病不能参加明天的会议。给主管写两句话，请假并说明如何跟进。',
    model: '王经理，您好！我因病无法参加明天的会议，想向您请假。会后我会阅读会议记录，及时完成分配给我的任务。',
    why: ['Periksa sapaan, alasan, izin dan tindak lanjut.', 'Check for a greeting, reason, request and follow-up.']
  },
  {
    title: ['Argumen singkat', 'Essay argument'], q: '你认为线上学习能代替课堂学习吗？写出观点和一个具体的例子。',
    model: '我认为线上学习不能完全代替课堂学习。例如，学生练习发音时，老师当面示范口型，往往能帮助他们更快地纠正错误。',
    why: ['Hubungkan satu contoh konkret dengan pendapatmu.', 'Connect one specific example to your position.']
  },
  {
    title: ['Dengar & ceritakan', 'Listen & retell'],
    audio: ['小林上摄影课时跟不上老师的进度，差点儿放弃。', '后来她把问题记下来，下课后向老师请教。', '两个月后，她的作品入选了学校的摄影展。'],
    q: '听一遍，用自己的话复述这段话。',
    model: '小林觉得摄影课太难，想过放弃。后来她主动请教老师，结果两个月后，她的照片入选了校展。',
    why: ['Masalah → tindakan → hasil. Jangan menambah opini.', 'Problem → action → result. Don’t add your own opinion.']
  },
  {
    title: ['Cerita bergambar', 'Picture story'], picture: true,
    q: '把四幅图连成一个故事。小林遇到了什么困难？她是怎么解决的？',
    model: '小林想拍一张清楚的花朵照片，可是拍出来的照片很模糊。她向老师请教，学会了对焦。最后，她的作品在学校展出了。',
    why: ['Ceritakan keempat gambar sebagai satu kisah. Gunakan 可是、于是、最后.', 'Link all four pictures into one story with 可是, 于是 and 最后.']
  },
  {
    title: ['Jawab pertanyaan', 'Give an opinion'], q: '有人说，遇到困难时，自己解决比求助别人更好。你同意吗？',
    model: '我不完全同意。先独立思考很重要，但请教别人也能节省时间。比如，我学摄影时，老师几分钟就帮我找到了问题。',
    why: ['Pendapat → alasan → pengalaman pribadi.', 'Position → reason → personal example.']
  }
];

function sixLinks() {
  return `<nav class="six-links" aria-label="HSK 6 + HSKK">${SIX_SKILLS.map(([symbol, id, en, first]) =>
    `<a href="#skills/${first + 1}">${icon(symbol, 23)}<b>${sprintText(id, en)}</b></a>`).join('')}</nav>`;
}

// Four original illustrated panels, kept inline for offline use.
function sixPictures() {
  const flower = `<path d="M0 0V34M0 26Q-14 28-15 14Q-3 12 0 26M0 21Q12 21 13 10Q2 10 0 21" fill="#448162" stroke="#32644b" stroke-width="2"/>
    <path fill="#dc563b" d="M0 -6C-17 -27 -23 -1 -9 0C-30 13 -5 24 0 8C6 28 29 11 10 1C27 -12 5 -25 0 -6"/><circle r="6" fill="#ffd56b"/>`;
  const girl = `<path d="M25 104V81Q25 61 47 61T69 81V104" fill="#bd462f"/><circle cx="45" cy="43" r="22" fill="#302e38"/><circle cx="24" cy="35" r="10" fill="#302e38"/><circle cx="50" cy="48" r="16" fill="#f9c194"/><path d="M30 45Q39 17 66 39L49 35L43 46Z" fill="#302e38"/><circle cx="57" cy="47" r="2" fill="#302e38"/>`;
  const camera = `<rect x="58" y="54" width="36" height="24" rx="4" fill="#283747"/><rect x="66" y="49" width="15" height="7" rx="2" fill="#283747"/><circle cx="78" cy="66" r="10" fill="#9fd4da"/><circle cx="78" cy="66" r="6" fill="#384b59"/><circle cx="58" cy="73" r="6" fill="#f9c194"/>`;
  const scenes = [
    `<path fill="#a4cfa4" d="M0 76L55 67L160 84V104H0Z"/>${girl}${camera}<g transform="translate(127 51)">${flower}</g>`,
    `<rect x="28" y="12" width="106" height="82" rx="6" fill="#344352"/><rect x="35" y="20" width="92" height="66" fill="#a4cfa4"/><g transform="translate(81 49)" opacity=".55">${flower}<g transform="translate(9 3)">${flower}</g><g transform="translate(-8 1)">${flower}</g></g><text x="134" y="33" font-size="23" fill="#8c301b">?</text>`,
    `${girl}<g transform="translate(160 -5) scale(-1 1)"><path fill="#286779" d="M20 109V80Q20 60 45 60T70 80V109"/><circle cx="45" cy="44" r="19" fill="#efb88b"/><path d="M26 45Q24 18 49 22Q70 21 65 48L56 36L29 37Z" fill="#63564a"/><circle cx="39" cy="44" r="6" stroke="#303440" fill="none"/><path d="M43 44L60 42M54 78L77 66" stroke="#303440" stroke-width="3"/></g>${camera}<path d="M94 10H67V34H88L95 41Z" fill="white"/><circle cx="81" cy="22" r="8" stroke="#286779" fill="none"/><circle cx="81" cy="22" r="3" fill="#286779"/>`,
    `<path d="M80 15L109 2L138 15" fill="none" stroke="#7b5f4c"/><rect x="74" y="15" width="70" height="74" fill="white" stroke="#86523b" stroke-width="5"/><rect x="81" y="22" width="56" height="58" fill="#c9e1be"/><g transform="translate(109 46) scale(.85)">${flower}</g>${girl}<path d="M50 54Q55 59 60 54" fill="none" stroke="#823821"/><circle cx="137" cy="80" r="10" fill="#e7aa25"/>`
  ];
  const labels = sprintText(['Memotret bunga', 'Foto buram', 'Bertanya pada guru', 'Foto dipamerkan'], ['Photographing a flower', 'Blurry photo', 'Asking a teacher', 'Photo on display']);
  return `<div class="six-pics">${scenes.map((scene, i) => `<svg viewBox="0 0 160 104" role="img" aria-label="${i+1}. ${labels[i]}"><rect width="160" height="104" fill="${['#d5e8eb','#f5dfbe','#d0e4df','#f6e4c8'][i]}"/>${scene}<circle cx="13" cy="13" r="10" fill="#442e28"/><text x="13" y="17" font-size="13" text-anchor="middle" fill="white">${i+1}</text></svg>`).join('')}</div>`;
}

let sixTimer = null;
function stopSix() {
  clearInterval(sixTimer);
  if (view.querySelector('.six-drill')) {
    examPlayToken++;
    stopAudio();
  }
}

function renderSix(arg) {
  const tr = sprintText;
  const index = Number.isInteger(+arg) && +arg >= 1 && +arg <= SIX_DRILLS.length ? +arg - 1 : 0;
  const drill = SIX_DRILLS[index];
  const [, id, en, first, count] = SIX_SKILLS.find(([, , , start, size]) => index >= start && index < start + size);
  const speaking = first === 8;
  const part = index - first;
  const done = state.sixPractice || {};
  const next = (index + 1) % SIX_DRILLS.length;
  const title = task => tr(...task.title);
  const draft = state.sixDrafts?.[index] || '';
  view.innerHTML = `<div class="six-drill">
    <h1>HSK 6 · ${tr('Latihan singkat', 'Mini drills')}</h1>
    ${sixLinks()}
    <nav class="six-parts" aria-label="${tr(id, en)}">${SIX_DRILLS.slice(first, first + count).map((d, i) =>
      `<a href="#skills/${first+i+1}" ${i === part ? 'aria-current="step"' : ''}>${done[first+i] ? '✓ ' : ''}${i+1}. ${title(d)}</a>`).join('')}</nav>
    <section class="card six-task"><h2>${title(drill)}</h2>
    ${drill.picture ? sixPictures() : ''}
    ${drill.audio ? `<button class="btn block" id="six-audio">${icon('listen')} ${tr('Dengarkan', 'Play audio')}</button>
      <details class="hub-fold"><summary>${tr('Transkrip', 'Transcript')}</summary><p lang="zh-CN">${drill.audio.join('')}</p></details>` : ''}
    <p lang="zh-CN">${drill.q}</p>
    ${drill.options ? `<div class="options">${drill.options.map((option, i) => `<button class="option" data-six-answer="${i}" lang="zh-CN">${'ABC'[i]} · ${option}</button>`).join('')}</div>`
      : speaking ? `<p>${tr('Bicara selama 30 detik. Tidak direkam.', 'Speak aloud for 30 seconds. No recording.')}</p><button id="six-time" class="btn ghost block">${tr('Mulai', 'Start')} · 30 s</button>`
      : `<textarea id="six-writing" lang="zh-CN" rows="3" aria-label="${tr('Jawaban', 'Your answer')}" placeholder="${tr('Tulis 1–2 kalimat…', 'Write 1–2 sentences…')}">${esc(draft)}</textarea><output id="six-length"></output>`}
    ${!drill.options ? `<button class="btn block" id="six-compare">${tr('Bandingkan dengan contoh', 'Compare with a sample')}</button>` : ''}
    <div id="six-result" role="status"></div></section>
    <a href="${speaking ? `#exam/hskk-course/h6/${part+1}` : '#exam/course'}" class="btn ghost block">${icon('book')} ${tr('Pelajaran lengkap', 'Full lessons')}</a>
  </div>`;
  view.querySelectorAll('.six-links a')[SIX_SKILLS.findIndex(row => row[3] === first)].setAttribute('aria-current', 'true');
  const audio = view.querySelector('#six-audio');
  if (audio) {
    audio.onclick = () => {
      stopAudio();
      const token = ++examPlayToken;
      audio.textContent = tr('Putar ulang', 'Replay');
      speakExamLines(drill.audio, 6, token, () => {});
    };
  }
  const input = view.querySelector('#six-writing');
  if (input) {
    const update = () => {
      view.querySelector('#six-length').textContent = `${[...input.value.trim()].length} ${tr('karakter', 'characters')}`;
    };
    update();
    input.oninput = () => {
      state.sixDrafts ||= {};
      state.sixDrafts[index] = input.value;
      update();
      saveState();
    };
  }
  const timer = view.querySelector('#six-time');
  if (timer) {
    timer.onclick = () => {
      stopSix();
      const end = Date.now() + 30000;
      timer.textContent = '30 s';
      sixTimer = setInterval(() => {
        const left = Math.ceil((end - Date.now()) / 1000);
        timer.textContent = left > 0 ? `${left} s` : tr('Waktu habis · Ulangi', 'Time’s up · Try again');
        if (left <= 0) clearInterval(sixTimer);
      }, 250);
    };
  }
  const result = view.querySelector('#six-result');
  function feedback(selected) {
    stopSix();
    const closed = Boolean(drill.options);
    const correct = selected === drill.answer;
    const answer = closed ? drill.options[drill.answer] : drill.model;
    const heading = closed ? (correct ? tr('Benar', 'Correct') : tr('Jawaban yang benar', 'Correct answer')) : tr('Contoh jawaban', 'Sample answer');
    result.innerHTML = `<h3>${heading}</h3><p lang="zh-CN">${answer}</p><p>${tr(...drill.why)}</p>
      ${closed ? '' : `<button class="btn ghost block" id="six-done">${tr('Sudah saya cek', 'I checked my answer')}</button>`}
      <a class="btn block" href="#skills/${next+1}">${tr('Berikutnya', 'Next')}: ${title(SIX_DRILLS[next])} ${icon('arrow', 16)}</a>`;
    const mark = () => {
      state.sixPractice ||= {};
      state.sixPractice[index] = true;
      saveState();
      const tab = view.querySelector('.six-parts [aria-current]');
      if (!tab.textContent.includes('✓')) tab.prepend('✓ ');
    };
    if (closed) {
      view.querySelectorAll('[data-six-answer]').forEach((button, i) => {
        button.disabled = true;
        if (i === drill.answer) button.classList.add('correct');
        else if (i === selected) button.classList.add('wrong');
      });
      if (correct) mark();
      else {
        const retry = document.createElement('button');
        retry.className = 'btn ghost block';
        retry.textContent = tr('Ulangi', 'Retry');
        retry.onclick = () => route();
        result.insertBefore(retry, result.lastElementChild);
      }
    } else {
      view.querySelector('#six-compare').hidden = true;
      view.querySelector('#six-done').onclick = event => {
        mark();
        event.currentTarget.textContent = '✓ ' + tr('Selesai', 'Done');
        event.currentTarget.disabled = true;
      };
    }
    result.scrollIntoView({block: 'nearest'});
  }
  bind('[data-six-answer]', button => feedback(Number(button.dataset.sixAnswer)));
  bind('#six-compare', () => feedback());
}
