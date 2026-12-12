/* Nadaku self-tests — run with index.html?test=1 (headless Chrome in CI). */
"use strict";

(async function runSelfTests() {
  const results = [];
  const check = (name, condition, detail = "") => {
    results.push({ name, pass: Boolean(condition), detail: String(detail) });
    console.log(`CHECK ${results.length} ${condition ? "PASS" : "FAIL"} ${name}`);
  };
  const HAN = /[\u4e00-\u9fff]/g;

  // ---------- v4: personal schedule (maximum-likelihood stability scale) ----------
  {
    const rng = seededRng(42);
    const synthetic = (trueScale, count) => {
      const log = [];
      for (let i = 0; i < count; i += 1) {
        const base = 0.5 + rng() * 0.49;
        const x = Math.pow(base, -2) - 1;
        const personal = Math.pow(1 + x / trueScale, -0.5);
        log.push([i, "我", rng() < personal ? 3 : 1, personal, base]);
      }
      return log;
    };
    const weak = fitStabilityScale(synthetic(0.6, 800));
    check("personal schedule: recovers a weaker memory (true 0.60×) from 800 reviews", Math.abs(weak.k - 0.6) < 0.12 && weak.after < weak.before, `k=${weak.k.toFixed(3)} raw=${weak.raw.toFixed(3)} loss ${weak.before.toFixed(3)}→${weak.after.toFixed(3)}`);
    const typical = fitStabilityScale(synthetic(1, 800));
    check("personal schedule: stays near 1.0× for a learner who matches the model", typical.k > 0.85 && typical.k < 1.15, `k=${typical.k.toFixed(3)}`);
    const tiny = fitStabilityScale(synthetic(0.4, 30));
    check("personal schedule: needs ≥ 50 reviews before changing anything", tiny.k === 1 && tiny.n === 30, `n=${tiny.n} k=${tiny.k}`);
    const keepScale = state.stabilityScale;
    const now = Date.UTC(2026, 0, 1);
    const mature = { s: 30, d: 5, reps: 4, lapses: 0, last: now - 30 * DAY, due: now };
    state.stabilityScale = 1;
    const standard = schedule(mature, 3, now).due - now;
    state.stabilityScale = 2;
    const stronger = schedule(mature, 3, now).due - now;
    state.stabilityScale = keepScale;
    check("personal schedule: a 2× stronger memory gets ~2× longer intervals", Math.abs(stronger / standard - 2) < 0.05, `${Math.round(standard / DAY)}d → ${Math.round(stronger / DAY)}d`);
  }

  // ---------- v4: tone sandhi when joining native syllable recordings ----------
  {
    const composed = VOCAB.filter((w) => typeof w.audio === "string" && w.audio && syllablesOf(w).length >= 2);
    const threeThree = composed.filter((w) => toneOf(syllablesOf(w)[0]) === 3 && toneOf(syllablesOf(w)[1]) === 3 && w.audio.split("|")[0].startsWith("s/"));
    const wrong = threeThree.filter((w) => !/2~?$/.test(w.audio.split("|")[0]));
    check("tone sandhi: 3rd+3rd-tone words play the first syllable as 2nd tone", threeThree.length > 0 && wrong.length === 0, `${threeThree.length} words; wrong: ${wrong.slice(0, 4).map((w) => w.hanzi).join(" ")}`);
  }

  // ---------- v4: content for Indonesian speakers ----------
  {
    check("15 Hokkien→Indonesian loanwords, each with source, Mandarin, pinyin and meaning", LOANWORDS.length === 15 && LOANWORDS.every((w) => w.indo && w.src && w.hok && w.zh && w.py && w.id && w.en), LOANWORDS.length);
    const pinyinMismatch = LOANWORDS.filter((w) => {
      const word = BY_HANZI.get(w.zh);
      return (word && word.pinyin !== w.py) || w.py.split(" ").length !== [...w.zh].length;
    });
    check("loanword pinyin matches the HSK list and has one syllable per character", pinyinMismatch.length === 0, pinyinMismatch.map((w) => w.indo).join(" "));
    const unplayable = LOANWORDS.filter((w) => !(BY_HANZI.get(w.zh)?.audio || SENTENCE_AUDIO[w.zh]));
    check("every loanword can be played offline with native audio", unplayable.length === 0, unplayable.map((w) => w.zh).join(" "));
    const trapWords = PINYIN_TRAPS.flatMap((trap) => trap.words);
    const missingTrap = trapWords.filter((h) => !BY_HANZI.get(h)?.audio);
    check("11 pinyin traps; every example word is an HSK word with native audio", PINYIN_TRAPS.length === 11 && missingTrap.length === 0, missingTrap.join(" "));
  }

  // ---------- v4: badges ----------
  {
    const keepCards = state.cards;
    state.cards = Object.fromEntries(VOCAB.slice(0, 12).map((w) => [w.hanzi, { s: 1, d: 5, reps: 1, lapses: 0, last: Date.now(), due: Date.now() }]));
    const earned = earnedBadges();
    state.cards = keepCards;
    check("badges: learning 12 words earns the 10-word badge (and not the 50)", earned.includes("words-10") && !earned.includes("words-50"), earned.join(","));
  }

  // ---------- Data integrity ----------
  check("5,363 HSK 3.0 words (levels 1-6)", VOCAB.length === 5363, VOCAB.length);
  const levelCounts = LEVELS.map((lv) => wordsAtLevel(lv).length).join(",");
  check("level sizes match HSK 3.0 (506,750,953,972,1059,1123)", levelCounts === "506,750,953,972,1059,1123", levelCounts);
  const misaligned = VOCAB.filter((w) => (w.hanzi.match(HAN) || []).length !== syllablesOf(w).length);
  check("every word: characters == pinyin syllables", misaligned.length === 0, misaligned.slice(0, 5).map((w) => w.hanzi).join(" "));
  const multiMark = VOCAB.filter((w) => syllablesOf(w).some((s) => [...s.normalize("NFC")].filter((c) => TONE_MARKS[c.toLowerCase()]).length > 1));
  check("every syllable has at most one tone mark", multiMark.length === 0, multiMark.slice(0, 5).map((w) => w.hanzi).join(" "));
  check("hanzi are unique", new Set(VOCAB.map((w) => w.hanzi)).size === VOCAB.length);
  const noGloss = VOCAB.filter((w) => !w.id || !w.en);
  check("every word has Indonesian + English gloss", noGloss.length === 0, noGloss.slice(0, 5).map((w) => w.hanzi).join(" "));
  const junk = VOCAB.filter((w) => /^(?:\(?marga|varian|nama keluarga|singkatan|lihat )/i.test(w.id) || /^(?:varian|singkatan|lihat)(?: dari)?$/i.test(w.id));
  check("no surname/variant/truncated glosses (common-sense meaning first)", junk.length === 0, junk.slice(0, 6).map((w) => `${w.hanzi}:${w.id}`).join(" | "));
  const coreSense = { 时: "waktu", 过: "lewat", 中: "dalam", 车: "mobil", 高: "tinggi", 被: "pasif", 新: "baru" };
  const wrongSense = Object.entries(coreSense).filter(([h, k]) => !BY_HANZI.get(h).id.includes(k));
  check("core words carry their everyday meaning (spot check of 7)", wrongSense.length === 0, wrongSense.map(([h]) => `${h}:${BY_HANZI.get(h).id}`).join(" | "));
  const noAudio = VOCAB.filter((w) => !w.audio);
  check("every word has an offline native-audio plan", noAudio.length === 0, `${noAudio.length} missing: ${noAudio.slice(0, 8).map((w) => w.hanzi).join(" ")}`);
  const recorded = VOCAB.filter((w) => w.audio === 1).length;
  check("≥ 75% of words have a whole-word native recording", recorded / VOCAB.length >= 0.75, `${recorded}/${VOCAB.length}`);
  check("every example belongs to a vocab word", Object.keys(EXAMPLES).every((k) => BY_HANZI.has(k)));
  check("≥ 100 example sentences with Indonesian translation", Object.values(EXAMPLES).filter((e) => e[2]).length >= 100, Object.keys(EXAMPLES).length);
  const sentenceTexts = [...Object.values(EXAMPLES).map((e) => e[0]), ...SCENARIOS.flatMap((s) => [s.end[0], ...s.steps.flatMap((st) => [st.bot[0], ...st.replies.map((r) => r.zh)])])];
  const noPlan = sentenceTexts.filter((s) => !SENTENCE_AUDIO[s]);
  check("every sentence has an offline syllable-audio plan", noPlan.length === 0, noPlan.slice(0, 3).join(" | "));
  check("every roleplay step has exactly 1 correct reply of 3", SCENARIOS.every((s) => s.steps.every((st) => st.replies.length === 3 && st.replies.filter((r) => r.ok).length === 1)));

  // ---------- Tone parsing ----------
  check("toneOf: mā má mǎ mà ma → 1 2 3 4 5", ["mā", "má", "mǎ", "mà", "ma"].map(toneOf).join() === "1,2,3,4,5");
  check("toneOf handles ü (nǚ=3, lǜ=4)", toneOf("nǚ") === 3 && toneOf("lǜ") === 4);
  check("stripTone: Zhōng→Zhong, nǚ→nü", stripTone("Zhōng") === "Zhong" && stripTone("nǚ") === "nü");

  // ---------- FSRS-4.5 ----------
  const t0 = Date.UTC(2026, 0, 1);
  const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;
  check("R(t = S) = 90% exactly (FSRS forgetting curve)", near(fsrsRetrievability(5, 5), 0.9));
  check("interval at 90% target retention equals stability", near(fsrsInterval(7.3), 7.3));
  const g1 = schedule(null, 3, t0);
  check("new card + Good → S = w2 = 3.7145, due in 4 days", near(g1.s, 3.7145) && g1.due === t0 + 4 * DAY, `S=${g1.s}`);
  check("new card initial difficulty D0(Good) = w4 = 5.1618", near(g1.d, 5.1618));
  const g2 = schedule(g1, 3, g1.due);
  check("second Good grows stability (S2 > S1)", g2.s > g1.s * 1.5, `S2=${g2.s.toFixed(2)}`);
  const lapse = schedule(g2, 1, g2.due);
  check("Again → relearn in 10 min, lapse counted, stability drops", lapse.due - g2.due === 10 * MINUTE && lapse.lapses === 1 && lapse.s < g2.s);
  const hard = schedule(g2, 2, g2.due);
  const good = schedule(g2, 3, g2.due);
  const easy = schedule(g2, 4, g2.due);
  check("stability order after review: Hard < Good < Easy", hard.s < good.s && good.s < easy.s, `${hard.s.toFixed(1)} < ${good.s.toFixed(1)} < ${easy.s.toFixed(1)}`);
  let walk = g1;
  const rng = seededRng(3);
  let dOk = true;
  for (let i = 0; i < 200; i += 1) {
    walk = schedule(walk, 1 + Math.floor(rng() * 4), walk.due + rng() * 3 * DAY);
    dOk = dOk && walk.d >= 1 && walk.d <= 10 && walk.s > 0 && Number.isFinite(walk.s);
  }
  check("difficulty stays in [1,10] and stability finite over 200 random reviews", dOk);
  check("retention decays monotonically", retention(g2, g2.due + DAY) < retention(g2, g2.due) && retention(g2, g2.last) === 1);

  // Consistency simulation: if memory truly follows the model, reviewing on schedule yields ≈90% recall.
  {
    const sim = seededRng(11);
    let reviews = 0;
    let recalled = 0;
    for (let c = 0; c < 400; c += 1) {
      let card = schedule(null, 3, 0);
      while (card.due < 180 * DAY) {
        const now = card.due;
        const p = retention(card, now);
        const ok = sim() < p;
        reviews += 1;
        recalled += ok ? 1 : 0;
        card = schedule(card, ok ? 3 : 1, now);
        if (!ok) {
          card = schedule(card, 3, card.due);
        }
      }
    }
    const rate = recalled / reviews;
    check("simulation: scheduled reviews hit the 90% retention target (±3%)", Math.abs(rate - 0.9) < 0.03, `${(rate * 100).toFixed(1)}% over ${reviews} reviews`);
  }

  // ---------- Calibration ----------
  {
    const sim = seededRng(5);
    const goodLog = [];
    const badLog = [];
    for (let i = 0; i < 4000; i += 1) {
      const p = 0.4 + 0.6 * sim();
      goodLog.push([i, "我", sim() < p ? 3 : 1, p]);
      badLog.push([i, "我", sim() < 0.7 ? 3 : 1, 0.96]);
    }
    const goodCal = calibration(goodLog);
    const badCal = calibration(badLog);
    check("calibration: well-calibrated log → ECE < 3%", goodCal.ece < 0.03, `${(goodCal.ece * 100).toFixed(1)}%`);
    check("calibration: over-confident log → ECE > 20%", badCal.ece > 0.2, `${(badCal.ece * 100).toFixed(1)}%`);
  }

  // ---------- Pitch tracking & tone classification ----------
  {
    const sr = 16000;
    const synth = (contour, seconds = 0.6, noise = 0.02) => {
      const n = Math.floor(sr * seconds);
      const out = new Float32Array(n);
      const nrng = seededRng(9);
      let phase = 0;
      for (let i = 0; i < n; i += 1) {
        const f = contour(i / n);
        phase += (2 * Math.PI * f) / sr;
        out[i] = 0.5 * Math.sin(phase) + 0.25 * Math.sin(2 * phase) + 0.12 * Math.sin(3 * phase) + noise * (nrng() - 0.5);
      }
      return out;
    };
    const flat = synth(() => 220);
    const est = detectPitch(flat.subarray(2000, 3024), sr);
    check("pitch detector: 220 Hz tone estimated within 2%", Math.abs(est - 220) / 220 < 0.02, `${est.toFixed(1)} Hz`);
    const tones = {
      1: (x) => 240 + 4 * Math.sin(x * 6),
      2: (x) => 170 + 110 * x,
      3: (x) => 210 - 260 * x * (1 - x) * 1.6 + 40 * x,
      4: (x) => 300 - 150 * x,
    };
    const got = [1, 2, 3, 4].map((tn) => classifyTone(pitchTrack(synth(tones[tn]), sr)).tone);
    check("tone classifier: synthetic tones 1-4 recognised", got.join() === "1,2,3,4", `got ${got.join(",")}`);
    const male = [1, 2, 3, 4].map((tn) => classifyTone(pitchTrack(synth((x) => tones[tn](x) * 0.55), sr)).tone);
    check("tone classifier works for a low (male) voice too", male.join() === "1,2,3,4", `got ${male.join(",")}`);
    check("silence → no tone detected", classifyTone(pitchTrack(new Float32Array(sr), sr)).tone === 0);
  }

  // ---------- Stroke-order matching (real Make Me a Hanzi data) ----------
  {
    const data = await loadStrokes("我");
    check("stroke data loads offline for 我 (7 strokes)", data && data.s.length === 7, data ? data.s.length : "none");
    if (data) {
      check("each correct stroke (its median) is accepted", data.m.every((m) => strokeMatches(m, m)));
      const reversed = data.m.filter((m) => pathLength(m) > 200);
      check("strokes drawn backwards are rejected", reversed.every((m) => !strokeMatches([...m].reverse(), m)), `${reversed.length} long strokes`);
      let wrongAccepted = 0;
      for (let i = 0; i < data.m.length - 1; i += 1) {
        if (strokeMatches(data.m[i + 1], data.m[i])) {
          wrongAccepted += 1;
        }
      }
      check("next stroke drawn out of order is rejected", wrongAccepted === 0, `${wrongAccepted} accepted`);
      const shaky = data.m.map((m) => m.map(([x, y], k) => [x + 25 * Math.sin(k), y + 25 * Math.cos(k)]));
      check("slightly shaky handwriting is still accepted", shaky.every((m, i) => strokeMatches(m, data.m[i])));
      check("a scribble in the wrong corner is rejected", !strokeMatches([[50, 850], [120, 820], [60, 780]], data.m[0]));
    }
    const sample = ["永", "爱", "国", "谢", "鼻"];
    const loaded = await Promise.all(sample.map(loadStrokes));
    check("stroke data present for sample characters", loaded.every(Boolean), sample.filter((_, i) => !loaded[i]).join(""));
  }

  // ---------- Quiz generation, every level ----------
  for (const lv of LEVELS) {
    const quiz = generateQuiz(10, seededRng(40 + lv), lv, true);
    const okAnswer = quiz.every((q) => q.options.includes(q.answer));
    const distinct = quiz.every((q) => new Set(q.options).size === 4);
    const unambiguous = quiz.filter((q) => q.type !== "tone").every((q) => {
      const ids = q.options.map((o) => o.id);
      const ens = q.options.map((o) => o.en);
      const pys = q.options.map((o) => o.pinyin);
      return new Set(ids).size === 4 && new Set(ens).size === 4 && new Set(pys).size === 4;
    });
    check(`HSK ${lv} quiz: 10 questions, answer present, 4 distinct unambiguous options`, quiz.length === 10 && okAnswer && distinct && unambiguous);
  }

  // ---------- Shadowing (offline speaking) ----------
  {
    const sr = 16000;
    const speech = new Float32Array(sr);
    let phase = 0;
    for (let i = 0; i < sr; i += 1) {
      phase += (2 * Math.PI * (200 + 40 * i / sr)) / sr;
      speech[i] = i > sr * 0.2 && i < sr * 0.8 ? 0.4 * Math.sin(phase) + 0.15 * Math.sin(2 * phase) : 0;
    }
    const voiced = voicedSeconds(speech, sr);
    check("shadowing: voiced-speech length measured within 0.1 s (0.6 s tone in 1 s clip)", Math.abs(voiced - 0.6) < 0.1, `${voiced.toFixed(2)} s`);
    const wav = encodeWav(speech, sr);
    check("shadowing: recording encoded as playable 16-bit WAV", wav.size === 44 + sr * 2 && wav.type === "audio/wav", wav.size);
    check("speech recognition is opt-in (off by default → no network use)", defaultState().onlineSpeech === false);
  }

  // ---------- Screens, writing flow, accessibility ----------
  const saved = JSON.stringify(state);
  seedDemo();
  const screenErrors = [];
  const unnamed = [];
  for (const screen of ["home", "vocab", "learn", "review", "practice", "tones", "tones/speak", "write/我", "talk", "talk/1", "exam", "stats", "me", "indo"]) {
    try {
      location.hash = screen;
      route();
      if (!view.innerHTML.trim()) {
        screenErrors.push(`${screen}: empty`);
      }
      document.querySelectorAll("button, a").forEach((el) => {
        const name = (el.getAttribute("aria-label") || el.textContent || "").trim();
        if (!name) {
          unnamed.push(`${screen}:${el.id || el.className}`);
        }
      });
      if (document.documentElement.scrollWidth > window.innerWidth + 1) {
        screenErrors.push(`${screen}: horizontal overflow`);
      }
    } catch (err) {
      screenErrors.push(`${screen}: ${err.message}`);
    }
  }
  check("all 13 screens render without errors or horizontal overflow", screenErrors.length === 0, screenErrors.join("; "));
  check("every button and link has an accessible name", unnamed.length === 0, unnamed.slice(0, 5).join(", "));
  const untagged = [];
  for (const screen of ["vocab", "learn", "talk/0", "exam"]) {
    location.hash = screen;
    route();
    const walker = document.createTreeWalker(view, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (/[\u4e00-\u9fff]/.test(node.textContent) && !node.parentElement.closest('[lang="zh-CN"]')) {
        untagged.push(`${screen}: ${node.textContent.trim().slice(0, 12)}`);
      }
    }
  }
  check("all visible Chinese text is marked lang=zh-CN for screen readers", untagged.length === 0, untagged.slice(0, 4).join(" | "));

  // writing flow end-to-end with real strokes
  location.hash = "write/我";
  route();
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (window.__writeTest) {
    const { data, submitStroke } = window.__writeTest;
    submitStroke([[500, 500], [510, 505]]);
    data.m.forEach((m) => submitStroke(m));
    const st = window.__writeTest.state();
    check("writing flow: wrong stroke counted, then all 7 strokes accepted in order", st.strokeIndex === 7 && st.misses === 1 && st.firstTry === 6, JSON.stringify(st));
  } else {
    check("writing flow: wrong stroke counted, then all 7 strokes accepted in order", false, "writer did not load");
  }

  // colour contrast (WCAG AA 4.5:1 for normal text)
  const lum = (hex) => {
    const c = hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  const css = getComputedStyle(document.documentElement);
  const v = (name) => css.getPropertyValue(name).trim();
  const pairs = [["--muted", "--bg"], ["--muted", "--card"], ["--ink", "--bg"], ["#ffffff", "--red"], ["#ffffff", "--ink"], ["#ffffff", "#b45309"], ["#ffffff", "#b91c1c"], ["#ffffff", "#1f7a4c"], ["#ffffff", "#2a50a8"], ["--red", "#fff1ea"]];
  const lowContrast = pairs.map(([a, b]) => [a, b, ratio(a.startsWith("#") ? a : v(a), b.startsWith("#") ? b : v(b))]).filter(([, , r]) => r < 4.5);
  check("text colour pairs meet WCAG AA (≥ 4.5:1)", lowContrast.length === 0, lowContrast.map(([a, b, r]) => `${a}/${b}=${r.toFixed(2)}`).join(", "));

  // dark theme contrast
  document.documentElement.dataset.theme = "dark";
  const darkCss = getComputedStyle(document.documentElement);
  const dv = (name) => darkCss.getPropertyValue(name).trim();
  const darkPairs = [["--ink", "--bg"], ["--ink", "--card"], ["--muted", "--bg"], ["--muted", "--card"], ["--red", "--card"], ["--red-dark", "--soft"], ["--ok-ink", "--ok-bg"], ["--blue-ink", "--blue-bg"], ["#ffffff", "--solid"], ["--ink", "--surface"]];
  const darkLow = darkPairs.map(([a, b]) => [a, b, ratio(a.startsWith("#") ? a : dv(a), b.startsWith("#") ? b : dv(b))]).filter(([, , r]) => r < 4.5);
  delete document.documentElement.dataset.theme;
  applyTheme();
  check("dark theme: text colour pairs meet WCAG AA (≥ 4.5:1)", darkLow.length === 0, darkLow.map(([a, b, r]) => `${a}/${b}=${r.toFixed(2)}`).join(", "));

  // ---------- v5: Tatoeba examples, reading fixes, mascot, pilot tone log ----------
  {
    const keys = Object.keys(TATOEBA);
    check("Tatoeba: ≥ 3,500 HSK words have a real example sentence", keys.length >= 3500, keys.length);
    const badLevel = [];
    const badJoin = [];
    const badPinyin = [];
    let rowCount = 0;
    for (const [hanzi, rows] of Object.entries(TATOEBA)) {
      const target = BY_HANZI.get(hanzi);
      for (const row of rows) {
        rowCount += 1;
        const tokens = row[5].split(" ");
        if (!target || !tokens.includes(hanzi) || tokens.some((tok) => !BY_HANZI.get(tok) || BY_HANZI.get(tok).level > target.level)) {
          badLevel.push(`${hanzi}:${row[0]}`);
        }
        if (tokens.join("") !== (row[0].match(HAN) || []).join("")) {
          badJoin.push(row[0]);
        }
        const flat = row[1].toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, "");
        const missing = tokens.filter((tok) => tok.length > 1 && !flat.includes(BY_HANZI.get(tok).pinyin.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, "")));
        if (missing.length) {
          badPinyin.push(`${row[0]}(${missing.join(",")})`);
        }
      }
    }
    check(`Tatoeba: every sentence uses only HSK words at or below the target word's level (${rowCount} rows)`, badLevel.length === 0, badLevel.slice(0, 4).join(" | "));
    check("Tatoeba: word segmentation covers every character of the sentence", badJoin.length === 0, badJoin.slice(0, 4).join(" | "));
    check("Tatoeba: sentence pinyin contains each multi-character word's verified pinyin", badPinyin.length === 0, badPinyin.slice(0, 4).join(" | "));
    const noCredit = Object.values(TATOEBA).flat().filter((row) => !(row[4] > 0) || !(row[2] || row[3]));
    check("Tatoeba: every row keeps its sentence id (attribution) and a translation", noCredit.length === 0, noCredit.length);

    const ex = exampleFor(BY_HANZI.get("该"));
    check("exampleFor falls back to Tatoeba when there is no hand-written example", ex && ex[4] > 0 && ex[0].includes("该"), ex && ex[0]);
    const hand = Object.keys(EXAMPLES)[0];
    check("exampleFor prefers the hand-written example", exampleFor(BY_HANZI.get(hand))[0] === EXAMPLES[hand][0], hand);

    const sample = Object.values(TATOEBA).flat().slice(0, 300);
    const unvoiced = sample.filter((row) => !composedSentencePlan(row[0]));
    check("Tatoeba sentences get native audio chained from their words (300 sampled)", unvoiced.length === 0, unvoiced.slice(0, 3).map((r) => r[0]).join(" "));

    const allRows = Object.values(TATOEBA).flat();
    const noIndonesian = allRows.filter((row) => !row[2]);
    const machineRows = allRows.filter((row) => row[6] === 1);
    check("every example sentence has an Indonesian translation (human first, machine ones flagged)", noIndonesian.length === 0 && machineRows.length > 0 && machineRows.length < allRows.length, `${allRows.length - machineRows.length} human, ${machineRows.length} MT, ${noIndonesian.length} missing`);
    const keepLang = state.lang;
    state.lang = "id";
    const mtHtml = exampleTranslation(machineRows[0]);
    const humanHtml = exampleTranslation(allRows.find((row) => row[2] && row[6] !== 1));
    state.lang = keepLang;
    check("machine-translated Indonesian is labelled MT, human translations are not", mtHtml.includes(">MT<") && !humanHtml.includes(">MT<"), mtHtml.slice(0, 80));
  }
  {
    const expected = { "没": ["méi", ""], "吧": ["ba", ""], "行": ["xíng", ""], "雨": ["yǔ", "hujan"], "胖": ["pàng", "gemuk"], "重": ["zhòng", "berat"], "老公": ["lǎo gōng", "suami"] };
    const wrong = Object.entries(expected).filter(([h, [py, idWord]]) => {
      const word = BY_HANZI.get(h);
      return !word || word.pinyin !== py || (idWord && !word.id.includes(idWord));
    });
    check("v5 reading fixes: 没 méi, 吧 ba, 行 xíng, 雨 yǔ (hujan), 胖 pàng, 重 zhòng, 老公 suami", wrong.length === 0, wrong.map(([h]) => `${h}:${BY_HANZI.get(h)?.pinyin}/${BY_HANZI.get(h)?.id}`).join(" | "));
    check("老公 no longer glossed as 'eunuch'", !/eunuch|kasim/i.test(BY_HANZI.get("老公").en + BY_HANZI.get("老公").id), BY_HANZI.get("老公").en);
  }
  {
    const moods = ["happy", "cheer", "think", "encourage"];
    const host = document.createElement("div");
    host.innerHTML = moods.map((m) => mascotSvg(m, 48)).join("");
    const svgs = host.querySelectorAll("svg.mascot");
    check("mascot Nada renders an SVG for each of 4 moods", svgs.length === 4 && [...svgs].every((s) => s.getAttribute("aria-hidden") === "true"), svgs.length);
    const keepLang = state.lang;
    const lineKinds = ["welcome", "done", "perfect", "tryAgain", "noDue"];
    const empty = [];
    for (const lang of ["id", "en"]) {
      state.lang = lang;
      lineKinds.forEach((kind) => {
        if (MASCOT_LINES[lang][kind] && !mascotLine(kind)) {
          empty.push(`${lang}.${kind}`);
        }
      });
    }
    state.lang = keepLang;
    const kindsId = Object.keys(MASCOT_LINES.id).sort().join();
    const kindsEn = Object.keys(MASCOT_LINES.en).sort().join();
    check("mascot lines exist in both languages with the same moments", kindsId === kindsEn && empty.length === 0, `${kindsId} vs ${kindsEn} ${empty.join(" ")}`);
  }
  {
    const csv = toneLogCsv([[Date.UTC(2026, 0, 2), "妈", "ma1", 1, 1], [Date.UTC(2026, 0, 2, 0, 1), "马", "ma3", 3, 2]]);
    const rows = csv.split("\n");
    check("tone practice CSV: header + one row per attempt with a match flag", rows.length === 3 && rows[0].startsWith("timestamp,") && rows[1].endsWith(",1,1,1") && rows[2].endsWith(",3,2,0"), rows.join(" / "));
    const keepLog = state.toneLog;
    state.toneLog = new Array(TONE_LOG_MAX).fill([0, "妈", "ma1", 1, 1]);
    logToneAttempt(BY_HANZI.get("妈") || { hanzi: "妈", pinyin: "mā" }, 1, { tone: 1 });
    const capped = state.toneLog.length === TONE_LOG_MAX && state.toneLog[TONE_LOG_MAX - 1][1] === "妈" && state.toneLog[TONE_LOG_MAX - 1][0] > 0;
    state.toneLog = keepLog;
    check(`tone practice log is capped at ${TONE_LOG_MAX} attempts (oldest dropped)`, capped, "");
  }

  {
    // v6: professional UI, no emoji anywhere on screen
    const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{1F1E6}-\u{1F1FF}]/u;
    const routes = ["home", "vocab", "practice", "tones/hear", "tones/speak", "write", "talk", "exam", "me", "stats", "indo"];
    const keepHash = location.hash;
    const withEmoji = [];
    for (const r of routes) {
      location.hash = r;
      route();
      const visible = document.getElementById("app").innerText;
      const match = visible.match(EMOJI);
      if (match) {
        withEmoji.push(`${r}:${match[0]}`);
      }
    }
    location.hash = keepHash;
    check("no emoji on any of 11 screens (line icons only)", withEmoji.length === 0, withEmoji.join(" "));
    const twoChar = BY_HANZI.get("促进");
    const host = document.createElement("div");
    host.innerHTML = wordCardHtml(twoChar);
    const cells = host.querySelectorAll('.hanzi-big [class^="t"]');
    check("word card draws one practice-grid cell per character", cells.length === 2 && host.querySelector(".hanzi-big").dataset.len === "2", cells.length);
  }


  {
    // v7: HSK mock exam - paper structure, item validity, scoring, routes
    await loadExamData();

    // v11.1: without a Chinese voice, listening plays the recorded words as one trimmed, gapless timeline
    const listenLine = "我明天下午去商店买东西";
    const listenClips = wordClipsFor(listenLine);
    const wordStarts = listenClips.filter((clip) => clip.wordStart).length;
    check("exam audio: recorded clips mark where each word starts (syllables inside a word stay joined)",
      listenClips.length >= 7 && wordStarts === 7, `${listenClips.length} clips, ${wordStarts} word starts`);
    const synthRate = 22050;
    const synth = new OfflineAudioContext(1, synthRate, synthRate).createBuffer(1, synthRate, synthRate);
    const synthData = synth.getChannelData(0);
    for (let i = Math.round(0.3 * synthRate); i < Math.round(0.7 * synthRate); i += 1) {
      synthData[i] = 0.5 * Math.sin(i * 0.2);
    }
    const bounds = speechBounds(synth);
    check("exam audio: silence is trimmed from both edges of a clip, onset and tail kept",
      Math.abs(bounds.start - 0.28) < 0.02 && Math.abs(bounds.end - 0.75) < 0.02, `${bounds.start.toFixed(3)}..${bounds.end.toFixed(3)} s`);
    if (location.protocol === "file:") {
      check("exam audio: gapless timeline (skipped: file:// cannot fetch clips, old player is used)", true, "file://");
    } else {
      const decoded = await Promise.all(listenClips.map((clip) => loadExamClip(clip.src)));
      const raw = decoded.every(Boolean) ? decoded.reduce((sum, clip) => sum + clip.buffer.duration, 0) : 0;
      const timeline = decoded.every(Boolean) ? planClipTimeline(decoded, listenClips) : { parts: [], total: Infinity };
      const gaps = timeline.parts.slice(1).map((part, k) => part.at - (timeline.parts[k].at + timeline.parts[k].length));
      check("exam audio: a 7-word line plays as one timeline, much shorter than the padded clips back to back",
        raw > 0 && timeline.total < raw * 0.75 && gaps.every((gap) => gap > 0 && gap <= EXAM_WORD_GAP + 1e-6),
        `${timeline.total.toFixed(2)} s vs ${raw.toFixed(2)} s raw, max gap ${Math.max(0, ...gaps).toFixed(3)} s`);
    }

    // v11.2: characters that are not words on their own borrow a syllable instead of leaving holes
    const orphanChars = ["今", "午"];
    const orphanClips = orphanChars.map((ch) => charClipFor(ch));
    const orphanLine = wordClipsFor("今午");
    check("exam audio: a character with no word of its own (今, 午) still gets a recorded syllable",
      orphanClips.every((clip) => clip && clip.src) && orphanLine.length === 2 && orphanLine.every((clip) => clip.wordStart),
      `${orphanClips.filter(Boolean).length}/2 chars, ${orphanLine.length} clips`);

    // v11.2: a one-character essay or summary earns nothing; a real attempt still earns length credit
    const essayQ = { kind: "essay", item: {} };
    const summaryQ = { kind: "summary", item: { sample: "这是一个关于学习中文的故事。" } };
    const tinyEssay = scoreExamQuestion(essayQ, "我");
    const tinySummary = scoreExamQuestion(summaryQ, "我");
    const fullEssay = scoreExamQuestion(essayQ, "我".repeat(80));
    check("exam writing: a 1-character essay or summary scores 0, an 80-character essay keeps full length credit",
      tinyEssay === 0 && tinySummary === 0 && fullEssay === 1, `${tinyEssay} / ${tinySummary} / ${fullEssay}`);

    const OFFICIAL = {
      1: { items: 40, minutes: { L: 15, R: 17 }, total: 200, pass: 120 },
      2: { items: 60, minutes: { L: 25, R: 22 }, total: 200, pass: 120 },
      3: { items: 80, minutes: { L: 35, R: 30, W: 15 }, total: 300, pass: 180 },
      4: { items: 100, minutes: { L: 30, R: 40, W: 25 }, total: 300, pass: 180 },
      5: { items: 100, minutes: { L: 30, R: 45, W: 40 }, total: 300, pass: 180 },
      6: { items: 101, minutes: { L: 35, R: 50, W: 45 }, total: 300, pass: 180 },
    };
    const structure = [];
    for (const level of LEVELS) {
      const want = OFFICIAL[level];
      const paper = flattenPaper(level);
      const items = paper.sections.reduce((sum, s) => sum + s.questions.length, 0);
      const minutes = Object.fromEntries(paper.sections.map((s) => [s.id, s.minutes]));
      const ok = items === want.items && JSON.stringify(minutes) === JSON.stringify(want.minutes)
        && paper.total === want.total && paper.pass === want.pass && paper.sections.length * 100 === want.total;
      if (!ok) {
        structure.push(`HSK${level}: ${items} items ${JSON.stringify(minutes)} ${paper.total}/${paper.pass}`);
      }
    }
    check("mock papers HSK 1-6 match the official HSK 2.0 item counts, section times and pass lines", structure.length === 0, structure.join(" | "));

    const invalid = [];
    const choiceCount = (q) => {
      const it = q.item;
      const b = q.block;
      return (it.opts || b.opts || it.pics || b.pics || b.bank || b.sents || []).length;
    };
    for (const level of LEVELS) {
      for (const q of flattenPaper(level).sections.flatMap((s) => s.questions)) {
        const it = q.item;
        const key = it.ans;
        const where = `HSK${level} #${q.n} ${q.kind}`;
        if (EXAM_SUBJECTIVE.has(q.kind)) {
          if (!(it.sample || it.samples)) {
            invalid.push(`${where}: no sample answer`);
          }
          continue;
        }
        if (key === undefined || key === null || key === "") {
          invalid.push(`${where}: no key`);
          continue;
        }
        if (typeof key === "number" && (key < 0 || key >= choiceCount(q))) {
          invalid.push(`${where}: key ${key} of ${choiceCount(q)}`);
        }
        for (const pic of [it.pic, ...(it.pics || []), ...(q.kind === "pic_match" ? q.block.pics : [])].filter(Boolean)) {
          if (!PICTURES[pic]) {
            invalid.push(`${where}: missing picture ${pic}`);
          }
        }
        if (!(it.ex_id && it.ex_en)) {
          invalid.push(`${where}: no explanation`);
        }
      }
    }
    check("every mock item has a valid key, existing pictures and an ID + EN explanation", invalid.length === 0, invalid.slice(0, 4).join(" | "));

    const sampleAnswer = (q) => {
      if (EXAM_SUBJECTIVE.has(q.kind)) {
        return q.item.samples ? q.item.samples[0] : q.item.sample;
      }
      return Array.isArray(q.item.ans) ? q.item.ans[0] : q.item.ans;
    };
    const scoring = [];
    for (const level of LEVELS) {
      const paper = flattenPaper(level);
      const perfect = {};
      paper.sections.forEach((s) => s.questions.forEach((q) => {
        perfect[q.key] = sampleAnswer(q);
      }));
      const best = examTotals(paper, perfect);
      const empty = examTotals(paper, {});
      const objectiveFull = ["L", "R"].every((id) => best.bySection[id] === 100);
      if (!objectiveFull || !best.passed || empty.total !== 0 || empty.passed) {
        scoring.push(`HSK${level}: best ${JSON.stringify(best.bySection)} empty ${empty.total}`);
      }
    }
    check("scoring: key answers give 100 in listening + reading and pass; a blank sheet scores 0 and fails", scoring.length === 0, scoring.join(" | "));

    const p1 = flattenPaper(1);
    const half = {};
    p1.sections.forEach((s) => s.questions.forEach((q, i) => {
      if (i % 2 === 0) {
        half[q.key] = sampleAnswer(q);
      }
    }));
    const halfTotals = examTotals(p1, half);
    check("scoring: half the HSK 1 items right gives 50 + 50 = 100 / 200 (below the 120 pass line)", halfTotals.total === 100 && !halfTotals.passed, JSON.stringify(halfTotals));

    const keepHash = location.hash;
    const routeErrors = [];
    const settle = () => new Promise((resolve) => setTimeout(resolve, 30));
    location.hash = "exam";
    route();
    await settle();
    if (!view.querySelector(".paper-table")) {
      routeErrors.push("exam home");
    }
    location.hash = "exam/quick";
    route();
    await settle();
    if (!view.querySelector("h1")) {
      routeErrors.push("quick quiz");
    }
    const keepProgress = localStorage.getItem(EXAM_PROGRESS_KEY);
    startExam(1, "full", ["L", "R"]);
    location.hash = "exam/go";
    route();
    await settle();
    const introOk = !!view.querySelector(".ex-intro") && document.body.classList.contains("exam-focus");
    if (!introOk) {
      routeErrors.push("exam/go intro or focus mode");
    }
    state.examAttempts = [...(state.examAttempts || []), {
      level: 1, mode: "full", sections: ["L", "R"], responses: half, scores: halfTotals.bySection,
      total: halfTotals.total, passed: halfTotals.passed, seconds: 600, at: Date.now(),
    }];
    location.hash = "exam/result";
    route();
    await settle();
    if (!view.querySelector(".result-hero") || !view.querySelector("details.review-card") || document.body.classList.contains("exam-focus")) {
      routeErrors.push("exam/result");
    }
    if (keepProgress === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepProgress);
    }
    location.hash = keepHash;
    check("exam routes render: home, quick quiz, exam/go (focus mode, no tab bar), result with collapsible review", routeErrors.length === 0, routeErrors.join(", "));
  }


  // ---------- v8: Nada the guide (rule-based queue, offline) ----------
  {
    const now = Date.now();
    const today = dateKey(now);
    const keepActivity = state.activity;
    const keepHash = location.hash;
    const keepOnboarded = state.onboarded;
    // These checks are about the plan without an exam date and with an empty mistake notebook.
    const keepPlanDate = state.examDate;
    const keepPlanMistakes = state.mistakes;
    delete state.examDate;
    state.mistakes = {};
    state.onboarded = true;
    state.activity = {};

    const due = dueWords(now).length;
    const fresh = guideSummary(now);
    check("guide: today's queue is ordered, review comes first when cards are due, and one next step is shown",
      fresh.steps.length >= 3 && (due === 0 || fresh.steps[0].id === "review") && fresh.next === fresh.steps[0] && fresh.done === 0,
      `${due} due, ${fresh.steps.map((s) => s.id).join(">")}`);

    location.hash = "tones";
    guideRecord(3, now);
    location.hash = "home";
    guideRecord(50, now);
    check("guide: XP is credited to the screen it was earned on (tones +3, home ignored)",
      state.activity[today].tones === 3 && state.activity[today].home === undefined, JSON.stringify(state.activity[today]));

    state.activity[today] = { review: 1 };
    const afterReview = guideSummary(now);
    check("guide: finishing a session advances the queue to the next step",
      afterReview.steps[0].done && afterReview.next && afterReview.next.id === afterReview.steps[1].id && afterReview.done === 1,
      afterReview.steps.map((s) => `${s.id}:${s.done}`).join(" "));

    state.activity[today] = { review: 99, learn: 99, tones: 99, write: 99, talk: 99, exam: 99 };
    const empty = guideSummary(now);
    const doneCard = document.createElement("div");
    doneCard.innerHTML = guideCardHtml(now) + guideNextHtml(now);
    check("guide: keeps going until the queue is empty, then shows an all-done state",
      empty.next === null && empty.left === 0 && !!doneCard.querySelector(".guide-done") && !doneCard.querySelector(".guide-next")
      && doneCard.querySelector(".guide-after").textContent.includes(gt("allDoneTitle")), `${empty.left} left`);

    state.activity[today] = {};
    location.hash = "home";
    route();
    const homeGuide = view.querySelector(".guide");
    check("guide: home leads with Nada's plan card, a next-step button with its reason, and the step list",
      !!homeGuide && view.querySelector(".card") === homeGuide && !!homeGuide.querySelector("a.guide-next[href^='#']")
      && !!homeGuide.querySelector(".guide-why") && homeGuide.querySelectorAll(".guide-steps li").length === fresh.steps.length
      && !!homeGuide.querySelector("svg.mascot[aria-hidden='true']"));

    const nextTitle = fresh.next.title;
    const nextMentions = homeGuide ? [...homeGuide.querySelectorAll("a, b, p, span")]
      .filter((el) => el.children.length === 0 && el.textContent.trim() === nextTitle).length : 0;
    check("guide: home names the next step once (the first queue row is the primary button, no duplicate)",
      nextMentions === 1 && !!homeGuide.querySelector(".guide-steps li.next a.guide-next"), `${nextMentions} mentions`);

    const happyFace = mascotSvg("happy", 40);
    const encourageFace = mascotSvg("encourage", 40);
    check("guide: Nada's moods differ at button size (encourage winks and waves, happy does not)",
      encourageFace !== happyFace && encourageFace.includes("m-arm") && !happyFace.includes("m-arm")
      && (encourageFace.match(/m-ink-fill/g) || []).length === 1 && (happyFace.match(/m-ink-fill/g) || []).length === 2);

    const strip = document.createElement("div");
    strip.innerHTML = guideNextHtml(now);
    const go = strip.querySelector(".guide-after-go");
    check("guide: session-complete strip hands off to the next queued step",
      !!go && go.getAttribute("href") === guideSummary(now).next.href, go ? go.getAttribute("href") : "none");

    view.innerHTML = "";
    guideMountFab("vocab", true);
    const fab = document.getElementById("nada-fab");
    let sheetOk = false;
    if (fab) {
      fab.click();
      const sheet = document.getElementById("nada-sheet");
      sheetOk = !!sheet && !!sheet.querySelector("[role='dialog'][aria-modal='true']") && !!sheet.querySelector(".guide-tip")
        && !!sheet.querySelector(".guide-honest");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      sheetOk = sheetOk && !document.getElementById("nada-sheet");
    }
    const fabOk = !!fab && fab.getAttribute("aria-label") && fab.querySelector(".nada-badge");
    const pillText = fab ? (fab.querySelector(".nada-pill-text b") || {}).textContent : "";
    check("guide: on hub screens the floating Nada shows the next step as a label (visible without a tap)",
      !!fab && fab.classList.contains("nada-pill") && pillText === guideSummary(now).next.title, pillText);
    let tuckOk = false;
    if (fab) {
      const spacer = document.createElement("div");
      spacer.style.height = "4000px";
      document.body.appendChild(spacer);
      window.scrollTo(0, 0);
      window.dispatchEvent(new Event("scroll"));
      window.scrollTo(0, 600);
      window.dispatchEvent(new Event("scroll"));
      const tuckedDown = fab.classList.contains("tucked");
      window.scrollTo(0, 300);
      window.dispatchEvent(new Event("scroll"));
      tuckOk = tuckedDown && !fab.classList.contains("tucked");
      spacer.remove();
      window.scrollTo(0, 0);
    }
    check("guide: the pill tucks to just Nada while scrolling down and shows the label again on scroll up", tuckOk);
    view.innerHTML = `<a href="${guideSummary(now).next.href}">x</a>`;
    guideMountFab("vocab", true);
    const plainFab = document.getElementById("nada-fab");
    check("guide: no pill label when the screen already links to the same next step (one action, one wording)",
      !!plainFab && !plainFab.classList.contains("nada-pill") && !!plainFab.querySelector(".nada-badge"));
    view.innerHTML = "";
    guideMountFab("home", true);
    check("guide: floating Nada on other screens opens a labelled sheet (tip, queue, honesty note) that closes on Escape; hidden on home",
      fabOk && sheetOk && !document.getElementById("nada-fab"));

    location.hash = "vocab";
    route();
    const filledTiles = [...view.querySelectorAll(".grid2 .tile.primary")];
    const vocabNext = guideSummary(now).next;
    const expectTile = ["#review", "#learn"].includes(vocabNext.href) ? vocabNext.href : null;
    check("guide: vocabulary fills only one tile, the one for Nada's next step, and marks it",
      filledTiles.length === 1 && (!expectTile || filledTiles[0].getAttribute("href") === expectTile)
      && (!expectTile || !!filledTiles[0].querySelector(".tile-next")) && view.querySelectorAll(".grid2 .tile.quiet").length === 1,
      filledTiles.map((el) => el.getAttribute("href")).join(","));

    location.hash = "home";
    route();
    const homeStats = view.querySelector(".home-stats");
    check("polish: home has no duplicate streak or memory chart; the strip shows goal, words remembered and level",
      !!homeStats && homeStats.querySelectorAll(".hs-item").length === 3 && !view.querySelector(".memory-card")
      && homeStats.textContent.includes(t("remembered")) && !homeStats.textContent.includes(t("streak")));

    const moods = ["happy", "encourage", "think", "cheer"];
    check("mascot: every mood sits on steamer paper stamped with the app seal",
      moods.every((m) => mascotSvg(m, 40).includes("m-paper") && (mascotSvg(m, 40).match(/class="m-seal"/g) || []).length === 2));

    const afterExam = document.createElement("div");
    afterExam.innerHTML = guideAfterExamHtml(now);
    const nonExamNext = guideSummary(now).steps.find((s) => !s.done && s.id !== "exam");
    check("guide: the exam section intro names what Nada does after the exam (no clutter while the timer runs)",
      !!afterExam.querySelector(".ex-after-nada svg.mascot")
      && (nonExamNext ? afterExam.textContent.includes(nonExamNext.title) : afterExam.textContent.includes(gt("afterThisDone"))));

    location.hash = "vocab";
    route();
    const rowMeters = [...view.querySelectorAll(".list-item .v-meter")];
    check("polish: vocabulary rows use one neutral meter; red only marks fading words, characters stay ink",
      !view.querySelector(".list-item .zh .t1, .list-item .zh .t2, .list-item .zh .t3, .list-item .zh .t4")
      && rowMeters.every((m) => !(m.querySelector("i").getAttribute("style") || "").includes("background")), `${rowMeters.length} meters`);

    location.hash = "home";
    route();
    check("polish: home has one progress meter (no plan progress bar next to the daily-goal ring)",
      !view.querySelector(".guide .guide-bar") && !!view.querySelector(".home-stats .ring-fill"));

    const doneKey = `nada-done-${dateKey(now)}`;
    sessionStorage.setItem(doneKey, "0");
    state.activity[today] = { review: 1 };
    const popOnce = document.createElement("div");
    popOnce.innerHTML = guideCardHtml(now);
    const popAgain = document.createElement("div");
    popAgain.innerHTML = guideCardHtml(now);
    check("guide: the step just finished pops once when home is drawn, then stays still",
      popOnce.querySelectorAll(".guide-steps li.just-done").length === 1 && !popAgain.querySelector(".just-done"));

    state.activity[today] = { review: 99, learn: 99, tones: 99, write: 99, talk: 99 };
    const keepExamLevel = state.examLevel;
    state.examLevel = state.level;
    const examNext = guideSummary(now).next;
    location.hash = "exam";
    route();
    await new Promise((resolve) => setTimeout(resolve, 60));
    const picks = view.querySelectorAll("[data-practice].nada-pick, #hskk-start.nada-pick");
    const fullBtn = document.getElementById("start-full");
    check("guide: when Nada's next step is an exam section, exam home fills only that section button",
      (!guideSummary(now).steps.some((s) => s.id === "exam") || (examNext && examNext.id === "exam"))
      && (!examNext || examNext.id !== "exam" || (picks.length === 1 && !!fullBtn && fullBtn.classList.contains("ghost"))),
      examNext ? examNext.id : "none");
    state.examLevel = keepExamLevel;
    state.activity[today] = {};
    sessionStorage.removeItem(doneKey);

    // ---------- HSKK speaking mock ----------
    await loadHskkData();
    const formatOk = HSKK_LEVELS.every((id) => {
      const paper = HSKK_PAPERS[id];
      const meta = HSKK_META[id];
      const partsOk = paper.parts.length === 3 && paper.parts.every((p, i) => p.kind === meta.parts[i][0]
        && p.items.length === meta.parts[i][1] && p.minutes === meta.parts[i][2]);
      const minutes = paper.parts.reduce((s, p) => s + p.minutes, 0) + paper.prep;
      const points = paper.parts.reduce((s, p) => s + p.points, 0);
      return partsOk && minutes === meta.minutes && paper.minutes === meta.minutes && paper.prep === meta.prep
        && points === 100 && paper.total === 100 && paper.pass === 60;
    });
    check("HSKK: Beginner 27 / Intermediate 14 / Advanced 6 items in the official parts, timing, 100 points, pass 60",
      formatOk && HSKK_META.beginner.items === 27 && HSKK_META.intermediate.items === 14 && HSKK_META.advanced.items === 6);

    const allItems = HSKK_LEVELS.flatMap((id) => HSKK_PAPERS[id].parts.flatMap((p) => p.items.map((it) => ({ kind: p.kind, it }))));
    const contentOk = allItems.every(({ kind, it }) => it.zh && it.py && it.id && it.en && it.sec > 0
      && (!["open", "picture"].includes(kind) || (it.model && it.model_py))
      && (kind !== "picture" || it.pics.every((pic) => PICTURES[pic])));
    check("HSKK: every item has pinyin, Indonesian and English; open and picture items carry a model answer",
      contentOk, `${allItems.length} items`);

    const beginnerPaper = HSKK_PAPERS.beginner;
    const fullMarks = {};
    const halfMarks = {};
    beginnerPaper.parts.forEach((p, pi) => p.items.forEach((_it, i) => {
      fullMarks[`${pi}-${i}`] = hskkMaxRating(p.kind);
      halfMarks[`${pi}-${i}`] = hskkMaxRating(p.kind) / 2;
    }));
    const full = hskkScore(beginnerPaper, fullMarks);
    const half = hskkScore(beginnerPaper, halfMarks);
    const none = hskkScore(beginnerPaper, {});
    check("HSKK: score = time-weighted parts; full marks 100 (pass), half 50 (fail), none 0; char match by LCS",
      full.total === 100 && full.passed && half.total === 50 && !half.passed && none.total === 0
      && Math.abs(hskkCharMatch("我今天很忙。", "我今天忙") - 0.8) < 1e-9 && hskkSuggestRating("repeat", { voiced: 3, match: 0.95 }) === 2
      && hskkSuggestRating("open", { voiced: 0 }) === 0, `${full.total}/${half.total}/${none.total}`);

    const keepLevel = state.examLevel;
    const keepHskk = state.hskkLevel;
    state.examLevel = 1;
    delete state.hskkLevel;
    location.hash = "exam";
    route();
    await new Promise((resolve) => setTimeout(resolve, 80));
    const hskkCard = view.querySelector(".hskk-card");
    check("HSKK: exam home offers the speaking mock (3 levels, level picked from HSK) and explains HSK 1-2 has no writing paper",
      !!hskkCard && hskkCard.querySelectorAll("[data-hskk]").length === 3
      && hskkCard.querySelector("[data-hskk].on").dataset.hskk === "beginner"
      && document.getElementById("hskk-start").getAttribute("href") === "#exam/hskk-beginner"
      && view.textContent.includes(ht("hsk12Write")));
    state.examLevel = keepLevel;
    if (keepHskk) {
      state.hskkLevel = keepHskk;
    }

    const rotationOk = LEVELS.every((lv) => {
      const lvPaper = flattenPaper(lv);
      const picks = new Set();
      for (let d = 0; d < lvPaper.sections.length + 1; d += 1) {
        picks.add(examPickFor(lvPaper, 20000 + d));
      }
      return picks.has("S") && lvPaper.sections.every((s) => picks.has(s.id)) && picks.size === lvPaper.sections.length + 1;
    });
    check("HSKK: Nada's exam step rotates through every written section and the speaking mock, every level", rotationOk);

    const keepPapersLevel = state.examLevel;
    state.examLevel = 4;
    renderExamHome();
    const papersLinks = [...view.querySelectorAll(".papers-card a")];
    check("Exam: official sample papers are linked (not copied) for the chosen level, plus audio/HSKK portals and the shared collection",
      papersLinks.length === 6 && papersLinks[0].href.endsWith("/HSK4_yj.pdf") && papersLinks[1].href === driveFolder(H3_DRIVE[4].folder)
      && papersLinks.every((a) => a.target === "_blank" && a.rel.includes("noopener"))
      && papersLinks.some((a) => a.href.includes("bit.ly/ContohSoalHSKdanHSKK")),
      papersLinks.map((a) => a.href).join(" "));
    state.examLevel = keepPapersLevel;

    const keepAttempts = state.hskkAttempts;
    const keepXp = state.xp;
    const keepDays = JSON.parse(JSON.stringify(state.days));
    const session = hskkRun("beginner", { speed: 0.002, noMic: true });
    const introOk = !!view.querySelector(".hk-intro") && view.querySelectorAll(".ex-parts li").length === 3;
    session.controls.begin();
    const prepOk = !!view.querySelector(".hk-prep") && view.querySelectorAll(".hk-prep .hk-q").length === 2;
    session.controls.ready();
    const firstItemOk = !!view.querySelector(".hk-item .hk-listen") && !view.querySelector(".hk-item [lang='zh-CN'].hk-passage");
    for (let waited = 0; session.phase !== "review" && waited < 6000; waited += 50) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    const reviewItems = view.querySelectorAll(".hk-rev-item").length;
    const scoreBtn = document.getElementById("hk-score");
    const lockedBeforeRating = !!scoreBtn && scoreBtn.disabled;
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    document.getElementById("hk-score").click();
    const resultScore = view.querySelector(".hk-score b");
    const saved = (state.hskkAttempts || []).slice(-1)[0];
    check("HSKK: a full Beginner session runs offline without a mic (intro, prep, 27 timed items, rated review, result saved)",
      introOk && prepOk && firstItemOk && reviewItems === 27 && lockedBeforeRating
      && !!resultScore && resultScore.textContent === "100" && !!saved && saved.level === "beginner" && saved.total === 100,
      `review ${reviewItems}, phase ${session.phase}`);
    const focusCard = view.querySelector(".hk-focus");
    check("HSKK: the result names the weakest part with one practice step, and retake/back are quiet links",
      !!focusCard && focusCard.textContent.includes(HSKK_PART_ZH[1]) && !!focusCard.querySelector('a[href="#talk"]')
      && !!document.querySelector("#hk-back.btn-text") && !!document.querySelector("#hk-again.btn-text")
      && view.querySelectorAll(".hk-result-actions .btn:not(.btn-text)").length === 0);
    session.cleanup();
    state.hskkAttempts = keepAttempts;
    state.xp = keepXp;
    state.days = keepDays;
    saveState();


    // ---------- v11: Paket B (second original paper per level, written + HSKK) ----------
    const cjkStrings = (value, out = []) => {
      if (typeof value === "string") {
        const norm = value.replace(/[^\u4e00-\u9fff]/g, "");
        if (norm.length >= 12) {
          out.push(norm);
        }
      } else if (Array.isArray(value)) {
        value.forEach((entry) => cjkStrings(entry, out));
      } else if (value && typeof value === "object") {
        Object.values(value).forEach((entry) => cjkStrings(entry, out));
      }
      return out;
    };
    const setBIssues = [];
    for (const level of LEVELS) {
      if (!examSetAvailable(level, "B")) {
        setBIssues.push(`HSK${level}: no Paket B`);
        continue;
      }
      const paperA = flattenPaper(level, "A");
      const paperB = flattenPaper(level, "B");
      const shape = (paper) => paper.sections.map((s) => `${s.id}:${s.questions.length}:${s.minutes}`).join(",");
      if (shape(paperA) !== shape(paperB) || paperB.total !== paperA.total || paperB.pass !== paperA.pass || paperB.set !== "B") {
        setBIssues.push(`HSK${level}: ${shape(paperB)} vs ${shape(paperA)}`);
      }
      const textsA = new Set(cjkStrings(EXAM_PAPERS[level]));
      const repeats = cjkStrings(EXAM_PAPERS_B[level]).filter((text) => textsA.has(text));
      if (repeats.length) {
        setBIssues.push(`HSK${level}: ${repeats.length} texts repeat Paket A (${repeats[0].slice(0, 12)})`);
      }
    }
    check("Paket B: HSK 1-6 each have a second paper with the same sections, item counts, times and pass line, and no Paket A text repeated",
      setBIssues.length === 0, setBIssues.slice(0, 3).join(" | "));

    const keepSet = state.examSet;
    const keepSetLevel = state.examLevel;
    const keepSetProgress = localStorage.getItem(EXAM_PROGRESS_KEY);
    state.examLevel = 3;
    state.examSet = "A";
    saveExamProgress(null);
    renderExamHome();
    const setButtons = [...view.querySelectorAll(".set-seg [data-set]")];
    const headA = view.querySelector(".paper-head h2").textContent;
    const bButton = setButtons.find((btn) => btn.dataset.set === "B");
    if (bButton) {
      bButton.click();
    }
    const headB = view.querySelector(".paper-head h2").textContent;
    startExam(3, "practice", ["R"]);
    const setProgress = loadExamProgress();
    check("Paket B: the exam home picker switches A/B and a session started on B is saved as Paket B",
      setButtons.length === 2 && headA.includes("A") && headB.includes("B") && state.examSet === "B"
      && !!setProgress && setProgress.set === "B" && setProgress.level === 3,
      `${headA} -> ${headB}, progress ${setProgress && setProgress.set}`);
    if (keepSetProgress === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepSetProgress);
    }
    state.examSet = keepSet;
    state.examLevel = keepSetLevel;
    location.hash = "exam";
    route();
    await new Promise((resolve) => setTimeout(resolve, 40));

    // ---------- v34: HSK 3.0 format for level 6, picked next to the 2.0 papers ----------
    const h3Paper = examSetAvailable(6, EXAM_H3) ? flattenPaper(6, EXAM_H3) : null;
    const h3Questions = h3Paper ? h3Paper.sections.flatMap((s) => s.questions) : [];
    const h3Shape = h3Paper ? h3Paper.sections.map((s) => `${s.id}:${s.minutes}:${[...new Set(s.questions.map((q) => q.part))].map((p) => s.questions.filter((q) => q.part === p).length).join("+")}`).join(" ") : "none";
    const h3Gaps = h3Paper ? EXAM_PAPERS_H3[6].sections[1].parts[1].blocks : [];
    const h3GapsOk = h3Gaps.length === 2 && h3Gaps.every((b) => b.sents.length === 6 && new Set(b.items.map((i) => i.ans)).size === 5
      && [1, 2, 3, 4, 5].every((k) => b.passage.join("").includes(`(${k})`)));
    const h3KeysOk = h3Questions.filter((q) => !EXAM_SUBJECTIVE.has(q.kind)).every((q) => {
      const opts = q.item.opts || q.block.sents;
      return Number.isInteger(q.item.ans) && q.item.ans >= 0 && q.item.ans < opts.length && Boolean(q.item.ex_id) && Boolean(q.item.ex_en)
        && Boolean((q.block.id && q.block.en) || (q.item.id && q.item.en));
    });
    const h3OldTexts = new Set([...cjkStrings(EXAM_PAPERS[6]), ...cjkStrings(EXAM_PAPERS_B[6])]);
    const h3Repeats = h3Paper ? cjkStrings(EXAM_PAPERS_H3[6]).filter((text) => h3OldTexts.has(text)) : ["no paper"];
    check("HSK 3.0: the level 6 paper has listening 8+20+12 in 30 minutes, reading 10+10+20 in 40, writing 1+1 in 45 (82 questions, 300 points), six sentences for every five gaps, a key, an explanation and a translation on every question, and no text of the 2.0 papers",
      h3Shape === "L:30:8+20+12 R:40:10+10+20 W:45:1+1" && h3Questions.length === 82 && h3Paper.total === 300 && h3Paper.set === EXAM_H3
        && h3GapsOk && h3KeysOk && h3Repeats.length === 0,
      `${h3Shape} | ${h3Questions.length} questions | gaps ${h3GapsOk} keys ${h3KeysOk} repeats ${h3Repeats.length}`);

    const h3Writing = h3Paper.sections.find((s) => s.id === "W").questions;
    const h3Key = Object.fromEntries(h3Questions.map((q) => [q.key, EXAM_SUBJECTIVE.has(q.kind) ? q.item.sample : q.item.ans]));
    const h3Full = examTotals(h3Paper, h3Key);
    const h3Blank = examTotals(h3Paper, {});
    const h3TooShort = scoreExamQuestion(h3Writing[1], "我认为学外语很重要。");
    const h3NoFrame = scoreExamQuestion(h3Writing[0], "好".repeat(150));
    const h3EssayOnly = sectionScore(h3Paper.sections.find((s) => s.id === "W"), { [h3Writing[1].key]: h3Writing[1].item.sample });
    const oldPaperA = flattenPaper(6, "A");
    const oldKey = Object.fromEntries(oldPaperA.sections.flatMap((s) => s.questions).filter((q) => !EXAM_SUBJECTIVE.has(q.kind)).map((q) => [q.key, examKey(q)]));
    const oldTotals = examTotals(oldPaperA, oldKey);
    check("HSK 3.0: the key and both model answers score 300, an empty paper 0, a ten-character essay nothing, 150 characters without the asked points half, the essay counts twice the practical text, and the 2.0 paper scores as before",
      h3Full.total === 300 && h3Full.passed && h3Blank.total === 0 && !h3Blank.passed && h3TooShort === 0 && h3NoFrame === 0.5 && h3EssayOnly === 67
        && oldTotals.bySection.L === 100 && oldTotals.bySection.R === 100 && oldPaperA.pass === 180 && oldPaperA.sections.map((s) => s.questions.length).join("+") === "50+50+1",
      `full ${h3Full.total} blank ${h3Blank.total} short ${h3TooShort} no frame ${h3NoFrame} essay only ${h3EssayOnly} | 2.0 ${oldTotals.bySection.L}/${oldTotals.bySection.R} ${oldPaperA.sections.map((s) => s.questions.length).join("+")}`);

    const keepH3 = { format: state.examFormat, set: state.examSet, level: state.examLevel, attempts: state.examAttempts, progress: localStorage.getItem(EXAM_PROGRESS_KEY) };
    state.examLevel = 6;
    state.examSet = "A";
    delete state.examFormat;
    state.examAttempts = [{ level: 6, set: "A", mode: "full", sections: ["L", "R", "W"], date: Date.now(), scores: { L: 50, R: 60, W: 40 }, total: 150, passed: false, seconds: 60, responses: {} }];
    saveExamProgress(null);
    renderExamHome();
    const formatButtons = [...view.querySelectorAll(".format-seg [data-format]")];
    const before = { head: view.querySelector(".paper-card .paper-head h2").textContent, pill: view.querySelector(".paper-card .paper-head .pill").textContent, sets: view.querySelectorAll(".set-seg [data-set]").length, history: view.querySelectorAll(".history li").length, guide: Boolean(view.querySelector(".h3-card")), ready: Boolean(view.querySelector(".ready-score")) };
    formatButtons.find((btn) => btn.dataset.format === "3").click();
    const picked = { head: view.querySelector(".paper-card .paper-head h2").textContent, pill: view.querySelector(".paper-card .paper-head .pill").textContent, sets: view.querySelectorAll(".set-seg [data-set]").length, history: view.querySelectorAll(".history li").length, guide: Boolean(view.querySelector(".h3-card")), ready: Boolean(view.querySelector(".ready-score")),
      links: [...view.querySelectorAll(".papers-card a")].map((a) => a.href).join(" ") };
    startExam(6, "practice", ["W"]);
    const h3Progress = loadExamProgress();
    saveExamProgress(null);
    state.examLevel = 3;
    const level3Set = flattenPaper(3).set;
    renderExamHome();
    const level3Picker = view.querySelectorAll(".format-seg [data-format]").length;
    state.examLevel = 6;
    renderExamHome();
    view.querySelector('.format-seg [data-format="2"]').click();
    const back = { head: view.querySelector(".paper-card .paper-head h2").textContent, pill: view.querySelector(".paper-card .paper-head .pill").textContent, sets: view.querySelectorAll(".set-seg [data-set]").length, history: view.querySelectorAll(".history li").length, guide: Boolean(view.querySelector(".h3-card")) };
    check("HSK 3.0: at HSK 6 the Exam page offers 2.0 and 3.0; 3.0 shows the 82-question paper, its guide and the official 3.0 links, keeps the 2.0 history and readiness out, and a session started there is saved as 3.0; another level keeps the chosen format and has the same picker; switching back brings the 2.0 paper, its A/B sets and its history",
      formatButtons.length === 2 && before.pill.startsWith("101 ") && before.sets === 2 && before.history === 1 && !before.guide && before.ready
        && picked.pill.startsWith("82 ") && picked.pill.includes("115") && picked.head.includes("3.0") && picked.sets === 0 && picked.history === 0 && picked.guide && !picked.ready
        && picked.links.includes("hsk3demo-intl.chinesetest.cn") && state.examFormat === "2"
        && !!h3Progress && h3Progress.set === EXAM_H3 && level3Set === EXAM_H3 && level3Picker === 2
        && back.pill.startsWith("101 ") && back.sets === 2 && back.history === 1 && !back.guide && back.head.includes("A"),
      `${before.head} ${before.pill} -> ${picked.head} ${picked.pill} sets ${picked.sets} history ${picked.history} guide ${picked.guide} ready ${picked.ready} -> ${back.head} ${back.pill} | progress ${h3Progress && h3Progress.set} level 3 ${level3Set}/${level3Picker}`);

    const h3Session = (sectionId, qIndex) => {
      saveExamProgress({ level: 6, set: EXAM_H3, mode: "practice", sections: [sectionId], sectionIndex: 0, qIndex, responses: {}, flags: [],
        started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: false, noted: [] });
      runExamSession();
    };
    h3Session("R", 10);
    const gapChoices = view.querySelectorAll(".ex-choice").length;
    const gapQuestion = h3Paper.sections[1].questions[10];
    view.querySelector(`.ex-choice[data-v="${gapQuestion.item.ans}"]`).click();
    document.getElementById("ex-check").click();
    const gapFeedback = view.querySelector(".ex-feedback") ? view.querySelector(".ex-feedback").className : "";
    h3Session("W", 1);
    const essayBox = document.getElementById("ex-input");
    const essayTask = view.querySelector(".ex-body").textContent;
    essayBox.value = h3Writing[1].item.sample;
    essayBox.dispatchEvent(new Event("input"));
    const essayCount = document.getElementById("ex-count").textContent;
    document.getElementById("ex-check").click();
    const essayFeedback = view.querySelector(".ex-feedback") ? view.querySelector(".ex-feedback").textContent : "";
    check("HSK 3.0: a sentence-gap question offers six sentences and marks the key right; the essay shows its task and minimum, counts the characters and then shows the model answer with its frame",
      gapChoices === 6 && gapFeedback.includes("ok") && essayTask.includes("300") && essayTask.includes("人工智能") && Number(essayCount) >= 300
        && essayFeedback.includes("总之") && essayFeedback.includes("首先"),
      `choices ${gapChoices} feedback ${gapFeedback} count ${essayCount} model ${essayFeedback.length}`);
    document.body.classList.remove("exam-focus");
    if (keepH3.progress === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepH3.progress);
    }
    for (const [key, value] of [["examFormat", keepH3.format], ["examSet", keepH3.set], ["examLevel", keepH3.level], ["examAttempts", keepH3.attempts]]) {
      if (value === undefined) {
        delete state[key];
      } else {
        state[key] = value;
      }
    }
    location.hash = "exam";
    route();
    await new Promise((resolve) => setTimeout(resolve, 40));

    // ---------- v37: HSK 7-9 in the 3.0 format (written parts) ----------
    const highIssues = [];
    const highPaper = examSetAvailable(EXAM_HIGH, EXAM_H3) ? flattenPaper(EXAM_HIGH, EXAM_H3) : null;
    const highQuestions = highPaper ? highPaper.sections.flatMap((s) => s.questions) : [];
    const highShape = highPaper ? highPaper.sections.map((s) => `${s.id}:${s.minutes}:${[...new Set(s.questions.map((q) => q.part))].map((p) => s.questions.filter((q) => q.part === p).length).join("+")}`).join(" ") : "no paper";
    for (const q of highQuestions) {
      if (!((q.block.id && q.block.en) || (q.item.id && q.item.en))) {
        highIssues.push(`q${q.n}: translation`);
      }
      if (EXAM_SUBJECTIVE.has(q.kind)) {
        if (!q.item.sample || charCount(q.item.sample) < q.item.min || (q.sec === "T" && !(q.item.source_id && q.item.source_en))) {
          highIssues.push(`q${q.n}: model answer or source text`);
        }
      } else if (q.item.accept) {
        if (typeof q.item.ans !== "string" || !typedRight(q.item, q.item.ans) || typedRight(q.item, "不知道") || !q.item.q || !q.item.ex_id || !q.item.ex_en) {
          highIssues.push(`q${q.n}: typed key`);
        }
      } else {
        const choices = q.kind === "sentence_insert" ? q.block.sents : q.item.opts || [];
        if (!Number.isInteger(q.item.ans) || q.item.ans < 0 || q.item.ans >= choices.length || new Set(choices).size !== choices.length || !q.item.ex_id || !q.item.ex_en) {
          highIssues.push(`q${q.n}: key or explanation`);
        }
      }
    }
    const highKey = Object.fromEntries(highQuestions.map((q) => [q.key, q.kind === "compose" ? q.item.sample : q.item.ans]));
    const highFull = highPaper ? examTotals(highPaper, highKey) : { total: -1 };
    const highBlank = highPaper ? examTotals(highPaper, {}) : { total: -1 };
    const highWriting = highPaper ? highPaper.sections.find((s) => s.id === "W") : null;
    const highChartOnly = highWriting ? sectionScore(highWriting, { [highWriting.questions[0].key]: highWriting.questions[0].item.sample }) : -1;
    check("HSK 7-9: the paper has the written parts of the official 3.0 sample (listening 10+12+18 in 33 minutes, reading 21+5+14 in 50, writing 2 in 55, translation 2 in 35: 84 questions, 400 points, 240 as the working line), a valid key, an explanation and a translation on every question, a source text in both languages for each translation; the key with the model answers scores 400, an empty paper 0, the chart text a quarter of the writing section",
      highShape === "L:33:10+12+18 R:50:21+5+14 W:55:1+1 T:35:1+1" && highQuestions.length === 84 && highPaper.total === 400 && highPaper.pass === 240 && highPaper.set === EXAM_H3
        && highIssues.length === 0 && highFull.total === 400 && highFull.passed && highBlank.total === 0 && !highBlank.passed && highChartOnly === 25,
      `${highShape} ${highQuestions.length} | ${highIssues.slice(0, 4).join(" | ")} | key ${highFull.total}, empty ${highBlank.total}, chart only ${highChartOnly}`);

    const highTyped = (text) => highQuestions.find((q) => q.item.accept && q.item.q.includes(text));
    const highBuilder = highTyped("主持修建");
    const highPrice = highTyped("每公斤");
    const highOrange = highTyped("收购价");
    const highMarks = !highBuilder || !highPrice || !highOrange ? [] : [
      scoreExamQuestion(highBuilder, "李冰"), scoreExamQuestion(highBuilder, "是太守李冰。"), scoreExamQuestion(highBuilder, "秦始皇"),
      scoreExamQuestion(highBuilder, "太守李冰主持修建的这个工程"), scoreExamQuestion(highPrice, "六十"), scoreExamQuestion(highPrice, "60"),
      scoreExamQuestion(highPrice, "六十二"), scoreExamQuestion(highOrange, "0.8元"), scoreExamQuestion(highOrange, "八毛钱"), scoreExamQuestion(highOrange, ""),
    ];
    check("HSK 7-9: a typed answer is right when it holds the key words (with or without other words and punctuation), wrong when it holds other words, runs over ten characters or is empty; a price of 六十 does not accept 六十二, and 0.8元 counts as 八毛钱",
      highMarks.join("") === "1100110110", highMarks.join(""));

    const keepHigh = { format: state.examFormat, set: state.examSet, level: state.examLevel, progress: localStorage.getItem(EXAM_PROGRESS_KEY) };
    saveExamProgress(null);
    state.examFormat = "2";
    state.examLevel = EXAM_HIGH;
    renderExamHome();
    const highHome = {
      levels: [...view.querySelectorAll(".seg-btn[data-level]")].map((b) => b.textContent.trim()).join(","), on: (view.querySelector(".seg-btn[data-level].on") || {}).textContent,
      picker: view.querySelectorAll(".format-seg [data-format]").length, title: view.querySelector(".paper-card h2").textContent, pill: view.querySelector(".paper-card .paper-head .pill").textContent,
      rows: [...view.querySelectorAll(".paper-card .paper-table tbody tr td:first-child")].map((td) => td.textContent).join(","), pass: view.querySelector(".paper-card").textContent.includes("240"),
      oral: Boolean(document.getElementById("note7")) && document.getElementById("note7").textContent.includes("91"), guide: view.querySelector(".h3-card h2") ? view.querySelector(".h3-card h2").textContent : "",
      points: view.querySelectorAll(".h3-card li").length, note: view.querySelector(".note").textContent, practice: view.querySelectorAll("[data-practice]").length, hskk: Boolean(view.querySelector(".hskk-card")),
    };
    const highOthers = [1, 6].map((level) => {
      state.examLevel = level;
      renderExamHome();
      return `${view.querySelectorAll(".format-seg [data-format]").length}${document.getElementById("note7") ? "+note7" : ""}${view.querySelector(".paper-card h2").textContent.includes(`HSK ${level}`) ? "" : "+title"}`;
    });
    check("HSK 7-9: the Exam page offers HSK 7-9 after HSK 6; it has no format picker (the paper exists in 3.0 only, even with 2.0 picked), shows 84 questions in four sections with the 240 line, says that the 7 oral questions of the 91 are not in the mock, gives the guide and the note under the name 7–9, a practice button per section and the speaking mock; HSK 1 and HSK 6 keep their format picker",
      highHome.levels === "HSK 1,HSK 2,HSK 3,HSK 4,HSK 5,HSK 6,HSK 7–9" && highHome.on === "HSK 7–9" && highHome.picker === 0 && highHome.title.includes("HSK 7–9") && highHome.pill.startsWith("84 ")
        && highHome.rows === ["L", "R", "W", "T"].map(sectionName).join(",") && highHome.pass && highHome.oral && highHome.guide.includes("7–9") && highHome.points >= 4
        && highHome.note.includes("7–9") && highHome.note.includes("84 ") && !highHome.note.includes("{") && highHome.practice === 4 && highHome.hskk && highOthers.join(",") === "2,2",
      `${JSON.stringify(highHome).slice(0, 420)} | others ${highOthers.join(",")}`);

    const highSession = (sectionId, qIndex, mode = "practice") => {
      saveExamProgress({ level: EXAM_HIGH, set: EXAM_H3, mode, sections: [sectionId], sectionIndex: 0, qIndex, responses: {}, flags: [],
        started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: false, noted: [] });
      runExamSession();
    };
    const highListening = highPaper ? highPaper.sections[0].questions : [];
    const highHeard = highListening.find((q) => q.part === 2 && !q.item.accept && !q.first);
    const highGap = highListening.find((q) => q.item.accept);
    const highScripts = highListening.length ? {
      first: listeningScript(highListening[0]).some((line) => line.startsWith("问：")) ? "asks" : listeningScript(highListening[0]).length > 0 ? "news" : "silent",
      second: listeningScript(highListening[1]).length, heard: listeningScript(highHeard).join("").startsWith("问："), gap: listeningScript({ ...highGap, first: false }).length,
    } : {};
    highSession("L", 1);
    const highNews = { head: view.querySelector(".ex-bar-left b").textContent, choices: [...view.querySelectorAll(".ex-choice .ex-choice-body")].map((b) => b.textContent.trim()).join("/"),
      printed: view.querySelectorAll(".ex-printed li").length, here: view.querySelectorAll(".ex-printed li.here").length, hereText: (view.querySelector(".ex-printed li.here") || {}).textContent || "" };
    highSession("L", highListening.indexOf(highGap));
    const highGapBox = { input: Boolean(view.querySelector("input.ex-short")), choices: view.querySelectorAll(".ex-choice").length, printed: view.querySelectorAll(".ex-printed li").length,
      wanted: highGap.block.items.filter((item) => item.accept).length, check: document.getElementById("ex-check").disabled };
    document.getElementById("ex-input").value = `${highGap.item.ans}。`;
    document.getElementById("ex-input").dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("ex-check").click();
    const highGapFeedback = view.querySelector(".ex-feedback") ? `${view.querySelector(".ex-feedback").className} ${view.querySelector(".ex-feedback").textContent.includes(highGap.item.ans)}` : "";
    highSession("R", 21);
    const highOrder = { choices: view.querySelectorAll(".ex-choice").length, fixed: view.querySelector(".ex-passage").textContent.includes("G") };
    highSession("R", 26);
    const highShort = { input: Boolean(view.querySelector("input.ex-short")), ask: Boolean(view.querySelector(".ex-q")), choices: view.querySelectorAll(".ex-choice").length, max: view.querySelector(".ex-body").textContent.includes("/ 10") };
    highSession("W", 0);
    const highChart = { rows: view.querySelectorAll(".ex-chart-row").length, task: view.querySelector(".ex-body").textContent.includes("200") };
    highSession("T", 0);
    const highSource = { box: view.querySelector(".ex-source") ? view.querySelector(".ex-source").textContent.length : 0, name: view.querySelector(".ex-bar-left b").textContent.includes(sectionName("T")), area: Boolean(view.querySelector("textarea.ex-text")) };
    check("HSK 7-9: a news statement is printed with its four neighbours and answered with √, × or 〇, and no statement is read aloud; a heard question is still asked aloud; a sentence with a gap shows a one-line box, not options, and marks its key right; paragraph order offers six paragraphs with G fixed; a short answer shows the question, a box and the ten-character limit; the chart task draws its six bars; the translation task shows its source text",
      highScripts.first === "news" && highScripts.second === 0 && highScripts.heard && highScripts.gap === 0
        && highNews.head.includes("HSK 7–9") && highNews.choices === "√ 符合原文/× 不符合原文/〇 原文没提到" && highNews.printed === 5 && highNews.here === 1 && highNews.hereText.includes(highListening[1].item.q)
        && highGapBox.input && highGapBox.choices === 0 && highGapBox.printed === highGapBox.wanted && highGapBox.check && highGapFeedback === "ex-feedback ok true"
        && highOrder.choices === 6 && highOrder.fixed && highShort.input && highShort.ask && highShort.choices === 0 && highShort.max && highChart.rows === 6 && highChart.task
        && highSource.box > 200 && highSource.name && highSource.area,
      `${JSON.stringify(highScripts)} | ${JSON.stringify(highNews)} | ${JSON.stringify(highGapBox)} ${highGapFeedback} | ${JSON.stringify(highOrder)} | ${JSON.stringify(highShort)} | ${JSON.stringify(highChart)} | ${JSON.stringify(highSource)}`);

    highSession("L", 1, "full");
    const highBackPrinted = !document.getElementById("ex-prev").disabled;
    highSession("L", 10, "full");
    const highBackNext = !document.getElementById("ex-prev").disabled;
    saveExamProgress(null);
    check("HSK 7-9: in the timed listening section the questions printed for one recording can be stepped through in both directions, as on the paper; the first question of the next recording has no way back",
      highBackPrinted && !highBackNext, `within a recording ${highBackPrinted}, to the recording before ${highBackNext}`);
    document.body.classList.remove("exam-focus");
    if (keepHigh.progress === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepHigh.progress);
    }
    for (const [key, value] of [["examFormat", keepHigh.format], ["examSet", keepHigh.set], ["examLevel", keepHigh.level]]) {
      if (value === undefined) {
        delete state[key];
      } else {
        state[key] = value;
      }
    }
    location.hash = "exam";
    route();
    await new Promise((resolve) => setTimeout(resolve, 40));

    // ---------- v36: HSK 3.0 format for levels 1-5 ----------
    const lowShapes = {
      1: "L:12:5+5+5+5 R:20:5+5+5+5",
      2: "L:17:5+10+10 R:25:5+5+10+5 W:10:5+5",
      3: "L:23:10+10+10 R:30:10+10+10 W:20:5+5",
      4: "L:20:14+18 R:30:10+15+7 W:25:5+1",
      5: "L:25:19+16 R:35:10+10+15 W:40:1+1",
    };
    const lowCounts = { 1: 40, 2: 60, 3: 70, 4: 70, 5: 72 };
    const lowChoices = (q) => (q.kind === "pic_match" ? q.block.pics : q.kind === "match_qa" ? q.block.opts : q.kind === "fill_bank" ? q.block.bank
      : q.kind === "sentence_insert" ? q.block.sents : q.item.opts || q.item.pics);
    const lowIssues = [];
    const lowScores = [];
    for (const level of [1, 2, 3, 4, 5]) {
      if (!examSetAvailable(level, EXAM_H3)) {
        lowIssues.push(`HSK${level}: no 3.0 paper`);
        continue;
      }
      const paper = flattenPaper(level, EXAM_H3);
      const questions = paper.sections.flatMap((s) => s.questions);
      const shape = paper.sections.map((s) => `${s.id}:${s.minutes}:${[...new Set(s.questions.map((q) => q.part))].map((p) => s.questions.filter((q) => q.part === p).length).join("+")}`).join(" ");
      if (shape !== lowShapes[level] || questions.length !== lowCounts[level] || paper.total !== 100 * paper.sections.length || paper.pass !== paper.total * 0.6 || paper.set !== EXAM_H3) {
        lowIssues.push(`HSK${level}: ${shape} ${questions.length} ${paper.pass}/${paper.total}`);
      }
      for (const q of questions) {
        const translated = (q.block.id && q.block.en) || (q.item.id && q.item.en);
        const pics = [q.item.pic, ...(q.item.pics || []), ...(q.block.pics || [])].filter(Boolean);
        if (!translated || pics.some((pic) => !PICTURES[pic])) {
          lowIssues.push(`HSK${level} q${q.n}: translation or picture`);
        }
        if (EXAM_SUBJECTIVE.has(q.kind)) {
          if (!(q.item.samples ? q.item.samples.length : q.item.sample)) {
            lowIssues.push(`HSK${level} q${q.n}: no model answer`);
          }
        } else if (q.kind === "char_write") {
          if ([...q.item.ans].length !== 1 || !q.item.py || !q.item.ex_id || !q.item.ex_en) {
            lowIssues.push(`HSK${level} q${q.n}: character question`);
          }
        } else {
          const choices = lowChoices(q) || [];
          if (!Number.isInteger(q.item.ans) || q.item.ans < 0 || q.item.ans >= choices.length || new Set(choices).size !== choices.length || !q.item.ex_id || !q.item.ex_en) {
            lowIssues.push(`HSK${level} q${q.n}: key or explanation`);
          }
        }
        // Pinyin is printed at levels 1 and 2 only, as on the official papers.
        const pinyin = Boolean(q.item.opts_py || q.block.opts_py || q.block.bank_py || q.item.passage_py);
        if (q.kind === "mc" && (level <= 2) !== Boolean(q.item.opts_py && q.item.opts_py.length === q.item.opts.length)) {
          lowIssues.push(`HSK${level} q${q.n}: pinyin of the options`);
        } else if (level > 2 && pinyin) {
          lowIssues.push(`HSK${level} q${q.n}: pinyin above level 2`);
        }
      }
      const oldTexts = new Set([...cjkStrings(EXAM_PAPERS[level]), ...cjkStrings(EXAM_PAPERS_B[level])]);
      const repeats = cjkStrings(EXAM_PAPERS_H3_LOW[level]).filter((text) => oldTexts.has(text));
      if (repeats.length) {
        lowIssues.push(`HSK${level}: ${repeats.length} texts repeat a 2.0 paper (${repeats[0].slice(0, 12)})`);
      }
      const key = Object.fromEntries(questions.map((q) => [q.key, q.kind === "sentence_write" ? q.item.samples[0] : q.kind === "compose" ? q.item.sample : q.item.ans]));
      const full = examTotals(paper, key);
      const blank = examTotals(paper, {});
      lowScores.push(`${level}:${full.total}/${paper.total}:${blank.total}`);
      if (full.total !== paper.total || !full.passed || blank.total !== 0 || blank.passed) {
        lowIssues.push(`HSK${level}: key scores ${full.total}, empty ${blank.total}`);
      }
    }
    check("HSK 3.0 levels 1-5: each level has a paper with the sections, parts, question counts and minutes of its official sample (40, 60, 70, 70, 72 questions), a valid key, an explanation and a translation on every question, pictures that exist, pinyin at levels 1-2 only, no long text of the 2.0 papers; the key with the model answers scores full marks and an empty paper 0",
      lowIssues.length === 0 && lowScores.length === 5, `${lowIssues.slice(0, 4).join(" | ")} ${lowScores.join(" ")}`);

    const hsk4Writing = flattenPaper(4, EXAM_H3).sections.find((s) => s.id === "W");
    const hsk4Text = hsk4Writing.questions.find((q) => q.kind === "compose");
    const hsk4TextOnly = sectionScore(hsk4Writing, { [hsk4Text.key]: hsk4Text.item.sample });
    const hsk5Writing = flattenPaper(5, EXAM_H3).sections.find((s) => s.id === "W");
    const hsk5StoryOnly = sectionScore(hsk5Writing, { [hsk5Writing.questions[0].key]: hsk5Writing.questions[0].item.sample });
    check("HSK 3.0 levels 1-5: the 80-character text of HSK 4 is worth half of its writing section, the 100-character picture story of HSK 5 a third",
      hsk4TextOnly === 50 && hsk5StoryOnly === 33, `HSK 4 text only ${hsk4TextOnly}, HSK 5 story only ${hsk5StoryOnly}`);

    const keepLow = { format: state.examFormat, set: state.examSet, level: state.examLevel, progress: localStorage.getItem(EXAM_PROGRESS_KEY) };
    saveExamProgress(null);
    state.examFormat = "3";
    const lowHome = [1, 2, 3, 4, 5].map((level) => {
      state.examLevel = level;
      renderExamHome();
      return {
        pill: view.querySelector(".paper-card .paper-head .pill").textContent, rows: view.querySelectorAll(".paper-card .paper-table tbody tr").length,
        guide: view.querySelector(".h3-card h2") ? view.querySelector(".h3-card h2").textContent : "", points: view.querySelectorAll(".h3-card li").length,
        picker: view.querySelectorAll(".format-seg [data-format]").length, note: view.querySelector(".note").textContent,
        oldNote: typeof ht === "function" && view.textContent.includes(ht("hsk12Write")), pass: view.querySelector(".paper-card").textContent.includes(level === 1 ? "120" : "180"),
        hsk6Mock: [...view.querySelectorAll(".papers-card a")].some((a) => a.href.includes("chine.in")),
        ownSample: [...view.querySelectorAll(".papers-card a")].some((a) => a.href === driveFile(H3_DRIVE[level].paper)),
      };
    });
    check("HSK 3.0 levels 1-5: with 3.0 picked, the Exam page of every level shows its own paper (question count, sections, 60% line), its own guide, the note with its level and count, and the official sample of that level; the HSK 1-2 'no writing' note and the HSK 6 mock link stay out",
      lowHome.every((home, i) => home.pill.startsWith(`${lowCounts[i + 1]} `) && home.rows === (i === 0 ? 2 : 3) && home.guide.includes(`level ${i + 1}`) && home.points >= 3 && home.picker === 2
        && home.note.includes(`level ${i + 1}`) && home.note.includes(`${lowCounts[i + 1]} `) && !home.note.includes("{") && !home.oldNote && home.pass && !home.hsk6Mock && home.ownSample),
      lowHome.map((home) => `${home.pill}/${home.rows}/${home.points}/${home.oldNote}/${home.ownSample}`).join(" | "));

    const lowSession = (level, sectionId, qIndex) => {
      saveExamProgress({ level, set: EXAM_H3, mode: "practice", sections: [sectionId], sectionIndex: 0, qIndex, responses: {}, flags: [],
        started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: false, noted: [] });
      runExamSession();
    };
    lowSession(1, "R", 15);
    const hsk1Text = { passagePy: view.querySelectorAll(".ex-passage .ex-py").length, choicePy: view.querySelectorAll(".ex-choice .ex-py").length, questionPy: view.querySelectorAll(".ex-q .ex-py").length, choices: view.querySelectorAll(".ex-choice").length };
    const hsk1Question = flattenPaper(1, EXAM_H3).sections[1].questions[15];
    view.querySelector(`.ex-choice[data-v="${hsk1Question.item.ans}"]`).click();
    document.getElementById("ex-check").click();
    const hsk1Feedback = view.querySelector(".ex-feedback") ? view.querySelector(".ex-feedback").className : "";
    lowSession(2, "W", 0);
    const hsk2Component = { chips: view.querySelectorAll(".ex-chip").length, chipPy: view.querySelectorAll(".ex-chip .ex-py").length };
    lowSession(2, "W", 5);
    const hsk2Char = Boolean(view.querySelector("input.ex-char"));
    lowSession(3, "R", 0);
    const hsk3Py = view.querySelectorAll(".ex-py").length;
    lowSession(4, "R", 25);
    const hsk4Gap = view.querySelectorAll(".ex-choice").length;
    lowSession(5, "R", 10);
    const hsk5Order = view.querySelectorAll(".ex-choice").length;
    lowSession(5, "W", 0);
    const hsk5Story = { pics: view.querySelectorAll(".ex-pic-row.story svg").length, task: view.querySelector(".ex-body").textContent.includes("100") };
    check("HSK 3.0 levels 1-5: an HSK 1 reading text shows pinyin over the text, the question and its three options and marks the key right; HSK 2 writing offers six character components without pinyin, then a box for one character; HSK 3 shows no pinyin; an HSK 4 sentence gap offers the sentences of its text; HSK 5 offers five paragraphs to order and a four-picture story of 100+ characters",
      hsk1Text.passagePy >= 1 && hsk1Text.choicePy === 3 && hsk1Text.questionPy === 1 && hsk1Text.choices === 3 && hsk1Feedback.includes("ok")
        && hsk2Component.chips === 6 && hsk2Component.chipPy === 0 && hsk2Char && hsk3Py === 0 && hsk4Gap === 3 && hsk5Order === 5 && hsk5Story.pics === 4 && hsk5Story.task,
      `HSK 1 ${JSON.stringify(hsk1Text)} ${hsk1Feedback} | HSK 2 ${JSON.stringify(hsk2Component)} ${hsk2Char} | HSK 3 ${hsk3Py} | HSK 4 ${hsk4Gap} | HSK 5 ${hsk5Order} ${JSON.stringify(hsk5Story)}`);
    document.body.classList.remove("exam-focus");
    if (keepLow.progress === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepLow.progress);
    }
    for (const [key, value] of [["examFormat", keepLow.format], ["examSet", keepLow.set], ["examLevel", keepLow.level]]) {
      if (value === undefined) {
        delete state[key];
      } else {
        state[key] = value;
      }
    }
    location.hash = "exam";
    route();
    await new Promise((resolve) => setTimeout(resolve, 40));

    // ---------- v35: the official HSK 3.0 sample set, file by file ----------
    const driveHrefs = (level, set) => [...officialPapersHtml(level, set).matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    const h3Hrefs = driveHrefs(6, EXAM_H3);
    const h3Files = ["paper", "audio", "key", "oralPaper", "oralAudio"].map((file) => h3Hrefs.indexOf(driveFile(H3_DRIVE[6][file])));
    const driveIds = Object.values(H3_DRIVE).flatMap((entry) => Object.values(entry));
    const oldFolders = [1, 2, 3, 4, 5, 6].every((level) => driveHrefs(level, "A").includes(driveFolder(H3_DRIVE[level].folder))
      && !driveHrefs(level, "A").some((href) => href.includes("/file/d/")) && driveHrefs(level, "A").some((href) => href.includes("bit.ly/ContohSoalHSKdanHSKK")));
    check("HSK 3.0 samples: in the 3.0 format the papers card opens the HSK 6 sample paper, its listening audio, its key, the speaking sample and its audio as five files, in that order, after the computer-test trial; in the 2.0 format every level links the folder of its own 3.0 sample; levels 1 and 2 have no speaking files and no file id is used twice",
      h3Files.every((position, i) => position > 0 && (i === 0 || position === h3Files[i - 1] + 1)) && h3Hrefs[0].includes("hsk3demo-intl") && oldFolders
        && !H3_DRIVE[1].oralPaper && !H3_DRIVE[2].oralAudio && [3, 4, 5, 6].every((level) => H3_DRIVE[level].oralPaper && H3_DRIVE[level].oralAudio)
        && driveIds.length === 32 && new Set(driveIds).size === 32 && driveIds.every((id) => /^[\w-]{33}$/.test(id)),
      `positions ${h3Files.join(",")} of ${h3Hrefs.length} | 2.0 folders ${oldFolders} | ids ${driveIds.length}/${new Set(driveIds).size}`);

    const hskkBIssues = [];
    const hskkTextsA = new Set(cjkStrings(HSKK_PAPERS).concat(HSKK_LEVELS.flatMap((id) => HSKK_PAPERS[id].parts.flatMap((p) => p.items.map((it) => it.zh.replace(/[^\u4e00-\u9fff]/g, "")))).filter((t) => t.length >= 6)));
    for (const id of HSKK_LEVELS) {
      const paperA = HSKK_PAPERS[id];
      const paperB = typeof HSKK_PAPERS_B !== "undefined" ? HSKK_PAPERS_B[id] : null;
      if (!paperB) {
        hskkBIssues.push(`${id}: no Paket B`);
        continue;
      }
      const shape = (paper) => paper.parts.map((p) => `${p.kind}:${p.items.length}:${p.minutes}:${p.points}`).join(",");
      if (shape(paperA) !== shape(paperB) || paperB.total !== 100 || paperB.pass !== 60 || paperB.prep !== paperA.prep) {
        hskkBIssues.push(`${id}: ${shape(paperB)}`);
      }
      paperB.parts.forEach((p) => p.items.forEach((it) => {
        const ok = it.zh && it.py && it.id && it.en && it.sec > 0
          && (!["open", "picture", "answer"].includes(p.kind) || (it.model && it.model_py))
          && (p.kind !== "picture" || it.pics.every((pic) => PICTURES[pic]));
        const zhNorm = it.zh.replace(/[^\u4e00-\u9fff]/g, "");
        if (!ok) {
          hskkBIssues.push(`${id} ${p.kind}: incomplete item`);
        }
        if (p.kind !== "picture" && zhNorm.length >= 6 && hskkTextsA.has(zhNorm)) {
          hskkBIssues.push(`${id} ${p.kind}: repeats Paket A (${it.zh.slice(0, 10)})`);
        }
      }));
    }
    check("HSKK Paket B: Beginner/Intermediate/Advanced have a second set in the same format, every item complete, no Paket A sentence repeated",
      hskkBIssues.length === 0, hskkBIssues.slice(0, 3).join(" | "));

    const keepHskkSet = state.hskkSet;
    const keepHskkAttemptsB = state.hskkAttempts;
    const keepXpB = state.xp;
    const keepDaysB = JSON.parse(JSON.stringify(state.days));
    state.hskkSet = "B";
    const sessionB = hskkRun("beginner", { speed: 0.002, noMic: true });
    sessionB.controls.begin();
    sessionB.controls.ready();
    for (let waited = 0; sessionB.phase !== "review" && waited < 6000; waited += 50) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    const firstReviewB = view.querySelector(".hk-rev-item");
    const showsB = !!firstReviewB && firstReviewB.textContent.includes(HSKK_PAPERS_B.beginner.parts[0].items[0].zh);
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    document.getElementById("hk-score").click();
    const savedB = (state.hskkAttempts || []).slice(-1)[0];
    check("HSKK Paket B: picking B runs the B items and saves the attempt as Paket B",
      showsB && !!savedB && savedB.set === "B" && savedB.level === "beginner" && savedB.total === 100,
      `review shows B ${showsB}, saved ${savedB && savedB.set}`);
    sessionB.cleanup();
    state.hskkSet = keepHskkSet;
    state.hskkAttempts = keepHskkAttemptsB;
    state.xp = keepXpB;
    state.days = keepDaysB;
    saveState();

    const copy = JSON.stringify(GUIDE_TEXT).toLowerCase();
    const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    check("guide: copy is honest (rule-based, offline, no server AI claim) and has no emoji",
      GUIDE_TEXT.id.honest.includes("offline") && GUIDE_TEXT.en.honest.toLowerCase().includes("offline")
      && !/(chatgpt|gpt-|llm|cloud ai|powered by ai|ditenagai ai)/.test(copy) && !emoji.test(copy));

    state.activity = keepActivity;
    state.onboarded = keepOnboarded;
    if (keepPlanDate !== undefined) {
      state.examDate = keepPlanDate;
    }
    if (keepPlanMistakes === undefined) {
      delete state.mistakes;
    } else {
      state.mistakes = keepPlanMistakes;
    }
    location.hash = keepHash;
  }

  // ---------- v12: HSK 6 strategy course ----------
  {
    const keepHash = location.hash;
    const keepCourse = state.course ? JSON.stringify(state.course) : null;
    const keepXp = state.xp;
    const keepDays = JSON.stringify(state.days);
    const keepExamLevel = state.examLevel;
    const keepOnboarded = state.onboarded;
    const keepLang = state.lang;
    const settle = () => new Promise((resolve) => setTimeout(resolve, 30));
    state.onboarded = true;

    const lessons = COURSE.lessons;
    const drills = lessons.flatMap((lesson) => lesson.drills);
    const items = drills.flatMap((drill) => drill.items.map((item, index) => ({ item, where: `${drill.id}#${index + 1}` })));
    const pair = (value) => Boolean(value && typeof value.id === "string" && value.id.trim() && typeof value.en === "string" && value.en.trim());
    const structure = [];
    if (lessons.map((lesson) => lesson.id).join(",") !== "l0,l1,l2,l3,l4,l5,l6,l7,l7b,l8") {
      structure.push("lesson ids");
    }
    if (new Set(drills.map((drill) => drill.id)).size !== drills.length) {
      structure.push("duplicate drill id");
    }
    for (const lesson of lessons) {
      if (!pair(lesson.title) || !pair(lesson.goal) || !lesson.zh || !lesson.notes.length) {
        structure.push(`${lesson.id} header`);
      }
      if (lesson.mock ? lesson.drills.length !== 0 : lesson.drills.length === 0) {
        structure.push(`${lesson.id} drills`);
      }
      for (const drill of lesson.drills) {
        if (!drill.id.startsWith(`${lesson.id}.d`) || !pair(drill.title) || !drill.items.length) {
          structure.push(drill.id);
        }
      }
    }
    for (const { item, where } of items) {
      let valid = pair(item.why);
      if (item.k === "judge") {
        valid = valid && HAN.test(item.zh) && typeof item.ok === "boolean" && (item.ok || (Boolean(COURSE_FLAW_TYPES[item.type]) && Boolean(item.fix) && item.fix !== item.zh));
        HAN.lastIndex = 0;
      } else if (item.k === "mc") {
        valid = valid && item.opts.length === 4 && new Set(item.opts).size === 4 && Number.isInteger(item.a) && item.a >= 0 && item.a < 4
          && Boolean(item.ask || item.stem || item.audio) && (!item.stem || Boolean(item.ask) || item.stem.includes("____"));
      } else if (item.k === "insert") {
        const blanks = (item.passage.match(/\(\d\)/g) || []).length;
        valid = valid && blanks === 5 && item.opts.length === 5 && [...item.a].sort().join("") === "01234";
      } else if (item.k === "summary") {
        valid = valid && item.min < item.max && item.readSec >= 60 && item.story.length > 0 && item.points.length >= 5
          && item.points.every((point) => pair(point.label) && point.need.length > 0 && point.need.every((group) => group.length > 0));
      } else {
        valid = false;
      }
      if (!valid) {
        structure.push(where);
      }
    }
    check("course: 10 lessons (l0-l8, with l7b for listening parts 2 and 3) with unique drills, and every one of the items is well-formed for its kind",
      structure.length === 0 && items.length >= 80, `${items.length} items; bad: ${structure.slice(0, 6).join(", ")}`);

    const mcItems = items.filter(({ item }) => item.k === "mc");
    const spread = [0, 1, 2, 3].map((slot) => mcItems.filter(({ item }) => item.a === slot).length);
    check("course: multiple-choice keys are spread over A-D (no slot above 40%)", Math.max(...spread) / mcItems.length <= 0.4, spread.join("/"));

    const courseCopy = JSON.stringify(COURSE) + JSON.stringify(COURSE_TEXT);
    const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    const textKeysMatch = Object.keys(COURSE_TEXT.id).sort().join() === Object.keys(COURSE_TEXT.en).sort().join();
    check("course: Indonesian and English UI text have the same keys, and no copy uses emoji or exclamation marks",
      textKeysMatch && !emojiRe.test(courseCopy) && !/[!！]/.test(JSON.stringify(COURSE_TEXT)) && COURSE_TEXT.id.honest.includes("perkiraan"));

    const summaries = items.filter(({ item }) => item.k === "summary");
    const modelProblems = summaries.filter(({ item }) => {
      const result = courseSummaryScore(item, item.model.title, item.model.text);
      return result.chars < item.min || result.chars > item.max || result.score < 0.9 || !item.model.title;
    });
    check("course: each model summary fits its own length range and covers at least 90% under the app's scoring",
      summaries.length === 3 && modelProblems.length === 0,
      summaries.map(({ item, where }) => `${where}: ${charCount(item.model.text)} chars, ${courseSummaryScore(item, item.model.title, item.model.text).score.toFixed(2)}`).join("; "));

    const first = summaries[0].item;
    const traditional = "研究發現，單純重複未必帶來進步。技能夠用後，人會進入自動化狀態，不再主動糾正錯誤。真正有效的是刻意練習：走出舒適區，針對弱點設定目標並及時獲得反饋。但它並不愉快，所以多數人半途而廢。";
    const tradScore = courseSummaryScore(first, "熟一定能生巧嗎？", traditional);
    const noTitle = courseSummaryScore(first, "", traditional);
    const tooShort = courseSummaryScore(first, "题目", "重复不一定带来进步。要刻意练习。");
    const empty = courseSummaryScore(first, "题目", "重复");
    check("course summary scoring: traditional characters match the key points; no title costs 10%; short text loses length credit; under 10 characters scores 0",
      tradScore.hits.every(Boolean) && Math.abs(tradScore.score - noTitle.score - 0.1) < 1e-9 && tooShort.lengthFactor < 1 && tooShort.score < tradScore.score
      && empty.score === 0 && empty.hits.every((hit) => !hit),
      `trad ${tradScore.score.toFixed(2)} (${tradScore.hits.filter(Boolean).length}/${first.points.length}), no title ${noTitle.score.toFixed(2)}, short ${tooShort.score.toFixed(2)}, empty ${empty.score}`);

    const insertItem = items.find(({ item }) => item.k === "insert").item;
    const twoRight = insertItem.a.map((option, blank) => (blank < 2 ? option : -1));
    const judgeItem = items.find(({ item }) => item.k === "judge" && !item.ok).item;
    check("course scoring: judge and choice are all-or-nothing, 选句填空 gives credit per blank, and blanks weigh more in the drill percent",
      courseScoreItem(judgeItem, false) === 1 && courseScoreItem(judgeItem, true) === 0 && courseScoreItem(mcItems[0].item, mcItems[0].item.a) === 1
      && courseScoreItem(mcItems[0].item, (mcItems[0].item.a + 1) % 4) === 0 && Math.abs(courseScoreItem(insertItem, twoRight) - 0.4) < 1e-9
      && courseItemWeight(insertItem) === 5 && coursePercent([insertItem, mcItems[0].item], [1, 0]) === 83);

    // v32: pace clock of the drills (seconds per item at exam pace, the clock text, the totals of a run)
    {
      const flawItem = items.find(({ item }) => item.ask === ASK_FLAW).item;
      const audioItem = items.find(({ item }) => item.audio).item;
      const passageItem = items.find(({ item }) => item.k === "mc" && item.passage).item;
      const summaryItem = summaries[0].item;
      const oneBlank = { k: "mc", stem: "他____了。", opts: [], a: 0 };
      const threeBlanks = { k: "mc", stem: "他____了，____也____。", opts: [], a: 0 };
      const seconds = [judgeItem, flawItem, oneBlank, threeBlanks, insertItem, audioItem, passageItem, summaryItem].map(courseItemSeconds);
      const clockTexts = [coursePaceText(40, 0), coursePaceText(40, 40), coursePaceText(40, 47), coursePaceText(240, 5)];
      const totals = courseTimeTotals([{ used: 10, budget: 15 }, undefined, { used: 50, budget: 40 }]);
      const everyItemTimed = items.every(({ item }) => Number.isInteger(courseItemSeconds(item)) && courseItemSeconds(item) >= 15);
      check("course v32 pace clock: seconds per item follow the exam pace of the lesson notes (one sentence 15, four-sentence 语病 40, one blank 20, several blanks 45, 48 per 选句填空 blank, 15 after a recording, 75 per passage question, writing at 35 minutes per 400 characters), the clock shows +m:ss once over, and a run adds up used, pace and items over",
        seconds.join() === [15, 40, 20, 45, insertItem.a.length * 48, 15, 75, Math.round(summaryItem.max * 5.25)].join()
        && clockTexts.join() === "0:40,0:00,+0:07,3:55" && everyItemTimed
        && totals.count === 2 && totals.used === 60 && totals.budget === 55 && totals.over === 1,
        `seconds ${seconds.join("/")} clock ${clockTexts.join(" ")} totals ${JSON.stringify(totals)}`);
    }

    // UI: lesson list, lesson page, a full drill, the missed-item retry
    state.course = {};
    const uiErrors = [];
    location.hash = "course";
    route();
    await settle();
    if (view.querySelectorAll(".cr-lesson").length !== 10 || !view.querySelector("#cr-resume") || document.body.dataset.route !== "course"
      || !document.querySelector("#tabbar a.active[href='#exam']")) {
      uiErrors.push("course home");
    }
    location.hash = "course/l1";
    route();
    await settle();
    if (!view.querySelector(".cr-notes table") || view.querySelectorAll(".cr-drills li").length !== 1 || state.course.last !== "l1") {
      uiErrors.push("lesson page");
    }
    const l1 = courseDrill("l1.d1").drill;
    const answerRun = async (wrongIndexes) => {
      for (let step = 0; step < 50 && courseRun && !courseRun.done; step += 1) {
        const index = courseRun.order[courseRun.pos];
        const item = l1.items[index];
        const wantOk = wrongIndexes.includes(index) ? !item.ok : item.ok;
        view.querySelectorAll("#cr-item .ex-choice")[wantOk ? 0 : 1].click();
        document.getElementById("cr-check").click();
        if (!view.querySelector(".ex-feedback")) {
          uiErrors.push(`no feedback at ${index}`);
        }
        document.getElementById("cr-next").click();
      }
    };
    courseRun = null;
    location.hash = "course/l1.d1";
    route();
    await settle();
    const checkStartsDisabled = document.getElementById("cr-check").disabled;
    await answerRun([1, 4]);
    const afterFirst = JSON.stringify([state.course.best["l1.d1"], state.course.missed["l1.d1"]]);
    const resultShown = Boolean(view.querySelector(".cr-score")) && view.querySelector(".cr-score").textContent === "75%";
    courseRun = null;
    location.hash = "course/l1.d1.x";
    route();
    await settle();
    const retryLength = courseRun.order.length;
    await answerRun([]);
    check("course UI: lesson list, lesson notes, a drill with instant feedback, saved best score, and a retry that holds only the missed items",
      uiErrors.length === 0 && checkStartsDisabled && afterFirst === JSON.stringify([75, [1, 4]]) && resultShown && retryLength === 2
      && state.course.missed["l1.d1"].length === 0 && state.course.best["l1.d1"] === 75,
      `${uiErrors.join(", ")} first ${afterFirst} retry ${retryLength} missed ${JSON.stringify(state.course.missed["l1.d1"])}`);

    // v32 UI: the pace clock runs in a drill, turns red past the exam pace, stops on Check, and the result shows the time.
    {
      const paceOf = () => document.getElementById("cr-pace");
      const keepCourse = JSON.stringify(state.course);
      courseRun = null;
      location.hash = "course/l7.d1";
      route();
      await settle();
      const audioWaits = Boolean(paceOf()) && paceOf().classList.contains("wait") && paceOf().textContent === "0:15" && !courseRun.paceOn;
      courseRun = null;
      location.hash = "course/l1.d1";
      route();
      await settle();
      const startText = paceOf() ? paceOf().textContent : "";
      const startRuns = Boolean(paceOf()) && !paceOf().classList.contains("wait") && !paceOf().classList.contains("over") && courseRun.paceOn;
      courseRun.spent = 16;
      for (let wait = 0; wait < 40 && paceOf().textContent === startText; wait += 1) {
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
      const overText = paceOf().textContent;
      const overRed = paceOf().classList.contains("over");
      const timedIndex = courseRun.order[0];
      view.querySelectorAll("#cr-item .ex-choice")[0].click();
      document.getElementById("cr-check").click();
      const kept = courseRun.times[timedIndex];
      const stopped = courseTimer === null && paceOf().textContent === overText;
      document.getElementById("cr-next").click();
      const freshClock = paceOf().textContent === "0:15" && courseRun.spent === 0;
      // Show the result of this one timed answer without storing a finished run.
      courseRun.order = [timedIndex];
      courseRun.done = true;
      renderCourseRun();
      const timeLine = view.querySelector(".cr-time") ? view.querySelector(".cr-time").textContent : "";
      courseRun = null;
      state.course = JSON.parse(keepCourse);
      check("course v32 UI: the drill shows a pace clock that waits for a recording, counts down from the first second, turns red and counts up past the exam pace, stops on Check and starts fresh on the next question; the result names the time used, the exam pace and the questions over it",
        audioWaits && startText === "0:15" && startRuns && /^\+0:0[2-4]$/.test(overText) && overRed && kept && kept.budget === 15 && kept.used >= 17 && stopped && freshClock
        && timeLine.includes(kt("examPace")) && timeLine.includes(`1 ${kt("of")} 1 ${kt("overTime")}`),
        `audio waits ${audioWaits} start ${startText} over ${overText} red ${overRed} kept ${JSON.stringify(kept)} stopped ${stopped} fresh ${freshClock} line ${timeLine}`);
    }

    // v33: the clock can be switched off and on by a tap on it, in Profile, and in the vocabulary quiz.
    {
      const paceOf = () => document.getElementById("cr-pace");
      const keepCourse = JSON.stringify(state.course);
      const keepOff = state.timerOff;
      state.timerOff = false;
      courseRun = null;
      location.hash = "course/l1.d1";
      route();
      await settle();
      const isButton = paceOf().tagName === "BUTTON" && paceOf().title === kt("paceToggle");
      paceOf().click();
      const offShown = state.timerOff === true && paceOf().textContent === kt("paceOff") && paceOf().classList.contains("wait");
      courseRun.spent = 0;
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const notCounting = courseRun.spent === 0;
      const offIndex = courseRun.order[0];
      view.querySelectorAll("#cr-item .ex-choice")[0].click();
      document.getElementById("cr-check").click();
      const notKept = courseRun.times[offIndex] === undefined;
      document.getElementById("cr-next").click();
      const staysOff = paceOf().textContent === kt("paceOff");
      courseRun.order = [offIndex];
      courseRun.done = true;
      renderCourseRun();
      const noTimeLine = Boolean(view.querySelector(".cr-score")) && !view.querySelector(".cr-time");
      courseRun = null;
      location.hash = "course/l1.d1";
      route();
      await settle();
      paceOf().click();
      const backOn = state.timerOff === false && paceOf().textContent === "0:15" && !paceOf().classList.contains("wait");
      courseRun = null;

      location.hash = "me";
      route();
      await settle();
      const box = document.getElementById("timer");
      const boxOn = Boolean(box) && box.checked;
      box.checked = false;
      box.onchange({ target: box });
      const boxSwitchesOff = state.timerOff === true;
      location.hash = "exam/quick";
      route();
      await settle();
      document.getElementById("go").click();
      const quizClock = document.getElementById("qq-clock");
      const quizOff = Boolean(quizClock) && quizClock.textContent === kt("paceOff");
      quizClock.click();
      const quizOn = state.timerOff === false && /^0:0\d$/.test(document.getElementById("qq-clock").textContent);
      location.hash = "course";
      route();
      await settle();
      state.timerOff = keepOff;
      state.course = JSON.parse(keepCourse);
      check("v33 clock switch: a tap on the drill clock switches it off (it says so, counts nothing, keeps no time, and the result has no time line) and on again; the Profile switch does the same, and the vocabulary quiz follows it",
        isButton && offShown && notCounting && notKept && staysOff && noTimeLine && backOn && boxOn && boxSwitchesOff && quizOff && quizOn,
        `button ${isButton} off ${offShown} still ${notCounting} not kept ${notKept} stays ${staysOff} no line ${noTimeLine} on ${backOn} box ${boxOn}/${boxSwitchesOff} quiz ${quizOff}/${quizOn}`);
    }

    // UI: summary drill (read, write with the story hidden, estimate with checklist and model answer)
    courseRun = null;
    location.hash = "course/l5.d1";
    route();
    await settle();
    const l5 = courseDrill("l5.d1").drill.items[0];
    const readPhase = Boolean(view.querySelector(".ex-readbar")) && Boolean(view.querySelector(".ex-passage")) && !document.getElementById("cr-body");
    document.getElementById("cr-write").click();
    const storyHidden = !view.querySelector(".ex-passage") && Boolean(document.getElementById("cr-body"));
    document.getElementById("cr-title").value = l5.model.title;
    document.getElementById("cr-body").value = l5.model.text;
    document.getElementById("cr-body").oninput();
    const liveCount = document.getElementById("cr-count").textContent === String(charCount(l5.model.text));
    document.getElementById("cr-check").click();
    const checklist = view.querySelectorAll(".cr-check li").length === l5.points.length + 2;
    const savedText = state.course.texts["l5.d1"] && state.course.texts["l5.d1"].body === l5.model.text;
    document.getElementById("cr-next").click();
    // v19: the typing drill is optional, so on its own it no longer finishes the lesson; the tap-only drill does (checked below).
    const typingAloneNotDone = !courseLessonStatus(courseLesson("l5")).done && courseLessonStatus(courseLesson("l5")).total === 1;
    check("course UI: the 缩写 drill hides the story while writing, counts characters live, then shows the key-point checklist, the model answer and an estimate; it is optional and does not finish the lesson by itself",
      readPhase && storyHidden && liveCount && checklist && savedText && state.course.best["l5.d1"] >= 90 && typingAloneNotDone,
      `read ${readPhase} hidden ${storyHidden} count ${liveCount} checklist ${checklist} best ${state.course.best["l5.d1"]} notDone ${typingAloneNotDone}`);

    // ---------- v30: new 语病 questions in every round (course_gen.js) ----------
    {
      // Every sentence every pattern can give, faulty and correct.
      const genProblems = [];
      const genSeen = new Map();
      const genFixes = [];
      const flawTypes = Object.keys(COURSE_FLAW_TYPES);
      const fullStop = /[。！？]$/;
      for (const pattern of GEN_FLAW_PATTERNS) {
        for (const ok of [false, true]) {
          const count = genSentenceCount(pattern, ok);
          for (let use = 0; use < count; use += 1) {
            const item = genJudgeItem({ p: pattern.id, u: use, ok: ok ? 1 : 0 });
            const texts = item ? [item.zh, item.why.id, item.why.en].concat(ok ? [] : [item.fix]) : [];
            if (!item || item.k !== "judge" || item.ok !== ok || texts.some((part) => typeof part !== "string" || !part.trim() || /[{}]|undefined/.test(part))
              || !fullStop.test(item.zh) || (!ok && (item.fix === item.zh || !fullStop.test(item.fix) || !flawTypes.includes(item.type)))) {
              genProblems.push(`${pattern.id} ${ok ? "ok" : "bad"} ${use}`);
              continue;
            }
            if (genSeen.has(item.zh)) {
              genProblems.push(`twice: ${item.zh}`);
            }
            genSeen.set(item.zh, ok);
            if (!ok) {
              genFixes.push(item.fix);
            }
          }
        }
      }
      const fixIsFaulty = genFixes.filter((fix) => genSeen.get(fix) === false);
      const genCount = genTotals();
      check("course v30 generator: every sentence of every pattern is complete, no sentence comes twice or is both right and wrong, each faulty one has a fault type, a reason in both languages and a fix that is not itself a faulty sentence",
        genProblems.length === 0 && fixIsFaulty.length === 0 && genCount.all === genSeen.size && genCount.bad === genFixes.length
          && genCount.patterns >= 45 && genCount.bad >= 2700 && genCount.ok >= 4000,
        `${genCount.patterns} patterns, ${genCount.bad} faulty + ${genCount.ok} correct = ${genSeen.size} sentences. ${genProblems.slice(0, 4).join("; ")} ${fixIsFaulty.slice(0, 2).join("; ")}`);

      // 80 rounds in a row, the way the two lessons ask for them.
      const counters = { bad: 0, ok: 0 };
      const shownOnce = new Set();
      const roundProblems = [];
      const keyCounts = [0, 0, 0, 0];
      let comeBack = 0;
      for (let round = 0; round < 80; round += 1) {
        const kind = round % 2 ? "mc" : "judge";
        const size = kind === "mc" ? 5 : 8;
        const before = { ...counters };
        const specs = genRoundSpecs(kind, size, counters);
        const made = specs.map(genItem);
        const sameAgain = JSON.stringify(specs.map(genItem)) === JSON.stringify(made)
          && JSON.stringify(genRoundSpecs(kind, size, before)) === JSON.stringify(specs);
        if (made.includes(null) || made.length !== size || !sameAgain) {
          roundProblems.push(`round ${round} not rebuilt the same`);
          continue;
        }
        if (kind === "judge") {
          const faulty = made.filter((item) => !item.ok).length;
          if (made.some((item) => item.k !== "judge") || faulty < 3 || faulty > 5) {
            roundProblems.push(`round ${round}: ${faulty} faulty of 8`);
          }
        } else if (made.some((item) => item.k !== "mc" || item.opts.length !== 4 || new Set(item.opts).size !== 4 || !item.fix || !pair(item.why)
          || item.opts.filter((option) => genSeen.get(option) === false).length !== 1 || genSeen.get(item.opts[item.a]) !== false)) {
          roundProblems.push(`round ${round}: a question without exactly one faulty sentence`);
        }
        for (const item of made) {
          if (item.k === "mc") {
            keyCounts[item.a] += 1;
          }
          for (const sentence of item.k === "mc" ? item.opts : [item.zh]) {
            comeBack += shownOnce.has(sentence) ? 1 : 0;
            shownOnce.add(sentence);
          }
        }
      }
      check("course v30 generator: 80 rounds in a row bring no sentence back, a round can be rebuilt exactly from what is saved, a right-or-wrong round has 3 to 5 faulty sentences of 8, an exam-format question has exactly one faulty sentence of four, and the answer letters are spread",
        roundProblems.length === 0 && comeBack === 0 && shownOnce.size === 40 * 8 + 40 * 5 * 4 && Math.max(...keyCounts) <= 80 && Math.min(...keyCounts) >= 30,
        `${shownOnce.size} sentences shown, ${comeBack} came back, keys ${keyCounts.join("/")}. ${roundProblems.slice(0, 3).join("; ")}`);

      // UI: the card on the lesson page, a round, the retry, the next round.
      const genUi = [];
      const statusBefore = JSON.stringify([courseLessonStatus(courseLesson("l1")), courseLessonStatus(courseLesson("l2"))]);
      const fixedBest = state.course.best["l1.d1"];
      courseRun = null;
      location.hash = "course";
      route();
      await settle();
      const tagged = [...view.querySelectorAll(".cr-lesson")].filter((row) => row.textContent.includes(kt("endlessTag"))).length;
      location.hash = "course/l1";
      route();
      await settle();
      const card = view.querySelector(".cr-endless");
      if (tagged !== 3 || !card || !card.querySelector('a[href="#course/l1.g1"]') || card.querySelector('a[href="#course/l1.g1.x"]')
        || !card.textContent.includes(String(genCount.patterns)) || view.querySelectorAll(".cr-drills li").length !== 1) {
        genUi.push(`lesson card (tagged ${tagged})`);
      }
      // Answers a round: the first `wrong` items with a wrong choice, the rest with the key. Gives back the sentences shown.
      const playRound = async (hash, drillId, wrong) => {
        const drill = courseDrill(drillId).drill;
        const sentences = [];
        courseRun = null;
        location.hash = hash;
        route();
        await settle();
        for (let step = 0; step < 20 && courseRun && !courseRun.done; step += 1) {
          const item = drill.items[courseRun.order[courseRun.pos]];
          const key = item.k === "mc" ? item.a : item.ok ? 0 : 1;
          const choices = view.querySelectorAll("#cr-item .ex-choice");
          choices[step < wrong ? (key + 1) % choices.length : key].click();
          document.getElementById("cr-check").click();
          const feedback = view.querySelector("#cr-feedback") ? view.querySelector("#cr-feedback").textContent : "";
          if (choices.length !== (item.k === "mc" ? 4 : 2) || !feedback.includes(cl(item.why))
            || (item.fix && !(feedback.includes(item.fix) && feedback.includes(COURSE_FLAW_TYPES[item.type].zh)))) {
            genUi.push(`feedback ${drillId} step ${step}`);
          }
          sentences.push(...(item.k === "mc" ? item.opts : [item.zh]));
          document.getElementById("cr-next").click();
        }
        return sentences;
      };
      const firstRound = await playRound("course/l1.g1", "l1.g1", 2);
      const firstSaved = JSON.stringify([state.course.lastPct["l1.g1"], state.course.missed["l1.g1"].length, state.course.genRun["l1.g1"].length]);
      const actions = [...view.querySelectorAll(".cr-actions a")].map((link) => link.getAttribute("href"));
      const resultPage = view.querySelector(".cr-score") && view.querySelector(".cr-score").textContent === "75%"
        && actions.filter((href) => href === "#course/l1.g1").length === 1 && actions.includes("#course/l1.g1.x")
        && !view.querySelector(".cr-result").textContent.includes(` · ${kt("best")} `);
      // After a restart the items are gone; "retry the missed ones" must build the same round again.
      courseDrill("l1.g1").drill.items = [];
      const retried = await playRound("course/l1.g1.x", "l1.g1", 0);
      const retrySame = retried.length === 2 && retried.every((sentence) => firstRound.includes(sentence)) && state.course.missed["l1.g1"].length === 0;
      const secondRound = await playRound("course/l1.g1", "l1.g1", 0);
      const examRound = await playRound("course/l2.g1", "l2.g1", 0);
      const allNew = new Set([...firstRound, ...secondRound, ...examRound]).size === 8 + 8 + 20;
      const statusAfter = JSON.stringify([courseLessonStatus(courseLesson("l1")), courseLessonStatus(courseLesson("l2"))]);
      // From a fixed drill of the lesson, the result page offers the new-questions drill once.
      courseRun = null;
      location.hash = "course/l1.d1";
      route();
      await settle();
      await answerRun([]);
      const offered = view.querySelectorAll('.cr-actions a[href="#course/l1.g1"]').length === 1;
      state.course.best["l1.d1"] = fixedBest;
      // Two devices: the one that has handed out more sentences wins, so a synced device does not start over.
      const ahead = { ...defaultState(), touched: 2, course: { gen: { bad: 40, ok: 12 } } };
      const behind = { ...defaultState(), touched: 3, course: { gen: { bad: 8, ok: 90 } } };
      const syncedGen = JSON.stringify(mergeStates(ahead, behind).course.gen) === JSON.stringify({ bad: 40, ok: 90 })
        && JSON.stringify(mergeStates(behind, ahead).course.gen) === JSON.stringify({ bad: 40, ok: 90 });
      check("course v30 UI: lessons 1 and 2 have a 'new questions every round' card (three lessons carry the tag); a round shows the fault type, the fix and the reason, keeps its score and its missed items, the retry rebuilds the same round, the next round has only new sentences, the lesson status is untouched, and two devices keep the higher count",
        genUi.length === 0 && firstSaved === JSON.stringify([75, 2, 8]) && resultPage && retrySame && secondRound.length === 8 && examRound.length === 20 && allNew
          && state.course.lastPct["l1.g1"] === 100 && state.course.lastPct["l2.g1"] === 100 && statusAfter === statusBefore && offered && syncedGen
          && state.course.gen.bad + state.course.gen.ok >= 36,
        `${genUi.join(", ")} first ${firstSaved} result ${Boolean(resultPage)} retry ${retried.length} same ${retrySame} rounds ${secondRound.length}/${examRound.length} new ${allNew} status ${statusAfter === statusBefore} offered ${offered} synced ${syncedGen} handed out ${JSON.stringify(state.course.gen)}`);
    }

    // ---------- v31: fixed drills come in a new order every run; lesson 3 has new word-choice questions every round ----------
    {
      // The order of a run.
      const orderProblems = [];
      const drillOf = (id) => courseDrill(id).drill;
      const plainOf = (drill) => drill.items.map((_, index) => index).join();
      for (const id of ["l1.d1", "l2.d1", "l3.d1", "l6.d1", "l7b.d2"]) {
        const drill = drillOf(id);
        let before = plainOf(drill);
        for (let runNo = 0; runNo < 12; runNo += 1) {
          const order = courseRunOrder(drill);
          const complete = [...order].sort((a, b) => a - b).join() === plainOf(drill);
          // Questions on the same audio stay next to each other, in the order they were written in.
          const audioKept = order.every((index, at) => {
            const item = drill.items[index];
            const earlier = drill.items[index - 1];
            return !(earlier && item.audio && earlier.audio === item.audio) || order[at - 1] === index - 1;
          });
          if (!complete || !audioKept || order.join() === before) {
            orderProblems.push(`${id} run ${runNo}: ${order.join()}`);
          }
          before = order.join();
        }
      }
      // The same order twice in a row is not possible, even when the mixer gives the same result again.
      const stuck = drillOf("l1.d1");
      const stuckFirst = courseRunOrder(stuck, seededRng(4)).join();
      const stuckSecond = courseRunOrder(stuck, seededRng(4)).join();
      // Drills that walk through a text, a summary, a starting test or a generated round keep their order.
      const kept = ["l0.d1", "l4.d1", "l5.d1", "l5.d2", "l6.d2", "l6.d3"].filter((id) => {
        const drill = drillOf(id);
        return courseRunOrder(drill).join() !== plainOf(drill) || courseRunOrder(drill).join() !== plainOf(drill);
      });
      const genKept = drillOf("l1.g1").items.length === 8 && courseRunOrder(drillOf("l1.g1")).join() === plainOf(drillOf("l1.g1"));
      courseRun = null;
      location.hash = "course/l2.d1";
      route();
      await settle();
      const startedMixed = courseRun && courseRun.order.join() !== plainOf(drillOf("l2.d1")) && courseRun.order.length === drillOf("l2.d1").items.length;
      courseRun = null;
      check("course v31 order: a fixed drill of separate questions starts in a new order every run and never in the order of the run before, questions on the same audio stay together, and drills that follow a text, a summary, the starting test or a generated round keep their order",
        orderProblems.length === 0 && stuckFirst !== stuckSecond && kept.length === 0 && genKept && startedMixed,
        `${orderProblems.slice(0, 3).join("; ")} stuck ${stuckFirst !== stuckSecond} moved ${kept.join(",")} generated kept ${genKept} started mixed ${Boolean(startedMixed)}`);

      // Every word-choice question the sets can give.
      const wordProblems = [];
      const stems = new Set();
      for (const set of GEN_WORD_SETS) {
        const total = set.words.reduce((sum, word) => sum + word[2].length, 0);
        if (set.words.length !== 4 || new Set(set.words.map((word) => word[0])).size !== 4 || set.words.some((word) => !pair(word[1]) || word[2].length < 2)) {
          wordProblems.push(`set ${set.id}`);
        }
        for (let use = 0; use < total; use += 1) {
          const item = genWordItem({ w: set.id, u: use });
          const keyWord = item && set.words.find((word) => word[0] === item.opts[item.a]);
          if (!item || item.k !== "mc" || item.opts.length !== 4 || new Set(item.opts).size !== 4 || item.stem.split("____").length !== 2
            || !/[。！？]$/.test(item.stem) || !pair(item.why) || !keyWord || !keyWord[2].includes(item.stem)
            || !item.why.id.startsWith(keyWord[1].id) || !item.why.en.startsWith(keyWord[1].en)) {
            wordProblems.push(`${set.id} ${use}`);
            continue;
          }
          if (stems.has(item.stem)) {
            wordProblems.push(`twice: ${item.stem}`);
          }
          stems.add(item.stem);
        }
      }
      const wordCounters = {};
      const wordShown = new Set();
      const wordKeys = [0, 0, 0, 0];
      let wordBack = 0;
      let wordRebuilt = true;
      for (let round = 0; round < 45; round += 1) {
        const before = { ...wordCounters };
        const specs = genRoundSpecs("word", 5, wordCounters);
        const made = specs.map(genItem);
        wordRebuilt = wordRebuilt && !made.includes(null) && JSON.stringify(genRoundSpecs("word", 5, before)) === JSON.stringify(specs)
          && JSON.stringify(specs.map(genItem)) === JSON.stringify(made);
        for (const item of made) {
          wordBack += wordShown.has(item.stem) ? 1 : 0;
          wordShown.add(item.stem);
          wordKeys[item.a] += 1;
        }
      }
      const wordTotals = genTotals();
      check("course v31 word choice: every set has four different words with a usage note in both languages, every question has one blank and its key is the word the sentence was written for, no question comes twice, 45 rounds in a row bring no question back and can be rebuilt from what is saved, and the answer letters are spread",
        wordProblems.length === 0 && wordTotals.wordSets === GEN_WORD_SETS.length && wordTotals.words === stems.size && genWordCount() === stems.size
          && wordTotals.wordSets >= 19 && stems.size >= 225 && wordBack === 0 && wordShown.size === 225 && wordRebuilt
          && Math.min(...wordKeys) >= 35 && Math.max(...wordKeys) <= 80,
        `${wordTotals.wordSets} sets, ${stems.size} questions, ${wordShown.size} shown, ${wordBack} came back, rebuilt ${wordRebuilt}, keys ${wordKeys.join("/")}. ${wordProblems.slice(0, 4).join("; ")}`);

      // UI: the card on lesson 3, a round with its feedback, the next round.
      const wordUi = [];
      const l3StatusBefore = JSON.stringify(courseLessonStatus(courseLesson("l3")));
      const wordBefore = state.course.gen.word || 0;
      const flawBefore = JSON.stringify([state.course.gen.bad, state.course.gen.ok]);
      courseRun = null;
      location.hash = "course/l3";
      route();
      await settle();
      const wordCard = view.querySelector(".cr-endless");
      if (!wordCard || !wordCard.querySelector('a[href="#course/l3.g1"]') || !wordCard.textContent.includes(String(wordTotals.words))
        || !wordCard.textContent.includes(String(wordTotals.wordSets))) {
        wordUi.push("lesson card");
      }
      const playWords = async (wrong) => {
        const drill = drillOf("l3.g1");
        const shown = [];
        courseRun = null;
        location.hash = "course/l3.g1";
        route();
        await settle();
        for (let step = 0; step < 10 && courseRun && !courseRun.done; step += 1) {
          const item = drill.items[courseRun.order[courseRun.pos]];
          const choices = view.querySelectorAll("#cr-item .ex-choice");
          if (choices.length !== 4 || !view.querySelector("#cr-item").textContent.includes(item.stem)) {
            wordUi.push(`question ${step}`);
          }
          choices[step < wrong ? (item.a + 1) % 4 : item.a].click();
          document.getElementById("cr-check").click();
          const feedback = view.querySelector("#cr-feedback") ? view.querySelector("#cr-feedback").textContent : "";
          if (!feedback.includes(cl(item.why))) {
            wordUi.push(`feedback ${step}`);
          }
          shown.push(item.stem);
          document.getElementById("cr-next").click();
        }
        return shown;
      };
      const wordFirst = await playWords(1);
      const wordSaved = JSON.stringify([state.course.lastPct["l3.g1"], state.course.missed["l3.g1"].length, state.course.genRun["l3.g1"].length]);
      const wordSecond = await playWords(0);
      const wordsNew = new Set([...wordFirst, ...wordSecond]).size === 10;
      const ahead = { ...defaultState(), touched: 2, course: { gen: { bad: 3, ok: 4, word: 60 } } };
      const behind = { ...defaultState(), touched: 3, course: { gen: { bad: 9, ok: 1, word: 15 } } };
      const wordSynced = JSON.stringify(mergeStates(ahead, behind).course.gen) === JSON.stringify({ bad: 9, ok: 4, word: 60 })
        && JSON.stringify(mergeStates(behind, ahead).course.gen) === JSON.stringify({ bad: 9, ok: 4, word: 60 });
      check("course v31 UI: lesson 3 has a 'new questions every round' card for word choice; a round has 5 one-blank questions with 4 words, the feedback explains all four words, the next round has only new questions, the 语病 counters and the lesson status are untouched, and two devices keep the higher count",
        wordUi.length === 0 && wordSaved === JSON.stringify([80, 1, 5]) && wordSecond.length === 5 && wordsNew && state.course.lastPct["l3.g1"] === 100
          && state.course.gen.word === wordBefore + 10 && JSON.stringify([state.course.gen.bad, state.course.gen.ok]) === flawBefore
          && JSON.stringify(courseLessonStatus(courseLesson("l3"))) === l3StatusBefore && wordSynced,
        `${wordUi.join(", ")} first ${wordSaved} second ${wordSecond.length} new ${wordsNew} handed out ${state.course.gen.word} (was ${wordBefore}) status ${JSON.stringify(courseLessonStatus(courseLesson("l3"))) === l3StatusBefore} synced ${wordSynced}`);
    }

    // ---------- v19: a lesson, worked examples with answers and a tap-only drill for every exam part ----------
    const partCodes = ["L1", "L2", "L3", "R1", "R2", "R3", "R4", "W"];
    const tapOnly = (drill) => !drill.optional && drill.items.every((item) => item.k !== "summary");
    const uncovered = partCodes.filter((code) => !lessons.some((lesson) => (lesson.covers || []).includes(code) && pair(lesson.part)
      && (lesson.examples || []).length > 0 && lesson.drills.some(tapOnly)));
    const strayCodes = lessons.flatMap((lesson) => lesson.covers || []).filter((code) => !partCodes.includes(code));
    // The starting test (l0) keeps its one short summary; in the lessons for an exam part, typing is never required.
    const typingRequired = lessons.filter((lesson) => lesson.covers).flatMap((lesson) => lesson.drills)
      .filter((drill) => !drill.optional && drill.items.some((item) => item.k === "summary")).map((drill) => drill.id);
    check("course v19: each of the 8 exam parts (listening 1-3, reading 1-4, writing) has a lesson with a worked example and a drill that needs no typing; in those lessons every typing drill is optional",
      uncovered.length === 0 && strayCodes.length === 0 && typingRequired.length === 0,
      `uncovered ${uncovered.join(" ")} stray ${strayCodes.join(" ")} typing ${typingRequired.join(" ")}`);

    const examples = lessons.flatMap((lesson) => (lesson.examples || []).map((example, index) => ({ example, where: `${lesson.id}#${index + 1}` })));
    const badExamples = examples.filter(({ example }) => {
      const questions = example.qs || [];
      const questionsOk = questions.every((q) => q.opts.length === 4 && new Set(q.opts).size === 4 && Number.isInteger(q.a) && q.a >= 0 && q.a < 4
        && Boolean(q.ask || q.stem || example.audio));
      const insertOk = !example.insert || ((example.passage.match(/\(\d\)/g) || []).length === 5 && example.insert.opts.length === 5
        && [...example.insert.a].sort().join("") === "01234");
      const hasTask = questions.length > 0 || Boolean(example.insert) || (pair(example.task) && Boolean(example.story || example.passage));
      const stepsOk = Array.isArray(example.steps) && example.steps.some((block) => block.ol || block.ul || block.table)
        && (questions.length > 0 || Boolean(example.insert) || example.steps.some((block) => block.zh));
      return !(pair(example.label) && questionsOk && insertOk && hasTask && stepsOk);
    }).map(({ where }) => where);
    check("course v19: every worked example has a label, a well-formed question or task, thinking steps, and (for writing) a model text",
      examples.length >= 11 && badExamples.length === 0, `${examples.length} examples; bad: ${badExamples.join(", ")}`);

    const storyChars = charCount(STORY_BOOKSHOP.join(""));
    const modelText = MODEL_BOOKSHOP.text.join("");
    const modelChars = charCount(modelText);
    check("course v19: the full-size writing example has a story of 850-1100 characters and a titled model answer of 360-440 characters with no direct speech of the form 说：“ and no opinion words",
      storyChars >= 850 && storyChars <= 1100 && modelChars >= 360 && modelChars <= 440 && charCount(MODEL_BOOKSHOP.title) >= 2
      && !/[：:]“|我觉得|我认为|我们应该/.test(modelText) && courseLesson("l5").examples[0].story === STORY_BOOKSHOP,
      `story ${storyChars} model ${modelChars}`);

    // UI: the lesson page shows notes, then examples with the answer closed, then drills with one filled button
    const v19Errors = [];
    const outsideReveal = (article) => {
      const copy = article.cloneNode(true);
      copy.querySelectorAll("details").forEach((details) => details.remove());
      return copy;
    };
    const follows = (first, second) => Boolean(first && second && (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING));
    for (const lesson of lessons.filter((entry) => (entry.examples || []).length)) {
      location.hash = `course/${lesson.id}`;
      route();
      await settle();
      const articles = [...view.querySelectorAll(".cr-examples .cr-ex")];
      if (articles.length !== lesson.examples.length) {
        v19Errors.push(`${lesson.id}: ${articles.length} example cards`);
        continue;
      }
      if (!follows(view.querySelector(".cr-notes"), view.querySelector(".cr-examples")) || !follows(view.querySelector(".cr-examples"), view.querySelector(".cr-drills"))) {
        v19Errors.push(`${lesson.id}: order`);
      }
      articles.forEach((article, index) => {
        const example = lesson.examples[index];
        const reveal = article.querySelector("details.cr-reveal");
        const open = outsideReveal(article);
        if (!reveal || reveal.open || !reveal.querySelector("summary").textContent.trim()) {
          v19Errors.push(`${lesson.id}#${index + 1}: answer not closed`);
          return;
        }
        if (open.querySelector(".cr-answer, .cr-model, .cr-transcript")) {
          v19Errors.push(`${lesson.id}#${index + 1}: answer outside the closed part`);
        }
        const answers = [...reveal.querySelectorAll(".cr-answer")].map((row) => row.textContent.replace(/\s+/g, " "));
        (example.qs || []).forEach((q, number) => {
          if (!answers[number] || !answers[number].includes(`${EXAM_LETTERS[q.a]} ${q.opts[q.a]}`)) {
            v19Errors.push(`${lesson.id}#${index + 1}: key of question ${number + 1}`);
          }
          if (open.querySelectorAll(".ex-bank")[number + (example.insert ? 1 : 0)].querySelectorAll("li").length !== 4) {
            v19Errors.push(`${lesson.id}#${index + 1}: options of question ${number + 1}`);
          }
        });
        if (example.insert && !answers.some((row) => row.includes(example.insert.a.map((option, blank) => `(${blank + 1}) ${EXAM_LETTERS[option]}`).join(" · ")))) {
          v19Errors.push(`${lesson.id}#${index + 1}: insert key`);
        }
        if (example.audio && (!article.querySelector("[data-ex-audio]") || open.textContent.includes(example.audio[0].slice(3, 15)) || !reveal.textContent.includes(example.audio[0].slice(3, 15)))) {
          v19Errors.push(`${lesson.id}#${index + 1}: audio text must stay inside the closed part`);
        }
        if (example.story && (!open.textContent.includes(example.story[0].slice(0, 12)) || !reveal.textContent.includes(MODEL_BOOKSHOP.title)
          || !reveal.textContent.includes(MODEL_BOOKSHOP.text[1]) || open.textContent.includes(MODEL_BOOKSHOP.text[1]))) {
          v19Errors.push(`${lesson.id}#${index + 1}: story or model answer`);
        }
      });
      const filledDrills = [...view.querySelectorAll(".cr-drills a.btn:not(.ghost)")];
      if (filledDrills.length > 1 || view.querySelectorAll(".cr-examples .btn:not(.ghost)").length) {
        v19Errors.push(`${lesson.id}: more than one filled button`);
      }
    }
    check("course v19 UI: every lesson shows notes, then its worked examples with the key, the audio text and the model answer inside a closed part, then the drills with at most one filled button",
      v19Errors.length === 0, v19Errors.slice(0, 6).join("; "));

    // UI: an example's audio button starts playing and shows it; one press on another page stops it
    location.hash = "course/l7b";
    route();
    await settle();
    const exampleAudio = [...view.querySelectorAll("[data-ex-audio]")];
    let audioStarts = false;
    if (exampleAudio.length === 2) {
      exampleAudio[0].click();
      audioStarts = exampleAudio[0].disabled && exampleAudio[0].parentElement.querySelector("[data-ex-state]").textContent === kt("playing");
      exampleAudio[1].click();
      audioStarts = audioStarts && !exampleAudio[0].disabled && exampleAudio[1].disabled;
      examPlayToken += 1;
      stopAudio();
    }
    check("course v19 UI: the listening lesson for parts 2 and 3 has a play button per example, and only one example plays at a time",
      exampleAudio.length === 2 && audioStarts, `buttons ${exampleAudio.length} starts ${audioStarts}`);

    // UI: tap-only drills. Answers every item with its key and records what the screens showed on the way.
    const tapThrough = async (drillId) => {
      const drill = courseDrill(drillId).drill;
      const seen = { typed: 0, sameAudio: 0, held: 0, transcripts: 0, steps: 0 };
      courseRun = null;
      location.hash = `course/${drillId}`;
      route();
      await settle();
      for (let step = 0; step < 30 && courseRun && !courseRun.done; step += 1) {
        const item = drill.items[courseRun.order[courseRun.pos]];
        seen.typed += view.querySelectorAll("#cr-item input, #cr-item textarea").length;
        const instruction = view.querySelector("#cr-item .ex-ins");
        seen.sameAudio += instruction && instruction.textContent === kt("sameAudio") ? 1 : 0;
        view.querySelectorAll("#cr-item .ex-choice")[item.a].click();
        document.getElementById("cr-check").click();
        const feedback = view.querySelector("#cr-feedback").textContent;
        seen.held += feedback.includes(kt("transcriptLater")) ? 1 : 0;
        seen.transcripts += item.audio && feedback.includes(item.audio[0].slice(3, 15)) ? 1 : 0;
        seen.steps += 1;
        document.getElementById("cr-next").click();
      }
      seen.best = state.course.best[drillId];
      return seen;
    };
    const pick = await tapThrough("l5.d2");
    const forwardSkipsTyping = !view.querySelector('.cr-actions a[href="#course/l5.d1"]') && Boolean(view.querySelector('.cr-actions a[href="#course/l6"]'));
    const l5Done = courseLessonStatus(courseLesson("l5")).done;
    delete state.course.best["l5.d1"];
    const l5DoneWithoutTyping = courseLessonStatus(courseLesson("l5")).done;
    state.course.best["l6.d1"] = 80;
    const l6Half = courseLessonStatus(courseLesson("l6"));
    state.course.best["l6.d3"] = 80;
    const l6Done = courseLessonStatus(courseLesson("l6")).done && state.course.best["l6.d2"] === undefined;
    delete state.course.best["l6.d1"];
    delete state.course.best["l6.d3"];
    location.hash = "course/l5";
    route();
    await settle();
    const optionalShown = view.querySelectorAll(".cr-drills .cr-optional").length === 1 && Boolean(view.querySelector(".cr-optional-note"))
      && view.querySelectorAll(".cr-drills a.btn:not(.ghost)").length === 0;
    check("course v19: both writing lessons finish by tapping only; the typing drill is marked optional, never takes the filled button, and the result page moves on past it",
      pick.typed === 0 && pick.steps === 6 && pick.best === 100 && forwardSkipsTyping && l5Done && l5DoneWithoutTyping && !l6Half.done && l6Half.total === 2 && l6Done && optionalShown,
      `typed ${pick.typed} steps ${pick.steps} best ${pick.best} skip ${forwardSkipsTyping} l5 ${l5Done}/${l5DoneWithoutTyping} l6 ${l6Half.attempted}/${l6Half.total} ${l6Done} optional ${optionalShown}`);

    const interview = await tapThrough("l7b.d1");
    check("course v19 UI: five questions on one interview: the later ones say it is the same audio, and the audio text is held back until the last question",
      interview.steps === 5 && interview.best === 100 && interview.sameAudio === 4 && interview.held === 4 && interview.transcripts === 1 && interview.typed === 0,
      JSON.stringify(interview));

    // Exam home card and the hand-off to the timed mock
    state.examLevel = 6;
    location.hash = "exam";
    route();
    await settle();
    await settle();
    const cardAtSix = Boolean(view.querySelector(".course-card a[href='#course']"));
    const partLinks = [...view.querySelectorAll(".course-card a[data-course-part]")];
    const partTargets = partLinks.map((link) => `${link.dataset.coursePart}:${(courseLesson(link.getAttribute("href").replace("#course/", "")) || { covers: [] }).covers.join("")}`);
    const partsLead = partLinks.length === 3 && partLinks.map((link) => link.dataset.coursePart).join("") === "LRW"
      && partLinks.every((link) => link.classList.contains("ghost") && (courseLesson(link.getAttribute("href").replace("#course/", "")) || { covers: [] }).covers
        .some((code) => code.startsWith(link.dataset.coursePart)));
    const writingGoesOn = partLinks.length === 3 && partLinks[2].getAttribute("href") === "#course/l6" && partLinks[0].getAttribute("href") === "#course/l7";
    const cardAbovePaper = Boolean(view.querySelector(".course-card").compareDocumentPosition(view.querySelector(".paper-card")) & Node.DOCUMENT_POSITION_FOLLOWING)
      && view.querySelectorAll(".course-card .btn:not(.ghost)").length === 0;
    check("course v19: on the Exam page the HSK 6 course card sits above the mock paper, with a lesson link for listening, reading and writing that leads to the first unfinished lesson of that part",
      partsLead && writingGoesOn && cardAbovePaper, `links ${partTargets.join(" ")} above ${cardAbovePaper}`);
    state.examLevel = 3;
    route();
    await settle();
    await settle();
    const cardAtThree = Boolean(view.querySelector(".course-card"));
    location.hash = "course/l8";
    route();
    await settle();
    const mockButton = document.getElementById("cr-mock");
    if (mockButton) {
      mockButton.click();
    }
    await settle();
    check("course: the exam tab shows the course card for HSK 6 only, and the last lesson opens the HSK 6 timed mock",
      cardAtSix && !cardAtThree && Boolean(mockButton) && state.examLevel === 6 && location.hash === "#exam",
      `six ${cardAtSix} three ${cardAtThree} level ${state.examLevel} hash ${location.hash}`);

    state.lang = "en";
    location.hash = "course/l2";
    route();
    await settle();
    const englishLesson = view.querySelector("h1").textContent === COURSE.lessons[2].title.en;
    state.lang = keepLang;
    check("course: lesson pages follow the app language", englishLesson);

    const keepLevel = state.level;
    state.onboarded = false;
    location.hash = "course/l5";
    route();
    await settle();
    const levelTile = view.querySelector('[data-level="6"]');
    const sawLevelChoice = Boolean(levelTile);
    if (levelTile) {
      levelTile.click();
    }
    await settle();
    const landedOnLesson = location.hash === "#course/l5"
      && view.querySelector("h1").textContent === COURSE.lessons[5].title[state.lang];
    state.onboarded = false;
    location.hash = "vocab";
    route();
    await settle();
    const otherTile = view.querySelector('[data-level="6"]');
    if (otherTile) {
      otherTile.click();
    }
    await settle();
    const otherLinksGoHome = location.hash === "#home";
    state.level = keepLevel;
    check("course: a first visit through a course link picks a level and then lands on that lesson; other links still go home",
      sawLevelChoice && landedOnLesson && otherLinksGoHome,
      `choice ${sawLevelChoice} lesson ${landedOnLesson} home ${otherLinksGoHome}`);

    courseRun = null;
    if (keepCourse === null) {
      delete state.course;
    } else {
      state.course = JSON.parse(keepCourse);
    }
    state.xp = keepXp;
    state.days = JSON.parse(keepDays);
    state.examLevel = keepExamLevel;
    state.onboarded = keepOnboarded;
    saveState();
    location.hash = keepHash;
  }

  // ---------- v13: account and progress sync between devices ----------
  {
    const settle = () => new Promise((resolve) => setTimeout(resolve, 30));
    const until = async (probe, limit = 10000) => {
      const end = Date.now() + limit;
      while (Date.now() < end) {
        if (probe()) {
          return true;
        }
        await settle();
      }
      return false;
    };
    const copyOf = (value) => JSON.parse(JSON.stringify(value));
    const keepState = JSON.stringify(state);
    const keepStored = localStorage.getItem(STORE_KEY);
    const keepSession = localStorage.getItem(ACCOUNT_KEY);
    const keepAccount = account;
    const keepFetch = accountFetch;
    const keepConfirm = window.confirm;
    const keepHash = location.hash;

    // --- wording ---
    const idKeys = Object.keys(ACCOUNT_STRINGS.id).sort();
    const enKeys = Object.keys(ACCOUNT_STRINGS.en).sort();
    const allCopy = [...Object.values(ACCOUNT_STRINGS.id), ...Object.values(ACCOUNT_STRINGS.en)];
    check("account: Indonesian and English text have the same keys, none empty, no emoji or exclamation marks",
      idKeys.join() === enKeys.join() && allCopy.every((line) => line && !/[!\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(line)),
      `${idKeys.length} keys`);

    // --- merging two copies ---
    const base = () => ({ ...defaultState(), onboarded: true, level: 6, touched: 1000 });
    const cardAt = (last, reps = 1) => ({ s: 3, d: 5, reps, lapses: 0, last, due: last + DAY });
    const phone = {
      ...base(), lang: "en", goal: 20, touched: 2000, xp: 50,
      days: { "2026-12-01": 30, "2026-12-02": 20 },
      cards: { 我: cardAt(100), 你: cardAt(500, 3) },
      log: [[100, "我", 3, 0.9, 0.9], [500, "你", 3, 0.9, 0.9]],
      examBest: { 6: 70 }, talkBest: { greet: 2 }, badges: ["first"],
      tones: { 1: [5, 1], 2: [0, 0], 3: [0, 0], 4: [0, 0] },
      examAttempts: [{ date: 400, level: 6, total: 180 }],
      course: { last: "l1", best: { "l1.d1": 80 }, texts: {} },
    };
    const laptop = {
      ...base(), lang: "id", goal: 40, touched: 3000, xp: 45,
      days: { "2026-12-02": 35, "2026-12-03": 10 },
      cards: { 我: cardAt(300, 2), 他: cardAt(200) },
      log: [[100, "我", 3, 0.9, 0.9], [300, "我", 3, 0.8, 0.8], [200, "他", 3, 0.9, 0.9]],
      examBest: { 6: 55, 5: 90 }, talkBest: { greet: 3 }, badges: ["first", "week"],
      tones: { 1: [2, 1], 2: [4, 4], 3: [0, 0], 4: [0, 0] },
      examAttempts: [{ date: 400, level: 6, total: 180 }, { date: 900, level: 6, total: 210 }],
      course: { last: "l4", best: { "l1.d1": 60, "l2.d1": 90 }, texts: {} },
    };
    const phoneBefore = JSON.stringify(phone);
    const merged = mergeStates(phone, laptop);
    check("sync merge: per word the latest review wins and words studied on only one device are kept",
      merged.cards.我.last === 300 && merged.cards.你.reps === 3 && merged.cards.他.last === 200 && Object.keys(merged.cards).length === 3,
      Object.entries(merged.cards).map(([hanzi, card]) => `${hanzi}:${card.last}`).join(" "));
    check("sync merge: review rows appear once, oldest first; exam attempts are not doubled",
      merged.log.map((row) => row[0]).join() === "100,200,300,500" && merged.examAttempts.length === 2,
      `log ${merged.log.map((row) => row[0]).join()} attempts ${merged.examAttempts.length}`);
    check("sync merge: each day keeps its highest XP, total XP never drops below the days, best scores keep the maximum",
      accountStable(merged.days) === accountStable({ "2026-12-01": 30, "2026-12-02": 35, "2026-12-03": 10 }) && merged.xp === 75
        && merged.examBest[6] === 70 && merged.examBest[5] === 90 && merged.talkBest.greet === 3
        && merged.course.best["l1.d1"] === 80 && merged.course.best["l2.d1"] === 90 && merged.tones[1][0] === 5 && merged.tones[2][0] === 4,
      `xp ${merged.xp} days ${JSON.stringify(merged.days)}`);
    check("sync merge: settings and the place in the course come from the device that changed last",
      merged.lang === "id" && merged.goal === 40 && merged.course.last === "l4" && merged.touched === 3000 && merged.badges.join() === "first,week",
      `${merged.lang} ${merged.goal} ${merged.course.last} ${merged.badges.join()}`);
    check("sync merge: the same result in either order, repeating it changes nothing, and the inputs are left alone",
      accountStable(mergeStates(laptop, phone)) === accountStable(merged)
        && accountStable(mergeStates(merged, laptop)) === accountStable(merged)
        && accountStable(mergeStates(phone, merged)) === accountStable(merged)
        && JSON.stringify(phone) === phoneBefore);
    const sharedStart = { days: { "2026-12-02": 15 }, xp: 15 };
    const added = mergeStates(phone, laptop, sharedStart);
    check("sync merge: XP earned on two devices on the same day adds up, and merging again adds nothing more",
      added.days["2026-12-02"] === 40 && added.days["2026-12-01"] === 30 && added.days["2026-12-03"] === 10 && added.xp === 80
        && accountStable(mergeStates(added, added, { days: added.days, xp: added.xp })) === accountStable(added),
      `days ${JSON.stringify(added.days)} xp ${added.xp}`);
    const afterReset = { ...defaultState(), epoch: 5000, touched: 5000 };
    check("sync merge: a reset on one device clears the progress on the other device too",
      mergeStates(phone, afterReset) === afterReset && mergeStates(afterReset, phone) === afterReset);

    // --- password key and packing ---
    const keyOne = await accountDeriveKey("tester", "correct horse 电池", 2000);
    const keyAgain = await accountDeriveKey("tester", "correct horse 电池", 2000);
    const keyOtherName = await accountDeriveKey("tester2", "correct horse 电池", 2000);
    const keyOtherWord = await accountDeriveKey("tester", "correct horse 电地", 2000);
    check("account: the password is turned into a 256-bit key that depends on both the name and the password",
      /^[A-Za-z0-9_-]{43}$/.test(keyOne) && keyOne === keyAgain && keyOne !== keyOtherName && keyOne !== keyOtherWord);
    const packed = await accountEncode(merged);
    const unpacked = await accountDecode(packed.enc, packed.blob);
    const plain = await accountDecode("json", JSON.stringify(merged));
    check("sync: progress survives packing for the server, Chinese text included",
      accountStable(unpacked) === accountStable(merged) && accountStable(plain) === accountStable(merged) && packed.blob.length > 0,
      `${packed.enc} ${packed.blob.length} chars`);

    // --- a stand-in for server/worker.js ---
    const makeServer = () => {
      const server = { users: {}, sessions: {}, linkCodes: {}, calls: [], bodies: [], offline: false, beforePut: null, issued: 0 };
      const reply = (status, data) => ({ status, json: async () => data });
      server.open = (username) => {
        server.issued += 1;
        const token = "t".repeat(40) + String(server.issued).padStart(3, "0");
        server.sessions[token] = username;
        return token;
      };
      server.addUser = (username, authKey = "") => {
        server.users[username] = { authKey, version: 0, enc: "json", blob: null };
        return server.open(username);
      };
      server.setState = async (username, value) => {
        const user = server.users[username];
        const pack = await accountEncode(value);
        user.version += 1;
        user.enc = pack.enc;
        user.blob = pack.blob;
      };
      server.getState = async (username) => {
        const user = server.users[username];
        return user.blob ? accountDecode(user.enc, user.blob) : null;
      };
      server.fetch = async (url, options) => {
        if (server.offline) {
          throw new TypeError("Failed to fetch");
        }
        const path = url.slice(url.indexOf("/v1/"));
        const body = options.body ? JSON.parse(options.body) : {};
        server.calls.push(`${options.method} ${path}`);
        server.bodies.push(options.body || "");
        if (path === "/v1/signup") {
          if (server.users[body.username]) {
            return reply(409, { error: "name_taken" });
          }
          const token = server.addUser(body.username, body.authKey);
          return reply(201, { username: body.username, token, recoveryCode: "ABCD-EFGH-JKLM-NPQR", version: 0 });
        }
        if (path === "/v1/login") {
          const known = server.users[body.username];
          if (!known || known.authKey !== body.authKey) {
            return reply(401, { error: "invalid_login" });
          }
          return reply(200, { username: body.username, token: server.open(body.username) });
        }
        if (path === "/v1/link/redeem") {
          if (!server.users[body.username] || server.linkCodes[body.username] !== body.code) {
            return reply(401, { error: "invalid_code" });
          }
          delete server.linkCodes[body.username];
          return reply(200, { username: body.username, token: server.open(body.username) });
        }
        const token = ((options.headers || {}).Authorization || "").slice(7);
        const user = server.users[server.sessions[token]];
        if (!user) {
          return reply(401, { error: "unauthorized" });
        }
        if (path === "/v1/link") {
          server.linkCodes[server.sessions[token]] = "048213";
          return reply(200, { code: "048213", expiresIn: 600 });
        }
        if (path === "/v1/logout") {
          delete server.sessions[token];
          return reply(200, { ok: true });
        }
        if (path === "/v1/state" && options.method === "GET") {
          return reply(200, { version: user.version, enc: user.enc, blob: user.blob, updatedAt: 0 });
        }
        if (path === "/v1/state" && options.method === "PUT") {
          if (server.beforePut) {
            const hook = server.beforePut;
            server.beforePut = null;
            await hook();
          }
          if (body.baseVersion !== user.version) {
            return reply(409, { error: "conflict", version: user.version });
          }
          user.version += 1;
          user.enc = body.enc;
          user.blob = body.blob;
          return reply(200, { version: user.version });
        }
        return reply(404, { error: "not_found" });
      };
      return server;
    };
    const signedIn = (token) => ({ username: "tester", token, version: 0, syncedAt: 0, dirty: true });

    // --- sync against the stand-in server ---
    let server = makeServer();
    accountFetch = server.fetch;
    let token = server.addUser("tester");
    account = signedIn(token);
    state = copyOf(phone);
    const firstOutcome = await accountSync();
    const firstRemote = await server.getState("tester");
    check("sync: the first sync uploads this device's progress and marks it as belonging to the account",
      firstOutcome === "changed" && state.owner === "tester" && accountStable(firstRemote) === accountStable(state)
        && server.users.tester.version === 1 && account.version === 1 && account.dirty === false && account.syncedAt > 0,
      `${firstOutcome} v${server.users.tester.version}`);
    server.calls.length = 0;
    const quietOutcome = await accountSync();
    check("sync: with nothing new only a read is made, nothing is uploaded",
      quietOutcome === "same" && server.calls.join() === "GET /v1/state", `${quietOutcome} ${server.calls.join()}`);

    await server.setState("tester", { ...copyOf(laptop), owner: "tester" });
    server.calls.length = 0;
    const pullOutcome = await accountSync();
    const pulledRemote = await server.getState("tester");
    check("sync: progress from the other device is merged in here and the merged copy goes back to the server",
      pullOutcome === "changed" && Object.keys(state.cards).sort().join() === ["我", "你", "他"].sort().join() && state.cards.我.last === 300
        && state.xp === 75 && accountStable(pulledRemote) === accountStable(state) && server.users.tester.version === 3,
      `${pullOutcome} cards ${Object.keys(state.cards).join("")} v${server.users.tester.version}`);

    // Both devices now study on the same day: +6 XP here, +4 and then +3 XP on the other device, which saves in between.
    const today = "2026-12-03";
    const xpBefore = state.xp;
    const dayBefore = state.days[today];
    const otherDeviceStudies = async (hanzi, when, gain) => {
      const other = await server.getState("tester");
      other.cards[hanzi] = cardAt(when);
      other.days[today] += gain;
      other.xp += gain;
      other.touched = when;
      await server.setState("tester", other);
    };
    state.cards.她 = cardAt(900);
    state.days[today] += 6;
    state.xp += 6;
    state.touched = 4000;
    await otherDeviceStudies("它", 4500, 4);
    server.calls.length = 0;
    server.beforePut = () => otherDeviceStudies("们", 4600, 3);
    const raceOutcome = await accountSync();
    const racedRemote = await server.getState("tester");
    check("sync: when another device saves in between, the upload is refused, merged again and nothing is lost",
      server.calls.filter((call) => call === "PUT /v1/state").length === 2 && state.cards.她 && state.cards.它 && state.cards.们
        && racedRemote.cards.她 && racedRemote.cards.它 && racedRemote.cards.们 && Object.keys(racedRemote.cards).length === 6 && raceOutcome === "changed",
      `${raceOutcome} ${server.calls.join(" | ")}`);
    check("sync: XP earned on both devices on the same day is added once each, also after a refused upload",
      state.days[today] === dayBefore + 13 && state.xp === xpBefore + 13 && racedRemote.xp === state.xp && racedRemote.days[today] === state.days[today],
      `day ${dayBefore} -> ${state.days[today]} xp ${xpBefore} -> ${state.xp}`);
    server.calls.length = 0;
    const settledOutcome = await accountSync();
    check("sync: a further sync after that adds no XP and uploads nothing",
      settledOutcome === "same" && state.xp === xpBefore + 13 && server.calls.join() === "GET /v1/state", `${settledOutcome} xp ${state.xp}`);

    server.offline = true;
    state.cards.好 = cardAt(990);
    account.dirty = true;
    const offlineOutcome = await accountSync();
    server.offline = false;
    check("sync: without a connection the device stays signed in, keeps its progress and tries again later",
      offlineOutcome === "offline" && account && account.dirty === true && Boolean(state.cards.好), offlineOutcome);

    server.sessions = {};
    const expiredOutcome = await accountSync();
    check("sync: an ended session signs this device out and leaves its progress in place",
      expiredOutcome === "expired" && account === null && Object.keys(state.cards).length === 7 && localStorage.getItem(ACCOUNT_KEY) === null,
      `${expiredOutcome} cards ${Object.keys(state.cards).length}`);

    server = makeServer();
    accountFetch = server.fetch;
    token = server.addUser("tester");
    await server.setState("tester", {
      ...base(), owner: "tester", level: 5, lang: "en", epoch: 7000, touched: 8000, cards: { 他: cardAt(200) }, xp: 40, days: { "2026-12-05": 40 },
    });
    account = signedIn(token);
    state = { ...base(), level: 2, lang: "id", touched: 9000, cards: { 我: cardAt(100) }, xp: 25, days: { "2026-12-05": 25 } };
    await accountSync({ adopt: true });
    check("sync: signing in on a device that already has guest progress keeps that progress and takes the account's settings",
      state.level === 5 && state.lang === "en" && Boolean(state.cards.我) && Boolean(state.cards.他) && state.epoch === 7000 && state.owner === "tester",
      `level ${state.level} lang ${state.lang} cards ${Object.keys(state.cards).join("")} epoch ${state.epoch}`);
    const xpAfterJoining = state.xp;
    account = signedIn(token);
    await accountSync({ adopt: true });
    check("sync: guest XP is added to the account once, and signing in again on the same device does not add it twice",
      xpAfterJoining === 65 && state.xp === 65 && state.days["2026-12-05"] === 65, `xp ${xpAfterJoining} then ${state.xp}`);

    state = { ...base(), owner: "someone-else", cards: { 你: cardAt(100) } };
    account = signedIn(token);
    await accountSync({ replace: true });
    check("sync: progress that belongs to a different account is never mixed into this one",
      !state.cards.你 && Boolean(state.cards.我) && Boolean(state.cards.他) && state.owner === "tester",
      `cards ${Object.keys(state.cards).join("")} owner ${state.owner}`);

    // --- the account card in Settings ---
    server = makeServer();
    accountFetch = server.fetch;
    account = null;
    accountStore();
    accountView = { mode: "signin", busy: false, error: "", recoveryCode: "", panel: "" };
    state = { ...base(), lang: "en", cards: { 我: cardAt(100) } };
    const card = () => document.getElementById("account-card");
    const errorText = () => {
      const box = document.getElementById("ac-error");
      return box && !box.hidden ? box.textContent : "";
    };
    const fill = (id, value) => {
      document.getElementById(id).value = value;
    };
    const submit = () => document.getElementById("ac-form").dispatchEvent(new Event("submit", { cancelable: true }));
    const secret = "plain-Secret-42";

    state.onboarded = false;
    location.hash = "home";
    route();
    await settle();
    const linkOnWelcome = Boolean(document.getElementById("have-account"));
    location.hash = "me";
    route();
    await settle();
    const cardBeforeLevel = Boolean(card()) && document.getElementById("ac-form").dataset.action === "signin";
    state.onboarded = true;
    check("account: the welcome screen links to sign-in, and Settings opens with a labelled sign-in form",
      linkOnWelcome && cardBeforeLevel && card().querySelectorAll("label.ac-field input").length === 2
        && document.getElementById("ac-name").autocomplete === "username" && document.getElementById("ac-password").type === "password",
      `link ${linkOnWelcome} card ${cardBeforeLevel}`);

    card().querySelector('[data-ac-mode="signup"]').click();
    await settle();
    const signupForm = document.getElementById("ac-form").dataset.action === "signup" && Boolean(document.getElementById("ac-password-hint"));
    fill("ac-name", "ab");
    fill("ac-password", secret);
    submit();
    await settle();
    const nameError = errorText() === ACCOUNT_STRINGS.en.errName;
    fill("ac-name", "Tester2");
    fill("ac-password", "short");
    submit();
    await settle();
    const shortError = errorText() === ACCOUNT_STRINGS.en.errPassword && document.getElementById("ac-name").value === "tester2";
    fill("ac-password", "tester2");
    submit();
    await settle();
    const sameError = errorText() === ACCOUNT_STRINGS.en.errPassword;
    fill("ac-password", "TESTER22");
    fill("ac-name", "tester22");
    submit();
    await settle();
    const nameAsPassword = errorText() === ACCOUNT_STRINGS.en.errPasswordIsName;
    check("account: sign-up explains a bad name, a short password and a password equal to the name, and sends nothing",
      signupForm && nameError && shortError && sameError && nameAsPassword && server.calls.length === 0
        && document.getElementById("ac-error").getAttribute("role") === "alert",
      `form ${signupForm} name ${nameError} short ${shortError} ${sameError} same ${nameAsPassword} calls ${server.calls.length}`);

    fill("ac-name", "tester2");
    fill("ac-password", secret);
    submit();
    const sawCode = await until(() => document.getElementById("ac-code"));
    const codeShown = sawCode && document.getElementById("ac-code").textContent === "ABCD-EFGH-JKLM-NPQR";
    const sentKey = JSON.parse(server.bodies[0] || "{}").authKey || "";
    const uploaded = server.users.tester2 ? await server.getState("tester2") : null;
    check("account: creating an account signs in, uploads the progress and shows the recovery code once",
      codeShown && account && account.username === "tester2" && state.owner === "tester2" && uploaded && Boolean(uploaded.cards.我)
        && JSON.parse(localStorage.getItem(ACCOUNT_KEY)).token === account.token,
      `code ${codeShown} calls ${server.calls.join(" | ")}`);
    check("account: the password itself is never sent, only the derived key",
      /^[A-Za-z0-9_-]{43}$/.test(sentKey) && server.bodies.every((body) => !body.includes(secret)), `${sentKey.length} chars`);

    if (document.getElementById("ac-saved")) {
      document.getElementById("ac-saved").click();
    }
    await settle();
    const who = card().querySelector(".ac-who b");
    const signedInCard = Boolean(who) && who.textContent === "tester2" && Boolean(document.getElementById("ac-sync"))
      && !document.getElementById("ac-code") && document.getElementById("account-status").textContent.startsWith(ACCOUNT_STRINGS.en.syncedAt);
    card().querySelector('[data-ac-panel="password"]').click();
    await settle();
    const passwordPanel = document.getElementById("ac-form").dataset.action === "password" && Boolean(document.getElementById("ac-new"));
    card().querySelector('[data-ac-panel=""]').click();
    await settle();
    document.getElementById("ac-signout").click();
    const signedOut = await until(() => account === null && document.getElementById("ac-name"));
    check("account: the signed-in card shows the name and sync time, opens the change-password form, and signing out keeps the progress here",
      signedInCard && passwordPanel && signedOut && localStorage.getItem(ACCOUNT_KEY) === null && Boolean(state.cards.我)
        && server.calls.includes("POST /v1/logout"),
      `card ${signedInCard} panel ${passwordPanel} out ${signedOut}`);

    fill("ac-name", "tester2");
    fill("ac-password", "wrong-Secret-42");
    submit();
    const wrongShown = await until(() => errorText() === ACCOUNT_STRINGS.en.errLogin);
    const stillOut = account === null;
    fill("ac-password", secret);
    submit();
    const backIn = await until(() => account && document.getElementById("ac-sync"));
    check("account: a wrong password is refused with a clear message, the right one signs in without showing a recovery code",
      wrongShown && stillOut && backIn && !document.getElementById("ac-code"), `wrong ${wrongShown} in ${backIn}`);

    // v27: one more device signs in with a code from a signed-in one, so the password is not needed there
    document.getElementById("ac-link-device").click();
    const sawLinkCode = await until(() => document.getElementById("ac-link-code"));
    const linkCodeText = sawLinkCode ? document.getElementById("ac-link-code").textContent : "";
    const linkNamesAccount = card().textContent.includes("tester2");
    card().querySelector('[data-ac-panel=""]').click();
    await settle();
    check("account: a signed-in device shows a six-digit code for one more device and the name to type with it",
      linkCodeText === "048 213" && linkNamesAccount && server.calls.includes("POST /v1/link") && Boolean(document.getElementById("ac-sync")),
      linkCodeText);

    document.getElementById("ac-signout").click();
    await until(() => account === null && document.getElementById("ac-name"));
    card().querySelector('[data-ac-mode="link"]').click();
    await settle();
    const codeInput = document.getElementById("ac-link-input");
    const codeForm = document.getElementById("ac-form").dataset.action === "link" && !document.getElementById("ac-password")
      && Boolean(codeInput) && codeInput.autocomplete === "one-time-code" && codeInput.getAttribute("inputmode") === "numeric";
    fill("ac-name", "tester2");
    fill("ac-link-input", "12345");
    const callsBeforeCode = server.calls.length;
    submit();
    await settle();
    const shortCode = errorText() === ACCOUNT_STRINGS.en.errCodeFormat && server.calls.length === callsBeforeCode;
    fill("ac-link-input", "999999");
    submit();
    const wrongCode = await until(() => errorText() === ACCOUNT_STRINGS.en.errCode);
    const bodiesBeforeCode = server.bodies.length;
    fill("ac-link-input", "048 213");
    submit();
    const inByCode = await until(() => account && document.getElementById("ac-sync"));
    const codeBodies = server.bodies.slice(bodiesBeforeCode);
    check("account: the other device signs in with the name and that code, no password asked or sent, and a short or wrong code is explained",
      codeForm && shortCode && wrongCode && inByCode && account.username === "tester2" && !document.getElementById("ac-code")
        && JSON.parse(codeBodies[0] || "{}").code === "048213" && codeBodies.every((sent) => !sent.includes("authKey")),
      `form ${codeForm} short ${shortCode} wrong ${wrongCode} in ${inByCode}`);

    document.getElementById("ac-signout").click();
    await until(() => account === null && document.getElementById("ac-name"));
    let asked = "";
    window.confirm = (message) => {
      asked = message;
      return false;
    };
    card().querySelector('[data-ac-mode="signup"]').click();
    await settle();
    fill("ac-name", "other9");
    fill("ac-password", secret);
    const callsBefore = server.calls.length;
    submit();
    await until(() => asked, 2000);
    await settle();
    check("account: signing in as someone else on this device asks first, and saying no sends nothing and changes nothing",
      asked.includes("tester2") && asked.includes("other9") && account === null && state.owner === "tester2" && Boolean(state.cards.我)
        && server.calls.length === callsBefore && !server.users.other9,
      asked.slice(0, 80));

    window.confirm = keepConfirm;
    accountFetch = keepFetch;
    account = keepAccount;
    accountView = { mode: "signin", busy: false, error: "", recoveryCode: "", panel: "" };
    if (keepSession === null) {
      localStorage.removeItem(ACCOUNT_KEY);
    } else {
      localStorage.setItem(ACCOUNT_KEY, keepSession);
    }
    state = JSON.parse(keepState);
    if (keepStored === null) {
      localStorage.removeItem(STORE_KEY);
    } else {
      localStorage.setItem(STORE_KEY, keepStored);
    }
    location.hash = keepHash;
  }

  {
    // v14 menu: five tabs, the Practice page, the Profile page in titled groups, jump links on the exam page
    const keepHash = location.hash;
    const keepExamLevel = state.examLevel;
    const keepLevel = state.level;
    const go = (hash) => {
      location.hash = hash;
      route();
    };
    const litTab = () => (document.querySelector("#tabbar a.active") || { getAttribute: () => "" }).getAttribute("href");
    const settle = () => new Promise((resolve) => setTimeout(resolve, 30));

    go("home");
    const tabLinks = [...document.querySelectorAll("#tabbar a")].map((a) => a.getAttribute("href"));
    check("menu: the tab bar has five places (home, words, practice, exam, profile)",
      tabLinks.join(" ") === "#home #vocab #practice #exam #me", tabLinks.join(" "));
    check("menu: home has no settings icon and no Indonesian card any more (both moved)",
      !view.querySelector(".icon-btn") && !view.querySelector(".indo-card"), "");

    const wrongTab = [];
    const expected = {
      home: "#home", vocab: "#vocab", learn: "#vocab", review: "#vocab",
      practice: "#practice", tones: "#practice", write: "#practice", talk: "#practice", indo: "#practice",
      exam: "#exam", course: "#exam", me: "#me", stats: "#me",
    };
    for (const [screen, tab] of Object.entries(expected)) {
      go(screen);
      if (litTab() !== tab) {
        wrongTab.push(`${screen}:${litTab()}`);
      }
    }
    check("menu: every screen lights the tab it belongs to", wrongTab.length === 0, wrongTab.join(" "));

    // Below HSK 6 and with no course started, the list is the four drills (v15 adds the course for HSK 6 learners).
    const keepCourseForList = state.course;
    state.level = 3;
    delete state.course;
    go("practice");
    if (keepCourseForList !== undefined) {
      state.course = keepCourseForList;
    }
    const drills = [...view.querySelectorAll(".menu-list a.menu-item")].map((a) => a.getAttribute("href"));
    const drillsNamed = [...view.querySelectorAll(".menu-item")].every((a) => a.querySelector("b").textContent.trim() && a.querySelector("small").textContent.trim());
    check("menu: Practice lists tones, writing, speaking and the page for Indonesian speakers, each with a line of explanation",
      drills.join(" ") === "#tones #write #talk #indo" && drillsNamed && view.querySelectorAll("h1").length === 1, drills.join(" "));

    go("me");
    const groups = [...view.querySelectorAll("section.set-card > h2")].map((h) => h.textContent.trim());
    const ids = ["level", "goal", "lang", "theme", "online", "export", "import", "csv", "csvTones", "reset"];
    const missingIds = ids.filter((id) => !view.querySelector(`#${id}`));
    const firstCard = view.querySelector(".card");
    const labelled = [...view.querySelectorAll("section.set-card")].every((s) => document.getElementById(s.getAttribute("aria-labelledby")));
    check("menu: Profile starts with the account, links to statistics, and groups the settings under five headings",
      firstCard && firstCard.id === "account-card" && Boolean(view.querySelector('.menu-item[href="#stats"]'))
        && groups.length === 5 && missingIds.length === 0 && labelled && !document.getElementById("nada-fab"),
      `groups ${groups.length} missing ${missingIds.join(",")}`);
    const reset = document.getElementById("reset");
    check("menu: reset sits last in its own group and is no longer a filled button",
      reset.classList.contains("ghost") && reset.closest("section") === [...view.querySelectorAll("section.set-card")].pop(), reset.className);

    state.level = 6;
    state.examLevel = 6;
    go("exam");
    await settle();
    await settle();
    const jumps = [...view.querySelectorAll(".jump-row [data-jump]")];
    const jumpTargets = jumps.every((b) => view.querySelector(b.dataset.jump));
    const courseLinkAtSix = Boolean(view.querySelector('.jump-row a[href="#course"]'));
    state.examLevel = 3;
    go("exam");
    await settle();
    await settle();
    const courseLinkAtThree = Boolean(view.querySelector('.jump-row a[href="#course"]'));
    check("menu: the exam page has jump links to each part, and the course link only at HSK 6",
      jumps.length >= 2 && jumpTargets && courseLinkAtSix && !courseLinkAtThree,
      `jumps ${jumps.length} targets ${jumpTargets} six ${courseLinkAtSix} three ${courseLinkAtThree}`);

    go("stats");
    const statsBack = view.querySelector('a[href="#me"]');
    go("indo");
    const indoBack = view.querySelector('a[href="#practice"]');
    check("menu: statistics leads back to Profile and the Indonesian page back to Practice", Boolean(statsBack) && Boolean(indoBack), "");

    if (keepExamLevel === undefined) {
      delete state.examLevel;
    } else {
      state.examLevel = keepExamLevel;
    }
    state.level = keepLevel;
    location.hash = keepHash;
  }

  {
    // v15: the Continue strip on Home and Practice, the true sync line, the version history
    const keepHash = location.hash;
    const keepLevel = state.level;
    const keepLang = state.lang;
    const keepCourse = state.course;
    const keepAccount = account;
    const keepExam = localStorage.getItem(EXAM_PROGRESS_KEY);
    const go = (hash) => {
      location.hash = hash;
      route();
    };
    const stripLink = (id) => view.querySelector(`.continue-card a[data-continue="${id}"]`);
    const hrefOf = (link) => (link ? link.getAttribute("href") : "none");

    localStorage.removeItem(EXAM_PROGRESS_KEY);
    state.level = 3;
    delete state.course;
    go("home");
    const emptyHome = !view.querySelector(".continue-card");
    go("practice");
    const emptyPractice = !view.querySelector(".continue-card") && !view.querySelector('.menu-item[href="#course"]');
    check("continue: with nothing unfinished there is no strip, and no course on the Practice list below HSK 6",
      emptyHome && emptyPractice, `home ${emptyHome} practice ${emptyPractice}`);

    state.level = 6;
    state.course = { best: { "l0.d1": 61, "l1.d1": 63 }, lastPct: {}, missed: {}, texts: {}, last: "l4" };
    go("home");
    const homeHref = hrefOf(stripLink("course"));
    const homeText = (view.querySelector(".continue-card") || { textContent: "" }).textContent;
    const stripFirst = view.querySelector(".home-main").firstElementChild.classList.contains("continue-card");
    const namesLesson = homeText.includes(`${kt("lesson")} 4`) && homeText.includes(`${courseDoneCount()} ${kt("of")} ${COURSE.lessons.length}`);
    go(homeHref.slice(1));
    const landsOnLesson = view.textContent.includes(COURSE.lessons[4].zh) && view.querySelectorAll("[data-run]").length > 0;
    check("continue: Home starts with the next course lesson one press away, named with its number and the lessons done",
      homeHref === "#course/l4" && stripFirst && namesLesson && landsOnLesson,
      `href ${homeHref} first ${stripFirst} names ${namesLesson} lands ${landsOnLesson}`);

    go("practice");
    const practiceHref = hrefOf(stripLink("course"));
    const courseDrills = [...view.querySelectorAll(".menu-list a.menu-item")].map((a) => a.getAttribute("href"));
    check("continue: Practice shows the same strip and lists the HSK 6 course after the four drills",
      practiceHref === "#course/l4" && courseDrills.join(" ") === "#tones #write #talk #indo #course" && view.querySelectorAll("h1").length === 1,
      `href ${practiceHref} list ${courseDrills.join(" ")}`);

    state.lang = keepLang === "id" ? "en" : "id";
    go("home");
    const otherLangHref = hrefOf(stripLink("course"));
    state.lang = keepLang;
    state.level = 3;
    go("home");
    const lowerLevelHref = hrefOf(stripLink("course"));
    go("practice");
    const lowerLevelList = Boolean(view.querySelector('.menu-item[href="#course"]'));
    check("continue: the strip stays after a language change, and a started course stays reachable at another level",
      otherLangHref === "#course/l4" && lowerLevelHref === "#course/l4" && lowerLevelList,
      `lang ${otherLangHref} level ${lowerLevelHref} list ${lowerLevelList}`);

    localStorage.setItem(EXAM_PROGRESS_KEY, JSON.stringify({ level: 6, set: "A", mode: "full", sections: ["listening"], sectionIndex: 0, qIndex: 2 }));
    go("home");
    const buttons = [...view.querySelectorAll(".continue-card a[data-continue]")];
    const order = buttons.map((a) => a.dataset.continue).join(" ");
    const filled = buttons.filter((a) => !a.classList.contains("ghost")).length;
    check("continue: a mock exam left half-way is listed under the course, and only the first row has the filled button",
      order === "course exam" && hrefOf(stripLink("exam")) === "#exam/go" && filled === 1
        && view.querySelector(".continue-card").textContent.includes(`${et("question")} 3`),
      `order ${order} filled ${filled}`);
    localStorage.removeItem(EXAM_PROGRESS_KEY);

    account = { username: "tester", token: "x", version: 1, syncedAt: Date.now(), dirty: false };
    go("home");
    const signedInNote = document.getElementById("sync-note").textContent;
    go("me");
    const signedInProfile = document.getElementById("sync-note").textContent;
    account = null;
    go("home");
    const signedOutNote = document.getElementById("sync-note");
    const signedOutLink = signedOutNote.querySelector('a[href="#me"]');
    go("me");
    const profileNote = document.getElementById("sync-note");
    account = { username: "later", token: "x", version: 1, syncedAt: Date.now(), dirty: false };
    syncNoteRefresh();
    const refreshed = profileNote.textContent.includes("later");
    account = keepAccount;
    check("sync line: signed in it names the account and never says '100% offline'; signed out it offers sign-in from Home; it follows a sign-in",
      signedInNote.includes("tester") && signedInProfile.includes("tester") && !/100% offline/i.test(signedInNote + signedOutNote.textContent)
        && Boolean(signedOutLink) && refreshed,
      `in "${signedInNote.trim()}" out link ${Boolean(signedOutLink)} refreshed ${refreshed}`);

    const versionData = await (await fetch("versions.json")).json();
    const workerText = await (await fetch("sw.js")).text();
    const newest = versionData.releases[0];
    const complete = versionData.releases.every((r) => r.version && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && r.title && Array.isArray(r.changes) && r.changes.length > 0);
    check("versions: the newest entry of versions.json is the version the app shows, every entry is complete, and the file is cached for offline use",
      String(newest.version) === APP_VERSION && complete && workerText.includes('"versions.json"'),
      `newest ${newest.version} app ${APP_VERSION} complete ${complete}`);

    go("me");
    const versionsLink = document.getElementById("versions-link");
    location.hash = "versions";
    renderTabbar("me");
    await renderVersions();
    const folded = [...view.querySelectorAll("details.version-item")];
    const openOnes = folded.filter((d) => d.open).length;
    check("versions: Profile links to the version history; the newest entry is open and marked as this version, older ones are folded",
      Boolean(versionsLink) && versionsLink.textContent.includes(`v${APP_VERSION}`) && folded.length === versionData.releases.length
        && openOnes === 1 && folded[0].open && folded[0].querySelectorAll(".pill.green").length === 1
        && view.querySelectorAll(".pill.green").length === 1 && view.querySelectorAll("h1").length === 1,
      `link ${Boolean(versionsLink)} items ${folded.length}/${versionData.releases.length} open ${openOnes}`);

    if (keepExam === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepExam);
    }
    if (keepCourse === undefined) {
      delete state.course;
    } else {
      state.course = keepCourse;
    }
    state.lang = keepLang;
    state.level = keepLevel;
    location.hash = keepHash;
  }

  {
    // v16: the mistake notebook, the readiness card, the exam date, the skip link
    const keepHash = location.hash;
    const keepLevel = state.level;
    const keepLang = state.lang;
    const keepExamLevel = state.examLevel;
    const keepMistakes = state.mistakes;
    const keepAttempts = state.examAttempts;
    const keepDate = state.examDate;
    const keepPlanActivity = JSON.stringify(state.activity || {});
    const keepPlanCourse = state.course;
    // Every course lesson finished: the checks below are about the plan without a lesson step (the lesson step has its own check).
    const courseAllDone = () => ({
      best: Object.fromEntries(COURSE.lessons.flatMap((lesson) => lesson.drills.map((drill) => [drill.id, 100]))),
      lastPct: {}, missed: {}, texts: {},
    });
    state.course = courseAllDone();
    const keepCards = state.cards;
    const keepXp = state.xp;
    const keepDays = JSON.stringify(state.days);
    const keepExam = localStorage.getItem(EXAM_PROGRESS_KEY);
    const settle = () => new Promise((resolve) => setTimeout(resolve, 30));
    const go = async (hash) => {
      location.hash = hash;
      route();
      await settle();
      await settle();
    };
    const restore = (key, value) => {
      if (value === undefined) {
        delete state[key];
      } else {
        state[key] = value;
      }
    };
    await loadExamData();
    const reading = flattenPaper(6, "A").sections.find((s) => s.id === "R").questions.filter((q) => typeof examKey(q) === "number");
    const [q1, q2] = reading;
    const wrongOf = (q) => (examKey(q) === 0 ? 1 : 0);
    const id1 = mistakeId(6, "A", q1.key);

    state.mistakes = {};
    const firstWrong = noteExamAnswer(6, "A", q1, wrongOf(q1), 1000);
    const blank = noteExamAnswer(6, "A", q2, undefined, 1000);
    const unknownRight = noteExamAnswer(6, "A", q2, examKey(q2), 1000);
    const rightOnce = noteExamAnswer(6, "A", q1, examKey(q1), 2000);
    const openAfterOne = mistakeCounts().open;
    const wrongAgain = noteExamAnswer(6, "A", q1, wrongOf(q1), 3000);
    const reset = state.mistakes[id1].n === 2 && state.mistakes[id1].ok === 0;
    noteExamAnswer(6, "A", q1, examKey(q1), 4000);
    const cleared = noteExamAnswer(6, "A", q1, examKey(q1), 5000);
    const after = mistakeCounts();
    check("notebook: a wrong answer is kept, a blank or a first-time right one is not, two right answers clear it and a new miss starts the count again",
      firstWrong === "wrong" && blank === null && unknownRight === null && rightOnce === "right" && openAfterOne === 1 && wrongAgain === "wrong" && reset
        && cleared === "cleared" && after.open === 0 && after.fixed === 1 && Object.keys(state.mistakes).length === 1,
      `first ${firstWrong} blank ${blank} once ${rightOnce} reset ${reset} cleared ${cleared} open ${after.open} fixed ${after.fixed}`);

    state.mistakes = {};
    state.level = 6;
    state.examLevel = 6;
    localStorage.removeItem(EXAM_PROGRESS_KEY);
    startExam(6, "practice", ["R"], "A");
    route();
    await settle();
    await settle();
    document.getElementById("begin").click();
    const practiceClock = document.getElementById("ex-clock") ? document.getElementById("ex-clock").textContent : "";
    check("v32: section practice shows the time used against the exam time of the section (HSK 6 reading: 50 minutes)",
      /^00:0\d \/ 50:00$/.test(practiceClock), practiceClock);
    document.getElementById("ex-clock").click();
    const practiceOff = document.getElementById("ex-clock").textContent;
    document.getElementById("ex-clock").click();
    const practiceOn = document.getElementById("ex-clock").textContent;
    check("v33: a tap on the section-practice clock switches it off and on again",
      practiceOff === kt("paceOff") && /^00:0\d \/ 50:00$/.test(practiceOn) && !state.timerOff, `${practiceOff} -> ${practiceOn}`);
    const shownFirst = flattenPaper(6, "A").sections.find((s) => s.id === "R").questions[0];
    view.querySelector(`.ex-choice[data-v="${wrongOf(shownFirst)}"]`).click();
    document.getElementById("ex-check").click();
    const idShown = mistakeId(6, "A", shownFirst.key);
    const savedByPractice = Boolean(state.mistakes[idShown]) && state.mistakes[idShown].n === 1 && mistakeCounts().open === 1;
    await go("practice");
    const practiceLink = view.querySelector('.menu-item[href="#exam/mistakes"]');
    await go("exam/mistakes");
    const items = [...view.querySelectorAll(".mb-item")];
    const redoButton = document.getElementById("mb-redo");
    check("notebook: a wrong answer in section practice lands in the notebook, which Practice links to and which lists it with a redo button",
      savedByPractice && Boolean(practiceLink) && practiceLink.textContent.includes("1") && items.length === 1 && items[0].dataset.key === shownFirst.key
        && Boolean(items[0].querySelector("details.review-card")) && redoButton.textContent.includes("(1)") && view.querySelectorAll("h1").length === 1,
      `saved ${savedByPractice} link ${Boolean(practiceLink)} items ${items.length} redo ${redoButton ? redoButton.textContent.trim() : "none"}`);

    const attemptsBefore = (state.examAttempts || []).length;
    redoButton.click();
    const warned = document.getElementById("mb-note").getAttribute("role") === "alert" && !loadExamProgress().only;
    redoButton.click();
    route();
    await settle();
    await settle();
    const redoProgress = loadExamProgress();
    const stripSub = (continueItems().find((item) => item.id === "exam") || { sub: "" }).sub;
    document.getElementById("begin").click();
    const oneOfOne = view.querySelector(".ex-bar-mid").textContent.includes("(1/1)");
    view.querySelector(`.ex-choice[data-v="${examKey(shownFirst)}"]`).click();
    document.getElementById("ex-check").click();
    const rightCounted = state.mistakes[idShown].ok === 1;
    document.getElementById("ex-next").click();
    await settle();
    route();
    await settle();
    await settle();
    const backOnBook = location.hash === "#exam/mistakes" && loadExamProgress() === null && (state.examAttempts || []).length === attemptsBefore;
    const stillListed = view.querySelectorAll(".mb-item").length === 1 && view.querySelector(".mb-meta").textContent.includes(`1${et("mbRight")}`);
    noteExamAnswer(6, "A", shownFirst, examKey(shownFirst));
    await go("exam/mistakes");
    const emptyAgain = view.querySelectorAll(".mb-item").length === 0 && !document.getElementById("mb-redo") && view.textContent.includes(et("mbFixed"));
    check("notebook: a redo warns before it replaces an unfinished exam, asks only the listed questions, is not counted as an exam, and the second right answer empties the list",
      warned && Array.isArray(redoProgress.only) && redoProgress.only.join() === shownFirst.key && stripSub.includes(et("mbRedoMode")) && oneOfOne && rightCounted
        && backOnBook && stillListed && emptyAgain,
      `warned ${warned} only ${redoProgress.only} strip ${stripSub.includes(et("mbRedoMode"))} 1/1 ${oneOfOne} right ${rightCounted} back ${backOnBook} listed ${stillListed} empty ${emptyAgain}`);

    const phone = { ...defaultState(), touched: 2, mistakes: { "6|A|x": { n: 2, ok: 0, r: 1, at: 100 }, "6|A|y": { n: 1, ok: 2, r: 0, at: 300 } } };
    const laptop = { ...defaultState(), touched: 1, mistakes: { "6|A|x": { n: 2, ok: 1, r: 1, at: 200 }, "6|A|y": { n: 1, ok: 0, r: 0, at: 150 }, "6|A|z": { n: 1, ok: 0, r: 2, at: 50 } } };
    const bookOf = (merged) => JSON.stringify(Object.keys(merged.mistakes).sort().map((key) => [key, merged.mistakes[key]]));
    const mergedBook = mergeStates(phone, laptop);
    const plain = mergeStates({ ...defaultState(), touched: 2 }, { ...defaultState(), touched: 1 });
    check("sync merge: the notebook keeps the entry touched last per question on both sides, a cleared question stays cleared, and no notebook appears from nothing",
      mergedBook.mistakes["6|A|x"].ok === 1 && mergedBook.mistakes["6|A|y"].ok === 2 && Boolean(mergedBook.mistakes["6|A|z"])
        && bookOf(mergeStates(laptop, phone)) === bookOf(mergedBook) && !("mistakes" in plain),
      `x ${mergedBook.mistakes["6|A|x"].ok} y ${mergedBook.mistakes["6|A|y"].ok} z ${Boolean(mergedBook.mistakes["6|A|z"])} plain ${"mistakes" in plain}`);

    const mock = (total, L, R, W, date) => ({ level: 6, set: "A", mode: "full", sections: ["L", "R", "W"], date, scores: { L, R, W }, total, passed: total >= 180, seconds: 60, responses: {} });
    state.mistakes = { [idShown]: { n: 1, ok: 0, r: wrongOf(shownFirst), at: 10 } };
    state.examAttempts = [mock(90, 30, 30, 30, 1), mock(140, 60, 30, 50, 2), mock(170, 70, 40, 60, 3), mock(200, 80, 50, 70, 4)];
    await go("exam");
    const readyCard = view.querySelector(".ready-card");
    const readyText = readyCard ? readyCard.textContent : "";
    const weakButton = readyCard ? readyCard.querySelector('[data-ready-practice="R"]') : null;
    const bookLinks = view.querySelectorAll('a[href="#exam/mistakes"]').length;
    state.examAttempts = [];
    state.mistakes = {};
    await go("exam");
    const bareCard = view.querySelector(".ready-card");
    check("readiness: the Exam page shows the average of the last three full mocks against the pass line, the weakest section with a practise button, and the notebook; with no mock it says how to get one",
      readyText.includes("170") && readyText.includes(et("readyBelow").replace("{n}", 10)) && Boolean(weakButton) && bookLinks === 2
        && Boolean(readyCard.querySelector(".pill.red")) && bareCard.textContent.includes(et("readyNone")) && !bareCard.querySelector("[data-ready-practice]")
        && view.querySelectorAll('a[href="#exam/mistakes"]').length === 0,
      `170 ${readyText.includes("170")} below ${readyText.includes(et("readyBelow").replace("{n}", 10))} weak ${Boolean(weakButton)} links ${bookLinks}`);

    const dayText = (offset) => {
      const day = new Date();
      day.setDate(day.getDate() + offset);
      return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
    };
    state.examDate = dayText(10);
    await go("home");
    const countdown = document.getElementById("exam-countdown");
    const wordsLeft = wordsAtLevel(6).filter((w) => !state.cards[w.hanzi]).length;
    const paceShown = countdown ? countdown.textContent.includes(et("pace").replace("{n}", Math.ceil(wordsLeft / 10))) : false;
    const tenOnHome = countdown ? countdown.querySelector(".hs-num").textContent === "10" : false;
    await go("exam");
    const tenOnExam = document.getElementById("ready-days").textContent.includes("10");
    state.examDate = dayText(-1);
    await go("home");
    const pastHidden = !document.getElementById("exam-countdown") && examDaysLeft() === null;
    await go("me");
    const dateInput = document.getElementById("exam-date");
    dateInput.value = dayText(30);
    dateInput.dispatchEvent(new Event("change"));
    const setInProfile = state.examDate === dayText(30) && examDaysLeft() === 30;
    dateInput.value = "";
    dateInput.dispatchEvent(new Event("change"));
    const clearedInProfile = !("examDate" in state);
    check("exam date: set in Profile, it shows the days left and a words-per-day pace on Home and the days on the Exam page; a past or cleared date shows nothing",
      tenOnHome && paceShown && tenOnExam && pastHidden && setInProfile && clearedInProfile,
      `home ${tenOnHome} pace ${paceShown} exam ${tenOnExam} past ${pastHidden} set ${setInProfile} cleared ${clearedInProfile}`);

    const skip = document.querySelector("a.skip");
    state.lang = "en";
    updateTopbar();
    const skipEnglish = skip.textContent;
    state.lang = "id";
    updateTopbar();
    const skipIndonesian = skip.textContent;
    check("language: the skip link is in the chosen language",
      skipEnglish === "Skip to content" && skipIndonesian === "Lewati ke konten", `en "${skipEnglish}" id "${skipIndonesian}"`);

    // v18: Nada's plan once an exam date is set
    const creditSeen = (guideActivity().drillR || 0) >= 1 && (guideActivity().redo || 0) >= 1;
    const planNow = Date.now();
    const planDay = dateKey(planNow);
    const idsOf = (plan) => plan.map((s) => s.id).join(">");
    const stepOf = (plan, id) => plan.find((s) => s.id === id);
    state.lang = "en";
    state.level = 6;
    state.examLevel = 6;
    localStorage.removeItem(EXAM_PROGRESS_KEY);
    state.cards = Object.fromEntries(wordsAtLevel(1).slice(0, 30).map((w) => [w.hanzi, { ...schedule(null, 3, planNow), due: planNow + 30 * DAY }]));
    const newWords = wordsAtLevel(6).filter((w) => !state.cards[w.hanzi]).length;
    state.activity = {};
    state.mistakes = { [idShown]: { n: 1, ok: 0, r: wrongOf(shownFirst), at: 10 } };
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 2 * DAY)];
    delete state.examDate;
    const noDate = guidePlan(planNow);
    const bookStep = stepOf(noDate, "mistakes");
    state.activity[planDay] = { redo: GUIDE_REDO_DONE };
    const bookDone = stepOf(guidePlan(planNow), "mistakes").done;
    state.activity = {};
    state.mistakes = {};
    const noBook = guidePlan(planNow);
    check("plan without an exam date: the usual steps, plus a redo of the missed exam questions while the notebook has any; five redone questions tick it",
      idsOf(noDate) === "mistakes>learn>tones>write>talk" && bookStep.href === "#exam/mistakes" && !bookStep.done && bookStep.title === fill(gt("stepMistakes"), { n: 1 })
        && bookDone && idsOf(noBook) === "learn>tones>write>talk" && creditSeen,
      `${idsOf(noDate)} | done ${bookDone} | ${idsOf(noBook)} | credit ${creditSeen}`);

    state.mistakes = { [idShown]: { n: 1, ok: 0, r: wrongOf(shownFirst), at: 10 } };
    state.examDate = dayText(35);
    const pace35 = Math.ceil(newWords / 35);
    const target35 = Math.min(GUIDE_LEARN_CAP, Math.max(5, Math.ceil(pace35 / 5) * 5));
    const plan35 = guidePlan(planNow);
    const weak35 = stepOf(plan35, "weak");
    const learn35 = stepOf(plan35, "learn");
    const whyWanted = fill(gt(pace35 > GUIDE_LEARN_CAP ? "whyLearnCap" : "whyLearnPace"), { days: 35, left: newWords, pace: pace35, cap: GUIDE_LEARN_CAP });
    state.activity[planDay] = { drillL: 9, words: target35 - 5 };
    const partDone = guidePlan(planNow);
    state.activity[planDay] = { drillR: GUIDE_DRILL_DONE, words: target35, redo: GUIDE_REDO_DONE };
    const allDone = guidePlan(planNow);
    state.activity = {};
    state.examAttempts.push({ level: 6, set: "A", mode: "practice", sections: ["R"], date: planNow, scores: { R: 50 }, total: 50, passed: false, seconds: 60, responses: {} });
    const weakByPractice = stepOf(guidePlan(planNow), "weak");
    state.examAttempts.pop();
    check("plan with an exam date: the weakest part of the last mocks, then new words at the pace the date asks for (capped at 30 a day), no writing or talk step",
      idsOf(plan35) === "mistakes>weak>learn>tones" && weak35.section === "R" && weak35.title.includes(sectionName("R")) && weak35.why.includes("40")
        && learn35.target === target35 && learn35.title === fill(gt("stepLearnPace"), { n: target35, lv: 6 }) && learn35.why === whyWanted,
      `${idsOf(plan35)} | weak ${weak35 ? weak35.section : "none"} | target ${learn35 ? learn35.target : "none"} of pace ${pace35}`);
    check("plan with an exam date: steps are ticked by what was done (five questions of that part or one finished practice of it, the day's words), not by other work",
      !stepOf(partDone, "weak").done && !stepOf(partDone, "learn").done && stepOf(partDone, "learn").title === fill(gt("stepLearnMore"), { n: 5, lv: 6 })
        && allDone.filter((s) => s.id !== "tones").every((s) => s.done) && weakByPractice.done && weakByPractice.section === "R",
      `part weak ${stepOf(partDone, "weak").done} learn ${stepOf(partDone, "learn").done} "${stepOf(partDone, "learn").title}" | all ${allDone.map((s) => `${s.id}:${s.done}`).join(" ")} | practice ${weakByPractice.done}`);

    state.examAttempts = [mock(150, 60, 40, 50, planNow - 8 * DAY)];
    const weekly = guidePlan(planNow);
    const weeklyMock = stepOf(weekly, "exam");
    state.examDate = dayText(10);
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 4 * DAY)];
    const near = guidePlan(planNow);
    state.examAttempts.push(mock(160, 60, 45, 55, planNow));
    const afterMock = guidePlan(planNow);
    state.examAttempts.pop();
    state.examDate = dayText(1);
    const dayBefore = guidePlan(planNow);
    const dayBeforeLine = guideSummary(planNow).line;
    state.examDate = dayText(0);
    const examDay = guideSummary(planNow);
    const paperMinutes = (lv) => EXAM_PAPERS[lv].sections.reduce((sum, s) => sum + s.minutes, 0);
    check("plan with an exam date: a full mock every 7 days (every 3 in the last two weeks, tone drill dropped), none on the day before, and only due cards on exam day",
      idsOf(weekly) === "mistakes>learn>tones>exam" && weeklyMock.full === true && !weeklyMock.done && weeklyMock.minutes === paperMinutes(6)
        && LEVELS.every((lv) => GUIDE_MOCK_MINUTES[lv] === paperMinutes(lv))
        && idsOf(near) === "mistakes>learn>exam" && idsOf(afterMock) === "mistakes>learn>exam" && stepOf(afterMock, "exam").done
        && idsOf(dayBefore) === "mistakes>weak>learn" && dayBeforeLine.includes("tomorrow")
        && examDay.steps.length === 0 && examDay.line === gt("lineExamToday"),
      `${idsOf(weekly)} | near ${idsOf(near)} | after ${idsOf(afterMock)} ${stepOf(afterMock, "exam") ? stepOf(afterMock, "exam").done : ""} | before ${idsOf(dayBefore)} | day ${idsOf(examDay.steps)}`);

    // v20: one course lesson a day in Nada's plan (HSK 6)
    state.examDate = dayText(35);
    state.activity = {};
    state.mistakes = {};
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 2 * DAY)];
    state.course = { best: { "l0.d1": 61 }, lastPct: {}, missed: {}, texts: {} };
    const partLessons = COURSE.lessons.filter((lesson) => (lesson.covers || []).length);
    const lessonPlan = guidePlan(planNow);
    const lessonStep = stepOf(lessonPlan, "lesson");
    const lessonNamed = Boolean(lessonStep) && lessonStep.href === "#course/l1" && !lessonStep.done
      && lessonStep.title === fill(gt("stepLesson"), { n: 1, part: cl(courseLesson("l1").part) })
      && lessonStep.why === fill(gt("whyLesson"), { done: courseDoneCount(), total: COURSE.lessons.length });
    await go("exam");
    const lessonPicks = [...view.querySelectorAll(".course-card a.course-pick")];
    const lessonPicked = lessonPicks.length === 1 && lessonPicks[0].getAttribute("href") === "#course/l1" && lessonPicks[0].dataset.coursePart === "R"
      && document.getElementById("start-full").classList.contains("ghost") && !view.querySelector(".nada-pick")
      && getComputedStyle(lessonPicks[0]).color === "rgb(255, 255, 255)";
    await go("home");
    const lessonOnHome = view.querySelector("a.guide-next").getAttribute("href") === "#course/l1";
    const firstLesson = courseLesson("l1");
    courseStartRun(firstLesson, firstLesson.drills[0], false);
    courseFinishRun();
    courseRun = null;
    const lessonCredited = (state.activity[dateKey(Date.now())] || {}).lesson === 1;
    state.activity = { [planDay]: { lesson: 1 } };
    const lessonAfter = stepOf(guidePlan(planNow), "lesson");
    const lessonTicked = Boolean(lessonAfter) && lessonAfter.done && lessonAfter.title === gt("stepLessonToday") && lessonAfter.href === "#course/l2";
    state.activity = {};
    state.course = { best: { "l1.d1": 80, "l2.d1": 80, "l2.d2": 80, "l2.d3": 80, "l3.d1": 80, "l3.d2": 80, "l4.d1": 80, "l4.d2": 80 }, lastPct: {}, missed: {}, texts: {} };
    const lessonWriting = stepOf(guidePlan(planNow), "lesson");
    const skipsTyping = Boolean(lessonWriting) && lessonWriting.href === "#course/l5" && lessonWriting.why === fill(gt("whyLesson"), { done: courseDoneCount(), total: COURSE.lessons.length });
    delete state.examDate;
    const lessonNoDate = idsOf(guidePlan(planNow));
    state.examDate = dayText(35);
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 8 * DAY)];
    const lessonMockDay = idsOf(guidePlan(planNow));
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 2 * DAY)];
    state.examDate = dayText(1);
    const lessonDayBefore = idsOf(guidePlan(planNow));
    state.examDate = dayText(35);
    state.level = 5;
    const lessonLevel5 = stepOf(guidePlan(planNow), "lesson");
    state.level = 6;
    state.course = courseAllDone();
    const lessonAllDone = stepOf(guidePlan(planNow), "lesson");
    check("plan: at HSK 6 Nada adds one course lesson a day (the next unfinished exam-part lesson, never the typed starting test), ticked by one finished drill; the Exam page fills that lesson's button; no lesson on a mock day, the day before the exam, at other levels or once all are done",
      idsOf(lessonPlan) === "lesson>weak>learn>tones" && lessonNamed && lessonPicked && lessonOnHome && lessonCredited && lessonTicked && skipsTyping
        && lessonNoDate === "lesson>learn>tones>write>talk" && lessonMockDay === "learn>tones>exam" && lessonDayBefore === "weak>learn"
        && !lessonLevel5 && !lessonAllDone,
      `${idsOf(lessonPlan)} | named ${lessonNamed} picked ${lessonPicked} home ${lessonOnHome} credited ${lessonCredited} ticked ${lessonTicked} writing ${skipsTyping} | no date ${lessonNoDate} | mock ${lessonMockDay} | before ${lessonDayBefore} | lv5 ${Boolean(lessonLevel5)} | all done ${Boolean(lessonAllDone)}`);

    // v21: Home's plan and the course's Continue button name the same lesson
    state.course = { best: { "l0.d1": 61, "l1.d1": 63 }, lastPct: {}, missed: {}, texts: {}, last: "l5" };
    const cardOf = () => (continueItems().find((item) => item.id === "course") || {}).href;
    const stepHref = () => (stepOf(guidePlan(planNow), "lesson") || {}).href;
    const resumedPlan = stepHref();
    const resumedCard = cardOf();
    state.course.last = "l1";
    const afterDonePlan = stepHref();
    const afterDoneCard = cardOf();
    state.course = { best: {}, lastPct: {}, missed: {}, texts: {}, last: "l0" };
    const typedTestPlan = stepHref();
    check("plan: the lesson step is the lesson the course's Continue button names (the one last opened if unfinished, else the next unfinished one); only the typed starting test is still left out of the plan",
      resumedPlan === "#course/l5" && resumedCard === "#course/l5" && afterDonePlan === "#course/l2" && afterDoneCard === "#course/l2"
        && typedTestPlan === "#course/l1",
      `opened l5: plan ${resumedPlan} card ${resumedCard} | l1 done: plan ${afterDonePlan} card ${afterDoneCard} | starting test open: plan ${typedTestPlan}`);

    // v23: the plan step and the Continue card show the same "lessons done" numbers
    state.course = { best: { "l0.d1": 61, "l1.d1": 63 }, lastPct: {}, missed: {}, texts: {}, last: "l5" };
    const lastTwoNumbers = (text) => (String(text || "").match(/\d+/g) || []).slice(-2).join("/");
    const countOnCard = lastTwoNumbers((continueItems().find((item) => item.id === "course") || {}).sub);
    const countInPlan = lastTwoNumbers((stepOf(guidePlan(planNow), "lesson") || {}).why);
    const countInCourse = `${courseDoneCount()}/${COURSE.lessons.length}`;
    const partOnlyCount = `${partLessons.filter((lesson) => courseLessonStatus(lesson).done).length}/${partLessons.length}`;
    check("plan: the lesson step counts the lessons done exactly like the Continue card and the course list (every course lesson, not only the exam-part ones)",
      countOnCard === countInCourse && countInPlan === countInCourse && partOnlyCount !== countInCourse,
      `card ${countOnCard} | plan ${countInPlan} | course ${countInCourse} | exam-part only would be ${partOnlyCount}`);
    state.course = courseAllDone();

    state.mistakes = { [idShown]: { n: 1, ok: 0, r: wrongOf(shownFirst), at: 10 } };
    state.examDate = dayText(35);
    state.activity = {};
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 2 * DAY)];
    await go("exam");
    const bookLink = view.querySelector(".ready-card a[href='#exam/mistakes']");
    const bookPicked = Boolean(bookLink) && !bookLink.classList.contains("ghost") && document.getElementById("start-full").classList.contains("ghost")
      && !view.querySelector(".nada-pick") && getComputedStyle(bookLink).color === "rgb(255, 255, 255)";
    state.mistakes = {};
    await go("exam");
    const weakPicks = [...view.querySelectorAll("[data-practice].nada-pick, #hskk-start.nada-pick")];
    const weakPicked = weakPicks.length === 1 && weakPicks[0].dataset.practice === "R" && document.getElementById("start-full").classList.contains("ghost");
    await go("home");
    const lineShown = view.querySelector(".guide-line").textContent === fill(gt("lineExam"), { days: 35, lv: 6, left: 3, min: guideSummary().minutes });
    const rowsShown = view.querySelectorAll(".guide-steps li").length === 3 && view.querySelector("a.guide-next").textContent.includes(sectionName("R"));
    state.examAttempts = [mock(150, 60, 40, 50, planNow - 8 * DAY)];
    state.activity[planDay] = { words: target35, tones: 99 };
    await go("exam");
    const mockNext = guideSummary().next;
    const mockPicked = Boolean(mockNext) && mockNext.full === true && !view.querySelector(".nada-pick") && !document.getElementById("start-full").classList.contains("ghost");
    state.activity = {};
    const wordsNoted = guideNoteWords(5, planNow) === 5 && guideNoteWords(5, planNow) === 10 && state.activity[planDay].words === 10;
    check("plan with an exam date: Home says how many days are left and leads with the weakest part; the Exam page has one filled button: the notebook, that part, or the full mock when it is due",
      bookPicked && weakPicked && lineShown && rowsShown && mockPicked && wordsNoted,
      `book ${bookPicked} weak ${weakPicked} line ${lineShown} rows ${rowsShown} mock ${mockPicked} words ${wordsNoted}`);
    state.cards = keepCards;
    state.activity = JSON.parse(keepPlanActivity);
    restore("course", keepPlanCourse);

    if (keepExam === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepExam);
    }
    restore("mistakes", keepMistakes);
    restore("examAttempts", keepAttempts);
    restore("examDate", keepDate);
    restore("examLevel", keepExamLevel);
    state.xp = keepXp;
    state.days = JSON.parse(keepDays);
    state.lang = keepLang;
    state.level = keepLevel;
    updateTopbar();
    location.hash = keepHash;
  }

  {
    // v17: no blank start, and an update applies itself only where nothing is lost
    const keepHash = location.hash;
    let reloads = 0;
    const countReload = () => {
      reloads += 1;
    };
    updateWaiting = false;
    location.hash = "home";
    const idle = applyUpdateWhenSafe(countReload);
    updateWaiting = true;
    location.hash = "exam";
    const heldOnExam = applyUpdateWhenSafe(countReload);
    location.hash = "course/4";
    const heldInLesson = applyUpdateWhenSafe(countReload);
    location.hash = "me";
    const heldOnForm = applyUpdateWhenSafe(countReload);
    location.hash = "practice";
    const doneOnPractice = applyUpdateWhenSafe(countReload);
    const again = applyUpdateWhenSafe(countReload);
    check("update: a new version reloads the page once, on Home or the Practice list only, never on the exam, in a lesson or on a form",
      idle === false && heldOnExam === false && heldInLesson === false && heldOnForm === false && doneOnPractice === true && again === false
        && reloads === 1 && updateWaiting === false,
      `idle ${idle} exam ${heldOnExam} lesson ${heldInLesson} form ${heldOnForm} practice ${doneOnPractice} again ${again} reloads ${reloads}`);
    location.hash = keepHash;

    const shell = await (await fetch("index.html")).text();
    const worker = await (await fetch("sw.js")).text();
    const bootInView = /<main id="view"[^>]*>\s*<div class="boot" id="boot" role="status">/.test(shell);
    const bootBeforeScripts = shell.indexOf('id="boot-reload"') > 0 && shell.indexOf("setTimeout") < shell.indexOf('src="words.js"');
    check("start: the page shows a loading line, with a reload button after 8 seconds, until the app draws; a new offline cache is filled from the server, not from the browser's copy",
      bootInView && bootBeforeScripts && shell.includes("8000") && worker.includes('cache: "reload"') && !document.getElementById("boot"),
      `boot ${bootInView} before ${bootBeforeScripts} reload-cache ${worker.includes('cache: "reload"')} gone ${!document.getElementById("boot")}`);

    // v22: the loading words must be on screen before the first read of the saved data, which a busy PC has left
    // unanswered for minutes. So the boot script reads none of it, and the second line appears without any script.
    const bootScript = shell.slice(shell.indexOf("<script>"), shell.indexOf("</script>"));
    const styles = await (await fetch("styles.css")).text();
    const fadesInAlone = /\.boot-slow \{[^}]*animation: boot-slow-in [^}]*8s/.test(styles) && styles.includes("@keyframes boot-slow-in");
    const readTimed = performance.getEntriesByName("nadaku-saved-data").length >= 1;
    check("start: the loading words do not wait for the saved data: the boot script reads none of it, the second line fades in by itself after 8 seconds and says what the wait is, and the first read of the saved data is timed",
      bootScript.length > 200 && !bootScript.includes("localStorage") && fadesInAlone && shell.includes('id="boot-slow-why"') && readTimed,
      `no saved data in boot ${!bootScript.includes("localStorage")} fades in ${fadesInAlone} why ${shell.includes('id="boot-slow-why"')} timed ${readTimed}`);

    // v24: every start is kept (the last ten), so a slow one can be looked up afterwards on the Version history page
    const keptStarts = localStorage.getItem(STARTS_KEY);
    localStorage.removeItem(STARTS_KEY);
    const noStartsYet = startTimesHtml() === "";
    for (let n = 1; n <= 12; n += 1) {
      recordStart(Date.UTC(2026, 11, 9, 7, n), n === 11 ? 201400 : 900 + n);
    }
    const starts = startTimes();
    const lastStart = starts[starts.length - 1];
    const releaseCount = (await (await fetch("versions.json")).json()).releases.length;
    location.hash = "versions";
    await renderVersions();
    const startBox = view.querySelector("details.start-times");
    const startRows = startBox ? [...startBox.querySelectorAll("li")] : [];
    const slowestShown = startBox ? startBox.querySelector("summary").textContent : "";
    const notInAccount = !Object.prototype.hasOwnProperty.call(state, "starts") && STARTS_KEY !== STORE_KEY;
    // v25: a start also says when the page's files had arrived, so a slow one shows where the time went
    // v26: and when app.js began to run, so the time after the files is split in two
    const filesKept = typeof lastStart.doc === "number" && typeof lastStart.files === "number" && lastStart.files >= lastStart.doc
      && typeof lastStart.run === "number" && lastStart.run >= lastStart.doc && lastStart.run === Math.round(APP_JS_BEGAN) && "paint" in lastStart;
    // v28: the read that is kept includes the page's first read (account.js), and says when it was asked for
    const firstReadKept = typeof FIRST_READ_MS === "number" && FIRST_READ_MS >= 0 && lastStart.read >= Math.round(FIRST_READ_MS)
      && lastStart.readAt === Math.round(FIRST_READ_BEGAN) && lastStart.readAt <= lastStart.run
      && startRows.length > 0 && startRows[0].textContent.includes(ct("startsReadAt"));
    const accountSource = await (await fetch("account.js")).text();
    const firstReadTimed = /const FIRST_READ_BEGAN = performance\.now\(\);\s*let account = accountLoad\(\);\s*const FIRST_READ_MS = performance\.now\(\) - FIRST_READ_BEGAN;/.test(accountSource);
    const filesShown = startRows.length > 0 && startRows[0].textContent.includes(ct("startsDoc")) && startRows[0].textContent.includes(ct("startsFiles"))
      && startRows[0].textContent.includes(ct("startsRun"));
    check("start: the last ten starts are kept on the device (time until the first page, when the first and the last file had arrived, when the word lists were done, both reads of the saved data with the first one timed where it happens, when the app began to run, version) and listed newest first under the version history, with the slowest in the heading; nothing is shown before the first one",
      noStartsYet && starts.length === 10 && starts[0].ready === 903 && lastStart.ready === 912 && lastStart.v === APP_VERSION
        && typeof lastStart.read === "number" && filesKept && filesShown && firstReadKept && firstReadTimed && startRows.length === 10 && !startBox.open && /201[.,]4 s/.test(slowestShown)
        && /0[.,]9 s/.test(startRows[0].textContent) && startRows[0].textContent.includes(`v${APP_VERSION}`) && notInAccount
        && view.querySelectorAll("details.version-item").length === releaseCount,
      `none first ${noStartsYet} kept ${starts.length} first ${starts[0] && starts[0].ready} last ${lastStart && lastStart.ready} files kept ${filesKept} shown ${filesShown} first read kept ${firstReadKept} timed ${firstReadTimed} rows ${startRows.length} heading "${slowestShown.trim().replace(/\s+/g, " ")}"`);
    // v29: each script before account.js notes when it had run, and a start keeps the one that took longest
    const stepNames = (window.NADAKU_STEPS || []).map((step) => step[0]);
    const stepTimes = (window.NADAKU_STEPS || []).map((step) => step[1]);
    const stepsInOrder = stepNames.join(" ") === "words.js data.js sentences.js syllables.js indo.js tatoeba.js exam_ui.js hskk_ui.js guide.js course.js course_gen.js course_ui.js"
      && stepTimes.every((done, at) => typeof done === "number" && (at === 0 || done >= stepTimes[at - 1])) && stepTimes[stepTimes.length - 1] <= FIRST_READ_BEGAN + 1;
    const madeUp = [["a.js", 100], ["b.js", 5100], ["c.js", 5200]];
    const longestRun = slowestStep(madeUp, () => 0);
    const lateFile = slowestStep(madeUp, (name) => (name === "b.js" ? 5050 : 0));
    const slowKept = stepNames.includes(lastStart.slow) && typeof lastStart.slowMs === "number" && lastStart.slowMs >= 0
      && Object.keys(lastStart.steps || {}).length === 12 && startRows.length > 0 && startRows[0].textContent.includes(`${ct("startsSlow")} ${lastStart.slow}`);
    check("start: each script before the account file notes when it had run; a start keeps all twelve times and the file that took longest to run, counted from the moment that file had arrived and the one above it was done, and the list names it",
      stepsInOrder && longestRun.name === "b.js" && longestRun.ms === 5000 && lateFile.name === "a.js" && lateFile.ms === 100 && slowestStep([]) === null && slowKept,
      `steps "${stepNames.join(" ")}" in order ${stepsInOrder} longest ${JSON.stringify(longestRun)} late file ${JSON.stringify(lateFile)} kept ${lastStart.slow} ${lastStart.slowMs} row "${startRows[0] ? startRows[0].textContent.slice(0, 260) : ""}"`);
    if (keptStarts === null) {
      localStorage.removeItem(STARTS_KEY);
    } else {
      localStorage.setItem(STARTS_KEY, keptStarts);
    }
    location.hash = keepHash;

    // v24: a page that stays open (the hidden Windows app, an installed app on a phone) asks for a new version when shown again
    const asked = { update: 0 };
    const fakeRegistration = () => ({ update: () => { asked.update += 1; } });
    const checkStart = Date.now() + 60 * 60 * 1000;
    const firstAsk = checkForUpdate(checkStart, fakeRegistration);
    const tooSoon = checkForUpdate(checkStart + 9 * 60 * 1000, fakeRegistration);
    const later = checkForUpdate(checkStart + 10 * 60 * 1000, fakeRegistration);
    const noWorker = checkForUpdate(checkStart + 30 * 60 * 1000, () => undefined);
    const throwing = checkForUpdate(checkStart + 50 * 60 * 1000, () => { throw new Error("no service worker"); });
    await new Promise((resolve) => setTimeout(resolve, 0));
    lastUpdateCheck = Date.now();
    const appSource = await (await fetch("app.js")).text();
    check("update: shown again, the open page asks for a new version, at most every ten minutes, and a browser without a worker is no error",
      firstAsk && !tooSoon && later && asked.update === 2 && noWorker && throwing
        && /addEventListener\("visibilitychange"[\s\S]{0,160}checkForUpdate\(\)/.test(appSource),
      `first ${firstAsk} too soon ${tooSoon} later ${later} asked ${asked.update} no worker ${noWorker} throwing ${throwing}`);

    // v28: new offline files do not reload a page that already runs the newest version
    let applied = 0;
    const countApply = () => {
      applied += 1;
    };
    updateWaiting = false;
    const sameVersion = await updateArrived(async () => APP_VERSION, countApply);
    const waitingAfterSame = updateWaiting;
    const newerVersion = await updateArrived(async () => String(Number(APP_VERSION) + 1), countApply);
    const waitingAfterNewer = updateWaiting;
    updateWaiting = false;
    const unknownVersion = await updateArrived(async () => null, countApply);
    updateWaiting = false;
    const listed = await newestVersion();
    const unreadable = await newestVersion(async () => { throw new Error("offline"); });
    check("update: new offline files reload the page only when the page is not the newest version already; when the newest version cannot be read, it reloads as before",
      sameVersion === false && waitingAfterSame === false && newerVersion === true && waitingAfterNewer === true && unknownVersion === true
        && applied === 2 && listed === APP_VERSION && unreadable === null && /if \(hadWorker\) \{\s*updateArrived\(\);/.test(appSource),
      `same ${sameVersion}/${waitingAfterSame} newer ${newerVersion}/${waitingAfterNewer} unknown ${unknownVersion} applied ${applied} listed ${listed} unreadable ${unreadable}`);
  }

  {
    // v21: no step of the service worker waits for the cache without a limit (the Windows app once stayed blank for 5.5 minutes).
    // sw.js runs here against a stand-in cache and network, with its timers 200 times faster.
    const workerSource = await (await fetch("sw.js")).text();
    const never = new Promise(() => {});
    const runWorker = (fakeCaches, network) => {
      const handlers = {};
      const log = { skipWaiting: 0, claim: 0, network: 0 };
      const fakeSelf = {
        addEventListener: (type, handler) => {
          handlers[type] = handler;
        },
        skipWaiting: () => {
          log.skipWaiting += 1;
        },
        clients: {
          claim: () => {
            log.claim += 1;
          },
        },
      };
      const fakeFetch = (request) => {
        log.network += 1;
        return network(request);
      };
      const quickTimer = (work, ms) => setTimeout(work, ms / 200);
      new Function("self", "caches", "fetch", "setTimeout", workerSource)(fakeSelf, fakeCaches, fakeFetch, quickTimer);
      return { handlers, log };
    };
    const ask = (worker, path) => {
      let reply = null;
      worker.handlers.fetch({
        request: new Request(new URL(path, location.href).href),
        respondWith: (promise) => {
          reply = promise;
        },
      });
      return reply;
    };
    const lifecycle = (worker, type) => {
      let waited = null;
      worker.handlers[type]({
        waitUntil: (promise) => {
          waited = promise;
        },
      });
      return waited.then(() => "done", () => "failed");
    };
    const online = () => Promise.resolve(new Response("network"));
    const offline = () => Promise.reject(new Error("offline"));
    const stuck = { open: () => never, keys: () => never, delete: () => never };

    const healthy = runWorker({ open: () => Promise.resolve({ match: () => Promise.resolve(new Response("cache")) }) }, online);
    const quickHit = await (await ask(healthy, "app.js")).text();
    const hitSkipsNetwork = healthy.log.network === 0;

    const stuckOnline = runWorker(stuck, online);
    const stuckStart = performance.now();
    const viaNetwork = await (await ask(stuckOnline, "app.js")).text();
    const stuckMs = Math.round(performance.now() - stuckStart);
    const pageViaNetwork = await (await ask(stuckOnline, "./")).text();

    let cacheArrives = null;
    const lateCache = new Promise((resolve) => {
      cacheArrives = resolve;
    });
    const stuckOffline = runWorker({ open: () => lateCache }, offline);
    let offlineSettled = false;
    const offlineReply = ask(stuckOffline, "app.js").then((response) => {
      offlineSettled = true;
      return response.text();
    });
    await new Promise((resolve) => setTimeout(resolve, 80));
    const waitsOffline = offlineSettled === false;
    cacheArrives({ match: () => Promise.resolve(new Response("late cache")) });
    const offlineText = await offlineReply;

    const kept = [];
    const emptyCache = { match: () => Promise.resolve(undefined), put: (request) => Promise.resolve(kept.push(new URL(request.url).pathname.split("/").pop())) };
    const missing = runWorker({ open: () => Promise.resolve(emptyCache) }, online);
    const missText = await (await ask(missing, "app.js")).text();
    await ask(missing, "tests.js");
    await ask(missing, "audio/ma1.mp3");
    await new Promise((resolve) => setTimeout(resolve, 20));

    const installStuck = runWorker(stuck, online);
    const installStuckEnd = await lifecycle(installStuck, "install");
    let precached = [];
    const installFine = runWorker({
      open: () => Promise.resolve({
        addAll: (requests) => {
          precached = requests;
          return Promise.resolve();
        },
      }),
    }, online);
    const installFineEnd = await lifecycle(installFine, "install");
    const installFailed = runWorker({ open: () => Promise.resolve({ addAll: () => Promise.reject(new Error("offline")) }) }, offline);
    const installFailedEnd = await lifecycle(installFailed, "install");
    const activateStuck = runWorker(stuck, online);
    const activateStuckEnd = await lifecycle(activateStuck, "activate");

    check("start: a cache that does not answer never blocks the app: files come from the network after a short wait (from the cache after all when offline), a new version still installs and takes over, a failed download still fails the install, and a missing core file is kept when fetched",
      quickHit === "cache" && hitSkipsNetwork && viaNetwork === "network" && pageViaNetwork === "network" && stuckMs < 1000
        && waitsOffline && offlineText === "late cache"
        && missText === "network" && kept.join(",") === "app.js,ma1.mp3"
        && installStuckEnd === "done" && installStuck.log.skipWaiting === 1
        && installFineEnd === "done" && installFine.log.skipWaiting === 1 && precached.length > 20 && precached.every((request) => request.cache === "reload")
        && installFailedEnd === "failed" && installFailed.log.skipWaiting === 0
        && activateStuckEnd === "done" && activateStuck.log.claim === 1,
      `hit ${quickHit} net ${healthy.log.network} | stuck ${viaNetwork} page ${pageViaNetwork} in ${stuckMs} ms | offline waits ${waitsOffline} then ${offlineText} | miss ${missText} kept ${kept.join(",")} | install stuck ${installStuckEnd}/${installStuck.log.skipWaiting} fine ${installFineEnd}/${precached.length} failed ${installFailedEnd}/${installFailed.log.skipWaiting} | activate ${activateStuckEnd}/${activateStuck.log.claim}`);
  }

  // ---------- v38: parts of a mock, a bigger 3.0 question bank, the guide to passing HSK 3.0 ----------
  if (typeof cutPaper === "function" && typeof mixPaperData === "function" && typeof renderExamGuide === "function" && typeof EXAM_PAPERS_H3_MORE !== "undefined") {
    const settle38 = () => new Promise((resolve) => setTimeout(resolve, 40));
    const keep38 = JSON.stringify(state);
    const keepProgress38 = localStorage.getItem(EXAM_PROGRESS_KEY);
    const shapeOf = (paper) => paper.sections.map((s) => `${s.id}:${s.minutes}:${[...new Set(s.questions.map((q) => q.part))].map((p) => s.questions.filter((q) => q.part === p).length).join("+")}`).join(" ");
    const countOf = (paper) => paper.sections.reduce((sum, s) => sum + s.questions.length, 0);

    // --- cutting a paper down to parts ---
    const paper38 = flattenPaper(6, EXAM_H3);
    const all38 = paperParts(paper38);
    const cutListening = cutPaper(paper38, { L: [1, 3] });
    const cutEssay = cutPaper(paper38, { W: [2] });
    const cutNote = cutPaper(paper38, { W: [1] });
    const cutNothing = cutPaper(paper38, {});
    const keptNumbers = cutListening.sections[0].questions.map((q) => q.n);
    check("parts: a 3.0 paper cut down to chosen parts keeps only those questions with their own numbers, gives each section the share of its time that the kept questions weigh (HSK 6 listening parts 1 and 3: 20 questions, 15 of 30 minutes; the 300-character essay alone 30 of 45 minutes, the 150-character text 15), and leaves the whole paper as it was",
      JSON.stringify(all38) === '{"L":[1,2,3],"R":[1,2,3],"W":[1,2]}' && cutListening.sections.length === 1 && keptNumbers.length === 20 && keptNumbers[0] === 1 && keptNumbers[8] === 29 && keptNumbers[19] === 40
        && cutListening.sections[0].minutes === 15 && cutListening.sections[0].questions[8].first && cutEssay.sections[0].minutes === 30 && cutEssay.sections[0].questions.length === 1
        && cutNote.sections[0].minutes === 15 && cutNothing.sections.length === 0 && cutPaper(paper38, null) === paper38 && countOf(paper38) === 82
        && partsAreAll(paper38, null) && partsAreAll(paper38, all38) && !partsAreAll(paper38, { L: [1, 2, 3], R: [1, 2, 3], W: [1] }) && !partsAreAll(paper38, { L: [1, 2, 3], R: [1, 2, 3] }),
      `${JSON.stringify(all38)} | listening ${keptNumbers.length} q ${keptNumbers[0]}..${keptNumbers[19]} in ${cutListening.sections[0].minutes} min | essay ${cutEssay.sections[0].minutes} note ${cutNote.sections[0].minutes} | nothing ${cutNothing.sections.length}`);

    // --- the part picker of the Exam page ---
    saveExamProgress(null);
    state.examFormat = "3";
    state.examLevel = 6;
    state.examFixed = true;
    renderExamHome();
    const pickBox = (id) => view.querySelector(`[data-pick="${id}"]`);
    const tick = (box, on) => {
      box.checked = on;
      box.dispatchEvent(new Event("change"));
    };
    const pickSum = () => document.getElementById("pick-sum").textContent;
    const pickerAll = { parts: view.querySelectorAll("[data-pick]").length, sections: view.querySelectorAll("[data-pick-sec]").length, sum: pickSum() };
    document.getElementById("pick-none").click();
    const pickerNone = { sum: pickSum(), timed: document.getElementById("pick-timed").disabled, practice: document.getElementById("pick-practice").disabled };
    tick(pickBox("L:2"), true);
    tick(pickBox("R:1"), true);
    const listeningBox = view.querySelector('[data-pick-sec="L"]');
    const pickerTwo = { sum: pickSum(), half: listeningBox.checked && listeningBox.indeterminate, writing: view.querySelector('[data-pick-sec="W"]').checked, timed: document.getElementById("pick-timed").disabled };
    document.getElementById("pick-timed").click();
    const pickedTimed = loadExamProgress();
    saveExamProgress(null);
    renderExamHome();
    document.getElementById("pick-none").click();
    tick(pickBox("W:2"), true);
    document.getElementById("pick-practice").click();
    const pickedPractice = loadExamProgress();
    saveExamProgress(null);
    renderExamHome();
    tick(view.querySelector('[data-pick-sec="W"]'), false);
    const sectionOff = [pickBox("W:1").checked, pickBox("W:2").checked, pickSum()];
    document.getElementById("pick-all").click();
    document.getElementById("pick-timed").click();
    const pickedAll = loadExamProgress();
    saveExamProgress(null);
    check("parts: the Exam page lists every part of the paper with a box (8 parts in 3 sections at HSK 6); with nothing picked the two start buttons are off; listening part 2 with reading part 1 counts 30 questions in 25 minutes and starts a timed partial mock of those parts only; the essay alone starts as practice; a section box switches all its parts; every part picked is the full mock again",
      pickerAll.parts === 8 && pickerAll.sections === 3 && pickerAll.sum.includes("82") && pickerAll.sum.includes("115")
        && pickerNone.timed && pickerNone.practice && !/\d/.test(pickerNone.sum)
        && pickerTwo.sum.includes("30") && pickerTwo.sum.includes("25") && pickerTwo.half && !pickerTwo.writing && !pickerTwo.timed
        && !!pickedTimed && pickedTimed.mode === "custom" && JSON.stringify(pickedTimed.parts) === '{"L":[2],"R":[1]}' && pickedTimed.sections.join("") === "LR" && pickedTimed.set === EXAM_H3 && !pickedTimed.mix
        && !!pickedPractice && pickedPractice.mode === "practice" && JSON.stringify(pickedPractice.parts) === '{"W":[2]}' && pickedPractice.sections.join("") === "W"
        && sectionOff[0] === false && sectionOff[1] === false && sectionOff[2].includes("80")
        && !!pickedAll && pickedAll.mode === "full" && !pickedAll.parts && pickedAll.sections.join("") === "LRW",
      `all ${JSON.stringify(pickerAll)} | none ${JSON.stringify(pickerNone)} | two ${JSON.stringify(pickerTwo)} | timed ${pickedTimed && `${pickedTimed.mode} ${JSON.stringify(pickedTimed.parts)}`} | practice ${pickedPractice && `${pickedPractice.mode} ${JSON.stringify(pickedPractice.parts)}`} | section off ${sectionOff.join("/")} | all ${pickedAll && `${pickedAll.mode} ${JSON.stringify(pickedAll.parts)}`}`);
    location.hash = "exam";
    await settle38();

    // --- skipping a section and a part while the mock runs ---
    const confirmYes = () => {
      const yes = document.querySelector(".ex-dialog [data-yes]");
      if (yes) {
        yes.click();
      }
      return Boolean(yes);
    };
    state.examAttempts = [];
    state.examBest = { ...(state.examBest || {}), 6: 123 };
    saveExamProgress({ level: 6, set: EXAM_H3, mode: "full", sections: ["L", "R", "W"], sectionIndex: 0, qIndex: 0, responses: {}, flags: [],
      started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: true, noted: [] });
    runExamSession();
    const introL = { meta: view.querySelector(".ex-intro-meta").textContent, skip: Boolean(document.getElementById("skip-section")) };
    document.getElementById("skip-section").click();
    const askedSection = confirmYes();
    const afterSkipL = loadExamProgress();
    const introR = view.querySelector(".ex-intro-meta").textContent;
    document.getElementById("begin").click();
    const readingQs = paper38.sections[1].questions;
    const firstChoice = view.querySelector(`.ex-choice[data-v="${readingQs[0].item.ans}"]`);
    if (firstChoice) {
      firstChoice.click();
    }
    const answeredFirst = loadExamProgress().responses[readingQs[0].key];
    document.getElementById("ex-sheet").click();
    const sheetCells = document.querySelectorAll(".ex-dialog .sheet-cell").length;
    document.querySelector(".ex-dialog [data-skip-part]").click();
    const askedPart = confirmYes();
    const afterSkipPart = loadExamProgress();
    const partTwoFirst = readingQs.find((q) => q.part === 2);
    const hereChoice = view.querySelector(`.ex-choice[data-v="${partTwoFirst.item.ans}"]`);
    if (hereChoice) {
      hereChoice.click();
    }
    document.getElementById("ex-sheet").click();
    const cellsAfter = [...document.querySelectorAll(".ex-dialog .sheet-cell")];
    const cellNumbers = [cellsAfter[0].textContent, cellsAfter[cellsAfter.length - 1].textContent];
    cellsAfter[cellsAfter.length - 1].click();
    document.getElementById("ex-next").click();
    const askedOpen = confirmYes();
    const introW = view.querySelector(".ex-intro-meta") ? view.querySelector(".ex-intro-meta").textContent : "";
    document.getElementById("skip-section").click();
    confirmYes();
    const partial = state.examAttempts[state.examAttempts.length - 1];
    const leftOver = loadExamProgress();
    renderExamResult();
    const partialPage = { note: document.getElementById("partial-note") ? document.getElementById("partial-note").textContent : "", verdict: view.querySelectorAll(".result-hero .pill").length,
      rows: view.querySelectorAll(".result-hero .rs-row").length, parts: view.querySelectorAll(".paper-table tbody tr").length, text: view.querySelector(".result-hero").textContent };
    renderExamHome();
    const partialHome = { history: view.querySelectorAll(".history li").length, ready: Boolean(view.querySelector(".ready-score")) };
    check("parts: in a running full mock the section start page offers 'skip this section' and the answer sheet 'skip the rest of this part'; skipping listening, then reading part 1 after one answer, leaves reading parts 2-3 (questions 51 to 80), and skipping writing ends the exam as a partial mock: scored on what was sat (1 of 30 right = 3), no pass or fail, kept out of the mock history, the readiness estimate and the best score",
      introL.meta.includes("40") && introL.meta.includes("30") && introL.skip && askedSection
        && afterSkipL.sections.join("") === "RW" && !afterSkipL.parts.L && introR.includes("40")
        && answeredFirst === readingQs[0].item.ans && sheetCells === 40 && askedPart
        && JSON.stringify(afterSkipPart.parts.R) === "[2,3]" && afterSkipPart.qIndex === 0 && afterSkipPart.responses[readingQs[0].key] === undefined
        && cellNumbers.join("-") === "51-80" && askedOpen && introW.includes("2")
        && !!partial && partial.mode === "custom" && partial.sections.join("") === "R" && JSON.stringify(partial.parts) === '{"R":[2,3]}' && partial.scores.R === 3 && partial.total === 3 && partial.passed === false
        && leftOver === null && state.examBest[6] === 123
        && partialPage.note.includes("30") && partialPage.note.includes("82") && partialPage.verdict === 0 && partialPage.rows === 1 && partialPage.parts === 2 && partialPage.text.includes(et("partialMode"))
        && partialHome.history === 0 && !partialHome.ready,
      `L intro ${introL.meta}/${introL.skip} | after L ${afterSkipL.sections.join("")} R intro ${introR} | first ${answeredFirst} cells ${sheetCells} | after part ${JSON.stringify(afterSkipPart.parts)} at ${afterSkipPart.qIndex} | cells ${cellNumbers.join("-")} W intro ${introW} | attempt ${partial && `${partial.mode} ${partial.sections} ${JSON.stringify(partial.parts)} ${JSON.stringify(partial.scores)} ${partial.passed}`} | best ${state.examBest[6]} | page ${JSON.stringify(partialPage).slice(0, 200)} | home ${JSON.stringify(partialHome)}`);

    const attemptsBefore = state.examAttempts.length;
    saveExamProgress({ level: 6, set: EXAM_H3, mode: "custom", sections: ["W"], sectionIndex: 0, qIndex: 0, responses: {}, flags: [], parts: { W: [1] },
      started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: true, noted: [] });
    runExamSession();
    const onlyIntro = view.querySelector(".ex-intro-meta").textContent;
    document.getElementById("skip-section").click();
    confirmYes();
    const nothingLeft = loadExamProgress() === null && attemptsBefore === state.examAttempts.length;
    saveExamProgress({ level: 6, set: EXAM_H3, mode: "practice", sections: ["R"], sectionIndex: 0, qIndex: 0, responses: {}, flags: [], parts: { R: [2] },
      started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: false, noted: [] });
    runExamSession();
    const practiceFirst = view.querySelector(".ex-choice") ? view.querySelectorAll(".ex-choice").length : 0;
    document.getElementById("ex-sheet").click();
    const practiceCells = [...document.querySelectorAll(".ex-dialog .sheet-cell")].map((cell) => cell.textContent);
    document.querySelector(".ex-dialog [data-close]").click();
    saveExamProgress(null);
    check("parts: skipping the only section left ends the run without a result; a practice run of one part shows only its questions (HSK 6 reading part 2: questions 51 to 60, six sentences to choose from) and a partial writing mock of the 150-character text gets 15 minutes",
      onlyIntro.includes("15") && nothingLeft && practiceFirst === 6 && practiceCells.length === 10 && practiceCells[0] === "51" && practiceCells[9] === "60",
      `intro ${onlyIntro} | nothing ${nothingLeft} | practice ${practiceFirst} choices, cells ${practiceCells[0]}..${practiceCells[practiceCells.length - 1]} (${practiceCells.length})`);
    document.body.classList.remove("exam-focus");
    location.hash = "exam";
    await settle38();

    // --- the mixed paper: the same shape, other questions ---
    const mixIssues = [];
    const mixSizes = [];
    const identity = (q) => `${q.kind}|${JSON.stringify(q.item)}`;
    const mixSeen = [];
    for (const level of [1, 2, 3, 4, 5, 6]) {
      const fixed = flattenPaper(level, EXAM_H3);
      const size = mixBankSize(level);
      mixSizes.push(`${level}:${size.total}/${countOf(fixed)}${size.made ? `(${size.made} made)` : ""}`);
      if (size.total < 2 * countOf(fixed)) {
        mixIssues.push(`HSK${level}: bank of ${size.total}`);
      }
      const seen = new Set();
      let previous = "";
      for (let round = 1; round <= 6; round += 1) {
        const mixed = flattenPaper(level, EXAM_H3, { round, v: MIX_VERSION });
        const again = flattenPaper(level, EXAM_H3, { round, v: MIX_VERSION });
        const questions = mixed.sections.flatMap((s) => s.questions);
        const print = questions.map(identity).join("\n");
        if (shapeOf(mixed) !== shapeOf(fixed) || mixed.set !== EXAM_H3 || !mixed.mix || mixed.total !== fixed.total || mixed.pass !== fixed.pass) {
          mixIssues.push(`HSK${level} round ${round}: shape ${shapeOf(mixed)}`);
        }
        if (print !== again.sections.flatMap((s) => s.questions).map(identity).join("\n")) {
          mixIssues.push(`HSK${level} round ${round}: not the same paper twice`);
        }
        if (print === previous) {
          mixIssues.push(`HSK${level} round ${round}: same as the round before`);
        }
        previous = print;
        const key = {};
        for (const q of questions) {
          seen.add(identity(q));
          key[q.key] = q.kind === "sentence_write" ? q.item.samples[0] : EXAM_SUBJECTIVE.has(q.kind) ? q.item.sample : q.item.ans;
          const choices = q.kind === "pic_match" ? q.block.pics : q.kind === "match_qa" ? q.block.opts : q.kind === "fill_bank" ? q.block.bank : q.kind === "sentence_insert" ? q.block.sents : q.item.opts || q.item.pics;
          if (!EXAM_SUBJECTIVE.has(q.kind) && q.kind !== "char_write" && choices && (!Number.isInteger(q.item.ans) || q.item.ans < 0 || q.item.ans >= choices.length)) {
            mixIssues.push(`HSK${level} round ${round} q${q.n}: key out of range`);
          }
          if ([q.item.pic, ...(q.item.pics || []), ...(q.block.pics || [])].filter(Boolean).some((pic) => !PICTURES[pic])) {
            mixIssues.push(`HSK${level} round ${round} q${q.n}: picture`);
          }
          if (level <= 2 && q.kind === "mc" && !(q.item.opts_py && q.item.opts_py.length === q.item.opts.length)) {
            mixIssues.push(`HSK${level} round ${round} q${q.n}: options without pinyin`);
          }
          if (q.origin !== undefined && q.origin !== null && !/^(A|B|H3|M)\|[LRWT]\d-\d+-\d+$/.test(q.origin)) {
            mixIssues.push(`HSK${level} round ${round} q${q.n}: origin ${q.origin}`);
          }
        }
        const full = examTotals(mixed, key);
        const blank = examTotals(mixed, {});
        if (full.total !== mixed.total || blank.total !== 0) {
          mixIssues.push(`HSK${level} round ${round}: key scores ${full.total}, empty ${blank.total}`);
        }
      }
      mixSeen.push(seen.size);
      if (seen.size < 2 * countOf(fixed)) {
        mixIssues.push(`HSK${level}: six rounds show ${seen.size} different questions`);
      }
    }
    const highBank = mixBankSize(EXAM_HIGH);
    check("mixed 3.0 paper: at HSK 1-6 the bank holds at least twice the questions of the fixed paper; six draws in a row each have the sections, parts, counts, minutes and pass line of the 3.0 paper, are the same paper when rebuilt from the same draw and another paper than the draw before, show more than twice the fixed paper's questions between them, and every question has a key in range, pictures that exist, pinyin on the options at levels 1-2 and a source paper; the key scores full marks, an empty paper 0; HSK 7-9 has one paper and no mix",
      mixIssues.length === 0 && mixSizes.length === 6 && highBank.total === countOf(flattenPaper(EXAM_HIGH, EXAM_H3)) && highBank.made === 0,
      `${mixIssues.slice(0, 5).join(" | ")} ${mixSizes.join(" ")} high ${highBank.total} | seen in six draws ${mixSeen.join(" ")}`);

    // --- the switch, the stale draw, the notebook ---
    state.examFormat = "3";
    state.examLevel = 6;
    state.examFixed = true;
    state.mixRound = {};
    saveExamProgress(null);
    renderExamHome();
    const switchOff = { there: Boolean(document.getElementById("mix-on")), checked: document.getElementById("mix-on") && document.getElementById("mix-on").checked, text: view.querySelector(".mix-row").textContent };
    document.getElementById("start-full").click();
    const fixedStart = loadExamProgress();
    saveExamProgress(null);
    renderExamHome();
    document.getElementById("mix-on").checked = true;
    document.getElementById("mix-on").dispatchEvent(new Event("change"));
    const switchOn = { state: state.examFixed, checked: document.getElementById("mix-on").checked };
    document.getElementById("start-full").click();
    const mixStart = loadExamProgress();
    saveExamProgress(null);
    renderExamHome();
    view.querySelector('[data-practice="R"]').click();
    const mixPractice = loadExamProgress();
    saveExamProgress(null);
    state.examLevel = EXAM_HIGH;
    renderExamHome();
    const highSwitch = Boolean(document.getElementById("mix-on"));
    const highPicker = view.querySelectorAll("[data-pick]").length;
    state.examLevel = 6;
    state.examFormat = "2";
    renderExamHome();
    const oldSwitch = Boolean(document.getElementById("mix-on"));
    const oldPicker = view.querySelectorAll("[data-pick]").length;
    state.examFormat = "3";
    saveExamProgress({ level: 6, set: EXAM_H3, mode: "practice", sections: ["R"], sectionIndex: 0, qIndex: 0, responses: {}, flags: [], mix: { round: 1, v: MIX_VERSION + 1 },
      started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: false, noted: [] });
    runExamSession();
    const staleGone = loadExamProgress() === null && !view.querySelector(".ex-choice");
    check("mixed 3.0 paper: the Exam page has a switch that says how many questions the bank holds; off, a mock is the fixed paper; on, the full mock and section practice each take the next draw (1, then 2) and the choice is remembered; HSK 7-9 and the 2.0 format have no switch but keep the part picker; a draw saved before the bank changed is dropped instead of showing other questions",
      switchOff.there && !switchOff.checked && switchOff.text.includes(String(mixBankSize(6).total)) && !!fixedStart && !fixedStart.mix
        && switchOn.state === false && switchOn.checked && !!mixStart && mixStart.mix.round === 1 && mixStart.mix.v === MIX_VERSION && !!mixStart.mix.pick && mixStart.mode === "full"
        && !!mixPractice && mixPractice.mix.round === 2 && mixPractice.mode === "practice"
        && !highSwitch && highPicker === 10 && !oldSwitch && oldPicker >= 6 && staleGone,
      `off ${JSON.stringify(switchOff).slice(0, 160)} fixed ${fixedStart && JSON.stringify(fixedStart.mix)} | on ${JSON.stringify(switchOn)} mock ${mixStart && JSON.stringify(mixStart.mix)} practice ${mixPractice && JSON.stringify(mixPractice.mix)} | high ${highSwitch}/${highPicker} old ${oldSwitch}/${oldPicker} | stale ${staleGone}`);

    state.mistakes = {};
    const mixedPaper = flattenPaper(3, EXAM_H3, { round: 2, v: MIX_VERSION });
    const mixedQs = mixedPaper.sections.flatMap((s) => s.questions);
    const borrowed = mixedQs.find((q) => q.origin && /^[AB]\|/.test(q.origin) && Number.isInteger(q.item.ans));
    const madeUp = [1, 2, 3, 4].flatMap((level) => [1, 2, 3].flatMap((round) => flattenPaper(level, EXAM_H3, { round, v: MIX_VERSION }).sections.flatMap((s) => s.questions)))
      .find((q) => q.item.made && Number.isInteger(q.item.ans));
    const wrongOf38 = (q) => (q.item.ans === 0 ? 1 : 0);
    const borrowedNote = borrowed ? noteExamAnswer(3, EXAM_H3, borrowed, wrongOf38(borrowed)) : "none";
    const borrowedId = borrowed ? mistakeId(3, borrowed.origin.split("|")[0], borrowed.origin.split("|")[1]) : "";
    const madeNote = madeUp ? noteExamAnswer(3, EXAM_H3, madeUp, wrongOf38(madeUp)) : "none";
    const filed = Object.keys(state.mistakes);
    const [homeSet, homeKey] = borrowed ? borrowed.origin.split("|") : ["", ""];
    const homeQuestion = borrowed ? flattenPaper(3, homeSet).sections.flatMap((s) => s.questions).find((q) => q.key === homeKey) : null;
    check("mixed 3.0 paper: a wrong answer on a question borrowed from another paper is filed in the mistake notebook under that paper and its own place there, so the redo finds the same question; a question made on the spot from the sentence bank is marked as made and stays out of the notebook",
      !!borrowed && borrowedNote === "wrong" && filed.length === 1 && filed[0] === borrowedId && !!homeQuestion && homeQuestion.item === borrowed.item
        && !!madeUp && madeNote === null,
      `borrowed ${borrowed && borrowed.origin} -> ${borrowedNote} filed ${filed.join(",")} same ${homeQuestion && homeQuestion.item === (borrowed && borrowed.item)} | made ${madeUp && madeUp.kind} -> ${madeNote}`);

    // --- the extra texts written for the bank ---
    const longTexts38 = (value, out = []) => {
      if (typeof value === "string") {
        if (value.replace(/[^\u4e00-\u9fff]/g, "").length >= 12) {
          out.push(value);
        }
      } else if (value && typeof value === "object") {
        Object.values(value).forEach((entry) => longTexts38(entry, out));
      }
      return out;
    };
    const moreIssues = [];
    let moreCount = 0;
    for (const level of Object.keys(EXAM_PAPERS_H3_MORE).map(Number)) {
      const extra = flattenPaper(level, EXAM_MORE);
      if (extra.set !== EXAM_MORE) {
        moreIssues.push(`HSK${level}: opens as ${extra.set}`);
        continue;
      }
      const base = new Set(longTexts38(h3PaperData(level)));
      for (const q of extra.sections.flatMap((s) => s.questions)) {
        moreCount += 1;
        if (!((q.block.id && q.block.en) || (q.item.id && q.item.en))) {
          moreIssues.push(`HSK${level} ${q.key}: translation`);
        }
        if (q.kind === "compose") {
          const length = [...String(q.item.sample || "")].filter((ch) => /[\u4e00-\u9fff]/.test(ch)).length;
          if (length < q.item.min || scoreExamQuestion(q, q.item.sample) < 1 || base.has(q.item.sample)) {
            moreIssues.push(`HSK${level} ${q.key}: model answer of ${length} for ${q.item.min}`);
          }
        } else if (q.kind === "char_write") {
          if ([...q.item.ans].length !== 1 || !q.item.py || !q.item.ex_id || !q.item.ex_en || scoreExamQuestion(q, q.item.ans) !== 1) {
            moreIssues.push(`HSK${level} ${q.key}: character question`);
          }
        } else if (!Number.isInteger(q.item.ans) || q.item.ans < 0 || q.item.ans >= (q.kind === "sentence_insert" ? q.block.sents : q.item.opts || []).length || !q.item.ex_id || !q.item.ex_en) {
          moreIssues.push(`HSK${level} ${q.key}: key or explanation`);
        }
      }
    }
    const pyTable = typeof EXAM_PY !== "undefined" ? Object.entries(EXAM_PY) : [];
    check("question bank: the extra 3.0 texts (characters to write at HSK 2-3, short texts at HSK 4-5, and at HSK 6 recordings, word gaps, sentences to place, long texts, practical texts and essays) each have a key or a model answer of the asked length that scores full marks, an explanation and a translation, and none repeats the fixed paper; the pinyin table for borrowed options has a reading for every entry",
      moreIssues.length === 0 && moreCount >= 170 && pyTable.length >= 100 && pyTable.every(([zh, py]) => /[\u4e00-\u9fff]/.test(zh) && typeof py === "string" && py.trim().length > 0 && !/[\u4e00-\u9fff]/.test(py)),
      `${moreIssues.slice(0, 4).join(" | ")} ${moreCount} questions, ${pyTable.length} readings`);

    // --- the guide to passing HSK 3.0 ---
    const guideIssues = [];
    const guideSeen = [];
    const keepLang38 = state.lang;
    for (const lang of ["id", "en"]) {
      state.lang = lang;
      for (const level of guideLevels()) {
        state.examLevel = level;
        renderExamGuide();
        const paper = flattenPaper(level, EXAM_H3);
        const lessons = [...view.querySelectorAll("details.lesson")];
        const covered = guideLessons(level).flatMap((lesson) => lesson.parts.map((part) => `${lesson.sec}${part}`)).join(",");
        const wanted = Object.entries(paperParts(paper)).flatMap(([sec, parts]) => parts.map((part) => `${sec}${part}`)).join(",");
        if (covered !== wanted || lessons.length !== guideLessons(level).length) {
          guideIssues.push(`${lang} HSK${level}: lessons cover ${covered}`);
        }
        for (const q of paper.sections.flatMap((s) => s.questions)) {
          const text = (GUIDE_LESSONS[guideTypeOf(level, q)] || {})[lang];
          if (!text || !text.name || !text.what || !text.pace || !(text.steps.length >= 3) || !(text.traps.length >= 2)) {
            guideIssues.push(`${lang} HSK${level} q${q.n}: no lesson for ${guideTypeOf(level, q)}`);
            break;
          }
        }
        const rows = view.querySelectorAll(".guide-facts tbody tr").length;
        if (rows !== paper.sections.length || view.querySelectorAll(".guide-rules li").length < 5 || view.querySelectorAll(".guide-loop li").length < 4 || view.querySelectorAll(".guide-day li").length < 5
          || lessons.some((el) => el.querySelectorAll("ol li").length < 3 || el.querySelectorAll("ul li").length < 2 || !el.querySelector("[data-lesson-go]"))
          || /undefined|\{[a-z]+\}/.test(view.textContent) || !view.querySelector(".guide-facts").textContent.includes(String(paper.pass))) {
          guideIssues.push(`${lang} HSK${level}: page ${rows} rows, ${lessons.length} lessons`);
        }
        if (lang === "en") {
          guideSeen.push(`${level}:${lessons.length}`);
        }
      }
    }
    state.lang = "en";
    state.examLevel = 6;
    state.examFixed = true;
    renderExamGuide();
    const need6 = [...view.querySelectorAll(".guide-facts tbody tr")].map((row) => row.lastElementChild.textContent.trim());
    const essayLesson = view.querySelector('details.lesson[data-lesson="W.essay"]');
    essayLesson.querySelector("[data-lesson-go]").click();
    const lessonRun = loadExamProgress();
    saveExamProgress(null);
    state.examFormat = "2";
    renderExamGuide();
    view.querySelector('details.lesson[data-lesson="R.insert"] [data-lesson-go]').click();
    const lessonRunOld = loadExamProgress();
    saveExamProgress(null);
    state.examFormat = "3";
    renderExamHome();
    const guideLinks = [...view.querySelectorAll('a[href="#exam/guide"]')].length;
    state.examFormat = "2";
    renderExamHome();
    const guideLinksOld = [...view.querySelectorAll('a[href="#exam/guide"]')].length;
    state.lang = keepLang38;
    location.hash = "exam/guide";
    route();
    await settle38();
    const guideRoute = Boolean(view.querySelector(".guide-lessons"));
    check("guide to HSK 3.0: the page opens from the Exam page in the 3.0 format and has, for every level from HSK 1 to HSK 7-9 and in both languages, the paper in numbers with the answers needed per section for the 60% line (24 of the 40 listening and 24 of the 40 reading questions at HSK 6), the rules of the format, a study loop, a lesson for every part of the paper (what it is, steps, traps, pace) and an exam-day list; 'practise this part' opens practice of exactly that part of the 3.0 paper, whatever format the Exam page shows",
      guideIssues.length === 0 && guideSeen.length === 7 && need6[0].startsWith("24") && need6[1].startsWith("24") && need6.length === 3
        && !!lessonRun && lessonRun.mode === "practice" && lessonRun.set === EXAM_H3 && JSON.stringify(lessonRun.parts) === '{"W":[2]}' && lessonRun.sections.join("") === "W"
        && !!lessonRunOld && lessonRunOld.set === EXAM_H3 && JSON.stringify(lessonRunOld.parts) === '{"R":[2]}'
        && guideLinks >= 2 && guideLinksOld === 0 && guideRoute,
      `${guideIssues.slice(0, 4).join(" | ")} lessons ${guideSeen.join(" ")} | need ${need6.join("/")} | run ${lessonRun && `${lessonRun.mode} ${lessonRun.set} ${JSON.stringify(lessonRun.parts)}`} old ${lessonRunOld && `${lessonRunOld.set} ${JSON.stringify(lessonRunOld.parts)}`} | links ${guideLinks}/${guideLinksOld} route ${guideRoute}`);

    document.body.classList.remove("exam-focus");
    document.querySelectorAll(".ex-dialog").forEach((dialog) => dialog.remove());
    state = JSON.parse(keep38);
    if (keepProgress38 === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepProgress38);
    }
    location.hash = "exam";
    route();
    await settle38();
  }

  // ---------- v39: a strategy course for HSK 3.0 at every level, a forecast of the real exam result ----------
  if (typeof renderCourse3 === "function" && typeof examForecast === "function" && typeof keepExamAttempts === "function") {
    const settle39 = () => new Promise((resolve) => setTimeout(resolve, 40));
    const keep39 = JSON.stringify(state);
    const keepProgress39 = localStorage.getItem(EXAM_PROGRESS_KEY);
    const keepLang39 = state.lang;
    saveExamProgress(null);
    state.examAttempts = [];
    state.course3 = {};
    state.examFormat = "3";
    state.examFixed = true;

    // Answers to a list of questions: `share` of them right (written tasks: that share of the sample text).
    const rightAnswer = (q) => (EXAM_SUBJECTIVE.has(q.kind) ? q.item.sample || (q.item.samples || [])[0] || (q.item.accept || [])[0] || "" : examKey(q));
    const wrongAnswer = (q) => {
      const key = examKey(q);
      return typeof key === "number" ? (key + 1) % 3 : "x";
    };
    const answersTo = (questions, share) => {
      const responses = {};
      questions.forEach((q, i) => {
        if (EXAM_SUBJECTIVE.has(q.kind)) {
          const sample = String(rightAnswer(q));
          responses[q.key] = sample.slice(0, Math.round(sample.length * share));
        } else {
          responses[q.key] = ((i + 1) * 7) % 100 < share * 100 ? rightAnswer(q) : wrongAnswer(q);
        }
      });
      return responses;
    };
    const attemptOf = (level, share, mode, date, parts = null) => {
      const paper = cutPaper(flattenPaper(level, EXAM_H3), parts);
      const responses = share === null ? {} : answersTo(paper.sections.flatMap((s) => s.questions), share);
      const totals = examTotals(paper, responses);
      return {
        level, set: EXAM_H3, mode, sections: paper.sections.map((s) => s.id), date, scores: totals.bySection, total: totals.total, passed: false, seconds: 100, responses,
        ...(parts ? { parts } : {}),
      };
    };

    // --- the course pages ---
    const courseIssues = [];
    const courseSeen = [];
    for (const lang of ["id", "en"]) {
      state.lang = lang;
      for (const level of guideLevels()) {
        state.examLevel = level;
        const want = guideLessons(level).length;
        renderCourse3("course");
        const rows = view.querySelectorAll(".c3-row[data-lesson-id]").length;
        if (!want || rows !== want || !document.getElementById("c3-continue") || !view.querySelector(".forecast-card #fc-none") || /undefined|\{[a-zA-Z]+\}/.test(view.textContent)) {
          courseIssues.push(`${lang} HSK${level} list rows ${rows}/${want}`);
        }
        for (let i = 0; i < want; i += 1) {
          renderCourse3(`course/${i + 1}`);
          const steps = view.querySelectorAll(".c3-method ol li").length;
          const traps = view.querySelectorAll(".c3-method ul li").length;
          const examples = view.querySelectorAll(".c3-examples .c3-example").length;
          const answers = [...view.querySelectorAll(".c3-example details.c3-answer")];
          const fine = steps >= 3 && traps >= 2 && examples >= 1 && answers.length === examples && answers.every((box) => !box.open && box.textContent.trim().length > 10)
            && !!document.getElementById("c3-start") && !/undefined|\{[a-zA-Z]+\}/.test(view.textContent);
          if (!fine) {
            courseIssues.push(`${lang} HSK${level} lesson ${i + 1}: steps ${steps} traps ${traps} examples ${examples}/${answers.length}`);
          }
        }
        if (lang === "en") {
          courseSeen.push(`${level}:${want}`);
        }
      }
    }
    renderCourse3("course/99");
    const noLesson = !document.getElementById("c3-start") && !!view.querySelector('a[href="#exam/course"]');
    check("3.0 course: every level from HSK 1 to HSK 7-9 has, in both languages, a course with one lesson per part of its 3.0 paper; a lesson page shows the method (three or more steps, two or more traps, the pace), one or two worked examples from the paper with the answer, the transcript and the reason folded shut, and a drill button; a lesson number that does not exist says so",
      courseIssues.length === 0 && courseSeen.length === 7 && noLesson,
      `${courseIssues.slice(0, 4).join(" | ")} lessons ${courseSeen.join(" ")} | none ${noLesson}`);

    // --- a lesson drill and its mark ---
    state.lang = "en";
    state.examLevel = 6;
    const lesson4 = course3Lessons(6)[3];
    renderCourse3("course/4");
    document.getElementById("c3-start").click();
    const drill = loadExamProgress();
    saveExamProgress(null);
    document.body.classList.remove("exam-focus");
    const fixedCount = flattenPaper(6, EXAM_H3).sections.reduce((sum, s) => sum + s.questions.length, 0);
    const drillFresh = mixBankSize(6).total > fixedCount;
    const halfMark = { ...course3Note(6, lesson4.id, lesson4.questions, answersTo(lesson4.questions, 0.4), 1000) };
    renderCourse3("course");
    const retryPill = Boolean(view.querySelector(`.c3-row[data-lesson-id="${lesson4.id}"] .pill.red`));
    const countBefore = document.getElementById("c3-count").textContent;
    const fullMark = { ...course3Note(6, lesson4.id, lesson4.questions, answersTo(lesson4.questions, 1), 2000) };
    renderCourse3("course");
    const passPill = Boolean(view.querySelector(`.c3-row[data-lesson-id="${lesson4.id}"] .pill.green`));
    const countAfter = document.getElementById("c3-count").textContent;
    const newPills = view.querySelectorAll(".c3-row .pill.c3-new").length;
    renderCourse3("course/4");
    const markLine = (document.getElementById("c3-mark") || {}).textContent || "";
    const lessonAttempt = (share, date) => ({ ...attemptOf(6, share, "practice", date, { [lesson4.sec]: lesson4.parts }), lesson: lesson4.id });
    state.examAttempts = [lessonAttempt(1, 3000)];
    renderExamResult();
    const resultPass = { card: Boolean(view.querySelector(".course3-result")), next: (document.getElementById("c3-next") || {}).hash, back: (document.getElementById("c3-back") || {}).hash };
    state.examAttempts = [lessonAttempt(0.2, 4000)];
    renderExamResult();
    const resultRetry = { card: Boolean(view.querySelector(".course3-result")), next: Boolean(document.getElementById("c3-next")), back: (document.getElementById("c3-back") || {}).hash };
    state.examAttempts = [attemptOf(6, 1, "practice", 5000, { R: [1] })];
    renderExamResult();
    const resultPlain = Boolean(view.querySelector(".course3-result"));
    check("3.0 course: the drill of a lesson opens practice of exactly its part of the 3.0 paper (HSK 6 lesson 4 is reading part 1), with new questions from the bank when the bank holds more than the fixed paper; a finished drill keeps runs, best and last mark, 60% or more marks the lesson as passed, less asks for another run; the result page of a drill links to the next lesson after a pass and back to the lesson otherwise, and a plain practice run shows no course card",
      lesson4.id === "R1" && !!drill && drill.mode === "practice" && drill.set === EXAM_H3 && JSON.stringify(drill.parts) === '{"R":[1]}' && drill.lesson === "R1" && Boolean(drill.mix) === drillFresh
        && halfMark.n === 1 && halfMark.best < COURSE3_PASS && retryPill && fullMark.n === 2 && fullMark.best === 100 && fullMark.last === 100 && passPill
        && countBefore !== countAfter && newPills === course3Lessons(6).length - 1 && markLine.includes("100")
        && resultPass.card && resultPass.next === "#exam/course/5" && resultPass.back === "#exam/course/4" && resultRetry.card && !resultRetry.next && !resultPlain,
      `${lesson4.id} drill ${drill && `${drill.mode} ${drill.set} ${JSON.stringify(drill.parts)} ${drill.lesson} mix ${Boolean(drill.mix)}/${drillFresh}`} | half ${JSON.stringify(halfMark)} ${retryPill} full ${JSON.stringify(fullMark)} ${passPill} | ${countBefore} -> ${countAfter} new ${newPills} | result ${JSON.stringify(resultPass)} ${JSON.stringify(resultRetry)} plain ${resultPlain}`);

    // --- the forecast ---
    state.course3 = {};
    state.examAttempts = [];
    const none39 = examForecast(6);
    state.examAttempts = [{ ...attemptOf(6, 1, "full", 1), set: "A" }];
    const oldFormat = examForecast(6);
    const paper70 = attemptOf(6, 0.7, "full", 10);
    state.examAttempts = [paper70];
    const f70 = examForecast(6);
    const f70again = examForecast(6);
    const brief = (f) => f && JSON.stringify([f.total, f.chance, f.sections.map((s) => [s.id, s.known, s.low, s.mid, s.high])]);
    const ordered = (f) => f.total.low <= f.total.mid && f.total.mid <= f.total.high && f.total.high <= f.max && f.sections.every((s) => 0 <= s.low && s.low <= s.mid && s.mid <= s.high && s.high <= 100);
    renderExamHome();
    const card70 = {
      total: (document.getElementById("fc-total") || {}).textContent, chance: Boolean(document.getElementById("fc-chance")), range: Boolean(document.getElementById("fc-range")),
      rows: view.querySelectorAll(".forecast-card .fc-row").length, need: view.querySelectorAll("[data-forecast-need]").length, how: Boolean(view.querySelector(".forecast-card details.fc-how:not([open])")),
      bad: /undefined|\{[a-zA-Z]+\}/.test(view.querySelector(".forecast-card").textContent),
    };
    state.examAttempts = [attemptOf(6, 1, "full", 10)];
    const f100 = examForecast(6);
    state.examAttempts = [attemptOf(6, 0.2, "full", 10)];
    const f20 = examForecast(6);
    const everyLevel = [];
    for (const level of guideLevels()) {
      state.examAttempts = [attemptOf(level, 1, "full", 10)];
      const f = examForecast(level);
      everyLevel.push(f && f.known && ordered(f) && f.total.mid >= f.pass && f.chance >= 0.9 ? "ok" : `HSK${level} ${brief(f)}`);
    }
    check("forecast: no answer in the 3.0 format gives no forecast, and a 2.0 paper is not counted; a whole timed HSK 6 3.0 paper with about 70% right gives all three sections and a total whose middle is close to the score of that paper, a range around it and a high chance of 180; the same answers give the same forecast every time; an all-right paper forecasts above the 70% one and a 20% paper far below with next to no chance; every level from HSK 1 to HSK 7-9 gets a forecast",
      none39 === null && oldFormat === null && !!f70 && f70.known && f70.sections.length === 3 && f70.sections.every((s) => s.known) && ordered(f70)
        && Math.abs(f70.total.mid - paper70.total) <= 30 && f70.total.high - f70.total.low >= 10 && f70.chance >= 0.8 && f70.pass === 180 && f70.max === 300 && f70.strength === "good" && f70.timed === f70.answers
        && brief(f70) === brief(f70again) && card70.total === String(f70.total.mid) && card70.chance && card70.range && card70.rows === 3 && card70.need === 0 && card70.how && !card70.bad
        && f100.total.mid > f70.total.mid && f100.chance >= 0.99 && f20.total.mid < 120 && f20.chance <= 0.01 && everyLevel.every((row) => row === "ok"),
      `none ${none39} old ${oldFormat} | 70%: paper ${paper70.total} forecast ${f70 && JSON.stringify(f70.total)} chance ${f70 && f70.chance} ${f70 && f70.strength} ${f70 && f70.sections.map((s) => `${s.id} ${s.low}-${s.mid}-${s.high}`).join(" ")} | same ${brief(f70) === brief(f70again)} | card ${JSON.stringify(card70)} | 100% ${f100 && f100.total.mid}/${f100 && f100.chance} 20% ${f20 && f20.total.mid}/${f20 && f20.chance} | levels ${everyLevel.join(" ")}`);

    // --- what counts as evidence ---
    const rowsOf = (level) => {
      const evidence = forecastEvidence(level);
      return { ...evidence, text: (ids) => JSON.stringify(ids.map((id) => [id, evidence.rows[id] && evidence.rows[id].score, evidence.rows[id] && evidence.rows[id].count])) };
    };
    const objectiveIds = course3Lessons(6).filter((lesson) => lesson.sec !== "W").map((lesson) => lesson.id);
    const writingIds = course3Lessons(6).filter((lesson) => lesson.sec === "W").map((lesson) => lesson.id);
    const writingCount = (evidence) => writingIds.reduce((sum, id) => sum + ((evidence.rows[id] || {}).count || 0), 0);
    state.examAttempts = [paper70];
    const once = rowsOf(6);
    state.examAttempts = [paper70, attemptOf(6, 1, "full", 20)];
    const twice = rowsOf(6);
    state.examAttempts = [attemptOf(6, 1, "full", 20), paper70];
    const twiceShuffled = rowsOf(6);
    state.examAttempts = [attemptOf(6, null, "full", 10)];
    const blankTimed = forecastEvidence(6);
    const blankScore = Object.values(blankTimed.rows).reduce((sum, row) => sum + row.score, 0);
    state.examAttempts = [attemptOf(6, null, "practice", 10)];
    const blankPractice = examForecast(6);
    state.examAttempts = [attemptOf(6, 0.7, "practice", 10, { L: [1, 2, 3] })];
    const practice = forecastEvidence(6);
    const practiceCount = Object.values(practice.rows).reduce((sum, row) => sum + row.count, 0);
    const partial = examForecast(6);
    renderExamHome();
    const partialCard = {
      total: Boolean(document.getElementById("fc-total")), partial: Boolean(document.getElementById("fc-partial")),
      need: [...view.querySelectorAll("[data-forecast-need]")].map((el) => `${el.dataset.forecastNeed}${el.hash}`).join(" "), rows: view.querySelectorAll(".forecast-card .fc-row").length,
    };
    const firstOf = (sec) => course3Lessons(6).find((lesson) => lesson.sec === sec).index + 1;
    check("forecast: only the first answer to an objective question counts (a second paper with the same questions leaves listening and reading as they were, whatever the order the attempts are stored in), a written task counts every time, a question left blank under the clock is a lost mark and one left blank in practice is not counted, and practice counts half; with one section answered there is no total yet: the card shows that section and a drill button for each section without data",
      once.answers === fixedCount && once.text(objectiveIds) === twice.text(objectiveIds) && once.text(objectiveIds) === twiceShuffled.text(objectiveIds)
        && writingCount(twice) === 2 * writingCount(once) && twice.answers === once.answers + writingIds.length
        && blankTimed.answers === fixedCount && blankTimed.timed === fixedCount && blankScore === 0 && blankPractice === null
        && practice.answers === 40 && practice.timed === 0 && practiceCount === practice.answers * FORECAST_OPEN_WEIGHT
        && !!partial && partial.total === null && partial.chance === null && partial.sections.map((s) => s.known).join() === "true,false,false" && partial.strength === "rough"
        && !partialCard.total && partialCard.partial && partialCard.rows === 1 && partialCard.need === `R#exam/course/${firstOf("R")} W#exam/course/${firstOf("W")}`,
      `once ${once.answers} same ${once.text(objectiveIds) === twice.text(objectiveIds)}/${once.text(objectiveIds) === twiceShuffled.text(objectiveIds)} writing ${writingCount(once)}->${writingCount(twice)} answers ${twice.answers} | blank timed ${blankTimed.answers}/${blankScore} practice ${blankPractice} | practice ${practice.answers} weight ${practiceCount} | partial ${partial && JSON.stringify([partial.total, partial.sections.map((s) => s.known), partial.strength])} card ${JSON.stringify(partialCard)}`);

    // --- what if the course is finished ---
    state.course3 = {};
    state.examAttempts = [];
    state.examLevel = 6;
    state.examFormat = "3";
    const ifNone = examScenarios(6);
    const ifNoneAgain = examScenarios(6);
    const ifText = (rows) => rows.map((row) => `${row.target}:${row.total.low}-${row.total.mid}-${row.total.high}/${Math.round(row.chance * 100)}%/${row.raise}`).join(" ");
    const rising = (rows) => rows.every((row, i) => row.total.low <= row.total.mid && row.total.mid <= row.total.high && row.total.high <= row.max && (i === 0 || (rows[i - 1].total.mid <= row.total.mid && rows[i - 1].chance <= row.chance)));
    renderExamHome();
    const ifCardNone = [...view.querySelectorAll(".forecast-card .fc-table [data-scenario]")].map((row) => row.dataset.scenario).join();
    const ifLevels = guideLevels().map((level) => {
      const rows = examScenarios(level);
      const pass = flattenPaper(level, EXAM_H3).pass;
      return rows.length === 4 && rising(rows) && Math.abs(rows[0].total.mid - pass) <= 0.05 * rows[0].max && rows[0].chance > 0.3 && rows[0].chance < 0.7 && rows[2].chance >= 0.97 ? "ok" : `HSK${level} ${ifText(rows)}`;
    });
    state.examAttempts = [attemptOf(6, 0.2, "full", 10)];
    const ifLowNow = examForecast(6);
    const ifLow = examScenarios(6);
    state.examAttempts = [paper70];
    const ifMidNow = examForecast(6);
    const ifMid = examScenarios(6);
    renderExamHome();
    const ifCard = {
      rows: [...view.querySelectorAll(".forecast-card .fc-table [data-scenario]")].map((row) => row.dataset.scenario).join(),
      now: (view.querySelector('.fc-table [data-scenario="now"] b') || {}).textContent, raise: view.querySelectorAll(".fc-table .fc-raise").length,
      bad: /undefined|NaN|\{[a-zA-Z]+\}/.test(view.querySelector(".fc-if").textContent),
    };
    state.examAttempts = [attemptOf(6, 1, "full", 10)];
    const ifTopNow = examForecast(6);
    const ifTop = examScenarios(6);
    check("forecast, what if the course is finished: the card shows the score and the chance of the pass line when every lesson is at least 60, 70, 80 or 90% right, also before any answer is given (HSK 6 at 60%: about 180 of 300 and about an even chance; at 80% the line is all but certain), for every level; with answers there is a 'now' row first, a lesson below the figure is raised to it and one above it stays, so a weak paper gains the most, a 70% paper gains little at 60% and clearly at 90%, and an all-right paper is not pulled down; the same answers give the same rows",
      ifNone.length === 4 && ifNone.map((row) => row.target).join() === "60,70,80,90" && ifNone.every((row) => row.raise === 8 && row.pass === 180 && row.max === 300) && rising(ifNone)
        && Math.abs(ifNone[0].total.mid - 180) <= 12 && ifText(ifNone) === ifText(ifNoneAgain) && ifCardNone === "60,70,80,90" && ifLevels.every((row) => row === "ok")
        && ifLow[0].total.mid >= 165 && ifLow[0].total.mid > ifLowNow.total.mid + 80 && ifLow[0].raise === 8
        && Math.abs(ifMid[0].total.mid - ifMidNow.total.mid) <= 8 && ifMid[0].raise < 8 && ifMid[3].total.mid > ifMidNow.total.mid + 30 && rising(ifMid)
        && ifCard.rows === "now,60,70,80,90" && ifCard.now === String(ifMidNow.total.mid) && ifCard.raise >= 1 && !ifCard.bad
        && ifTop.every((row) => row.total.mid >= ifTopNow.total.mid - 6) && ifTop[0].raise === 0,
      `none ${ifText(ifNone)} card ${ifCardNone} | levels ${ifLevels.join(" ")} | 20%: now ${ifLowNow.total.mid} -> ${ifText(ifLow)} | 70%: now ${ifMidNow.total.mid} -> ${ifText(ifMid)} card ${JSON.stringify(ifCard)} | 100%: now ${ifTopNow.total.mid} -> ${ifText(ifTop)}`);

    // --- what to answer to get a forecast ---
    state.course3 = {};
    state.examAttempts = [];
    state.examLevel = 6;
    state.examFormat = "3";
    const needRows = () => [...view.querySelectorAll(".forecast-card [data-forecast-need]")].map((el) => `${el.dataset.forecastNeed}${el.hash.replace("#exam/course/", ":")}=${(el.closest(".fc-missing").textContent.match(/\d+/) || [""])[0]}`).join(" ");
    const stepIssues = [];
    for (const lang of ["id", "en"]) {
      state.lang = lang;
      for (const level of guideLevels()) {
        state.examLevel = level;
        renderExamHome();
        const sectionsOf = flattenPaper(level, EXAM_H3).sections.length;
        const shown = view.querySelectorAll("#fc-steps [data-forecast-need]").length;
        if (shown !== sectionsOf || !document.getElementById("fc-none") || /undefined|NaN|\{[a-zA-Z]+\}/.test(view.querySelector(".forecast-card").textContent)) {
          stepIssues.push(`${lang} HSK${level} ${shown}/${sectionsOf}`);
        }
      }
    }
    state.lang = "en";
    state.examLevel = 6;
    renderExamHome();
    const stepsNone = needRows();
    const practiceOf = (parts, date) => attemptOf(6, 0.7, "practice", date, parts);
    state.examAttempts = [practiceOf({ W: [1] }, 10)];
    renderExamHome();
    const stepsOneTask = needRows();
    state.examAttempts = [practiceOf({ W: [1] }, 10), practiceOf({ L: [1] }, 20)];
    renderExamHome();
    const stepsListening = needRows();
    state.examAttempts = [practiceOf({ W: [1] }, 10), practiceOf({ L: [1] }, 20), practiceOf({ R: [1] }, 30), practiceOf({ W: [2] }, 40)];
    renderExamHome();
    const stepsDone = { need: needRows(), total: Boolean(document.getElementById("fc-total")), now: Boolean(view.querySelector('.fc-table [data-scenario="now"]')), strength: examForecast(6).strength };
    check("forecast, what to answer: with no answers the card lists every section of the paper with the number of answers a total still needs (HSK 6: 5 in listening, 5 in reading, 2 written tasks) and a button to the lesson whose drill gives them, at every level and in both languages; after one written task the button leads to the other task, a finished listening drill takes listening off the list, and with one listening drill, one reading drill and both written tasks the total and the 'now' row appear",
      stepIssues.length === 0 && stepsNone === "L:1=5 R:4=5 W:7=2" && stepsOneTask === "L:1=5 R:4=5 W:8=1" && stepsListening === "R:4=5 W:8=1"
        && stepsDone.need === "" && stepsDone.total && stepsDone.now && stepsDone.strength === "rough",
      `${stepIssues.slice(0, 4).join(" | ")} none ${stepsNone} | one task ${stepsOneTask} | listening ${stepsListening} | done ${JSON.stringify(stepsDone)}`);

    // --- the two ways to a forecast ---
    state.course3 = {};
    state.examAttempts = [];
    state.examFormat = "3";
    const wayIssues = [];
    for (const lang of ["id", "en"]) {
      state.lang = lang;
      for (const level of guideLevels()) {
        state.examLevel = level;
        renderExamHome();
        const ways = forecastWays(level);
        const block = document.getElementById("fc-ways");
        const needs = forecastParts(level).sections;
        const filled = needs.every((section) => ways.short.lessons.filter((lesson) => lesson.sec === section.id).reduce((sum, lesson) => sum + lesson.questions.length, 0) >= section.need);
        const go = block ? block.querySelector('[data-way-go="short"]') : null;
        if (!block || block.querySelectorAll(".fc-way").length !== 2 || !filled || ways.short.done || ways.full.done || !go
          || go.hash !== `#exam/course/${ways.short.lessons[0].index + 1}` || !block.querySelector('[data-way-go="full"]')
          || ways.short.minutes <= 0 || ways.short.minutes >= ways.full.minutes || /undefined|NaN|\{[a-zA-Z]+\}/.test(block.textContent)) {
          wayIssues.push(`${lang} HSK${level}`);
        }
      }
    }
    state.lang = "en";
    state.examLevel = 6;
    const waysNone = forecastWays(6);
    const wayText = (ways) => `${ways.short.lessons.map((lesson) => lesson.index + 1).join()} ${ways.short.questions}q ${ways.short.minutes}min ${ways.short.done} | ${ways.full.questions}q ${ways.full.minutes}min ${ways.full.timed} ${ways.full.done}`;
    check("forecast, two ways: at every level and in both languages the card names the shortest way (the lessons whose drills fill what each section still needs, with a button to the first of them) and the complete way (the whole paper under the clock), and the shortest way is the shorter one; HSK 6: lessons 1, 4, 7 and 8, 20 questions, 61 minutes against 82 questions, 115 minutes",
      wayIssues.length === 0 && wayText(waysNone) === "1,4,7,8 20q 61min false | 82q 115min 0 false", `${wayIssues.slice(0, 6).join(" | ")} ${wayText(waysNone)}`);

    state.examAttempts = [practiceOf({ W: [1] }, 10), practiceOf({ L: [1] }, 20)];
    renderExamHome();
    const waysSome = { model: wayText(forecastWays(6)), steps: (view.querySelector("#fc-ways [data-way-steps]") || { dataset: {} }).dataset.waySteps, go: (view.querySelector('#fc-ways [data-way-go="short"]') || {}).hash };
    state.examAttempts = [practiceOf({ W: [1] }, 10), practiceOf({ L: [1] }, 20), practiceOf({ R: [1] }, 30), practiceOf({ W: [2] }, 40)];
    renderExamHome();
    const waysShortDone = {
      model: wayText(forecastWays(6)), go: Boolean(view.querySelector('#fc-ways [data-way-go="short"]')), full: Boolean(view.querySelector('#fc-ways [data-way-go="full"]')),
      pill: view.querySelectorAll('#fc-ways [data-way="short"] .pill.green').length,
    };
    state.examAttempts = [paper70];
    renderExamHome();
    const waysAllDone = { model: wayText(forecastWays(6)), block: Boolean(document.getElementById("fc-ways")), strength: examForecast(6).strength };
    check("forecast, two ways follow what was done: after one written task and one listening drill the shortest way is lessons 4 and 8; with every section filled it is ticked off while the complete way still offers the full mock (practice answers are not timed ones); after a whole paper under the clock both are walked and the block is gone",
      waysSome.model === "4,8 11q 40min false | 82q 115min 0 false" && waysSome.steps === "4,8" && waysSome.go === "#exam/course/4"
        && waysShortDone.model.startsWith(" 0q 0min true | 82q 115min 0 false") && !waysShortDone.go && waysShortDone.full && waysShortDone.pill === 1
        && waysAllDone.model.endsWith("82q 115min 82 true") && !waysAllDone.block && waysAllDone.strength === "good",
      `${JSON.stringify(waysSome)} | ${JSON.stringify(waysShortDone)} | ${JSON.stringify(waysAllDone)}`);

    state.examAttempts = [];
    saveExamProgress(null);
    renderExamHome();
    view.querySelector('#fc-ways [data-way-go="full"]').click();
    await settle39();
    const fullStarted = loadExamProgress() || {};
    const fullShape = `${fullStarted.level} ${fullStarted.mode} ${fullStarted.set === EXAM_H3} ${(fullStarted.sections || []).join()} ${Boolean(fullStarted.parts)} ${Boolean(fullStarted.mix)} ${location.hash}`;
    saveExamProgress({ ...fullStarted, level: 5, started: 123 });
    location.hash = "#exam";
    await settle39();
    forecastStartFull(6);
    await settle39();
    const fullKept = loadExamProgress() || {};
    saveExamProgress(null);
    document.body.classList.remove("exam-focus");
    check("forecast, complete way: its button starts the whole HSK 3.0 paper of the level under the clock, every section, on the fixed paper; an exam that is still open is kept, not replaced",
      fullShape === "6 full true L,R,W false false #exam/go" && fullKept.level === 5 && fullKept.started === 123,
      `${fullShape} | kept ${fullKept.level} ${fullKept.started}`);

    // --- spoken lines without dead air ---
    const mark = (at, index, length) => ({ at, index, length });
    const lastWords = [examLastWord("好的，谢谢你。", mark(0, 5, 1)), examLastWord("好的，谢谢你。", mark(0, 3, 2)), examLastWord("销售额增长了50%", mark(0, 6, 3)),
      examLastWord("这个软件叫WeChat", mark(0, 5, 6)), examLastWord("我们明天去看电影吧", mark(0, 8, 0)), examLastWord("他在大学学习中文。", mark(0, 6, 2))].join("|");
    const cutOf = (text, rate, tail, first, last) => examTailCut(text, rate, tail, first, last);
    const line = "你这盆花怎么养得这么好";
    const cuts = {
      unmeasured: cutOf(line, 1, undefined, mark(0, 0, 1), mark(2400, 10, 1)), never: cutOf(line, 1, 0, mark(0, 0, 1), mark(2400, 10, 1)),
      noSilence: cutOf(line, 1, 300, mark(0, 0, 1), mark(2400, 10, 1)), one: cutOf(line, 1, 800, mark(0, 0, 1), mark(2400, 10, 1)),
      slow: cutOf(line, 0.82, 800, mark(0, 0, 1), mark(2900, 10, 1)), atOnce: cutOf(line, 1, 800, mark(0, 0, 1), mark(40, 10, 1)),
      notLast: cutOf(line, 1, 800, mark(0, 0, 1), mark(2000, 8, 2)), two: cutOf("他在大学学习中文。", 1, 800, mark(0, 0, 1), mark(2600, 6, 2)),
    };
    // Measured in the Windows app (Microsoft Huihui, rate 0.98): characters of the last word, ms the voice went on
    // speaking after reporting it, ms until the line ended by itself.
    const measuredTails = [[1, 312, 1101], [1, 128, 914], [1, 310, 1104], [2, 533, 1331], [2, 354, 1152], [2, 530, 1328], [3, 519, 1322], [4, 795, 1573], [4, 783, 1601]];
    const tailMargins = measuredTails.map(([chars, spoken, natural]) => {
      const cut = examTailCut("好".repeat(chars), 0.98, 780, mark(0, 0, chars), mark(0, 0, chars));
      return cut >= spoken + 180 && cut <= natural - 150 ? "ok" : `${chars}:${cut}/${spoken}/${natural}`;
    });
    const tailName = "test voice 42";
    noteExamTail(tailName, line, 1, mark(1000, 10, 1), 2100, 5);
    const tailFew = examVoiceTail.get(tailName);
    noteExamTail(tailName, line, 1, mark(1000, 10, 1), 2100, 9);
    const tailFirst = examVoiceTail.get(tailName);
    noteExamTail(tailName, line, 1, mark(1000, 10, 1), 2000, 9);
    const tailLower = examVoiceTail.get(tailName);
    noteExamTail(tailName, line, 1, mark(1000, 10, 1), 2200, 9);
    const tailKept = examVoiceTail.get(tailName);
    noteExamTail(tailName, line, 1, mark(1000, 10, 1), 9000, 9);
    const tailOff = examVoiceTail.get(tailName);
    noteExamTail(tailName, line, 1, mark(1000, 10, 1), 2100, 9);
    const tailStaysOff = examVoiceTail.get(tailName);
    examVoiceTail.delete(tailName);
    check("audio, no dead air between lines: a line is stopped only after its last word, only when that word is plain Chinese (not figures or Latin letters), only for a voice whose silence was measured (0.41 to 1.3 s) and only when its word reports came at the pace of speech; the stop comes at least 0.18 s after the longest measured last word and at least 0.15 s before the line would have ended, a slower voice gets more time, and one implausible measurement switches the cut off for that voice",
      lastWords === "你|||||中文" && cuts.unmeasured === null && cuts.never === null && cuts.noSilence === null && cuts.one === EXAM_WORD_MS + EXAM_TAIL_KEEP && cuts.slow > cuts.one
        && cuts.atOnce === null && cuts.notLast === null && cuts.two === 2 * EXAM_WORD_MS + EXAM_TAIL_KEEP && tailMargins.every((row) => row === "ok")
        && tailFew === undefined && tailFirst === 830 && tailLower === 730 && tailKept === 730 && tailOff === 0 && tailStaysOff === 0
        && EXAM_LINE_GAP <= 100 && EXAM_QUESTION_GAP <= 400 && EXAM_START_DELAY <= 250,
      `${lastWords} ${JSON.stringify(cuts)} ${tailMargins.join()} tails ${tailFew} ${tailFirst} ${tailLower} ${tailKept} ${tailOff} ${tailStaysOff}`);

    if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function") {
      const spoken = [];
      let stops = 0;
      speechSynthesis.speak = (utterance) => spoken.push(utterance);
      speechSynthesis.cancel = () => {
        stops += 1;
      };
      const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const say = (text, cut = true) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 10; // the last word then counts 27 ms per character, so the test stays short
        const result = { done: 0, at: 0 };
        const started = performance.now();
        speakExamUtterance(utterance, examPlayToken, () => {
          result.done += 1;
          result.at = Math.round(performance.now() - started);
        }, cut);
        return { utterance, result };
      };
      examVoiceTail.set("", 800);
      const cutLine = say("好的");
      cutLine.utterance.onboundary({ name: "word", charIndex: 0, charLength: 2 });
      await pause(EXAM_TAIL_KEEP + 54 + 250);
      const cutStops = stops;
      cutLine.utterance.onerror({ error: "interrupted" });
      cutLine.utterance.onend({});
      const natural = say("好的");
      natural.utterance.onboundary({ name: "word", charIndex: 0, charLength: 2 });
      natural.utterance.onend({});
      await pause(EXAM_TAIL_KEEP + 54 + 250);
      const naturalStops = stops - cutStops;
      const stale = say("好的");
      stale.utterance.onboundary({ name: "word", charIndex: 0, charLength: 2 });
      examPlayToken += 1;
      await pause(EXAM_TAIL_KEEP + 54 + 250);
      const staleStops = stops - cutStops - naturalStops;
      const warm = say("好的", false);
      warm.utterance.onboundary({ name: "word", charIndex: 0, charLength: 2 });
      await pause(EXAM_TAIL_KEEP + 54 + 250);
      const warmStops = stops - cutStops - naturalStops - staleStops;
      examVoiceTail.delete("");
      delete speechSynthesis.speak;
      delete speechSynthesis.cancel;
      check("audio, stopping a line: once the last word was reported the line is stopped after the kept time and the next step runs exactly once (the 'interrupted' report of the stop does not run it again); a line that ends by itself is not stopped; a line of a recording that was left is not stopped and runs nothing; the silent warm-up sentence is never stopped",
        spoken.length === 4 && cutLine.result.done === 1 && cutStops === 1 && cutLine.result.at >= EXAM_TAIL_KEEP + 40 && natural.result.done === 1 && naturalStops === 0
          && stale.result.done === 0 && staleStops === 0 && warm.result.done === 0 && warmStops === 0,
        `spoken ${spoken.length} cut ${JSON.stringify(cutLine.result)} stops ${cutStops} natural ${JSON.stringify(natural.result)} ${naturalStops} stale ${JSON.stringify(stale.result)} ${staleStops} warm ${JSON.stringify(warm.result)} ${warmStops}`);
    } else {
      check("audio, stopping a line: once the last word was reported the line is stopped after the kept time and the next step runs exactly once (the 'interrupted' report of the stop does not run it again); a line that ends by itself is not stopped; a line of a recording that was left is not stopped and runs nothing; the silent warm-up sentence is never stopped",
        typeof speakExamUtterance === "function", "this browser has no speech synthesis: only the function is checked");
    }

    // --- where the course and the forecast show ---
    state.examAttempts = [paper70];
    state.examFormat = "3";
    renderExamHome();
    const home3 = {
      forecast: view.querySelectorAll(".forecast-card").length, course: view.querySelectorAll(".course3-card").length, jump: (document.getElementById("jump-course3") || {}).hash,
      parts: [...view.querySelectorAll("[data-course3-part]")].map((el) => el.dataset.course3Part).join(""), open: (document.getElementById("course3-open") || {}).hash,
      gains: view.querySelectorAll(".fc-gains li a").length,
    };
    state.examFormat = "2";
    renderExamHome();
    const home2 = view.querySelectorAll(".forecast-card, .course3-card, #jump-course3").length;
    state.examFormat = "3";
    location.hash = "exam/course";
    route();
    await settle39();
    const routeList = view.querySelectorAll(".c3-row").length;
    location.hash = "exam/course/2";
    route();
    await settle39();
    const routeLesson = Boolean(document.getElementById("c3-start")) && view.querySelectorAll(".c3-example").length >= 1;
    check("3.0 course and forecast on the Exam page: in the 3.0 format the page shows the forecast card, the course card with one link per section and a jump to the course, and the forecast names the lessons that cost the most marks with a link to each; the 2.0 format shows none of them; the addresses #exam/course and #exam/course/2 open the course and its second lesson",
      home3.forecast === 1 && home3.course === 1 && home3.jump === "#exam/course" && home3.parts === "LRW" && home3.open === "#exam/course" && home3.gains >= 1 && home3.gains <= 3
        && home2 === 0 && routeList === course3Lessons(6).length && routeLesson,
      `3.0 ${JSON.stringify(home3)} | 2.0 ${home2} | route ${routeList} ${routeLesson}`);

    // --- the answer book: every question with its answer written ---
    const keepLevel43 = state.examLevel;
    const stateBefore43 = JSON.stringify({ attempts: state.examAttempts, mistakes: state.mistakes, course3: state.course3, cards: state.cards });
    const progressBefore43 = localStorage.getItem(EXAM_PROGRESS_KEY);
    const book = { papers: 0, questions: 0, cards: 0, bare: [], wrongMark: [], inputs: 0, gaps: [], scripts: [] };
    for (const level of examLevels()) {
      state.examLevel = level;
      for (const set of answerBookSets(level)) {
        answerBookSet[level] = set;
        answerBookSec = "all";
        renderAnswerBook();
        const paper43 = flattenPaper(level, set);
        const questions43 = paper43.sections.flatMap((s) => s.questions);
        book.papers += 1;
        book.questions += questions43.length;
        book.cards += view.querySelectorAll(".ab-card").length;
        book.inputs += view.querySelectorAll("#ab-list input, #ab-list textarea, #ab-list select, #ab-list details").length;
        for (const q of questions43) {
          const card = document.getElementById(`ab-q${q.n}`);
          const tag = `${level}${set}#${q.n}`;
          if (!card || !card.querySelector("[data-right], .ab-key, .ab-sample")) {
            book.bare.push(tag);
            continue;
          }
          const options = [...card.querySelectorAll(".ab-opts li")];
          if (options.length && (options.filter((li) => li.dataset.right).length !== 1 || options.findIndex((li) => li.dataset.right) !== examKey(q))) {
            book.wrongMark.push(tag);
          }
          if (!options.length && !EXAM_SUBJECTIVE.has(q.kind) && !card.querySelector(".ab-key b").textContent.trim()) {
            book.wrongMark.push(tag);
          }
          if ((q.kind === "cloze" || q.kind === "sentence_insert") && q.first && card.querySelectorAll(".ab-text .ab-fill").length !== q.block.items.length) {
            book.gaps.push(tag);
          }
          if ((q.kind === "fill_bank" || q.kind === "char_write") && card.querySelectorAll(".ab-stem .ab-fill").length !== 1) {
            book.gaps.push(tag);
          }
          if (isListening(q) && (q.kind !== "mc_group" || q.first) && !card.querySelector(".ab-script [data-ab-play]")) {
            book.scripts.push(tag);
          }
        }
      }
    }
    const untouched43 = stateBefore43 === JSON.stringify({ attempts: state.examAttempts, mistakes: state.mistakes, course3: state.course3, cards: state.cards })
      && progressBefore43 === localStorage.getItem(EXAM_PROGRESS_KEY);
    check("answer book, every paper: each question of every paper of every level (3.0, extra 3.0 texts, Set A, Set B) has one open card with its answer written, the marked option is the key, every gap of a gapped text is filled in, every recording has its transcript with a listen button, nothing can be typed or has to be opened, and reading changes no attempt, mistake, course mark or word card",
      book.papers >= 20 && book.questions > 1000 && book.cards === book.questions && !book.bare.length && !book.wrongMark.length && !book.gaps.length && !book.scripts.length && book.inputs === 0 && untouched43,
      `${book.papers} papers, ${book.questions} questions, ${book.cards} cards | bare ${book.bare.slice(0, 5).join()} | mark ${book.wrongMark.slice(0, 5).join()} | gaps ${book.gaps.slice(0, 5).join()} | scripts ${book.scripts.slice(0, 5).join()} | inputs ${book.inputs} | untouched ${untouched43}`);

    state.examLevel = 6;
    state.examFormat = "3";
    answerBookSet = {};
    answerBookSec = "all";
    renderExamHome();
    const links43 = [(document.getElementById("jump-answers") || {}).hash, (document.getElementById("open-answers") || {}).hash].join();
    location.hash = "exam/answers";
    route();
    await settle39();
    const paper6 = flattenPaper(6, EXAM_H3);
    const first43 = { title: view.querySelector("h1").textContent, cards: view.querySelectorAll(".ab-card").length, sets: [...view.querySelectorAll("[data-ab-set]")].map((el) => el.dataset.abSet).join(),
      on: (view.querySelector("[data-ab-set].on") || { dataset: {} }).dataset.abSet };
    const rightOption43 = view.querySelector(".ab-opts li[data-right]");
    const wrongOption43 = view.querySelector(".ab-opts li:not([data-right])");
    const aligned43 = getComputedStyle(rightOption43).textAlign === getComputedStyle(wrongOption43).textAlign;
    view.querySelector('[data-ab-sec="R"]').click();
    const reading43 = { cards: view.querySelectorAll(".ab-card").length, heads: view.querySelectorAll(".ab-sec").length, first: (view.querySelector(".ab-card") || {}).id };
    view.querySelector('[data-ab-set="A"]').click();
    const setA43 = { cards: view.querySelectorAll(".ab-card").length, what: document.getElementById("ab-what").textContent };
    view.querySelector('[data-ab-level="7"]').click();
    const high43 = { level: state.examLevel, cards: view.querySelectorAll(".ab-card").length, sets: view.querySelectorAll("[data-ab-set]").length, secs: view.querySelectorAll("[data-ab-sec]").length };
    const readingCount = paper6.sections.find((s) => s.id === "R").questions.length;
    const readingA = flattenPaper(6, "A").sections.find((s) => s.id === "R").questions.length;
    const readingHigh = flattenPaper(7, EXAM_H3).sections.find((s) => s.id === "R").questions.length;
    check("answer book, the page: the Exam page links to #exam/answers from the jump row and from the paper card; the page opens on the paper picked on the Exam page (HSK 6, 3.0: 82 cards) and offers the other papers of the level; the text of the right option is aligned like the other options; a section button shows that section only, a paper button changes the paper and keeps the section, and the level button for HSK 7-9 shows its one paper, which has four sections, with the section still kept",
      links43 === "#exam/answers,#exam/answers" && aligned43 && first43.cards === 82 && first43.sets === "H3,M,A,B" && first43.on === EXAM_H3
        && reading43.cards === readingCount && reading43.heads === 1 && reading43.first === `ab-q${paper6.sections.find((s) => s.id === "R").questions[0].n}`
        && setA43.cards === readingA && high43.level === 7 && high43.cards === readingHigh && high43.sets === 0 && high43.secs === 5,
      `links ${links43} | aligned ${aligned43} | first ${JSON.stringify(first43)} | reading ${JSON.stringify(reading43)} | A ${JSON.stringify(setA43)} | 7-9 ${JSON.stringify(high43)}`);
    state.examLevel = keepLevel43;
    answerBookSet = {};
    answerBookSec = "all";

    // --- what is kept and how two devices merge ---
    const run = (mode, date) => ({ level: 6, set: EXAM_H3, mode, sections: ["L"], date, scores: { L: 50 }, total: date, passed: false, seconds: 1, responses: {} });
    const mocks3 = [1, 2, 3].map((date) => run("full", date));
    const drills25 = Array.from({ length: 25 }, (unused, i) => run("practice", 100 + i));
    const kept3 = keepExamAttempts([...mocks3, ...drills25]);
    const mocks8 = Array.from({ length: 8 }, (unused, i) => run("full", 1 + i));
    const kept8 = keepExamAttempts([...mocks8, ...drills25]);
    const keptFew = keepExamAttempts([...mocks3, ...drills25.slice(0, 5)]);
    const mergedAttempts = accountMergeAttempts([...mocks3, ...drills25.slice(0, 12)], [...mocks3.slice(0, 2), ...drills25.slice(10)]);
    const mergedCourse = accountMergeCourse3(
      { 6: { R1: { n: 2, best: 80, last: 40, at: 5 } }, 3: { L1: { n: 1, best: 70, last: 70, at: 1 } } },
      { 6: { R1: { n: 1, best: 60, last: 60, at: 9 }, L1: { n: 1, best: 90, last: 90, at: 2 } } });
    const sortedDates = (list) => list.every((a, i) => i === 0 || list[i - 1].date < a.date);
    check("kept attempts: the last 20 attempts of any kind are kept together with the last 6 full mocks, so drills do not push the mocks out of the history (3 mocks then 25 drills keeps 23, 8 mocks then 25 drills keeps 26), in the order they were taken; two devices merge to the same set; the marks of the 3.0 course merge per lesson to the better mark, the higher count of runs and the later last run",
      kept3.length === 23 && kept3.filter((a) => a.mode === "full").length === 3 && kept8.length === 26 && kept8.filter((a) => a.mode === "full").map((a) => a.date).join() === "3,4,5,6,7,8"
        && keptFew.length === 8 && sortedDates(kept3) && sortedDates(kept8)
        && mergedAttempts.length === 23 && mergedAttempts.filter((a) => a.mode === "full").length === 3 && sortedDates(mergedAttempts)
        && JSON.stringify(mergedCourse[6].R1) === '{"n":2,"best":80,"last":60,"at":9}' && mergedCourse[6].L1.best === 90 && mergedCourse[3].L1.best === 70,
      `kept ${kept3.length}/${kept8.length}/${keptFew.length} mocks ${kept8.filter((a) => a.mode === "full").map((a) => a.date).join()} | merged ${mergedAttempts.length} | course ${JSON.stringify(mergedCourse)}`);

    document.body.classList.remove("exam-focus");
    document.querySelectorAll(".ex-dialog").forEach((dialog) => dialog.remove());
    stopAudio();
    state = JSON.parse(keep39);
    state.lang = keepLang39;
    if (keepProgress39 === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepProgress39);
    }
    location.hash = "exam";
    route();
    await settle39();
  }

  // ---------- v45: mixed papers drawn by what was answered, a deeper HSK 6 bank ----------
  if (typeof mixDraw === "function" && typeof noteExamSeen === "function" && typeof mixSeenCounts === "function" && typeof accountMergeSeen === "function" && typeof EXAM_PAPERS_H3_MORE !== "undefined") {
    const settle45 = () => new Promise((resolve) => setTimeout(resolve, 40));
    const keep45 = JSON.stringify(state);
    const keepProgress45 = localStorage.getItem(EXAM_PROGRESS_KEY);
    const questions45 = (paper) => paper.sections.flatMap((s) => s.questions);
    const id45 = (paper) => (q) => examSeenId(paper.set, q);
    const right45 = (q) => (EXAM_SUBJECTIVE.has(q.kind) ? q.item.sample : examKey(q));
    const wrong45 = (q) => (q.item.ans === 0 ? 1 : 0);
    const fresh45 = () => {
      state.examSeen = {};
      state.examSeenFilled = 1;
      state.mixRound = {};
      state.examAttempts = [];
      state.mistakes = {};
      saveExamProgress(null);
    };
    state.examFormat = "3";
    state.examLevel = 6;
    delete state.examFixed;
    state.examMix = false;
    fresh45();

    // --- on unless switched off; the page counts what is still new ---
    renderExamHome();
    const bank45 = mixBankSize(6).total;
    const home45 = { checked: document.getElementById("mix-on").checked, seen: (document.getElementById("mix-seen") || {}).textContent || "" };
    document.getElementById("start-full").click();
    const started45 = loadExamProgress();
    saveExamProgress(null);
    check("question bank: new questions are on at every 3.0 level unless the learner switches them off (the old opt-in choice no longer decides); the Exam page says how many questions of the bank were never answered, and a full mock started there names the questions it drew",
      home45.checked && home45.seen.includes(String(bank45)) && !!started45 && !!started45.mix && started45.mix.round === 1 && Object.keys(started45.mix.pick || {}).length >= 8 && state.examFixed !== true,
      `checked ${home45.checked} | ${home45.seen.slice(0, 70)} | bank ${bank45} | draw ${started45 && started45.mix && `${started45.mix.round} with ${Object.keys(started45.mix.pick || {}).length} slots`}`);

    // --- papers answered right one after another ---
    fresh45();
    const everSeen45 = new Set();
    const repeats45 = [];
    const paperIssues45 = [];
    for (let n = 1; n <= 4; n += 1) {
      const mix = nextMix(6);
      const paper = flattenPaper(6, EXAM_H3, mix);
      const ids = questions45(paper).map(id45(paper));
      const rebuilt = questions45(flattenPaper(6, EXAM_H3, JSON.parse(JSON.stringify(mix)))).map(id45(paper));
      if (ids.length !== 82 || new Set(ids).size !== 82 || !mixUsable(6, mix) || rebuilt.join() !== ids.join() || examTotals(paper, {}).total !== 0) {
        paperIssues45.push(`paper ${n}: ${ids.length} questions, ${new Set(ids).size} different`);
      }
      repeats45.push(ids.filter((id) => everSeen45.has(id)).length);
      for (const q of questions45(paper)) {
        everSeen45.add(examSeenId(paper.set, q));
        noteExamSeen(6, paper.set, q, right45(q), (1000 + n) * MIX_MINUTE);
      }
    }
    const counts45 = mixSeenCounts(6);
    const depth45 = [...mixBank(6).needs].map(([signature, need]) => ((mixBank(6).pools.get(signature) || mixBank(6).blocks.get(signature) || []).length / need));
    check("question bank: a learner who answers every question right gets three HSK 6 papers in a row (246 questions) without one question coming twice, and the fourth repeats at most one text; each paper is rebuilt the same from its stored draw; every part of the HSK 6 bank now holds at least three papers of questions",
      paperIssues45.length === 0 && repeats45.slice(0, 3).join() === "0,0,0" && repeats45[3] <= 8 && counts45.right === everSeen45.size && counts45.wrong === 0 && counts45.fresh === bank45 - everSeen45.size
        && bank45 >= 4 * 82 && Math.min(...depth45) >= 3,
      `${paperIssues45.join(" | ")} repeats ${repeats45.join(" ")} | ${JSON.stringify(counts45)} | papers per part ${depth45.map((d) => d.toFixed(1)).join(" ")}`);

    // --- wrong before right, and a drill that leaves the other parts alone ---
    fresh45();
    const first45 = flattenPaper(6, EXAM_H3, nextMix(6));
    const cloze45 = questions45(first45).filter((q) => q.kind === "cloze");
    cloze45.forEach((q, i) => noteExamSeen(6, first45.set, q, i < 5 ? wrong45(q) : right45(q), 2000 * MIX_MINUTE));
    for (const donor of mixBank(6).blocks.get("R|cloze|5")) {
      for (const id of donor.ids) {
        if (!examSeenOf(6)[id]) {
          examSeenOf(6)[id] = [1500, 1];
        }
      }
    }
    const seenBeforeDrill = Object.keys(examSeenOf(6)).length;
    const drillMix45 = nextMix(6, { R: [1] });
    const drill45 = flattenPaper(6, EXAM_H3, drillMix45);
    const drillCloze = questions45(drill45).filter((q) => q.kind === "cloze").map(id45(drill45));
    const wrongIds45 = cloze45.slice(0, 5).map(id45(first45));
    const rightIds45 = cloze45.slice(5).map(id45(first45));
    const othersFixed = questions45(drill45).filter((q) => q.kind !== "cloze").every((q) => examSeenId(drill45.set, q).startsWith(`${EXAM_H3}|`));
    check("question bank: when every text of a part has been answered, the one answered wrong comes back first and the one answered right most recently comes back last; a drill of one part draws only that part, so the questions of the other parts stay new",
      cloze45.length === 10 && Object.keys(drillMix45.pick).sort().join() === "R1-0,R1-1" && wrongIds45.every((id) => drillCloze.includes(id)) && !rightIds45.some((id) => drillCloze.includes(id))
        && othersFixed && Object.keys(examSeenOf(6)).length === seenBeforeDrill,
      `drill slots ${Object.keys(drillMix45.pick).join()} | wrong back ${wrongIds45.filter((id) => drillCloze.includes(id)).length}/5 right back ${rightIds45.filter((id) => drillCloze.includes(id)).length} | others fixed ${othersFixed}`);

    // --- draws stored before this version, and draws the bank can no longer rebuild ---
    const legacy45 = flattenPaper(6, EXAM_H3, { round: 3, v: MIX_VERSION });
    const legacyNew = questions45(legacy45).filter((q) => q.block.wave).length;
    const newTexts = questions45(flattenPaper(6, EXAM_MORE)).filter((q) => q.block.wave).length;
    check("question bank: a draw stored before this version (a round number only) is still rebuilt from the bank as it was, without the texts added since; a draw that names a question the bank no longer holds, or one of another version, is refused instead of being shown as another paper",
      questions45(legacy45).length === 82 && legacyNew === 0 && newTexts >= 100 && mixUsable(6, { round: 3, v: MIX_VERSION })
        && !mixUsable(6, { round: 9, v: MIX_VERSION, pick: { "R1-0": "M|R1-99" } }) && !mixUsable(6, { round: 1, v: MIX_VERSION + 1, pick: {} }) && !mixUsable(6, null),
      `legacy ${questions45(legacy45).length} questions, ${legacyNew} of the new texts | new texts hold ${newTexts} questions`);

    // --- the history is filled from what was saved before it existed, and merged between devices ---
    fresh45();
    delete state.examSeenFilled;
    const old45 = flattenPaper(6, "A");
    const oldQs = old45.sections[0].questions.slice(0, 2);
    state.examAttempts = [{ level: 6, set: "A", mode: "practice", date: 5 * MIX_MINUTE, sections: [old45.sections[0].id],
      responses: { [oldQs[0].key]: examKey(oldQs[0]), [oldQs[1].key]: wrong45(oldQs[1]) } }];
    state.mistakes = { [mistakeId(6, "B", "L1-0-0")]: { at: 7 * MIX_MINUTE, ok: 0 } };
    examSeenBackfill();
    const filled45 = JSON.stringify(examSeenOf(6));
    const filledWant = JSON.stringify({ [`A|${oldQs[0].key}`]: [5, 1], [`A|${oldQs[1].key}`]: [5, 0], "B|L1-0-0": [7, 0] });
    const merged45 = accountMergeSeen({ 6: { a: [10, 1], b: [10, 1], c: [9, 0] } }, { 6: { a: [12, 0], b: [10, 0], d: [3, 1] }, 5: { e: [1, 1] } });
    const mergedText = ["a", "b", "c", "d"].map((id) => (merged45[6][id] || []).join(":")).join(" ");
    check("question bank: the first time, the history is filled from the saved attempts and the mistake notebook (a practice question left blank does not count), so questions answered right before this version already stay away; between two devices the later answer to a question wins, and at the same minute the wrong one",
      filled45 === filledWant && state.examSeenFilled === 1 && mergedText === "12:0 10:0 9:0 3:1" && (merged45[5].e || []).join(":") === "1:1",
      `filled ${filled45} | merged ${mergedText}`);

    // --- an answer given in a session is remembered ---
    fresh45();
    const uiMix45 = nextMix(6);
    const uiPaper45 = flattenPaper(6, EXAM_H3, uiMix45);
    const uiQ45 = uiPaper45.sections[1].questions[20];
    saveExamProgress({ level: 6, set: EXAM_H3, mode: "practice", sections: ["R"], sectionIndex: 0, qIndex: 20, responses: {}, flags: [], mix: uiMix45,
      started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: false, noted: [] });
    runExamSession();
    const uiChoice45 = view.querySelector(`.ex-choice[data-v="${uiQ45.item.ans}"]`);
    if (uiChoice45) {
      uiChoice45.click();
      document.getElementById("ex-check").click();
    }
    const uiSeen45 = examSeenOf(6)[examSeenId(uiPaper45.set, uiQ45)];
    saveExamProgress(null);
    renderExamHome();
    const uiLine45 = (document.getElementById("mix-seen") || {}).textContent || "";
    check("question bank: a question answered and checked in practice is remembered at once under the paper it comes from, and the Exam page then counts one question fewer as new",
      !!uiChoice45 && Array.isArray(uiSeen45) && uiSeen45[1] === 1 && Object.keys(examSeenOf(6)).length === 1 && uiLine45.includes(String(bank45 - 1)),
      `${uiQ45.kind} ${examSeenId(uiPaper45.set, uiQ45)} -> ${JSON.stringify(uiSeen45)} | ${uiLine45.slice(0, 70)}`);

    document.body.classList.remove("exam-focus");
    document.querySelectorAll(".ex-dialog").forEach((dialog) => dialog.remove());
    stopAudio();
    state = JSON.parse(keep45);
    if (keepProgress45 === null) {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    } else {
      localStorage.setItem(EXAM_PROGRESS_KEY, keepProgress45);
    }
    location.hash = "exam";
    route();
    await settle45();
  }

  // ---------- v46: the speaking course (HSKK): a lesson, a drill and tips for every part ----------
  {
    const keep46 = JSON.stringify(state);
    const wait46 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    const go46 = async (hash, selector) => {
      location.hash = hash;
      route();
      return wait46(() => view.querySelector(selector));
    };
    await loadHskkData();
    const fast46 = { speed: 0.002, noMic: true };

    // 1. The texts: every part of every level has a full lesson in both languages.
    const gaps46 = [];
    for (const lang of ["id", "en"]) {
      for (const levelId of HSKK_LEVELS) {
        for (const [kind] of HSKK_META[levelId].parts) {
          const key = hskkLessonKey(levelId, kind);
          const lesson = HSKK_LESSONS[lang][key];
          const phrases = HSKK_PHRASES[key] || [];
          if (!lesson || ![lesson.what, lesson.rated, lesson.pace, lesson.home].every((line) => typeof line === "string" && line.length > 20)
            || lesson.steps.length < 4 || lesson.traps.length < 3 || phrases.length < 5
            || !phrases.every((phrase) => phrase.zh && phrase.py && phrase.id && phrase.en)) {
            gaps46.push(`${lang} ${key}`);
          }
        }
        if ((HSKK_TIPS[lang].prep[levelId] || []).length < 4) {
          gaps46.push(`${lang} prep ${levelId}`);
        }
      }
      if (HSKK_TIPS[lang].rules.length < 6 || HSKK_TIPS[lang].day.length < 4 || HSKK_TIPS[lang].loop.length < 4) {
        gaps46.push(`${lang} tips`);
      }
    }
    const sameKeys46 = JSON.stringify(Object.keys(HSKK_COURSE_TEXT.id).sort()) === JSON.stringify(Object.keys(HSKK_COURSE_TEXT.en).sort())
      && JSON.stringify(Object.keys(HSKK_LESSONS.id).sort()) === JSON.stringify(Object.keys(HSKK_LESSONS.en).sort());
    const translated46 = Object.keys(HSKK_LESSONS.en).every((key) => HSKK_LESSONS.id[key].what !== HSKK_LESSONS.en[key].what
      && HSKK_LESSONS.id[key].steps.length === HSKK_LESSONS.en[key].steps.length);
    check("speaking course: every part of every HSKK level has a lesson in Indonesian and English (task, what the rater listens for, steps, traps, pace, home practice, sentences) and each level has its preparation plan, rules, exam day and routine",
      // 8 lessons of the HSKK and 12 of the 3.0 papers (three parts for each of HSK 3 to 6, v48)
      gaps46.length === 0 && sameKeys46 && translated46 && Object.keys(HSKK_LESSONS.en).length === 20, gaps46.join(", "));

    // 2. The course page and the way to it from the Exam page.
    state.lang = "en";
    state.hskkLevel = "advanced";
    state.hskkFormat = "2";
    state.hskkCourse = {};
    state.hskkSeen = {};
    const pageOk46 = await go46("exam/hskk-course", ".hkc-lessons");
    const rows46 = [...view.querySelectorAll(".hkc-lessons .c3-row")];
    const page46 = {
      rows: rows46.map((row) => row.getAttribute("href")).join(" "),
      fresh: view.querySelectorAll(".hkc-lessons .pill.c3-new").length,
      count: (document.getElementById("hkc-count") || {}).textContent || "",
      next: (document.getElementById("hkc-continue") || { getAttribute: () => "" }).getAttribute("href"),
      table: view.querySelectorAll(".hkc-numbers tbody tr").length,
      total: (view.querySelector(".hkc-numbers tfoot") || {}).textContent || "",
      prep: view.querySelectorAll(".hkc-prep li").length, rules: view.querySelectorAll(".hkc-rules li").length,
      day: view.querySelectorAll(".hkc-day li").length, loop: view.querySelectorAll(".hkc-loop li").length,
      limits: Boolean(view.querySelector(".hkc-limits")), levels: view.querySelectorAll("[data-hkc-level]").length,
    };
    const homeOk46 = await go46("exam", "#hskk-course-open");
    const homeLink46 = document.getElementById("hskk-course-open");
    check("speaking course: its page lists one lesson per part with the test in numbers, the preparation plan, the rules, the exam day and a routine, and the Exam page links to it with the lessons passed",
      pageOk46 && page46.rows === "#exam/hskk-course/advanced/1 #exam/hskk-course/advanced/2 #exam/hskk-course/advanced/3" && page46.fresh === 3
      && page46.count.includes("0 / 3") && page46.next === "#exam/hskk-course/advanced/1" && page46.table === 4 && page46.total.includes("100")
      && page46.prep >= 4 && page46.rules >= 6 && page46.day >= 4 && page46.loop >= 4 && page46.limits && page46.levels === 3
      && homeOk46 && homeLink46.getAttribute("href") === "#exam/hskk-course/advanced" && homeLink46.textContent.includes("0 / 3"),
      JSON.stringify(page46).slice(0, 300));

    // 3. A lesson page: the method, the sentences, a worked example with its answer folded, the drill.
    const pictureOk46 = await go46("exam/hskk-course/intermediate/2", ".hkc-method");
    const pictureItem46 = HSKK_PAPERS.intermediate.parts[1].items[0];
    const answer46 = view.querySelector(".hkc-example details.c3-answer");
    const picture46 = {
      steps: view.querySelectorAll(".hkc-method ol li").length, traps: view.querySelectorAll(".hkc-method ul li").length,
      phrases: view.querySelectorAll(".hkc-phrase-list li").length, scene: view.querySelectorAll(".hkc-example .hk-scene svg").length,
      folded: Boolean(answer46) && !answer46.open && answer46.textContent.includes(pictureItem46.model.slice(0, 12)),
      start: (document.getElementById("hkc-start") || { getAttribute: () => "" }).getAttribute("href"),
      prep: hskkCoursePrep("intermediate", "picture"), nav: view.querySelectorAll(".c3-nav a").length,
    };
    const retellOk46 = await go46("exam/hskk-course/advanced/1", ".hkc-method");
    const retellItem46 = HSKK_PAPERS.advanced.parts[0].items[0];
    const retell46 = {
      listen: Boolean(view.querySelector('.hkc-example > [data-hkc-play="q"]')),
      hidden: !view.querySelector(".hkc-example .hk-passage") && view.querySelector(".hkc-example details").textContent.includes(retellItem46.zh.slice(0, 12)),
      prep: hskkCoursePrep("advanced", "retell"), read: hskkCoursePrep("advanced", "read"), open: hskkCoursePrep("advanced", "open"),
    };
    await go46("exam/hskk-course/advanced/9", ".back-link");
    const missing46 = view.textContent.includes(hct("notFound")) && !view.querySelector(".hkc-method");
    check("speaking course: a lesson shows the method, reusable sentences, a worked example from Set A with the answer folded (the picture for a picture task, a listen button for a heard task) and its drill; a lesson that does not exist says so",
      pictureOk46 && picture46.steps >= 4 && picture46.traps >= 3 && picture46.phrases >= 5 && picture46.scene >= 1 && picture46.folded
      && picture46.start === "#exam/hskk-course/intermediate/2/go" && picture46.prep === 5 && picture46.nav === 2
      && retellOk46 && retell46.listen && retell46.hidden && retell46.prep === 0 && retell46.read === 3 && retell46.open === 7 && missing46,
      `${JSON.stringify(picture46)} ${JSON.stringify(retell46)} ${missing46}`);

    // 4. A drill: only that part, recorded and rated like the mock, marks the lesson and is not a mock attempt.
    const keepXp46 = state.xp;
    const attempts46 = (state.hskkAttempts || []).length;
    const drill46 = hskkCourseStartDrill("advanced", 1, fast46);
    const firstIds46 = drill46.paper.drillIds.slice();
    const intro46 = view.querySelectorAll(".ex-parts li").length === 1 && drill46.paper.parts.length === 1 && drill46.paper.parts[0].items.length === 3
      && view.querySelector(".hk-intro").textContent.includes(hct("drillTag"));
    drill46.controls.begin();
    const straight46 = drill46.phase === "item";
    await wait46(() => drill46.phase === "review", 8000);
    const review46 = view.querySelectorAll(".hk-rev-item").length === 3 && view.querySelectorAll(".hk-review-part .hk-tips li").length >= 4;
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    document.getElementById("hk-score").click();
    const mark46 = ((state.hskkCourse || {}).advanced || {}).retell || {};
    const result46 = {
      score: (view.querySelector(".hk-score b") || {}).textContent,
      next: (document.getElementById("hkc-next") || { getAttribute: () => "" }).getAttribute("href"),
      back: (document.getElementById("hkc-back") || { getAttribute: () => "" }).getAttribute("href"),
      again: Boolean(document.getElementById("hk-again")),
    };
    const secondIds46 = hskkCourseDrillPaper("advanced", 1).drillIds;
    drill46.cleanup();
    const readDrill46 = hskkCourseStartDrill("advanced", 2, fast46);
    readDrill46.controls.begin();
    const prepared46 = readDrill46.phase === "prep" && view.querySelectorAll(".hk-prep .hk-passage").length === 1 && readDrill46.paper.prep === 3;
    readDrill46.cleanup();
    check("speaking course: a drill runs one part only (a heard part starts without preparation, a printed part gets its share of it), stores the lesson's mark, adds no mock attempt, and the next drill draws other items",
      intro46 && straight46 && review46 && mark46.n === 1 && mark46.best === 100 && mark46.last === 100
      && (state.hskkAttempts || []).length === attempts46 && result46.score === "100" && result46.next === "#exam/hskk-course/advanced/2"
      && result46.back === "#exam/hskk-course/advanced/1" && result46.again
      && firstIds46.length === 3 && secondIds46.length === 3 && secondIds46.every((id) => !firstIds46.includes(id)) && prepared46,
      `${firstIds46.join(",")} -> ${secondIds46.join(",")} | ${JSON.stringify(mark46)} ${JSON.stringify(result46)} prep ${prepared46} phase ${drill46.phase}`);

    // 5. The mark shows on the course page and on the Exam page; a weak drill asks for a retry and keeps the best result.
    hskkCourseNote("advanced", { drill: "read", drillIds: [] }, 40, 1000);
    const weak46 = hskkCourseLessons("advanced")[1];
    const weakPill46 = hskkCourseStatusHtml(weak46);
    hskkCourseNote("advanced", { drill: "read", drillIds: [] }, 80, 2000);
    hskkCourseNote("advanced", { drill: "read", drillIds: [] }, 50, 3000);
    const kept46 = state.hskkCourse.advanced.read;
    const progressOk46 = await go46("exam/hskk-course/advanced", ".hkc-lessons");
    const progress46 = {
      count: (document.getElementById("hkc-count") || {}).textContent || "",
      green: view.querySelectorAll(".hkc-lessons .pill.green").length,
      next: (document.getElementById("hkc-continue") || { getAttribute: () => "" }).getAttribute("href"),
    };
    await go46("exam", "#hskk-course-open");
    const homeCount46 = document.getElementById("hskk-course-open").textContent;
    check("speaking course: 60 % passes a lesson, a weaker drill is marked for a retry, the best result is kept, and the course page and the Exam page count the lessons passed",
      !weak46.done && weakPill46.includes("red") && kept46.n === 3 && kept46.best === 80 && kept46.last === 50
      && progressOk46 && progress46.count.includes("2 / 3") && progress46.green === 2 && progress46.next === "#exam/hskk-course/advanced/3"
      && homeCount46.includes("2 / 3"),
      `${JSON.stringify(kept46)} ${JSON.stringify(progress46)} ${homeCount46.trim()}`);

    // 6. The full mock: tips for every part in the review, the weak part's lesson on the result, and its items count as practised.
    state.hskkSeen = {};
    const mock46 = hskkRun("advanced", { ...fast46, set: "A" });
    mock46.controls.begin();
    mock46.controls.ready();
    await wait46(() => mock46.phase === "review", 10000);
    const mockTips46 = view.querySelectorAll(".hk-review-part").length === 3 && view.querySelectorAll(".hk-review-part .hk-tips").length === 3;
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    mock46.ratings["1-0"] = 0;
    document.getElementById("hk-score").click();
    const lessonLink46 = (document.getElementById("hk-lesson") || { getAttribute: () => "" }).getAttribute("href");
    const afterMock46 = hskkCourseDrillPaper("advanced", 1).drillIds;
    mock46.cleanup();
    check("speaking course: the mock review holds the tips of each part, the result links to the lesson of the weakest part, and a drill after a Set A mock starts with the Set B items",
      mockTips46 && lessonLink46 === "#exam/hskk-course/advanced/2" && (state.hskkAttempts || []).length === attempts46 + 1
      && afterMock46.length === 3 && afterMock46.every((id) => id.includes("|B|")),
      `tips ${mockTips46} link ${lessonLink46} drill ${afterMock46.join(",")} phase ${mock46.phase}`);

    // 7. Two devices: the marks and the practised items are merged, not overwritten.
    const phone46 = { hskkCourse: { advanced: { retell: { n: 2, best: 70, last: 50, at: 10 } } }, hskkSeen: { "advanced|retell|A|0": 10 } };
    const laptop46 = { hskkCourse: { advanced: { retell: { n: 1, best: 90, last: 90, at: 20 }, read: { n: 1, best: 60, last: 60, at: 5 } } }, hskkSeen: { "advanced|retell|A|0": 30, "advanced|read|B|0": 7 } };
    const merged46 = [mergeStates(phone46, laptop46), mergeStates(laptop46, phone46)];
    check("speaking course: signing in on a second device merges the lesson marks (best result, number of drills, latest drill) and the items already practised",
      merged46.every((merged) => merged.hskkCourse.advanced.retell.best === 90 && merged.hskkCourse.advanced.retell.n === 2
        && merged.hskkCourse.advanced.retell.last === 90 && merged.hskkCourse.advanced.read.best === 60
        && merged.hskkSeen["advanced|retell|A|0"] === 30 && merged.hskkSeen["advanced|read|B|0"] === 7)
      && !("hskkCourse" in mergeStates({}, {})) && !("hskkSeen" in mergeStates({}, {})),
      JSON.stringify(merged46[0].hskkCourse));

    document.body.classList.remove("exam-focus", "hskk-on");
    stopAudio();
    state = JSON.parse(keep46);
    saveState();
    location.hash = "exam";
    route();
    await wait46(() => view.querySelector(".hskk-card"));
  }

  // ---------- v47: speaking in the HSK 3.0 format (HSK 6), next to the HSKK, with a switch between the two ----------
  {
    const keep47 = JSON.stringify(state);
    const wait47 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    // The self-tests call route() themselves (the app only listens to hashchange outside test mode). A speaking session
    // ends when the address changes, so an address is set and its hashchange event awaited before the page is drawn:
    // nothing is left in the queue that could end a session a check starts by hand.
    const hash47 = (target, act) => new Promise((resolve) => {
      const done = () => {
        window.removeEventListener("hashchange", heard);
        resolve();
      };
      const heard = (event) => {
        if (event.newURL.endsWith(target)) {
          done();
        }
      };
      window.addEventListener("hashchange", heard);
      setTimeout(done, 3000);
      act();
    });
    const go47 = async (hash, selector) => {
      const target = `#${hash}`;
      if (location.hash !== target) {
        await hash47(target, () => {
          location.hash = target;
        });
      }
      route();
      return wait47(() => view.querySelector(selector));
    };
    const attr47 = (id, name = "href") => (document.getElementById(id) || { getAttribute: () => "" }).getAttribute(name);
    await loadHskkData();
    const fast47 = { speed: 0.002, noMic: true };
    state.lang = "en";
    await go47("exam/hskk-course", ".hkc-lessons");

    // 1. The papers: four sets in the format of the official sample paper, every item complete, nothing repeated.
    const sets47 = Object.keys(HSKK3_PAPERS.h6);
    const issues47 = [];
    const texts47 = [];
    const oldTexts47 = new Set(HSKK_LEVELS.flatMap((id) => [HSKK_PAPERS[id], HSKK_PAPERS_B[id]])
      .flatMap((paper) => paper.parts.flatMap((part) => part.items.map((it) => it.zh))));
    for (const set of sets47) {
      const paper = HSKK3_PAPERS.h6[set];
      const shape = paper.parts.map((part) => `${part.kind}:${part.items.length}:${part.minutes}:${[...new Set(part.items.map((it) => it.sec))].join("/")}`).join(" ");
      if (shape !== "retell:2:6:90 picture:1:2:120 open:2:5:150" || paper.prep !== 10 || paper.format !== 3 || paper.set !== set
        || paper.parts.reduce((sum, part) => sum + part.points, 0) !== 100 || paper.parts.some((part, i) => part.part !== i + 1)) {
        issues47.push(`${set} shape ${shape}`);
      }
      for (const part of paper.parts) {
        for (const it of part.items) {
          const complete = [it.zh, it.py, it.id, it.en].every((value) => typeof value === "string" && value.length > 5)
            && (part.kind === "retell" || (it.model && it.model.length >= 150 && it.model_py && it.model_py.length > it.model.length));
          const pictureOk = part.kind !== "picture" || (Array.isArray(it.panels) && it.panels.length === 4
            && it.panels.every((panel) => panel.length >= 1 && panel.every((pic) => Boolean(PICTURES[pic])))
            && it.story && it.story.id && it.story.en && it.story.id !== it.story.en);
          const longEnough = part.kind !== "retell" || it.zh.length >= 120;
          if (!complete || !pictureOk || !longEnough) {
            issues47.push(`${set} ${part.kind} ${it.zh.slice(0, 8)}`);
          }
          texts47.push(part.kind === "picture" ? it.model : it.zh);
          if (part.kind !== "picture" && oldTexts47.has(it.zh)) {
            issues47.push(`${set} repeats an HSKK item`);
          }
        }
      }
    }
    const meta47 = HSKK_META.h6;
    check("HSK 3.0 speaking: HSK 6 has four sets in the format of the official sample paper (2 retellings of 1.5 min, 1 story from four pictures of 2 min, 2 questions of 2.5 min, 10 min of preparation, 100 points), every item complete and no text used twice",
      sets47.join("") === "ABCD" && issues47.length === 0 && new Set(texts47).size === texts47.length && texts47.length === 20
      && meta47.format === 3 && meta47.items === 5 && meta47.prep === 10
      && meta47.parts.map((part) => part.join(":")).join(" ") === "retell:2:6 picture:1:2 open:2:5"
      && meta47.parts.reduce((sum, part) => sum + part[2], 0) + meta47.prep === meta47.minutes
      && hskkKnownLevel("h6") && hskkIs3("h6") && !hskkIs3("advanced") && !hskkKnownLevel("h2"),
      issues47.slice(0, 3).join(" | "));

    // 2. The texts of the course for this paper, in both languages.
    const gaps47 = [];
    for (const lang of ["id", "en"]) {
      for (const [kind] of meta47.parts) {
        const key = hskkLessonKey("h6", kind);
        const lesson = HSKK_LESSONS[lang][key];
        const phrases = HSKK_PHRASES[key] || [];
        if (key !== `${kind}_h6` || !lesson || ![lesson.what, lesson.rated, lesson.pace, lesson.home].every((line) => typeof line === "string" && line.length > 20)
          || lesson.steps.length < 4 || lesson.traps.length < 3 || phrases.length < 5
          || !phrases.every((phrase) => phrase.zh && phrase.py && phrase.id && phrase.en)) {
          gaps47.push(`${lang} ${key}`);
        }
      }
      if ((HSKK_TIPS[lang].prep.h6 || []).length < 4) {
        gaps47.push(`${lang} prep`);
      }
      for (const key of ["format", "formatNew", "formatOld", "h6", "card3", "cardSub3", "levels3", "picture4", "insPicture4", "focus_picture4", "resultNote3"]) {
        if (!HSKK_TEXT[lang][key]) {
          gaps47.push(`${lang} ${key}`);
        }
      }
      for (const key of ["title3", "limits3", "day3"]) {
        if (!HSKK_COURSE_TEXT[lang][key]) {
          gaps47.push(`${lang} ${key}`);
        }
      }
    }
    check("HSK 3.0 speaking: each of its three parts has its own lesson in Indonesian and English (the picture story has its own sentences), with a plan for the 10 minutes of preparation and the texts of the switch",
      gaps47.length === 0 && HSKK_LESSONS.en.picture_h6.what !== HSKK_LESSONS.en.picture.what
      && HSKK_PHRASES.picture_h6.some((phrase) => phrase.zh.includes("没想到")) && hskkLessonKey("advanced", "retell") === "retell"
      && hskkLessonKey("advanced", "open") === "open_advanced" && hskkKindName("h6", "picture") === ht("picture4") && hskkKindName("intermediate", "picture") === ht("picture"),
      gaps47.join(", "));

    // 3. The Exam page: the new format is shown first at HSK 6, the switch brings the HSKK back, each keeps its own set.
    delete state.hskkFormat;
    delete state.hskkLevel3;
    delete state.hskkSet3;
    state.hskkLevel = "advanced";
    state.hskkSet = "B";
    state.examLevel = 6;
    const homeOk47 = await go47("exam", ".hskk-card");
    const card47 = () => view.querySelector(".hskk-card");
    const read47 = () => ({
      format: (card47().querySelector("[data-hskk-format].on") || { dataset: {} }).dataset.hskkFormat,
      levels: [...card47().querySelectorAll("[data-hskk]")].map((el) => el.dataset.hskk).join(","),
      sets: [...card47().querySelectorAll("[data-hskk-set]")].map((el) => el.dataset.hskkSet).join(""),
      set: (card47().querySelector("[data-hskk-set].on") || { dataset: {} }).dataset.hskkSet,
      start: attr47("hskk-start"), course: attr47("hskk-course-open"), note: Boolean(document.getElementById("hskk-levels3")),
      title: card47().querySelector("h2").textContent,
    });
    const new47 = read47();
    card47().querySelector('[data-hskk-set="C"]').click();
    await wait47(() => card47() && (card47().querySelector("[data-hskk-set].on") || { dataset: {} }).dataset.hskkSet === "C");
    const picked47 = { ...read47(), set3: state.hskkSet3, setOld: state.hskkSet };
    card47().querySelector('[data-hskk-format="2"]').click();
    await wait47(() => card47() && card47().querySelectorAll("[data-hskk]").length === 3);
    const old47 = { ...read47(), stored: state.hskkFormat };
    card47().querySelector('[data-hskk-format="3"]').click();
    await wait47(() => card47() && card47().querySelectorAll("[data-hskk]").length === 4);
    const back47 = { ...read47(), stored: state.hskkFormat };
    delete state.hskkFormat;
    const defaults47 = [1, 2, 3, 4, 5, 6].map((hsk) => hskkFormat(hsk)).join("");
    check("HSK 3.0 speaking: the speaking card of the Exam page has a switch HSK 3.0 (new) / HSKK (old); at HSK 6 the new format shows first with its four sets, the four levels that have a speaking paper (HSK 3 to 6) and a note about them, HSKK (old) brings back the three HSKK grades with their two sets, and each format remembers its own set",
      homeOk47 && new47.format === "3" && new47.levels === "h3,h4,h5,h6" && new47.sets === "ABCD" && new47.set === "A" && new47.start === "#exam/hskk-h6"
      && new47.course === "#exam/hskk-course/h6" && new47.note && new47.title === ht("card3")
      && picked47.set === "C" && picked47.set3 === "C" && picked47.setOld === "B"
      && old47.format === "2" && old47.levels === "beginner,intermediate,advanced" && old47.sets === "AB" && old47.set === "B" && old47.start === "#exam/hskk-advanced"
      && old47.course === "#exam/hskk-course/advanced" && !old47.note && old47.title === ht("card") && old47.stored === "2"
      && back47.format === "3" && back47.set === "C" && back47.start === "#exam/hskk-h6" && back47.stored === "3" && defaults47 === "223333",
      `${JSON.stringify(new47)} ${JSON.stringify(old47)} ${JSON.stringify(back47)} ${defaults47}`);

    // 4. The mock: the whole paper of a set, the four pictures in their own preparation time and in the review, the attempt stored.
    const attempts47 = (state.hskkAttempts || []).length;
    state.hskkSeen = {};
    const mock47 = hskkRun("h6", { ...fast47, set: "B", holdPrep: true });
    const intro47 = view.querySelectorAll(".ex-parts li").length === 3 && view.querySelector(".hk-intro").textContent.includes(ht("h6"))
      && view.querySelector(".hk-intro").textContent.includes(ht("insPicture4")) && mock47.paper === HSKK3_PAPERS.h6.B;
    mock47.controls.begin();
    // Since v48 the preparation comes right before its item, as on the paper: none before the retellings.
    const noBlock47 = mock47.phase === "item" && !view.querySelector(".hk-prep");
    await wait47(() => mock47.phase === "prep" && mock47.partIndex === 1, 12000);
    const prep47 = noBlock47 && view.querySelectorAll(".hk-prep-item .hk-panels .hk-panel").length === 4
      && view.querySelectorAll(".hk-prep-item .hk-panel svg").length >= 4 && view.querySelectorAll(".hk-prep-item .hk-q").length === 1
      && Boolean(view.querySelector(".hk-prep-item .hk-panels-note")) && document.getElementById("hk-clock").textContent === "3:00";
    for (const itemIndex of [0, 1]) {
      mock47.controls.ready();
      await wait47(() => mock47.phase === "prep" && mock47.partIndex === 2 && mock47.itemIndex === itemIndex, 12000);
    }
    mock47.controls.ready();
    await wait47(() => mock47.phase === "review", 12000);
    const review47 = {
      items: view.querySelectorAll(".hk-rev-item").length, parts: view.querySelectorAll(".hk-review-part").length,
      tips: view.querySelectorAll(".hk-review-part .hk-tips").length, panels: view.querySelectorAll(".hk-rev-item .hk-panels.small .hk-panel").length,
    };
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    mock47.ratings["1-0"] = 0;
    document.getElementById("hk-score").click();
    const saved47 = (state.hskkAttempts || []).slice(-1)[0] || {};
    const result47 = {
      score: (view.querySelector(".hk-score b") || {}).textContent, lesson: attr47("hk-lesson"),
      note: view.querySelector(".hk-result").textContent.includes(ht("resultNote3")),
      seen: Object.keys(state.hskkSeen || {}).sort().join(","),
    };
    const afterMock47 = hskkCourseDrillPaper("h6", 1).drillIds;
    mock47.cleanup();
    check("HSK 3.0 speaking: the mock runs the five items of the chosen set (the four numbered pictures are shown in their own preparation time and again in the review), stores the attempt under HSK 6, links the weakest part's lesson and counts its items as practised",
      intro47 && prep47 && review47.items === 5 && review47.parts === 3 && review47.tips === 3 && review47.panels === 4
      && (state.hskkAttempts || []).length === attempts47 + 1 && saved47.level === "h6" && saved47.set === "B" && saved47.total === 80
      && result47.score === "80" && result47.lesson === "#exam/hskk-course/h6/2" && result47.note
      && result47.seen === "h6|open|B|0,h6|open|B|1,h6|picture|B|0,h6|retell|B|0,h6|retell|B|1"
      && afterMock47.length === 2 && afterMock47.every((id) => !id.includes("|B|")),
      `intro ${intro47} prep ${prep47} ${JSON.stringify(review47)} ${JSON.stringify(saved47)} ${JSON.stringify(result47)} ${afterMock47.join(",")}`);

    // 5. The course: its page and the lesson of the picture story.
    state.hskkCourse = {};
    state.hskkSeen = {};
    state.hskkFormat = "3";
    const courseOk47 = await go47("exam/hskk-course", ".hkc-lessons");
    const course47 = {
      rows: [...view.querySelectorAll(".hkc-lessons .c3-row")].map((row) => row.getAttribute("href")).join(" "),
      title: view.querySelector("h1").textContent, format: (view.querySelector("[data-hkc-format].on") || { dataset: {} }).dataset.hkcFormat,
      levels: [...view.querySelectorAll("[data-hkc-level]")].map((el) => el.dataset.hkcLevel).join(","),
      note: Boolean(document.getElementById("hkc-levels3")), limits: view.querySelector(".hkc-limits").textContent === hct("limits3"),
      total: (view.querySelector(".hkc-numbers tfoot") || {}).textContent.replace(/\s+/g, " ").trim(),
      prep: view.querySelectorAll(".hkc-prep li").length, day: (view.querySelector(".hkc-day li") || {}).textContent === hct("day3"),
      names: view.querySelector(".hkc-lessons").textContent.includes(ht("picture4")), mock: attr47("hkc-mock"),
    };
    const lessonOk47 = await go47("exam/hskk-course/h6/2", ".hkc-method");
    const lessonItem47 = HSKK3_PAPERS.h6.A.parts[1].items[0];
    const answer47 = view.querySelector(".hkc-example details.c3-answer");
    const lesson47 = {
      head: view.querySelector("h1").textContent.includes(ht("picture4")) && view.textContent.includes(hct("lessonOf", { level: ht("h6"), n: 2, all: 3 })),
      steps: view.querySelectorAll(".hkc-method ol li").length, traps: view.querySelectorAll(".hkc-method ul li").length,
      phrases: view.querySelectorAll(".hkc-phrase-list li").length, panels: view.querySelectorAll(".hkc-example .hk-panels .hk-panel").length,
      numbers: [...view.querySelectorAll(".hkc-example .hk-panel-n")].map((el) => el.textContent).join(""),
      caption: (view.querySelector(".hkc-example .hk-panels-note") || {}).textContent === lessonItem47.story.en,
      folded: Boolean(answer47) && !answer47.open && answer47.textContent.includes(lessonItem47.model.slice(0, 12)),
      start: attr47("hkc-start"), prep: [hskkCoursePrep("h6", "retell"), hskkCoursePrep("h6", "picture"), hskkCoursePrep("h6", "open")].join("/"),
    };
    await go47("exam/hskk-course/h6", ".hkc-lessons");
    await hash47("#exam/hskk-course/advanced", () => view.querySelector('[data-hkc-format="2"]').click());
    route();
    const switched47 = await wait47(() => location.hash === "#exam/hskk-course/advanced" && view.querySelectorAll("[data-hkc-level]").length === 3);
    const oldCourse47 = {
      title: view.querySelector("h1").textContent, stored: state.hskkFormat,
      rows: [...view.querySelectorAll(".hkc-lessons .c3-row")].map((row) => row.dataset.hkcLesson).join(","),
      limits: (view.querySelector(".hkc-limits") || {}).textContent === hct("limits"),
    };
    await hash47("#exam/hskk-course/h6", () => view.querySelector('[data-hkc-format="3"]').click());
    route();
    const returned47 = await wait47(() => location.hash === "#exam/hskk-course/h6" && view.querySelectorAll("[data-hkc-level]").length === 4);
    check("HSK 3.0 speaking: the speaking course has the same switch; the HSK 6 course lists its three lessons with the test in numbers and its own preparation plan and limits, the picture lesson shows the four numbered pictures with a caption and the model story folded, and HSKK (old) opens the HSKK course again",
      courseOk47 && course47.rows === "#exam/hskk-course/h6/1 #exam/hskk-course/h6/2 #exam/hskk-course/h6/3" && course47.title === hct("title3")
      && course47.format === "3" && course47.levels === "h3,h4,h5,h6" && course47.note && course47.limits && course47.total.includes("23") && course47.total.includes("100")
      && course47.prep >= 4 && course47.day && course47.names && course47.mock === "#exam/hskk-h6"
      && lessonOk47 && lesson47.head && lesson47.steps >= 4 && lesson47.traps >= 3 && lesson47.phrases >= 5 && lesson47.panels === 4 && lesson47.numbers === "1234"
      && lesson47.caption && lesson47.folded && lesson47.start === "#exam/hskk-course/h6/2/go" && lesson47.prep === "0/3/7"
      && switched47 && oldCourse47.title === hct("title") && oldCourse47.stored === "2" && oldCourse47.rows === "retell,read,open" && oldCourse47.limits
      && returned47 && state.hskkFormat === "3",
      `${JSON.stringify(course47)} ${JSON.stringify(lesson47)} ${switched47} ${JSON.stringify(oldCourse47)} ${returned47}`);

    // 6. The drills: one part, items from all four sets before any comes back, the lesson's mark stored under HSK 6.
    state.hskkSeen = {};
    const drawn47 = { picture: [], retell: [] };
    for (let round = 0; round < 4; round += 1) {
      for (const [kind, number] of [["retell", 1], ["picture", 2]]) {
        const ids = hskkCourseDrillPaper("h6", number).drillIds;
        drawn47[kind].push(...ids);
        hskkCourseStamp(ids, 1000 + round);
      }
    }
    const fifth47 = hskkCourseDrillPaper("h6", 2).drillIds[0];
    const drill47 = hskkCourseStartDrill("h6", 2, fast47);
    const drillIntro47 = view.querySelectorAll(".ex-parts li").length === 1 && drill47.paper.parts.length === 1 && drill47.paper.parts[0].items.length === 1
      && drill47.paper.parts[0].points === 100 && drill47.paper.prep === 3;
    drill47.controls.begin();
    const drillPrep47 = drill47.phase === "prep" && view.querySelectorAll(".hk-prep .hk-panel").length === 4;
    drill47.controls.ready();
    await wait47(() => drill47.phase === "review", 8000);
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    document.getElementById("hk-score").click();
    const mark47 = ((state.hskkCourse || {}).h6 || {}).picture || {};
    const drillResult47 = {
      score: (view.querySelector(".hk-score b") || {}).textContent, next: attr47("hkc-next"), back: attr47("hkc-back"),
      head: view.querySelector(".hkc-result").textContent.includes(ht("h6")) && view.querySelector(".hkc-result").textContent.includes(ht("picture4")),
    };
    drill47.cleanup();
    const afterDrill47 = await go47("exam", "#hskk-course-open");
    const homeCount47 = document.getElementById("hskk-course-open").textContent;
    check("HSK 3.0 speaking: a drill takes the items practised longest ago from all four sets (four picture drills and four retelling drills never repeat an item), gives the picture story its share of the preparation time, and stores the lesson's mark for HSK 6 without adding a mock attempt",
      new Set(drawn47.picture).size === 4 && ["A", "B", "C", "D"].every((set, i) => drawn47.picture[i] === `h6|picture|${set}|0`)
      && drawn47.retell.length === 8 && new Set(drawn47.retell).size === 8 && fifth47 === "h6|picture|A|0"
      && drillIntro47 && drillPrep47 && mark47.n === 1 && mark47.best === 100 && drillResult47.score === "100"
      && drillResult47.next === "#exam/hskk-course/h6/3" && drillResult47.back === "#exam/hskk-course/h6/2" && drillResult47.head
      && (state.hskkAttempts || []).length === attempts47 + 1 && afterDrill47 && homeCount47.includes("1 / 3") && hskkCourseDone("advanced") === 0,
      `${drawn47.picture.join(",")} | ${drawn47.retell.join(",")} | ${fifth47} | ${drillIntro47} ${drillPrep47} ${JSON.stringify(mark47)} ${JSON.stringify(drillResult47)} ${homeCount47.trim()}`);

    // 7. The HSKK is untouched: its papers, its pool of two sets and its pages still open by their old addresses.
    state.hskkFormat = "3";
    const oldPool47 = hskkCoursePool("advanced", 0).map((entry) => entry.id).join(",");
    const oldLessonOk47 = await go47("exam/hskk-course/intermediate/2", ".hkc-method");
    const oldLesson47 = view.querySelectorAll(".hkc-example .hk-scene svg").length >= 1 && !view.querySelector(".hkc-example .hk-panels")
      && view.textContent.includes(`HSKK ${ht("intermediate")}`);
    const oldMock47 = hskkRun("advanced", { ...fast47, set: "B" });
    const oldMockOk47 = oldMock47.paper === HSKK_PAPERS_B.advanced && view.querySelector(".hk-intro").textContent.includes(`HSKK ${ht("advanced")}`);
    oldMock47.cleanup();
    await hash47("#exam/hskk-h2", () => {
      location.hash = "#exam/hskk-h2";
    });
    await hash47("#exam", () => route());
    const unknown47 = location.hash === "#exam";
    check("HSK 3.0 speaking: the HSKK stays as it was while the new format is picked (its papers, its drill pool of two sets, its lesson and mock pages by their own addresses), and an address of a level that has no 3.0 paper returns to the Exam page",
      oldPool47 === "advanced|retell|A|0,advanced|retell|B|0,advanced|retell|A|1,advanced|retell|B|1,advanced|retell|A|2,advanced|retell|B|2"
      && hskkPaper("advanced", "A") === HSKK_PAPERS.advanced && hskkPaper("h6", "E") === null && hskkSetsOf("advanced").join("") === "AB"
      && oldLessonOk47 && oldLesson47 && oldMockOk47 && unknown47,
      `${oldPool47} ${oldLessonOk47} ${oldLesson47} ${oldMockOk47} ${unknown47}`);

    document.body.classList.remove("exam-focus", "hskk-on");
    stopAudio();
    state = JSON.parse(keep47);
    saveState();
    location.hash = "exam";
    route();
    await wait47(() => view.querySelector(".hskk-card"));
  }

  // ---------- v48: speaking for HSK 3 to 5 too, preparation per item, a checklist for the rating, the syllabus and resources page ----------
  {
    const keep48 = JSON.stringify(state);
    const wait48 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    // As in v47: an address is set and its hashchange event awaited before the page is drawn.
    const hash48 = (target, act) => new Promise((resolve) => {
      const done = () => {
        window.removeEventListener("hashchange", heard);
        resolve();
      };
      const heard = (event) => {
        if (event.newURL.endsWith(target)) {
          done();
        }
      };
      window.addEventListener("hashchange", heard);
      setTimeout(done, 3000);
      act();
    });
    const go48 = async (hash, selector) => {
      const target = `#${hash}`;
      if (location.hash !== target) {
        await hash48(target, () => {
          location.hash = target;
        });
      }
      route();
      return wait48(() => view.querySelector(selector));
    };
    const attr48 = (id, name = "href") => (document.getElementById(id) || { getAttribute: () => "" }).getAttribute(name);
    const text48 = (selector) => (view.querySelector(selector) || { textContent: "" }).textContent.replace(/\s+/g, " ").trim();
    await loadHskkData();
    const fast48 = { speed: 0.002, noMic: true };
    state.lang = "en";
    await go48("exam/hskk-course", ".hkc-lessons");

    // 1. The papers of all four levels, in the shape of their official sample paper.
    const shapes48 = {
      h3: ["repeat:8:4:10:0 picture:5:2:15:0 open:2:3:90:180", 3, 15, 6, 1],
      h4: ["retell:2:4:40:0 picture:1:2:120:180 open:2:4:120:210", 3, 20, 10, 3],
      h5: ["retell:2:6:90:0 picture:1:2:120:180 open:2:5:150:210", 3, 23, 10, 3],
      h6: ["retell:2:6:90:0 picture:1:2:120:180 open:2:5:150:210", 4, 23, 10, 4],
    };
    const issues48 = [];
    const said48 = [];
    for (const [levelId, [shape, sets, minutes, prep, pictures]] of Object.entries(shapes48)) {
      const meta = HSKK_META[levelId];
      const names = Object.keys(HSKK3_PAPERS[levelId] || {});
      if (names.length !== sets || meta.format !== 3 || meta.minutes !== minutes || meta.prep !== prep || meta.pictures !== pictures
        || meta.parts.reduce((sum, part) => sum + part[2], 0) + meta.prep !== meta.minutes
        || meta.items !== meta.parts.reduce((sum, part) => sum + part[1], 0) || String(meta.hsk) !== levelId.slice(1)) {
        issues48.push(`${levelId} meta`);
      }
      for (const set of names) {
        const paper = HSKK3_PAPERS[levelId][set];
        const found = paper.parts.map((part) => `${part.kind}:${part.items.length}:${part.minutes}:${[...new Set(part.items.map((it) => it.sec))].join("/")}:${[...new Set(part.items.map((it) => it.prep || 0))].join("/")}`).join(" ");
        const prepSeconds = paper.parts.reduce((sum, part) => sum + part.items.reduce((inner, it) => inner + (it.prep || 0), 0), 0);
        if (found !== shape || paper.prepEach !== true || paper.format !== 3 || paper.set !== set || paper.pass !== 60 || paper.total !== 100
          || paper.parts.reduce((sum, part) => sum + part.points, 0) !== 100 || prepSeconds !== paper.prep * 60 || paper.prep !== prep
          || paper.parts.map((part) => `${part.kind}:${part.items.length}:${part.minutes}`).join(" ") !== meta.parts.map((part) => part.join(":")).join(" ")) {
          issues48.push(`${levelId} ${set} ${found}`);
        }
        for (const part of paper.parts) {
          for (const it of part.items) {
            const base = [it.zh, it.py, it.id, it.en].every((value) => typeof value === "string" && value.length > 3);
            const answer = part.kind === "repeat" || part.kind === "retell" || (it.model && it.model_py && it.model_py.length > it.model.length);
            const drawn = part.kind !== "picture" || (it.story && it.story.id && it.story.en && it.story.id !== it.story.en
              && (pictures === 1 ? Array.isArray(it.pics) && it.pics.length >= 1 && it.pics.every((pic) => Boolean(PICTURES[pic]))
                : Array.isArray(it.panels) && it.panels.length === pictures && it.panels.every((panel) => panel.length >= 1 && panel.every((pic) => Boolean(PICTURES[pic])))));
            if (!base || !answer || !drawn) {
              issues48.push(`${levelId} ${set} ${part.kind} ${it.zh.slice(0, 8)}`);
            }
            said48.push(part.kind === "picture" ? it.model : it.zh);
          }
        }
      }
    }
    check("HSK 3.0 speaking, all levels: HSK 3 (8 sentences to repeat, 5 single pictures, 2 questions, 15 min), HSK 4 (2 retellings, a story from three pictures, 2 questions, 20 min), HSK 5 and 6 (23 min) each have three or four sets in the shape of the official sample paper, 100 points, the preparation time on the item it belongs to, every item complete and no text used twice",
      issues48.length === 0 && new Set(said48).size === said48.length && said48.length === 3 * 15 + 3 * 5 + 3 * 5 + 4 * 5
      && HSKK3_LEVELS.join(",") === "h3,h4,h5,h6" && HSKK3_LEVELS.every((id) => hskkKnownLevel(id) && hskkIs3(id)),
      `${issues48.slice(0, 4).join(" | ")} ${said48.length}/${new Set(said48).size}`);

    // 2. Which paper a learner gets, and what the picture part is called at each level.
    delete state.hskkFormat;
    delete state.hskkLevel3;
    const own48 = [1, 2, 3, 4, 5, 6, 7].map((hsk) => hskkLevelIn("3", hsk)).join(",");
    const pictureKeys48 = HSKK3_LEVELS.map((id) => hskkPictureKey(id)).join(",");
    state.hskkLevel3 = "h4";
    const kept48 = hskkLevelIn("3", 6);
    delete state.hskkLevel3;
    check("HSK 3.0 speaking, all levels: the paper of the learner's own HSK level is picked (HSK 1 and 2 get HSK 3, HSK 7 gets HSK 6), a level picked by hand is kept, and the picture part has its own name and instruction per level (one picture, three pictures, four pictures) in both languages",
      own48 === "h3,h3,h3,h4,h5,h6,h6" && kept48 === "h4" && pictureKeys48 === "picture1,picture3,picture3,picture4"
      && hskkPictureKey("intermediate") === "picture"
      && ["id", "en"].every((lang) => ["picture1", "picture3", "picture4", "insPicture1", "insPicture3", "insPicture4", "focus_picture1", "focus_picture3", "focus_picture4",
        "levels3", "prepEachNote", "prepLeadEach", "prepReadyEach", "picturesShow", "h3", "h4", "h5", "h6",
        "ckTitle", "ckLead", "ckContent", "ckQuality", "ckSuggest", "ckShort", "ckPicture", "ckLinked", "ckEnding", "ckWho", "ckDoing", "ckDetail",
        "ckDirect", "ckPoint1", "ckPoint2", "ckExample", "ckClose", "ckPace", "ckSound"].every((key) => Boolean(HSKK_TEXT[lang][key])))
      && ["id", "en"].every((lang) => HSKK_TEXT[lang].picture1 !== HSKK_TEXT[lang].picture3 && new Set(["insPicture1", "insPicture3", "insPicture4"].map((key) => HSKK_TEXT[lang][key])).size === 3),
      `${own48} ${kept48} ${pictureKeys48} ${["id", "en"].map((lang) => Object.keys(HSKK_TEXT.en).filter((key) => !HSKK_TEXT[lang][key]).join("/")).join(" ")}`);

    // 3. The speaking card at HSK 4: its own paper, three sets, the level buttons.
    state.examLevel = 4;
    state.hskkSet3 = "D";
    const homeOk48 = await go48("exam", ".hskk-card");
    const card48 = () => view.querySelector(".hskk-card");
    const read48 = () => ({
      on: (card48().querySelector("[data-hskk].on") || { dataset: {} }).dataset.hskk,
      levels: [...card48().querySelectorAll("[data-hskk]")].map((el) => el.textContent.trim()).join(","),
      sets: [...card48().querySelectorAll("[data-hskk-set]")].map((el) => el.dataset.hskkSet).join(""),
      set: (card48().querySelector("[data-hskk-set].on") || { dataset: {} }).dataset.hskkSet,
      start: attr48("hskk-start"), course: attr48("hskk-course-open"), pill: (card48().querySelector(".pill") || {}).textContent,
      note: text48("#hskk-levels3") === ht("levels3"), each: text48("#hskk-prep-each") === ht("prepEachNote"),
    });
    const four48 = read48();
    card48().querySelector('[data-hskk="h3"]').click();
    await wait48(() => card48() && (card48().querySelector("[data-hskk].on") || { dataset: {} }).dataset.hskk === "h3");
    const three48 = { ...read48(), stored: state.hskkLevel3 };
    delete state.hskkLevel3;
    delete state.hskkSet3;
    check("HSK 3.0 speaking, all levels: at HSK 4 the speaking card opens the HSK 4 paper (5 items, 20 min, sets A to C; a set D picked at HSK 6 falls back to A), lists HSK 3 to 6 with the notes on the levels and on the preparation, and a tap on HSK 3 opens that paper (15 items, 15 min) and is remembered",
      homeOk48 && four48.on === "h4" && four48.levels === "HSK 3,HSK 4,HSK 5,HSK 6" && four48.sets === "ABC" && four48.set === "A"
      && four48.start === "#exam/hskk-h4" && four48.course === "#exam/hskk-course/h4" && four48.pill.includes("5 ") && four48.pill.includes("20") && four48.note && four48.each
      && three48.on === "h3" && three48.start === "#exam/hskk-h3" && three48.course === "#exam/hskk-course/h3" && three48.pill.includes("15") && three48.stored === "h3",
      `${JSON.stringify(four48)} ${JSON.stringify(three48)}`);

    // 4. The HSK 3 mock: no block of preparation; 13 items run straight through, the two questions each wait with their own clock.
    const attempts48 = (state.hskkAttempts || []).length;
    const mock48 = hskkRun("h3", { ...fast48, set: "C", holdPrep: true });
    const intro48 = view.querySelectorAll(".ex-parts li").length === 3 && view.querySelector(".hk-intro").textContent.includes(ht("insPicture1"))
      && mock48.paper === HSKK3_PAPERS.h3.C;
    mock48.controls.begin();
    const straight48 = mock48.phase === "item" && !view.querySelector(".hk-prep");
    const reached48 = await wait48(() => mock48.phase === "prep", 20000);
    const first48 = {
      at: `${mock48.partIndex}-${mock48.itemIndex}`, clock: text48("#hk-clock"), questions: view.querySelectorAll(".hk-prep-item .hk-q").length,
      lead: view.querySelector(".hk-prep-item").textContent.includes(ht("prepLeadEach")), button: text48("#hk-ready") === ht("prepReadyEach"),
    };
    document.getElementById("hk-ready").click();
    await wait48(() => mock48.phase === "prep" && mock48.itemIndex === 1, 12000);
    const second48 = { at: `${mock48.partIndex}-${mock48.itemIndex}`, clock: text48("#hk-clock"), prepared: mock48.prepared };
    mock48.controls.ready();
    await wait48(() => mock48.phase === "review", 12000);
    const review48 = {
      items: view.querySelectorAll(".hk-rev-item").length, checks: view.querySelectorAll(".hk-check").length,
      scenes: view.querySelectorAll(".hk-rev-item .hk-scene.small").length, folds: view.querySelectorAll(".hk-rev-item .hk-panels-fold").length,
      pictureTicks: view.querySelectorAll('#hk-check-1-0 input[data-group="content"]').length, openTicks: view.querySelectorAll('#hk-check-2-0 input[data-group="content"]').length,
      quality: view.querySelectorAll('#hk-check-2-0 input[data-group="quality"]').length,
    };
    mock48.controls.rateAll(4);
    mock48.ratings["2-0"] = 0;
    mock48.ratings["2-1"] = 0;
    document.getElementById("hk-score").disabled = false;
    document.getElementById("hk-score").click();
    const saved48 = (state.hskkAttempts || []).slice(-1)[0] || {};
    const result48 = { score: text48(".hk-score b"), lesson: attr48("hk-lesson") };
    mock48.cleanup();
    check("HSK 3.0 speaking, all levels: the HSK 3 mock has no block of preparation, runs its 8 sentences and 5 pictures straight through, gives each of the two questions 3:00 of its own right before it, shows a checklist under every picture and question in the review, and stores 46 of 100 when both questions fail (they weigh 54)",
      intro48 && straight48 && reached48 && first48.at === "2-0" && first48.clock === "3:00" && first48.questions === 1 && first48.lead && first48.button
      && second48.at === "2-1" && second48.clock === "3:00" && second48.prepared === "2-0"
      && review48.items === 15 && review48.checks === 7 && review48.scenes === 5 && review48.folds === 0
      && review48.pictureTicks === 3 && review48.openTicks === 5 && review48.quality === 2
      && (state.hskkAttempts || []).length === attempts48 + 1 && saved48.level === "h3" && saved48.set === "C" && saved48.total === 46 && saved48.passed === false
      && result48.score === "46" && result48.lesson === "#exam/hskk-course/h3/3",
      `${intro48} ${straight48} ${reached48} ${JSON.stringify(first48)} ${JSON.stringify(second48)} ${JSON.stringify(review48)} ${JSON.stringify(saved48)} ${JSON.stringify(result48)}`);

    // 5. The HSK 4 mock: three numbered pictures with 3:00, the questions with 3:30; in the review the checklist sets the rating.
    const mockFour48 = hskkRun("h4", { ...fast48, set: "B", holdPrep: true });
    mockFour48.controls.begin();
    await wait48(() => mockFour48.phase === "prep" && mockFour48.partIndex === 1, 12000);
    const picturePrep48 = {
      clock: text48("#hk-clock"), panels: view.querySelectorAll(".hk-prep-item .hk-panels.three .hk-panel").length,
      numbers: [...view.querySelectorAll(".hk-prep-item .hk-panel-n")].map((el) => el.textContent).join(""),
      folded: Boolean(view.querySelector(".hk-prep-item details.hk-panels-fold")) && !view.querySelector(".hk-prep-item details.hk-panels-fold").open,
      caption: text48(".hk-prep-item .hk-panels-note") === HSKK3_PAPERS.h4.B.parts[1].items[0].story.en,
    };
    mockFour48.controls.ready();
    await wait48(() => mockFour48.phase === "prep" && mockFour48.partIndex === 2 && mockFour48.itemIndex === 0, 12000);
    const openPrep48 = text48("#hk-clock");
    mockFour48.controls.ready();
    await wait48(() => mockFour48.phase === "prep" && mockFour48.partIndex === 2 && mockFour48.itemIndex === 1, 12000);
    mockFour48.controls.ready();
    await wait48(() => mockFour48.phase === "review", 12000);
    const retell48 = HSKK3_PAPERS.h4.B.parts[0].items[0];
    const points48 = hskkCheckPoints("retell", retell48);
    const boxes48 = (k, group) => [...view.querySelectorAll(`#hk-check-${k} input[data-group="${group}"]`)];
    const scoreButton48 = document.getElementById("hk-score");
    const lockedAtFirst48 = scoreButton48.disabled;
    boxes48("0-0", "content").forEach((box) => box.click());
    const contentOnly48 = { rating: mockFour48.ratings["0-0"], out: text48("#hk-check-out-0-0"), on: (view.querySelector("#hk-rev-0-0 .hk-rate .seg-btn.on") || { dataset: {} }).dataset.v };
    boxes48("0-0", "quality").forEach((box) => box.click());
    const allTicked48 = { rating: mockFour48.ratings["0-0"], out: text48("#hk-check-out-0-0"), suggested: mockFour48.suggested["0-0"] };
    view.querySelector('#hk-rev-0-0 .hk-rate [data-v="1"]').click();
    const byHand48 = { rating: mockFour48.ratings["0-0"], suggested: Boolean(mockFour48.suggested["0-0"]) };
    boxes48("1-0", "content").slice(0, 3).forEach((box) => box.click());
    const pictureTicked48 = { rating: mockFour48.ratings["1-0"], boxes: boxes48("1-0", "content").length };
    view.querySelectorAll("[data-fill]").forEach((btn) => btn.click());
    const filled48 = { left: scoreButton48.disabled, kept: `${mockFour48.ratings["0-0"]}${mockFour48.ratings["1-0"]}${mockFour48.ratings["0-1"]}${mockFour48.ratings["2-1"]}` };
    scoreButton48.click();
    const savedFour48 = (state.hskkAttempts || []).slice(-1)[0] || {};
    mockFour48.cleanup();
    const rules48 = [hskkChecklistRating(1, 1, null), hskkChecklistRating(0, 0, null), hskkChecklistRating(1, 0, null), hskkChecklistRating(0.5, 1, null),
      hskkChecklistRating(1, 1, { sec: 120, voiced: 20 }), hskkChecklistRating(1, 1, { sec: 100, voiced: 40 }), hskkChecklistRating(1, 1, { sec: 100, voiced: 80 })].join("");
    // 0-0 rated 1 of 4 (18 points, two items), 1-0 rated 2 of 4 (27 points), the rest full: 18 * 5 / 8 + 27 / 2 + 55.
    const expected48 = Math.round(18 * 5 / 8 + 27 / 2 + 55);
    check("HSK 3.0 speaking, all levels: the HSK 4 mock shows its three numbered pictures with 3:00 of preparation (what they show stays folded) and each question with 3:30; in the review a retelling lists its own sentences to tick, ticking sets the rating (content 70 %, delivery 30 %; too short an answer is capped), a rating by hand wins, and 'fill' leaves rated answers alone",
      picturePrep48.clock === "3:00" && picturePrep48.panels === 3 && picturePrep48.numbers === "123" && picturePrep48.folded && picturePrep48.caption && openPrep48 === "3:30"
      && points48.content.length >= 3 && points48.content.every((point) => point.zh && retell48.zh.includes(point.zh)) && points48.content.map((point) => point.zh).join("") === retell48.zh
      && lockedAtFirst48 && contentOnly48.rating === 3 && contentOnly48.out.includes("3 / 4") && contentOnly48.on === "3"
      && allTicked48.rating === 4 && allTicked48.out.includes("4 / 4") && allTicked48.suggested === true
      && byHand48.rating === 1 && !byHand48.suggested && pictureTicked48.boxes === 5 && pictureTicked48.rating === 2
      && !filled48.left && filled48.kept === "1244" && savedFour48.level === "h4" && savedFour48.total === expected48 && expected48 === 80
      && rules48 === "4033234",
      `${JSON.stringify(picturePrep48)} ${openPrep48} ${points48.content.length} ${lockedAtFirst48} ${JSON.stringify(contentOnly48)} ${JSON.stringify(allTicked48)} ${JSON.stringify(byHand48)} ${JSON.stringify(pictureTicked48)} ${JSON.stringify(filled48)} ${savedFour48.total}/${expected48} ${rules48}`);

    // 6. The course texts of every 3.0 level, in both languages.
    const gaps48 = [];
    const whats48 = [];
    for (const lang of ["id", "en"]) {
      for (const levelId of HSKK3_LEVELS) {
        for (const [kind] of HSKK_META[levelId].parts) {
          const key = hskkLessonKey(levelId, kind);
          const lesson = HSKK_LESSONS[lang][key];
          const phrases = HSKK_PHRASES[key] || [];
          if (key !== `${kind}_${levelId}` || !lesson || ![lesson.what, lesson.rated, lesson.pace, lesson.home].every((line) => typeof line === "string" && line.length > 20)
            || lesson.steps.length < 4 || lesson.traps.length < 3 || phrases.length < 5
            || !phrases.every((phrase) => phrase.zh && phrase.py && phrase.id && phrase.en)) {
            gaps48.push(`${lang} ${key}`);
          } else {
            whats48.push(lesson.what);
          }
        }
        if ((HSKK_TIPS[lang].prep[levelId] || []).length < 4) {
          gaps48.push(`${lang} prep ${levelId}`);
        }
      }
      for (const key of ["colPoints3", "prepEach", "limits3", "title3", "day3"]) {
        if (!HSKK_COURSE_TEXT[lang][key]) {
          gaps48.push(`${lang} ${key}`);
        }
      }
    }
    const prepShare48 = HSKK3_LEVELS.map((id) => HSKK_META[id].parts.map(([kind]) => hskkCoursePrep(id, kind)).join("/")).join(" ");
    check("HSK 3.0 speaking, all levels: each of the twelve parts (three per level, HSK 3 to 6) has a lesson in Indonesian and English with steps, traps and at least five sentences to use (two tasks that are the same at two levels share their lesson: the retelling of HSK 5 and 6, and the three-picture story of HSK 4 and 5 apart from its level notes), each level has its own plan for the preparation time, and a part's preparation is the sum of its items (HSK 3: 6 min for the questions; HSK 4 to 6: 3 min for the pictures, 7 for the questions)",
      gaps48.length === 0 && whats48.length === 24 && new Set(whats48).size === 20 && HSKK_LESSONS.en.retell_h5.what === HSKK_LESSONS.en.retell_h6.what
      && HSKK_LESSONS.en.open_h3.what !== HSKK_LESSONS.en.open_h4.what && HSKK_LESSONS.en.open_h5.what !== HSKK_LESSONS.en.open_h6.what
      && HSKK_LESSONS.en.repeat_h3.what !== HSKK_LESSONS.en.retell_h4.what && prepShare48 === "0/0/6 0/3/7 0/3/7 0/3/7"
      && new Set(HSKK3_LEVELS.map((id) => HSKK_TIPS.en.prep[id].join("|"))).size >= 3,
      `${gaps48.join(", ")} ${whats48.length}/${new Set(whats48).size} ${prepShare48}`);

    // 7. The course pages of the new levels.
    state.hskkCourse = {};
    state.hskkSeen = {};
    const pages48 = {};
    for (const levelId of ["h3", "h4", "h5"]) {
      const ok = await go48(`exam/hskk-course/${levelId}`, ".hkc-lessons");
      pages48[levelId] = {
        ok, on: (view.querySelector("[data-hkc-level].on") || { dataset: {} }).dataset.hkcLevel,
        rows: [...view.querySelectorAll(".hkc-lessons .c3-row")].map((row) => `${row.getAttribute("href").split("/").pop()}:${row.dataset.hkcLesson}`).join(" "),
        head: text48(".hkc-numbers thead").includes(hct("colPoints3")), each: text48(".hkc-numbers tbody").includes(`(${hct("prepEach")})`),
        foot: text48(".hkc-numbers tfoot"), weights: [...view.querySelectorAll(".hkc-numbers tbody tr")].slice(0, 3).map((row) => row.lastElementChild.textContent.trim()).join("/"),
        plan: view.querySelectorAll(".hkc-prep li").length, note: text48("#hkc-levels3") === ht("levels3"), limits: text48(".hkc-limits") === hct("limits3").replace(/\s+/g, " ").trim(),
        mock: attr48("hkc-mock"),
      };
    }
    const lessonThree48 = await go48("exam/hskk-course/h3/2", ".hkc-method");
    const single48 = { scenes: view.querySelectorAll(".hkc-example .hk-scene").length, panels: view.querySelectorAll(".hkc-example .hk-panels").length, name: view.querySelector("h1").textContent.includes(ht("picture1")) };
    const lessonFour48 = await go48("exam/hskk-course/h4/2", ".hkc-method");
    const triple48 = {
      panels: view.querySelectorAll(".hkc-example .hk-panels.three .hk-panel").length, numbers: [...view.querySelectorAll(".hkc-example .hk-panel-n")].map((el) => el.textContent).join(""),
      name: view.querySelector("h1").textContent.includes(ht("picture3")), phrases: view.querySelectorAll(".hkc-phrase-list li").length, start: attr48("hkc-start"),
    };
    check("HSK 3.0 speaking, all levels: the speaking course opens for HSK 3, 4 and 5 with three lessons each, the test in numbers (15, 20 and 23 minutes, the weight of each part of 100, preparation marked 'per item'), its own preparation plan and the limits; the HSK 3 picture lesson shows a single picture and the HSK 4 one three numbered pictures",
      ["h3", "h4", "h5"].every((id) => pages48[id].ok && pages48[id].on === id && pages48[id].head && pages48[id].each && pages48[id].plan >= 4 && pages48[id].note && pages48[id].limits
        && pages48[id].mock === `#exam/hskk-${id}` && pages48[id].foot.includes("100"))
      && pages48.h3.rows === "1:repeat 2:picture 3:open" && pages48.h4.rows === "1:retell 2:picture 3:open" && pages48.h5.rows === "1:retell 2:picture 3:open"
      && pages48.h3.weights === "24/22/54" && pages48.h4.weights === "18/27/55" && pages48.h5.weights === "30/20/50"
      && pages48.h3.foot.includes("15") && pages48.h4.foot.includes("20") && pages48.h5.foot.includes("23")
      && lessonThree48 && single48.scenes >= 1 && single48.panels === 0 && single48.name
      && lessonFour48 && triple48.panels === 3 && triple48.numbers === "123" && triple48.name && triple48.phrases >= 5 && triple48.start === "#exam/hskk-course/h4/2/go",
      `${JSON.stringify(pages48)} ${JSON.stringify(single48)} ${JSON.stringify(triple48)}`);

    // 8. Drills of the new levels: the HSK 3 pictures start at once, the HSK 5 questions wait with their own clock.
    state.hskkSeen = {};
    const drillThree48 = hskkCourseStartDrill("h3", 2, fast48);
    const drillShape48 = { items: drillThree48.paper.parts[0].items.length, prep: drillThree48.paper.prep, ids: drillThree48.paper.drillIds.map((id) => id.split("|")[2]).join("") };
    drillThree48.controls.begin();
    const drillNoPrep48 = drillThree48.phase === "item" && view.querySelectorAll(".hk-item .hk-scene svg").length >= 1;
    drillThree48.cleanup();
    const drillFive48 = hskkCourseStartDrill("h5", 3, { ...fast48, holdPrep: true });
    drillFive48.controls.begin();
    const drillWaits48 = { phase: drillFive48.phase, clock: text48("#hk-clock"), prep: drillFive48.paper.prep, each: drillFive48.paper.prepEach, questions: view.querySelectorAll(".hk-prep-item .hk-q").length };
    drillFive48.cleanup();
    check("HSK 3.0 speaking, all levels: a drill of the HSK 3 pictures draws five pictures from different sets and starts at once (no preparation, as on the paper), a drill of the HSK 5 questions shows one question at a time with 3:30 of preparation each (7 minutes in all)",
      drillShape48.items === 5 && drillShape48.prep === 0 && new Set(drillShape48.ids).size === 3 && drillNoPrep48
      && drillWaits48.phase === "prep" && drillWaits48.clock === "3:30" && drillWaits48.prep === 7 && drillWaits48.each === true && drillWaits48.questions === 1,
      `${JSON.stringify(drillShape48)} ${drillNoPrep48} ${JSON.stringify(drillWaits48)}`);

    // 9. The syllabus data and the texts of the resources page.
    await loadResources();
    const levels48 = RES_LEVELS.map((key) => SYLLABUS.levels[key]);
    const column48 = (field) => levels48.map((level) => level[field]).join(",");
    const dataIssues48 = [];
    RES_LEVELS.forEach((key, index) => {
      const level = levels48[index];
      const zhNames = [...level.areas.flatMap(([first, seconds]) => [first, ...seconds]), ...level.groups.map(([name]) => name)];
      if (zhNames.some((name) => !SYLLABUS.names[name] || !SYLLABUS.names[name][0] || !SYLLABUS.names[name][1])) {
        dataIssues48.push(`${key} names`);
      }
      if (level.groups.reduce((sum, [, count]) => sum + count, 0) !== level.grammar || level.areas.length < 3) {
        dataIssues48.push(`${key} groups`);
      }
      if (key !== "7-9" && (level.missing.length !== level.unique - level.have || level.have > level.unique || level.unique > level.words
        || !level.missing.every(([word, pinyin]) => /[\u4e00-\u9fff]/.test(word) && pinyin))) {
        dataIssues48.push(`${key} coverage`);
      }
      const exam = RES_EXAM[key];
      if (exam.parts.reduce((sum, [, count]) => sum + count, 0) !== exam.items || !RES_MOCK[key] || RES_MOCK[key].exams < 6) {
        dataIssues48.push(`${key} exam`);
      }
    });
    const textGaps48 = ["id", "en"].flatMap((lang) => Object.keys(RES_TEXT[lang === "id" ? "en" : "id"]).filter((key) => !RES_TEXT[lang][key]).map((key) => `${lang} ${key}`));
    const links48 = resAllLinks();
    check("Syllabus and resources: the syllabus numbers of all seven levels are in (6,191 word entries for HSK 1 to 6 and 6,093 for HSK 7–9; characters, grammar points by category, topics, tasks), every topic and grammar category has an Indonesian and an English name, the words missing from Nadaku's decks add up, the 50 grammar points of HSK 6 are explained in both languages, and the page's texts exist in both",
      column48("words") === "322,226,549,1172,1897,2025,6093" && column48("chars") === "246,125,284,441,431,413,1148" && column48("write") === "95,5,150,150,150,150,500" && column48("grammar") === "70,78,96,95,70,50,134"
      && column48("topics") === "30,34,54,77,72,68,92" && column48("tasks") === "59,76,109,139,109,97,89"
      && levels48.slice(0, 6).map((level) => `${level.have}/${level.unique}`).join(" ") === "293/300 201/202 497/506 948/1015 1456/1631 1103/1809"
      && dataIssues48.length === 0 && SYLLABUS.grammar6.length === 50
      && SYLLABUS.grammar6.every(([group, points, en, id]) => /[\u4e00-\u9fff]/.test(group) && /[\u4e00-\u9fff]/.test(points) && en.length > 5 && id.length > 5 && en !== id)
      && textGaps48.length === 0 && Object.keys(RES_TEXT.en).length >= 80
      && RES_LEVELS.map((key) => RES_EXAM[key].items).join(",") === "40,60,70,70,72,82,91",
      `${dataIssues48.join(", ")} ${textGaps48.slice(0, 5).join(", ")} ${column48("words")} ${Object.keys(RES_TEXT.en).length} g6 ${SYLLABUS.grammar6.length}`);
    check("Syllabus and resources: every outside link is an https address, none appears twice, each level has its own syllabus PDF, printable mock exam, online mock exams, word list and flashcards on chinesemocktest.com, the workbooks stop at HSK 4, and the official sources (chinesetest.cn, the 3.0 demo, the sample papers, the Grading Standards) are listed",
      links48.length >= 60 && links48.every((href) => /^https:\/\/[a-z0-9.-]+(\/|$)/.test(href)) && new Set(links48).size === links48.length
      && RES_LEVELS.every((key) => resMockLinks(key).length === 5 + (RES_WORKBOOKS[key] || []).length
        && resMockLinks(key)[0][0] === `https://chinesemocktest.com/public/pdf/new-hsk${key}-syllabus.pdf`
        && resMockLinks(key)[1][0] === `https://chinesemocktest.com/public/pdf/new-hsk${key}-test1.pdf`)
      && resMockLinks("4").length === 7 && resMockLinks("5").length === 5
      && links48.includes("https://chinesemocktest.com/exam/list") && links48.some((href) => href.includes("chinesetest.cn")) && links48.some((href) => href.includes("moe.gov.cn"))
      && RES_LINKS.official.length >= 6 && RES_LINKS.other.length >= 5
      && [...RES_LINKS.official, ...RES_LINKS.other].every(([, label]) => RES_TEXT.en[label] && RES_TEXT.id[label]),
      `${links48.length} ${links48.filter((href) => !/^https:\/\/[a-z0-9.-]+(\/|$)/.test(href)).join(" ")}`);

    // 10. The page for HSK 6.
    state.examLevel = 6;
    const pageOk48 = await go48("exam/resources/6", ".res-exam");
    const page48 = {
      title: view.querySelector("h1").textContent, levels: [...view.querySelectorAll("[data-res-level]")].map((el) => el.dataset.resLevel).join(","),
      on: (view.querySelector("[data-res-level].on") || { dataset: {} }).dataset.resLevel,
      items: text48("#res-items"), parts: [...view.querySelectorAll(".res-exam tbody .num")].map((el) => el.textContent).join("/"),
      speaking: text48("#res-speaking"), speak: attr48("res-to-speak"), course: attr48("res-to-course"), mock: attr48("res-to-mock"),
      words: text48('[data-res-new="words"]'), grammar: text48('[data-res-new="grammar"]'), upTo: text48(".res-syllabus tbody tr td:last-child"),
      areas: view.querySelectorAll(".res-areas > ul > li").length, groups: view.querySelectorAll(".res-groups li").length, points: view.querySelectorAll(".res-grammar6 ol > li").length,
      cover: text48("#res-cover-line"), bar: (view.querySelector(".res-bar span") || { style: {} }).style.width, missing: view.querySelectorAll(".res-missing .res-words li").length,
      mockLinks: view.querySelectorAll("#res-mock-links a").length, next: text48("#res-next"), dates: view.querySelectorAll(".res-date-list li").length,
      official: view.querySelectorAll(".res-official a").length, other: view.querySelectorAll(".res-other a").length, limits: text48(".res-limits") === rt("limits"),
    };
    const anchors48 = [...view.querySelectorAll(".papers-list a")];
    const safe48 = anchors48.every((a) => a.target === "_blank" && a.rel.includes("noopener") && a.href.startsWith("https://") && a.textContent.trim().length > 5);
    document.getElementById("res-to-mock").dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    const toMock48 = `${state.examLevel}/${state.examFormat}`;
    check("Syllabus and resources: the page for HSK 6 shows the exam in numbers (40 + 40 + 2 = 82 items, the speaking paper 六级 with links to its mock and course), the syllabus (2,025 new words, 6,191 up to here; 50 grammar points listed one by one), how much of the word list Nadaku has (1,103 of 1,809, with the 706 missing words and their pinyin), the links of chinesemocktest.com, the test dates and the official sources; every link opens in a new window",
      pageOk48 && page48.title === rt("title") && page48.levels === "1,2,3,4,5,6,7-9" && page48.on === "6" && page48.items === "82" && page48.parts === "40/40/2"
      && page48.speaking.includes("六级") && page48.speaking.includes("23") && page48.speak === "#exam/hskk-h6" && page48.course === "#exam/hskk-course/h6" && page48.mock === "#exam"
      && page48.words === "2,025" && page48.grammar === "50" && page48.upTo === "6,191" && page48.areas === SYLLABUS.levels["6"].areas.length && page48.groups === SYLLABUS.levels["6"].groups.length
      && page48.points === 50 && page48.cover.includes("1,103") && page48.cover.includes("1,809") && page48.cover.includes("60%") && page48.bar === "60%" && page48.missing === 706
      && page48.mockLinks === 10 && page48.dates === 11 && page48.official >= 9 && page48.other >= 5 && page48.limits && safe48 && toMock48 === "6/3",
      `${JSON.stringify(page48)} ${safe48} ${toMock48}`);

    // 11. Other levels, the level buttons, Indonesian.
    const lowOk48 = await go48("exam/resources/1", ".res-exam");
    const low48 = { items: text48("#res-items"), speaking: text48("#res-speaking") === rt("speakNone"), speak: Boolean(document.getElementById("res-to-speak")),
      points: view.querySelectorAll(".res-grammar6").length, missing: view.querySelectorAll(".res-words li").length, workbook: view.querySelectorAll("#res-mock-links a").length };
    await hash48("#exam/resources/7-9", () => view.querySelector('[data-res-level="7-9"]').click());
    route();
    const highOk48 = await wait48(() => text48("#res-items") === "91");
    const high48 = { on: (view.querySelector("[data-res-level].on") || { dataset: {} }).dataset.resLevel, speaking: text48("#res-speaking") === rt("speakHigh"),
      cover: text48(".res-cover").includes("6,093"), bar: view.querySelectorAll(".res-bar").length, parts: view.querySelectorAll(".res-exam tbody tr").length,
      dates: view.querySelectorAll(".res-date-list li").length, note: text48(".res-exam").includes("98") };
    state.examLevel = 5;
    const ownOk48 = await go48("exam/resources", ".res-exam");
    const own48b = { on: (view.querySelector("[data-res-level].on") || { dataset: {} }).dataset.resLevel, speak: attr48("res-to-speak"), missing: view.querySelectorAll(".res-words li").length };
    state.lang = "id";
    route();
    await wait48(() => view.querySelector("h1") && view.querySelector("h1").textContent === RES_TEXT.id.title);
    const indonesian48 = { title: view.querySelector("h1").textContent, cover: text48("#res-cover-line"), names: text48(".res-areas").includes(SYLLABUS.names[SYLLABUS.levels["5"].areas[0][0]][0]) };
    state.lang = "en";
    check("Syllabus and resources: HSK 1 has no speaking paper and its workbook, HSK 7–9 opens from the level buttons with its five sections (91 items on the sample cover, 98 noted), its own two dates and no deck coverage, the address without a level opens the learner's exam level, and the page reads in Indonesian",
      lowOk48 && low48.items === "40" && low48.speaking && !low48.speak && low48.points === 0 && low48.missing === 7 && low48.workbook === 11
      && highOk48 && high48.on === "7-9" && high48.speaking && high48.cover && high48.bar === 0 && high48.parts === 5 && high48.dates === 2 && high48.note
      && ownOk48 && own48b.on === "5" && own48b.speak === "#exam/hskk-h5" && own48b.missing === 175
      && indonesian48.title === "Silabus dan sumber" && indonesian48.cover.includes("1.456") && indonesian48.names,
      `${JSON.stringify(low48)} ${highOk48} ${JSON.stringify(high48)} ${JSON.stringify(own48b)} ${JSON.stringify(indonesian48)}`);

    // 12. The dates: the next sitting is marked whatever the day.
    const dates48 = (key, iso) => {
      const box = document.createElement("div");
      box.innerHTML = resDatesHtml(key, new Date(`${iso}T09:00:00`).getTime());
      return { next: (box.querySelector("li.next") || { textContent: "" }).textContent, past: box.querySelectorAll("li.past").length, line: box.querySelector("#res-next").textContent };
    };
    const january48 = dates48("6", "2026-01-01");
    const today48 = dates48("6", "2026-12-12");
    const onDay48 = dates48("6", "2026-12-13");
    const after48 = dates48("6", "2027-02-01");
    const highJune48 = dates48("7-9", "2026-06-01");
    check("Syllabus and resources: the list of 2026 test dates marks the next sitting for any day (24 January at New Year, 13 December on 12 and on 13 December, 22 November for HSK 7–9 in June), strikes the past ones, and says so when every date has passed",
      january48.next.includes("24") && january48.past === 0 && today48.next.includes("13 December 2026") && today48.past === 10 && today48.line === rt("datesNext", { date: today48.next })
      && onDay48.next === today48.next && after48.next === "" && after48.past === 11 && after48.line === rt("datesPast")
      && highJune48.next.includes("22 November") && highJune48.past === 1 && RES_DATES.main.length === 11 && RES_DATES.high.length === 2 && RES_DATES.launch === "2026-12-13",
      `${JSON.stringify(january48)} ${JSON.stringify(today48)} ${JSON.stringify(after48)} ${JSON.stringify(highJune48)}`);

    // 13. The way in from the Exam page.
    const examOk48 = await go48("exam", "#jump-resources");
    const chip48 = { href: attr48("jump-resources"), text: text48("#jump-resources") };
    state.lang = "id";
    route();
    await wait48(() => text48("#jump-resources").includes(EXAM_TEXT.id.jumpResources));
    const chipId48 = text48("#jump-resources");
    state.lang = "en";
    const worker48 = await (await fetch("sw.js")).text();
    const cached48 = (worker48.match(/const CORE_FILES = \[([\s\S]*?)\];/) || ["", ""])[1];
    check("Syllabus and resources: the Exam page has a chip 'Syllabus + resources' ('Silabus + sumber') that opens the page, and the page's two files are in the offline cache list",
      examOk48 && chip48.href === "#exam/resources" && chip48.text.includes("Syllabus + resources") && chipId48.includes("Silabus + sumber")
      && Boolean(EXAM_TEXT.id.resourcesFail) && Boolean(EXAM_TEXT.en.resourcesFail)
      && cached48.includes('"exam_resources.js"') && cached48.includes('"syllabus_data.js"'),
      `${JSON.stringify(chip48)} ${chipId48} ${cached48.includes("exam_resources.js")}`);

    document.body.classList.remove("exam-focus", "hskk-on");
    stopAudio();
    state = JSON.parse(keep48);
    saveState();
    location.hash = "exam";
    route();
    await wait48(() => view.querySelector(".hskk-card"));
  }

  // ---------- v49: the syllabus lists of every level, the syllabus browser, the syllabus flashcards, the PDF library ----------
  {
    const keep49 = JSON.stringify(state);
    const wait49 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    // As in v48: an address is set and its hashchange event awaited before the page is drawn.
    const hash49 = (target, act) => new Promise((resolve) => {
      const done = () => {
        window.removeEventListener("hashchange", heard);
        resolve();
      };
      const heard = (event) => {
        if (event.newURL.endsWith(target)) {
          done();
        }
      };
      window.addEventListener("hashchange", heard);
      setTimeout(done, 3000);
      act();
    });
    // These pages draw after their list has loaded, so each visit waits for something only the new page shows.
    const go49 = async (hash, ready) => {
      const target = `#${hash}`;
      if (location.hash !== target) {
        await hash49(target, () => {
          location.hash = target;
        });
      }
      route();
      return wait49(ready);
    };
    const attr49 = (id, name = "href") => (document.getElementById(id) || { getAttribute: () => "" }).getAttribute(name);
    const text49 = (selector) => (view.querySelector(selector) || { textContent: "" }).textContent.replace(/\s+/g, " ").trim();
    const click49 = (id) => document.getElementById(id).click();
    const on49 = (name) => (view.querySelector(`[data-syl-${name}].on`) || { dataset: {} }).dataset[`syl${name[0].toUpperCase()}${name.slice(1)}`];
    const labels49 = (selector) => [...view.querySelectorAll(selector)].map((el) => el.textContent.replace(/\s+/g, " ").trim()).join("|");
    const counted49 = () => text49("#syl-count");
    const rows49 = () => [...view.querySelectorAll("#syl-list > li")].map((li) => ({
      word: li.querySelector(".syl-say").textContent, pinyin: li.querySelector(".syl-py").textContent,
      pill: (li.querySelector(".pill") || { textContent: "" }).textContent, meaning: li.querySelector(".syl-mean").textContent.trim(),
    }));
    state.lang = "en";
    state.examLevel = 6;
    delete state.syl;
    delete state.sylOpt;
    await loadSyllabusPages();
    await Promise.all(RES_LEVELS.map((key) => loadSyllabusLists(key)));
    Object.assign(sylView, { query: "", filter: "all", chars: "all" });
    const six49 = SYLLABUS_LISTS["6"].words;
    const [w0, w1, w2, w3] = six49.map((row) => row[0]);

    // 1. The lists themselves.
    const dataIssues49 = [];
    const noMeaning49 = { en: 0, id: 0 };
    RES_LEVELS.forEach((key) => {
      const list = SYLLABUS_LISTS[key];
      const level = SYLLABUS.levels[key];
      const words = list.words.map((row) => row[0]);
      const chars = list.chars.map((row) => row[0]);
      if (new Set(words).size !== words.length || !list.words.every((row) => /[\u4e00-\u9fff]/.test(row[0]) && typeof row[1] === "string" && row[1].length > 0)) {
        dataIssues49.push(`${key} words`);
      }
      if (key !== "7-9" && (words.length !== level.unique || list.words.filter(sylInDeck).length !== level.have)) {
        dataIssues49.push(`${key} coverage ${words.length} ${list.words.filter(sylInDeck).length}`);
      }
      if (!list.words.filter(sylInDeck).every((row) => {
        const deck = sylInfo(row).deck;
        return deck && deck.en && deck.id;
      })) {
        dataIssues49.push(`${key} deck words`);
      }
      if (chars.length !== level.chars || list.chars.filter((row) => row[2] === 1).length !== level.write || new Set(chars).size !== chars.length
        || !list.chars.every((row) => /^[\u4e00-\u9fff]$/.test(row[0]) && row[1] && (row.length === 2 || row[2] === 1))) {
        dataIssues49.push(`${key} characters ${chars.length}`);
      }
      if (list.grammar.length !== level.grammar || list.topics.length !== level.topics || list.tasks.reduce((sum, [, count]) => sum + count, 0) !== level.tasks
        || !list.topics.every((row) => row.length === 3 && row.every(Boolean) && level.areas.some(([first]) => first === row[0]))) {
        dataIssues49.push(`${key} grammar, topics or tasks`);
      }
      if (key !== "7-9") {
        for (const lang of ["en", "id"]) {
          state.lang = lang;
          noMeaning49[lang] += list.words.filter((row) => !sylInfo(row).meaning).length;
        }
        state.lang = "en";
      }
    });
    const size49 = (pick) => RES_LEVELS.map((key) => pick(SYLLABUS_LISTS[key])).join(",");
    const high49 = SYLLABUS_LISTS["7-9"].words;
    const everywhere49 = RES_LEVELS.flatMap((key) => SYLLABUS_LISTS[key].words);
    const printed49 = (word) => everywhere49.filter((row) => row[0] === word).map((row) => row[1]).join(",");
    const noPinyin49 = "恶帆凡犯妨肺氛奉辅肝".split("").map((char) => (SYLLABUS_LISTS["6"].chars.find((row) => row[0] === char) || [])[1]);
    check("Syllabus lists: all seven levels are in (300, 202, 506, 1,015, 1,631, 1,809 and 5,605 words, each once; characters to recognise and which of them to write by hand; grammar points, topics and tasks) and agree with the syllabus numbers; every word of HSK 1 to 6 has a meaning in Indonesian and in English, every word said to be in the decks is there, HSK 7–9 has a meaning for the 411 words the decks know, and the misprints of the source are set right",
      dataIssues49.length === 0 && size49((list) => list.words.length) === "300,202,506,1015,1631,1809,5605"
      && size49((list) => list.chars.length) === "246,125,284,441,431,413,1148" && size49((list) => list.chars.filter((row) => row[2] === 1).length) === "95,5,150,150,150,150,500"
      && size49((list) => list.grammar.length) === "70,78,96,95,70,50,134" && size49((list) => list.topics.length) === "30,34,54,77,72,68,92"
      && size49((list) => list.tasks.length) === "15,17,22,30,28,24,30"
      && noMeaning49.en === 0 && noMeaning49.id === 0
      && high49.filter((row) => row.length === 3 && row[2] === 0).length === 5194 && high49.filter(sylInDeck).length === 411
      && six49.filter((row) => !sylInDeck(row)).length === 706 && six49.filter((row) => !sylInDeck(row)).every((row) => row.length === 4 && row[2].length > 1 && row[3].length > 1)
      && printed49("线上") === "xiànshàng" && printed49("计划") === "jìhuà" && printed49("重量") === "zhòngliàng" && printed49("学位") === "xuéwèi"
      && SYLLABUS_LISTS["1"].words.some((row) => row[0] === "不客气") && !SYLLABUS_LISTS["1"].words.some((row) => row[0] === "客气")
      && noPinyin49.join(",") === "è,fān,fán,fàn,fáng,fèi,fēn,fèng,fǔ,gān",
      `${dataIssues49.join(" | ")} ${JSON.stringify(noMeaning49)} ${size49((list) => list.words.length)} ${printed49("线上")} ${printed49("计划")} ${printed49("重量")} ${printed49("学位")} ${noPinyin49.join(",")}`);

    // 2. The browser: the word list of HSK 6.
    const browserOk49 = await go49("exam/syllabus/6", () => view.querySelector("#syl-list > li"));
    const firstInfo49 = sylInfo(six49[0]);
    const secondInfo49 = sylInfo(six49[1]);
    const browser49 = {
      title: text49("h1"), back: view.querySelector(".back-link").getAttribute("href"), level: on49("level"), levels: view.querySelectorAll("[data-syl-level]").length,
      kinds: labels49("[data-syl-kind]"), kind: on49("kind"), count: counted49(), rows: rows49().length, first: rows49()[0], second: rows49()[1],
      cards: attr49("syl-to-cards"), site: attr49("syl-on-site"), pdf: attr49("syl-pdf"), next: attr49("syl-next-page"), prev: Boolean(document.getElementById("syl-prev-page")),
      source: text49(".syl-source") === st("source"),
    };
    const lastOk49 = await go49("exam/syllabus/6/words/37", () => counted49().includes("page 37 of 37"));
    const last49 = { rows: rows49().length, prev: attr49("syl-prev-page"), next: Boolean(document.getElementById("syl-next-page")) };
    const beyondOk49 = await go49("exam/syllabus/6/words/99", () => counted49().includes("page 37 of 37") && location.hash.endsWith("/99"));
    check("Syllabus browser: the page for HSK 6 opens on the word list (1,809 words, 50 a page, 37 pages) with the five lists and their sizes, the seven levels, each word with pinyin, meaning and where it comes from (the HSK 5 deck, or 'new' with a meaning of its own), links to the flashcards, to the same list on chinesemocktest.com and to the syllabus PDF; the last page holds the last 9 words and a page number that is too high shows the last page",
      browserOk49 && browser49.title === "HSK 3.0 syllabus" && browser49.back === "#exam/resources/6" && browser49.level === "6" && browser49.levels === 7
      && browser49.kinds === "Words 1,809|Characters 413|Grammar 50|Topics 68|Tasks 97" && browser49.kind === "words"
      && browser49.count === "1,809 words · page 1 of 37" && browser49.rows === 50
      && browser49.first.word === w0 && browser49.first.pinyin === six49[0][1] && browser49.first.pill === `HSK ${firstInfo49.deck.level} deck` && browser49.first.meaning === firstInfo49.meaning
      && browser49.second.word === "昂贵" && browser49.second.pill === "new" && browser49.second.meaning === secondInfo49.meaning && secondInfo49.meaning.includes("expensive")
      && browser49.cards === "#exam/cards/6" && browser49.site === "https://chinesemocktest.com/syllabus/HSK6#currentPage=1&type=vocabulary"
      && browser49.pdf === "https://chinesemocktest.com/public/pdf/new-hsk6-syllabus.pdf" && browser49.next === "#exam/syllabus/6/words/2" && !browser49.prev && browser49.source
      && lastOk49 && last49.rows === 9 && last49.prev === "#exam/syllabus/6/words/36" && !last49.next && beyondOk49,
      `${JSON.stringify(browser49)} ${lastOk49} ${JSON.stringify(last49)} ${beyondOk49}`);

    // 3. Search and the filter "Not in the decks".
    await go49("exam/syllabus/6/words/2", () => counted49().includes("page 2 of 37"));
    const search49 = (value) => {
      const box = document.getElementById("syl-search");
      box.focus();
      box.value = value;
      box.dispatchEvent(new Event("input", { bubbles: true }));
      return { count: counted49(), words: rows49().map((row) => row.word), focus: document.activeElement === box, hash: location.hash };
    };
    const byPinyin49 = search49("anggui");
    const byTone49 = search49("ángguì");
    const byMeaning49 = search49("expensive");
    const byOther49 = search49("mahal");
    const byHanzi49 = search49("昂");
    const exact49 = search49("昂贵");
    const nothing49 = search49("qqqq");
    const cleared49 = search49("");
    view.querySelector('[data-syl-filter="new"]').click();
    const fresh49 = { count: counted49(), on: on49("filter"), pills: [...new Set(rows49().map((row) => row.pill))].join(","), rows: rows49().length };
    view.querySelector('[data-syl-filter="all"]').click();
    check("Syllabus browser: the search finds a word by its pinyin without tones or with them, by its English or its Indonesian meaning and by a character, goes back to page 1, keeps the cursor in the search box and says so when nothing matches; 'Not in the decks' shows the 706 words of HSK 6 that Nadaku's decks lack",
      byPinyin49.words.includes("昂贵") && byPinyin49.words.length < 10 && byPinyin49.focus && byPinyin49.hash === "#exam/syllabus/6/words"
      && byTone49.words.includes("昂贵") && byMeaning49.words.includes("昂贵") && byOther49.words.includes("昂贵")
      && byHanzi49.words.length >= 1 && byHanzi49.words.every((word) => word.includes("昂"))
      && exact49.count === "1 word" && exact49.words.join() === "昂贵"
      && nothing49.count === "Nothing matches." && nothing49.words.length === 0 && cleared49.count === "1,809 words · page 1 of 37"
      && fresh49.count === "706 words · page 1 of 15" && fresh49.on === "new" && fresh49.pills === "new" && fresh49.rows === 50 && counted49() === "1,809 words · page 1 of 37",
      `${JSON.stringify(byPinyin49)} ${byTone49.words.length} ${byMeaning49.words.length} ${byOther49.words.length} ${byHanzi49.words.join("")} ${JSON.stringify(exact49)} ${nothing49.count} ${JSON.stringify(fresh49)}`);

    // 4. Marks in the list.
    const mark49 = (word) => [...view.querySelectorAll("[data-syl-mark]")].find((button) => button.dataset.sylMark === word);
    const shape49 = (word) => `${mark49(word).classList.contains("unknown") ? "unknown" : mark49(word).classList.contains("known") ? "known" : "none"}:${mark49(word).getAttribute("aria-label") === st({ unknown: "markUnknown", known: "markKnown", none: "markNone" }[mark49(word).classList.contains("unknown") ? "unknown" : mark49(word).classList.contains("known") ? "known" : "none"], { word })}`;
    const before49 = shape49(w0);
    mark49(w0).click();
    const once49 = `${shape49(w0)} ${state.syl["6"].unknown}|${state.syl["6"].known}`;
    const focus49 = document.activeElement === mark49(w0);
    mark49(w0).click();
    const twice49 = `${shape49(w0)} ${state.syl["6"].unknown}|${state.syl["6"].known}`;
    mark49(w0).click();
    const thrice49 = `${shape49(w0)} ${JSON.stringify(state.syl["6"])}`;
    mark49(w0).click();
    mark49(w1).click();
    mark49(w1).click();
    const filtered49 = {};
    for (const filter of ["unknown", "known", "unseen"]) {
      view.querySelector(`[data-syl-filter="${filter}"]`).click();
      filtered49[filter] = `${counted49()} ${rows49().length === 1 ? rows49()[0].word : rows49().length}`;
    }
    view.querySelector('[data-syl-filter="all"]').click();
    const kept49 = JSON.parse(localStorage.getItem(STORE_KEY) || "{}").syl;
    check("Syllabus browser: the mark of a word goes from not marked to 'don't know' to 'know' and back with a tap, says what it is and what a tap does, keeps the focus, is saved, and the filters 'Don't know', 'Know' and 'Not marked' show exactly those words",
      before49 === "none:true" && once49 === `unknown:true ${w0}|` && focus49 && twice49 === `known:true |${w0}` && thrice49 === 'none:true {"known":"","unknown":""}'
      && filtered49.unknown === `1 word ${w0}` && filtered49.known === `1 word ${w1}` && filtered49.unseen === "1,807 words · page 1 of 37 50"
      && kept49 && kept49["6"].unknown === w0 && kept49["6"].known === w1 && sylCounts("6").unseen === 1807,
      `${before49} ${once49} ${focus49} ${twice49} ${thrice49} ${JSON.stringify(filtered49)} ${JSON.stringify(kept49)}`);

    // 5. Characters: to recognise, and which of them to write by hand.
    const sixChars49 = SYLLABUS_LISTS["6"].chars;
    const charsOk49 = await go49("exam/syllabus/6/chars", () => view.querySelector(".syl-chars"));
    const charPage49 = () => ({ count: counted49(), shown: view.querySelectorAll(".syl-chars button").length, write: view.querySelectorAll(".syl-chars button.write").length,
      marks: view.querySelectorAll(".syl-chars button.write i").length, on: on49("chars"), segs: labels49("[data-syl-chars]"), note: text49("#syl-chars-note") });
    const chars49 = { ...charPage49(), say: view.querySelector(".syl-chars button").dataset.say, pinyin: view.querySelector(".syl-chars button span").textContent, next: attr49("syl-next-page"),
      site: attr49("syl-on-site") };
    view.querySelector('[data-syl-chars="write"]').click();
    const write49 = charPage49();
    await hash49("#exam/syllabus/6/chars/2", () => click49("syl-next-page"));
    route();
    const writeTwoOk49 = await wait49(() => counted49().includes("page 2 of 2"));
    const writeTwo49 = charPage49();
    view.querySelector('[data-syl-chars="all"]').click();
    const backToAll49 = `${location.hash} ${counted49()}`;
    const fourOk49 = await go49("exam/syllabus/6/chars/4", () => counted49().includes("page 4 of 4"));
    const four49 = charPage49().shown;
    const otherChars49 = {};
    for (const [key, start] of [["1", "246"], ["2", "125"], ["7-9", "1,148"]]) {
      await go49(`exam/syllabus/${key}/chars`, () => counted49().startsWith(`${start} `));
      otherChars49[key] = `${charPage49().segs} ${counted49()} ${text49("#syl-chars-note").includes(st("charsShared"))}`;
    }
    check("Syllabus browser: the characters of HSK 6 are the 413 to recognise, 120 a page, each with its reading and a tap to hear it; the 150 that are also on the handwriting list carry the mark 写 and can be shown alone; HSK 1 (246, of them 95 to write) and HSK 2 (125 and 5) say that they share one handwriting list of 100, HSK 7–9 has 1,148 and 500",
      charsOk49 && chars49.count === "413 characters · page 1 of 4" && chars49.shown === 120 && chars49.write === sixChars49.slice(0, 120).filter((row) => row[2] === 1).length && chars49.marks === chars49.write
      && chars49.on === "all" && chars49.segs === "To recognise 413|To write by hand 150" && chars49.note === st("charsNote", { n: "413", write: "150" })
      && chars49.say === sixChars49[0][0] && chars49.pinyin === sixChars49[0][1] && chars49.next === "#exam/syllabus/6/chars/2"
      && chars49.site === "https://chinesemocktest.com/syllabus/HSK6#currentPage=1&type=character"
      && write49.count === "150 characters · page 1 of 2" && write49.shown === 120 && write49.write === 120 && write49.on === "write"
      && writeTwoOk49 && writeTwo49.shown === 30 && writeTwo49.write === 30 && backToAll49 === "#exam/syllabus/6/chars 413 characters · page 1 of 4" && fourOk49 && four49 === 53
      && otherChars49["1"] === "To recognise 246|To write by hand 95 246 characters · page 1 of 3 true"
      && otherChars49["2"] === "To recognise 125|To write by hand 5 125 characters · page 1 of 2 true"
      && otherChars49["7-9"] === "To recognise 1,148|To write by hand 500 1,148 characters · page 1 of 10 false",
      `${JSON.stringify(chars49)} ${JSON.stringify(write49)} ${writeTwoOk49} ${JSON.stringify(writeTwo49)} ${backToAll49} ${four49} ${JSON.stringify(otherChars49)}`);

    // 6. Grammar, topics, tasks, and the way from list to list and level to level.
    const grammarOk49 = await go49("exam/syllabus/6/grammar", () => view.querySelector(".syl-grammar"));
    const grammar49 = { points: view.querySelectorAll(".syl-grammar > li").length, explained: view.querySelectorAll(".syl-grammar > li > .block").length,
      heads: view.querySelectorAll(".syl-head").length, last: Number(view.querySelector(".syl-grammar:last-of-type").getAttribute("start")) + view.querySelectorAll(".syl-grammar:last-of-type > li").length - 1,
      first: text49(".syl-grammar > li > .block"), site: attr49("syl-on-site") };
    const fiveOk49 = await go49("exam/syllabus/5/grammar", () => view.querySelectorAll(".syl-grammar > li").length === 70);
    const five49 = view.querySelectorAll(".syl-grammar > li > .block").length;
    const topicsOk49 = await go49("exam/syllabus/6/topics", () => view.querySelector(".syl-topics"));
    const topics49 = { topics: view.querySelectorAll(".syl-topic").length, areas: view.querySelectorAll(".syl-head").length, note: text49("#syl-body > p") };
    await hash49("#exam/syllabus/6/tasks", () => view.querySelector('[data-syl-kind="tasks"]').click());
    route();
    const tasksOk49 = await wait49(() => view.querySelector(".syl-tasks"));
    const tasks49 = { kinds: view.querySelectorAll(".syl-tasks > li").length, sum: [...view.querySelectorAll(".syl-tasks > li b")].reduce((sum, el) => sum + Number(el.textContent.replace(/\D/g, "")), 0), on: on49("kind") };
    await hash49("#exam/syllabus/7-9/tasks", () => view.querySelector('[data-syl-level="7-9"]').click());
    route();
    const highTasksOk49 = await wait49(() => on49("level") === "7-9" && view.querySelectorAll(".syl-tasks > li").length === 30);
    const highWordsOk49 = await go49("exam/syllabus/7-9/words", () => counted49().startsWith("5,605 "));
    const highWords49 = { count: counted49(), kinds: labels49("[data-syl-kind]"), site: attr49("syl-on-site"), pdf: attr49("syl-pdf"),
      note: text49("#syl-body").includes(st("wordsNoteHigh", { have: "411", all: "5,605" })), bare: rows49().filter((row) => row.meaning === st("noMeaning")).length,
      meant: rows49().filter((row) => row.pill.includes("deck")).length };
    check("Syllabus browser: HSK 6 lists its 50 grammar points under the headings of the syllabus, each with Nadaku's explanation (HSK 5 lists its 70 without), its 68 topics by area and its 24 kinds of task with 97 tasks; the list buttons and the level buttons lead on, and HSK 7–9 shows 5,605 words, with a meaning only where the decks have the word",
      grammarOk49 && grammar49.points === 50 && grammar49.explained === 50 && grammar49.heads >= 3 && grammar49.last === 50 && grammar49.first.length > 5
      && grammar49.site === "https://chinesemocktest.com/syllabus/HSK6#currentPage=1&type=grammar" && fiveOk49 && five49 === 0
      && topicsOk49 && topics49.topics === 68 && topics49.areas === SYLLABUS.levels["6"].areas.length && topics49.note === st("topicsNote", { n: 68, areas: topics49.areas })
      && tasksOk49 && tasks49.kinds === 24 && tasks49.sum === 97 && tasks49.on === "tasks" && highTasksOk49
      && highWordsOk49 && highWords49.count === "5,605 words · page 1 of 113" && highWords49.kinds === "Words 5,605|Characters 1,148|Grammar 134|Topics 92|Tasks 89"
      && highWords49.site === "https://chinesemocktest.com/syllabus/HSK7_9#currentPage=1&type=vocabulary" && highWords49.pdf === "https://chinesemocktest.com/public/pdf/new-hsk7-9-syllabus.pdf"
      && highWords49.note && highWords49.bare >= 1 && highWords49.bare + highWords49.meant === 50,
      `${JSON.stringify(grammar49)} ${five49} ${JSON.stringify(topics49)} ${JSON.stringify(tasks49)} ${highTasksOk49} ${JSON.stringify(highWords49)}`);

    // 7. The flashcards: know, don't know, back.
    delete state.syl;
    delete state.sylOpt;
    sylDeck = null;
    const cardsOk49 = await go49("exam/cards/6", () => view.querySelector("#syl-card #syl-word"));
    const card49 = () => ({
      word: text49("#syl-word"), pos: text49("#syl-pos"), answer: text49("#syl-answer"),
      buttons: ["syl-show", "syl-no", "syl-yes", "syl-next", "syl-back"].filter((id) => document.getElementById(id)).join(","),
      stats: ["unknown", "known", "unseen", "total"].map((id) => text49(`#syl-n-${id}`)).join("/"),
    });
    const start49 = { ...card49(), title: text49("h1"), level: on49("level"), pool: on49("pool"), order: on49("order"), site: attr49("syl-site-cards"), browse: attr49("syl-browse"),
      back: view.querySelector(".back-link").getAttribute("href"), progress: text49("#syl-progress"), bar: view.querySelector(".syl-stats .res-bar span").style.width };
    click49("syl-show");
    const shown49 = { ...card49(), say: attr49("syl-listen", "data-say") };
    click49("syl-yes");
    const second49 = card49();
    click49("syl-no");
    const missed49 = card49();
    sylAnswer(SYL_KNOWN);
    const stillMissed49 = card49().stats;
    click49("syl-next");
    const third49 = card49();
    click49("syl-back");
    const again49 = card49();
    click49("syl-yes");
    const changed49 = { ...card49(), known: state.syl["6"].known, unknown: state.syl["6"].unknown, progress: text49("#syl-progress") };
    check("Syllabus flashcards: HSK 6 starts with card 1 of 1,809 and asks whether the word is known; 'Show the answer' gives pinyin, meaning, where the word comes from and a button to hear it; 'Know' goes to the next card, 'Don't know' shows the answer first and then 'Next card'; one card back lets the answer be changed, and the four counts follow",
      cardsOk49 && start49.title === "Syllabus flashcards" && start49.word === w0 && start49.pos === "Card 1 of 1,809" && start49.answer === "" && start49.buttons === "syl-show,syl-no,syl-yes"
      && start49.stats === "0/0/1,809/1,809" && start49.level === "6" && start49.pool === "learn" && start49.order === "az" && start49.site === "https://chinesemocktest.com/flashcards/HSK6"
      && start49.browse === "#exam/syllabus/6/words" && start49.back === "#exam/resources/6" && start49.progress === "You know 0 of 1,809 words of HSK 6 (0%)." && start49.bar === "0%"
      && shown49.word === w0 && shown49.answer.includes(six49[0][1]) && shown49.answer.includes(firstInfo49.meaning) && shown49.answer.includes(`HSK ${firstInfo49.deck.level} deck`)
      && shown49.answer.includes("Listen") && shown49.say === w0 && shown49.buttons === "syl-no,syl-yes"
      && second49.word === w1 && second49.pos === "Card 2 of 1,809" && second49.answer === "" && second49.buttons === "syl-show,syl-no,syl-yes,syl-back" && second49.stats === "0/1/1,808/1,809"
      && missed49.word === w1 && missed49.answer.includes(six49[1][1]) && missed49.answer.includes(secondInfo49.meaning) && missed49.answer.includes("new")
      && missed49.buttons === "syl-next,syl-back" && missed49.stats === "1/1/1,807/1,809" && stillMissed49 === missed49.stats
      && third49.word === w2 && third49.pos === "Card 3 of 1,809" && third49.answer === ""
      && again49.word === w1 && again49.pos === "Card 2 of 1,809" && again49.buttons === "syl-show,syl-no,syl-yes,syl-back"
      && changed49.word === w2 && changed49.stats === "0/2/1,807/1,809" && changed49.known === `${w0} ${w1}` && changed49.unknown === "" && changed49.progress === "You know 2 of 1,809 words of HSK 6 (0%).",
      `${JSON.stringify(start49)} ${JSON.stringify(shown49)} ${JSON.stringify(second49)} ${JSON.stringify(missed49)} ${stillMissed49} ${JSON.stringify(third49)} ${JSON.stringify(again49)} ${JSON.stringify(changed49)}`);

    // 8. Which cards, in which order, and the end of a run.
    view.querySelector('[data-syl-pool="all"]').click();
    const poolAll49 = `${text49("#syl-pos")} ${text49("#syl-word")} ${state.sylOpt.pool} ${on49("pool")}`;
    view.querySelector('[data-syl-pool="unknown"]').click();
    const poolEmpty49 = text49("#syl-empty");
    sylSetMark("6", w2, SYL_UNKNOWN);
    sylSetMark("6", w3, SYL_UNKNOWN);
    view.querySelector('[data-syl-pool="learn"]').click();
    const poolLearn49 = `${text49("#syl-pos")} ${text49("#syl-word")}`;
    view.querySelector('[data-syl-pool="unknown"]').click();
    const poolUnknown49 = `${text49("#syl-pos")} ${text49("#syl-word")}`;
    click49("syl-yes");
    click49("syl-no");
    click49("syl-next");
    const done49 = { text: text49("#syl-done"), again: text49("#syl-again"), restart: Boolean(document.getElementById("syl-restart")), word: Boolean(document.getElementById("syl-word")) };
    click49("syl-again");
    const round49 = `${text49("#syl-pos")} ${text49("#syl-word")}`;
    click49("syl-yes");
    const doneAll49 = { text: text49("#syl-done"), again: Boolean(document.getElementById("syl-again")) };
    click49("syl-restart");
    const restarted49 = text49("#syl-empty");
    const straight49 = sylQueue("6", "all", "az");
    const mixed49 = sylQueue("6", "all", "shuffle", seededRng(7));
    const mixedAgain49 = sylQueue("6", "all", "shuffle", seededRng(7));
    const toLearn49 = sylQueue("6", "learn", "az");
    view.querySelector('[data-syl-order="shuffle"]').click();
    const order49 = `${state.sylOpt.order} ${on49("order")} ${sylOptions().pool}`;
    check("Syllabus flashcards: 'To learn' leaves out the words marked as known, 'Don't know only' holds just those, 'All' holds every word; a run ends with its result and offers the words still not known, then says when none is left; 'Shuffle' is a different order of the same cards, and the choice is remembered",
      poolAll49 === `Card 1 of 1,809 ${w0} all all` && poolEmpty49 === st("emptyUnknown") && poolLearn49 === `Card 1 of 1,807 ${w2}` && poolUnknown49 === `Card 1 of 2 ${w2}`
      && done49.text === "Cards: 2. Known: 1. Don't know: 1." && done49.again === "Go through the words I don't know (1)" && done49.restart && !done49.word
      && round49 === `Card 1 of 1 ${w3}` && doneAll49.text === "Cards: 1. Known: 1. Don't know: 0." && !doneAll49.again && restarted49 === st("emptyUnknown")
      && straight49.length === 1809 && straight49.every((at, index) => at === index) && mixed49.length === 1809 && new Set(mixed49).size === 1809
      && mixed49.join() !== straight49.join() && mixed49.join() === mixedAgain49.join() && toLearn49.length === 1805 && toLearn49[0] === 4
      && order49 === "shuffle shuffle unknown",
      `${poolAll49} | ${poolEmpty49} | ${poolLearn49} | ${poolUnknown49} | ${JSON.stringify(done49)} | ${round49} | ${JSON.stringify(doneAll49)} | ${restarted49} | ${mixed49.slice(0, 5)} ${toLearn49.length} | ${order49}`);

    // 9. My word list, the reviews, clearing the marks.
    const deckRows49 = six49.filter((row) => sylInfo(row).deck);
    const freshRow49 = six49.find((row) => !sylInDeck(row));
    const newCard49 = sylInfo(deckRows49[0]).deck.hanzi;
    const heldCard49 = sylInfo(deckRows49[1]).deck.hanzi;
    delete state.cards[newCard49];
    state.cards[heldCard49] = { s: 5, d: 5, reps: 2, lapses: 0, last: Date.now() - DAY, due: Date.now() + 30 * DAY };
    state.syl = { 6: { known: "", unknown: [deckRows49[0][0], deckRows49[1][0], freshRow49[0]].join(" ") } };
    state.sylOpt = {};
    sylStartDeck("6");
    renderSyllabusCards();
    const offer49 = { add: text49("#syl-add"), mine: text49("#syl-mine"), reset: text49("#syl-reset"), stats: card49().stats };
    click49("syl-add");
    const added49 = { fresh: Boolean(state.cards[newCard49]) && state.cards[newCard49].due <= Date.now(), held: state.cards[heldCard49].due <= Date.now() && state.cards[heldCard49].s === 5,
      none: state.cards[freshRow49[0]] === undefined, word: text49("#syl-word") };
    click49("syl-show");
    const inReviews49 = text49("#syl-answer").includes("in your reviews");
    await hash49("#exam/syllabus/6/words", () => click49("syl-mine"));
    route();
    const mineOk49 = await wait49(() => counted49().startsWith("3 words"));
    const mine49 = { on: on49("filter"), words: rows49().map((row) => row.word).sort().join(), expected: [deckRows49[0][0], deckRows49[1][0], freshRow49[0]].sort().join() };
    const backOk49 = await go49("exam/cards/6", () => document.getElementById("syl-reset"));
    click49("syl-reset");
    const sure49 = `${text49("#syl-reset")} ${sylMarks("6").size}`;
    click49("syl-reset");
    const wiped49 = { marks: sylMarks("6").size, entry: JSON.stringify(state.syl["6"]), stats: card49().stats, reset: Boolean(document.getElementById("syl-reset")), add: Boolean(document.getElementById("syl-add")),
      mine: text49("#syl-mine") };
    Object.assign(sylView, { query: "", filter: "all" });
    check("Syllabus flashcards: the words marked 'don't know' are 'My word list', which opens the browser on exactly those words; those that Nadaku's decks hold can be made due in the reviews (a new card is started, a card that exists keeps its memory, a word outside the decks is left alone) and then say 'in your reviews'; clearing the marks of a level takes two taps",
      offer49.add === "Add 2 of them to my Nadaku reviews" && offer49.mine === "My word list (3)" && offer49.reset === "Clear the marks of HSK 6" && offer49.stats === "3/0/1,806/1,809"
      && added49.fresh && added49.held && added49.none && added49.word === deckRows49[0][0] && inReviews49
      && mineOk49 && mine49.on === "unknown" && mine49.words === mine49.expected && backOk49
      && sure49 === "Tap again to clear 3 marks 3" && wiped49.marks === 0 && wiped49.entry === '{"known":"","unknown":""}' && wiped49.stats === "0/0/1,809/1,809" && !wiped49.reset && !wiped49.add
      && wiped49.mine === "My word list (0)",
      `${JSON.stringify(offer49)} ${JSON.stringify(added49)} ${inReviews49} ${mineOk49} ${JSON.stringify(mine49)} ${sure49} ${JSON.stringify(wiped49)}`);

    // 10. The keys.
    const press49 = (key, target = document.body, more = {}) => target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...more }));
    const keys49 = [];
    const note49 = () => keys49.push(`${text49("#syl-pos").split(" ")[1]}${document.getElementById("syl-answer") ? "+" : ""}:${card49().stats.split("/").slice(0, 2).join("/")}`);
    for (const key of [" ", "ArrowRight", "1", "ArrowLeft", " ", "ArrowLeft", "Enter", "2"]) {
      press49(key);
      note49();
    }
    const typing49 = document.createElement("input");
    view.appendChild(typing49);
    press49("2", typing49);
    typing49.remove();
    press49("2", document.body, { ctrlKey: true });
    note49();
    await go49("exam/syllabus/6", () => view.querySelector("#syl-list > li"));
    press49("2");
    press49("1");
    const offPage49 = `${sylMarks("6").size} ${sylDeck.pos}`;
    check("Syllabus flashcards: the keys work (Space shows the answer and goes on after a 'don't know', → or 2 = know, ← or 1 = don't know, Enter goes on), not while typing in a field, not with Ctrl, and not on another page",
      keys49.join(" ") === "1+:0/0 2:0/1 2+:1/1 2+:1/1 3:1/1 3+:2/1 4:2/1 5:2/2 5:2/2" && offPage49 === "4 4" && text49(".syl-source") === st("source"),
      `${keys49.join(" ")} | ${offPage49}`);

    // 11. HSK 7–9, the level buttons, the address without a level.
    await go49("exam/cards/6", () => view.querySelector("#syl-card #syl-word"));
    await hash49("#exam/cards/7-9", () => view.querySelector('[data-syl-level="7-9"]').click());
    route();
    const highCardsOk49 = await wait49(() => text49("#syl-n-total") === "5,605");
    const bare49 = high49.findIndex((row) => row.length === 3 && row[2] === 0);
    sylDeck.pos = bare49;
    sylDeck.shown = true;
    renderSyllabusCards();
    const highCard49 = { key: sylDeck.key, word: text49("#syl-word"), answer: text49("#syl-answer"), pills: view.querySelectorAll("#syl-answer .pill").length,
      note: text49(".syl-source").includes(st("cardsNoteHigh")), site: attr49("syl-site-cards"), progress: text49("#syl-progress") };
    state.examLevel = 4;
    const ownOk49 = await go49("exam/cards", () => text49("#syl-n-total") === "1,015");
    const own49 = `${on49("level")} ${sylDeck.key} ${sylDeck.pos} ${text49("#syl-pos")} ${attr49("syl-mine")}`;
    state.examLevel = 6;
    check("Syllabus flashcards: HSK 7–9 opens from the level buttons with its 5,605 words, and a word Nadaku has no meaning for shows its pinyin and says where the meaning is; the address without a level opens the learner's exam level with a deck of its own",
      highCardsOk49 && highCard49.key === "7-9" && highCard49.word === high49[bare49][0] && highCard49.answer.includes(high49[bare49][1]) && highCard49.answer.includes(st("noMeaning")) && highCard49.pills === 0
      && highCard49.note && highCard49.site === "https://chinesemocktest.com/flashcards/HSK7_9" && highCard49.progress === "You know 0 of 5,605 words of HSK 7–9 (0%)."
      && ownOk49 && own49 === "4 4 0 Card 1 of 1,015 #exam/syllabus/4/words",
      `${highCardsOk49} ${JSON.stringify(highCard49)} ${ownOk49} ${own49}`);

    // 12. Indonesian.
    state.lang = "id";
    state.syl = {};
    const idCardsOk49 = await go49("exam/cards/6", () => text49("h1") === SYL_TEXT.id.cardsTitle && text49("#syl-n-total") === "1.809");
    sylDeck.pos = 1;
    sylDeck.shown = true;
    renderSyllabusCards();
    const idCard49 = { yes: text49("#syl-yes"), no: text49("#syl-no"), answer: text49("#syl-answer"), pos: text49("#syl-pos"), pools: labels49("[data-syl-pool]"), progress: text49("#syl-progress") };
    const idListOk49 = await go49("exam/syllabus/6/grammar", () => text49("h1") === SYL_TEXT.id.title && view.querySelector(".syl-grammar"));
    const idList49 = { kinds: labels49("[data-syl-kind]"), first: text49(".syl-grammar > li > .block"), cards: text49("#syl-to-cards") };
    state.lang = "en";
    const textGaps49 = ["id", "en"].flatMap((lang) => Object.keys(SYL_TEXT[lang === "id" ? "en" : "id"]).filter((key) => !SYL_TEXT[lang][key]).map((key) => `${lang} ${key}`));
    const sameText49 = Object.keys(SYL_TEXT.en).filter((key) => SYL_TEXT.en[key].length > 12 && SYL_TEXT.en[key] === SYL_TEXT.id[key]);
    check("Syllabus browser and flashcards: both read in Indonesian (titles, buttons, counts with Indonesian digits, the meaning of a new word, the explanations of the HSK 6 grammar), and every text exists in both languages",
      idCardsOk49 && idCard49.yes === "Tahu" && idCard49.no === "Belum tahu" && idCard49.answer.includes("mahal") && idCard49.answer.includes("baru") && idCard49.pos === "Kartu 2 dari 1.809"
      && idCard49.pools === "Untuk dipelajari|Belum ditandai|Hanya yang belum tahu|Semua" && idCard49.progress === "Kamu tahu 0 dari 1.809 kata HSK 6 (0%)."
      && idListOk49 && idList49.kinds === "Kata 1.809|Aksara 413|Tata bahasa 50|Topik 68|Tugas 97" && idList49.first.length > 5 && idList49.first !== grammar49.first && idList49.cards === "Kartu kata HSK 6"
      && textGaps49.length === 0 && sameText49.length === 0 && Object.keys(SYL_TEXT.en).length >= 85,
      `${JSON.stringify(idCard49)} ${JSON.stringify(idList49)} ${textGaps49.join(", ")} ${sameText49.join(", ")} ${Object.keys(SYL_TEXT.en).length}`);

    // 13. The resources page: the way to both pages, the handwriting row, the PDF library.
    const resOk49 = await go49("exam/resources/6", () => view.querySelector(".res-pdfs") && text49("h1") === RES_TEXT.en.title && text49("#res-items") === "82");
    const pdfs49 = [...view.querySelectorAll("[data-res-pdfs] a")];
    const res49 = { cards: attr49("res-to-cards"), list: attr49("res-to-syllabus"), chars: text49('[data-res-new="chars"]'), write: text49('[data-res-new="write"]'),
      writeUpTo: view.querySelector('[data-res-new="write"]').nextElementSibling.textContent, charsUpTo: view.querySelector('[data-res-new="chars"]').nextElementSibling.textContent,
      note: text49(".res-syllabus").includes(rt("syllabusNote")), pdfs: ["syllabus", "mock", "workbook"].map((kind) => view.querySelectorAll(`[data-res-pdfs="${kind}"] a`).length).join("/"),
      safe: pdfs49.every((a) => /^https:\/\/chinesemocktest\.com\/public\/pdf\/[a-z0-9-]+\.pdf$/.test(a.href) && a.target === "_blank" && a.rel.includes("noopener") && a.textContent.trim().length > 10),
      unique: new Set(pdfs49.map((a) => a.href)).size, official: view.querySelectorAll('.res-other a[href*="xinban-hsk-v3-kaoshi-dagang"]').length };
    const resHighOk49 = await go49("exam/resources/7-9", () => text49("#res-items") === "91");
    const resHigh49 = { cards: attr49("res-to-cards"), list: attr49("res-to-syllabus"), chars: text49('[data-res-new="chars"]'), write: text49('[data-res-new="write"]'),
      site: [...view.querySelectorAll("#res-mock-links a")].map((a) => a.href).filter((href) => /\/(syllabus|flashcards)\/HSK/.test(href)).join(" ") };
    check("Syllabus and resources: each level's page leads to its flashcards and its lists, counts the characters as the syllabus does (HSK 6: 413 to recognise, 150 of them to write by hand; 2,099 and 700 up to here), lists the 19 PDFs of chinesemocktest.com (7 syllabuses, 7 printable mock exams, 5 workbooks) and the official syllabus as one PDF, and the HSK 7–9 links use the address the site uses",
      resOk49 && res49.cards === "#exam/cards/6" && res49.list === "#exam/syllabus/6" && res49.chars === "413" && res49.write === "150" && res49.charsUpTo === "1,940" && res49.writeUpTo === "700"
      && res49.note && res49.pdfs === "7/7/5" && res49.safe && res49.unique === 19 && res49.official === 1
      && resHighOk49 && resHigh49.cards === "#exam/cards/7-9" && resHigh49.list === "#exam/syllabus/7-9" && resHigh49.chars === "1,148" && resHigh49.write === "500"
      && resHigh49.site === "https://chinesemocktest.com/syllabus/HSK7_9 https://chinesemocktest.com/flashcards/HSK7_9",
      `${JSON.stringify(res49)} ${resHighOk49} ${JSON.stringify(resHigh49)}`);

    // 14. The way in from the Exam page, the offline cache, two devices.
    const chipOk49 = await go49("exam", () => document.getElementById("jump-cards"));
    const chip49 = `${attr49("jump-cards")} ${text49("#jump-cards")} ${EXAM_TEXT.id.jumpCards}`;
    const worker49 = await (await fetch("sw.js")).text();
    const cached49 = (worker49.match(/const CORE_FILES = \[([\s\S]*?)\];/) || ["", ""])[1];
    const files49 = ["exam_syllabus.js", ...RES_LEVELS.map((key) => `syllabus/hsk${key}.js`)];
    const there49 = await Promise.all(files49.map(async (file) => (await fetch(file)).ok));
    const phone49 = { touched: 2, syl: { 4: { known: "", unknown: "" }, 6: { known: "甲", unknown: "" } } };
    const laptop49 = { touched: 1, syl: { 4: { known: "戊", unknown: "" }, 5: { known: "乙", unknown: "丙" }, 6: { known: "", unknown: "丁" } } };
    const synced49 = JSON.stringify(mergeStates(phone49, laptop49).syl);
    const syncedBack49 = JSON.stringify(mergeStates(laptop49, phone49).syl);
    check("Syllabus browser and flashcards: the Exam page has a chip 'Syllabus flashcards' ('Kartu kata silabus'), the page's file and the seven lists are in the offline cache list and can be fetched, and when two devices sync, the marks of each level come from the device used last (a cleared level stays cleared) while a level only the other device has studied is kept",
      chipOk49 && chip49 === "#exam/cards Syllabus flashcards Kartu kata silabus"
      && files49.every((file) => cached49.includes(`"${file}"`)) && there49.every(Boolean)
      && synced49 === '{"4":{"known":"","unknown":""},"5":{"known":"乙","unknown":"丙"},"6":{"known":"甲","unknown":""}}' && synced49 === syncedBack49
      && !("syl" in mergeStates({ touched: 1 }, { touched: 2 })),
      `${chip49} ${files49.filter((file) => !cached49.includes(`"${file}"`)).join(",")} ${there49.join(",")} ${synced49} ${syncedBack49}`);

    Object.assign(sylView, { query: "", filter: "all", chars: "all" });
    sylDeck = null;
    document.body.classList.remove("exam-focus", "hskk-on");
    stopAudio();
    state = JSON.parse(keep49);
    saveState();
    location.hash = "exam";
    route();
    await wait49(() => view.querySelector(".hskk-card"));
  }

  // ---------- v50: "My word score" (#exam/level) and the flashcards of the words without a mark ----------
  {
    const keep50 = JSON.stringify(state);
    const wait50 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    const go50 = async (hash, ready) => {
      const target = `#${hash}`;
      if (location.hash !== target) {
        await new Promise((resolve) => {
          const done = () => {
            window.removeEventListener("hashchange", done);
            resolve();
          };
          window.addEventListener("hashchange", done);
          setTimeout(done, 3000);
          location.hash = target;
        });
      }
      route();
      return wait50(ready);
    };
    const text50 = (selector) => (view.querySelector(selector) || { textContent: "" }).textContent.replace(/\s+/g, " ").trim();
    const states50 = () => [...view.querySelectorAll("[data-lvl-state]")].map((el) => el.dataset.lvlState[0]).join("");
    const words50 = (key) => SYLLABUS_LISTS[key].words.map((row) => row[0]);
    // The marks of a level: the first `known` words known, the next `unknown` words not known, the rest without a mark.
    const mark50 = (key, known, unknown = 0) => {
      const words = words50(key);
      state.syl = state.syl || {};
      state.syl[key] = { known: words.slice(0, known).join(" "), unknown: words.slice(known, known + unknown).join(" ") };
    };
    const drawn50 = () => {
      renderMyLevel();
      const el = document.getElementById("lvl-verdict");
      return { verdict: text50("#lvl-verdict"), sure: el.dataset.sure, possible: el.dataset.possible, why: text50("#lvl-why"), six: text50("#lvl-six"), all: text50("#lvl-all"), next: text50("#lvl-next"), states: states50() };
    };
    state.lang = "en";
    delete state.syl;
    delete state.sylOpt;
    await loadSyllabusPages();
    sylDeck = null;

    // 1. No marks at all.
    const pageOk50 = await go50("exam/level", () => document.getElementById("lvl-list"));
    const empty50 = drawn50();
    const rows50 = view.querySelectorAll("#lvl-list > li").length;
    check("My word score: the page #exam/level lists the seven levels with their 11,068 words (5,463 up to HSK 6); with no marks nothing is called unknown: the level is not settled, anything up to HSK 7–9 is possible, and the next step is HSK 1",
      pageOk50 && rows50 === 7 && empty50.sure === "0" && empty50.possible === "7" && empty50.verdict === "Not settled yet: anything up to HSK 7–9 is possible."
      && empty50.why === "11,068 words up to HSK 7–9 have no mark yet. Mark them to narrow this down."
      && empty50.six === "HSK 1 to 6: 0 of 5,463 words known (0%)" && empty50.all === "All levels: 0 of 11,068 words known (0%)"
      && empty50.next === "Next step: HSK 1: 300 words are not marked. You need 240 more known words to reach it." && empty50.states === "ooooooo",
      JSON.stringify(empty50));

    // 2. The rule: 80% of a level and of every level below it.
    mark50("1", 300);
    mark50("2", 162, 40);
    mark50("3", 300, 206);
    const two50 = drawn50();
    mark50("2", 161, 41);
    const one50 = drawn50();
    mark50("2", 162, 40);
    mark50("3", 300);
    const range50 = drawn50();
    mark50("3", 0, 102);
    const capped50 = drawn50();
    check("My word score: a level is reached with 80% of its words known and every level below it reached (162 of the 202 words of HSK 2 reach it, 161 do not); words marked 'don't know' close a level, words without a mark only leave it open, so the page says 'at least' and 'at most'",
      two50.verdict === "Your marks reach HSK 2." && two50.sure === "2" && two50.possible === "2" && two50.states === "rrmmmmm" && two50.why === ""
      && two50.six === "HSK 1 to 6: 762 of 5,463 words known (13%)" && two50.all === "All levels: 762 of 11,068 words known (6%)"
      && two50.next === "Next step: HSK 3: every word is marked, and 105 more known words are needed to reach it. Learn the words you don't know."
      && one50.verdict === "Your marks reach HSK 1." && one50.states === "rmmmmmm"
      && range50.verdict === "At least HSK 2, at most HSK 7–9." && range50.states === "rrooooo" && range50.why === "10,266 words up to HSK 7–9 have no mark yet. Mark them to narrow this down."
      && range50.next === "Next step: HSK 3: 206 words are not marked. You need 105 more known words to reach it."
      && capped50.verdict === "Your marks reach HSK 2." && capped50.states === "rrmmmmm",
      `${JSON.stringify(two50)} ${JSON.stringify(one50)} ${JSON.stringify(range50)} ${JSON.stringify(capped50)}`);

    // 3. From a level's row to the cards of its unmarked words.
    mark50("3", 300, 6);
    renderMyLevel();
    const button50 = text50('[data-lvl-check="3"]');
    const againButton50 = text50('[data-lvl-again="3"]');
    view.querySelector('[data-lvl-check="3"]').click();
    route();
    const cardsOk50 = await wait50(() => location.hash === "#exam/cards/3" && document.getElementById("syl-card") && sylDeck && sylDeck.key === "3");
    const marks50 = sylMarks("3");
    const queue50 = (sylDeck ? sylDeck.queue : []).map((index) => SYLLABUS_LISTS["3"].words[index][0]);
    const unmarked50 = queue50.every((word) => !marks50.has(word));
    const pools50 = [...view.querySelectorAll("[data-syl-pool]")].map((el) => el.textContent.trim()).join("|");
    const poolOn50 = (view.querySelector("[data-syl-pool].on") || { dataset: {} }).dataset.sylPool;
    const firstWord50 = text50("#syl-word");
    document.getElementById("syl-yes").click();
    const afterYes50 = { known: sylCounts("3").known, pos: text50("#syl-pos"), link: (document.getElementById("syl-score") || { getAttribute: () => "" }).getAttribute("href") };
    mark50("3", 300, 206);
    sylStartDeck("3");
    renderSyllabusCards();
    const allMarked50 = text50("#syl-empty");
    state.lang = "id";
    renderSyllabusCards();
    const idPools50 = [...view.querySelectorAll("[data-syl-pool]")].map((el) => el.textContent.trim()).join("|");
    state.lang = "en";
    check("My word score: 'Check the 200 not marked' opens the flashcards of that level with the new choice 'Not marked', which holds exactly the words without a mark; answering 'Know' raises the count, the cards page links back to the score, and when every word has a mark the cards say so",
      button50 === "Check the 200 not marked" && againButton50 === "Go through the 6 I don't know" && cardsOk50 && poolOn50 === "unseen" && queue50.length === 200 && unmarked50
      && pools50 === "To learn|Not marked|Don't know only|All" && idPools50 === "Untuk dipelajari|Belum ditandai|Hanya yang belum tahu|Semua"
      && firstWord50 === queue50[0] && afterYes50.known === 301 && afterYes50.pos === "Card 2 of 200" && afterYes50.link === "#exam/level"
      && allMarked50 === "Every word of this level has a mark.",
      `${button50} | ${againButton50} | ${cardsOk50} ${poolOn50} ${queue50.length} ${unmarked50} | ${pools50} | ${idPools50} | ${firstWord50} ${JSON.stringify(afterYes50)} | ${allMarked50}`);

    // 4. Indonesian, the way in from the Exam page, the offline cache.
    state.lang = "id";
    mark50("3", 300);
    const idOk50 = await go50("exam/level", () => document.getElementById("lvl-list"));
    const id50 = drawn50();
    const idTitle50 = text50("h1");
    state.lang = "en";
    const chipOk50 = await go50("exam", () => document.getElementById("jump-level"));
    const chip50 = `${document.getElementById("jump-level").getAttribute("href")} ${text50("#jump-level")} ${EXAM_TEXT.id.jumpLevel}`;
    const worker50 = await (await fetch("sw.js")).text();
    const cached50 = (worker50.match(/const CORE_FILES = \[([\s\S]*?)\];/) || ["", ""])[1];
    const there50 = (await fetch("exam_level.js")).ok;
    const missing50 = Object.keys(LVL_TEXT.en).filter((key) => !LVL_TEXT.id[key] || LVL_TEXT.id[key] === LVL_TEXT.en[key]).filter((key) => key !== "exact");
    check("My word score: the page is in Indonesian too ('Skor kataku', every sentence translated), the Exam page has the chip 'My word score' ('Skor kataku'), and the page's file is in the offline cache list and can be fetched",
      idOk50 && idTitle50 === "Skor kataku" && id50.verdict === "Paling rendah HSK 2, paling tinggi HSK 7–9." && id50.six === "HSK 1 sampai 6: 762 dari 5.463 kata sudah tahu (13%)"
      && id50.next === "Langkah berikutnya: HSK 3: 206 kata belum ditandai. Perlu 105 kata tahu lagi untuk mencapainya."
      && chipOk50 && chip50 === "#exam/level My word score Skor kataku" && cached50.includes('"exam_level.js"') && there50 && missing50.length === 0,
      `${idOk50} ${idTitle50} ${JSON.stringify(id50)} ${chip50} ${cached50.includes('"exam_level.js"')} ${there50} ${missing50.join(",")}`);

    sylDeck = null;
    state = JSON.parse(keep50);
    saveState();
    location.hash = "exam";
    route();
    await wait50(() => view.querySelector(".hskk-card"));
  }

  // ---------- v51: the official HSK 3.0 sample papers inside the app (#exam/official) ----------
  {
    const keep51 = JSON.stringify(state);
    const wait51 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    const go51 = async (hash, ready) => {
      const target = `#${hash}`;
      if (location.hash !== target) {
        await new Promise((resolve) => {
          const done = () => {
            window.removeEventListener("hashchange", done);
            resolve();
          };
          window.addEventListener("hashchange", done);
          setTimeout(done, 3000);
          location.hash = target;
        });
      }
      route();
      return wait51(ready);
    };
    const text51 = (selector) => (view.querySelector(selector) || { textContent: "" }).textContent.replace(/\s+/g, " ").trim();
    const count51 = (selector) => view.querySelectorAll(selector).length;
    state.lang = "en";
    delete state.officialDrafts;
    delete state.officialRuns;
    await loadScriptOnce("exam_official.js", "renderOfficial");
    // A store of its own, so a test run in the learner's own browser never touches the files they loaded.
    offDbName = "nadaku-official-test";
    offDbOpen = null;
    offFiles = null;
    await offRemoveFiles();

    // 1. The answer sheets against the cover pages and the keys.
    const sheetProblems51 = [];
    for (const [level, sheet] of Object.entries(OFFICIAL_SHEETS)) {
      let next = 1;
      for (const [section, from, to, type] of sheet.parts) {
        if (from !== next || to < from || !sheet.minutes[section]) {
          sheetProblems51.push(`${level}: part ${from}-${to}`);
        }
        next = to + 1;
        for (let n = from; n <= to; n += 1) {
          const letter = sheet.key[n - 1] || "";
          const lettered = !["char", "short", "sentence", "essay"].includes(type);
          const options = type === "judge" ? "YNO" : type;
          const fine = type === "essay" ? !letter && !sheet.text[n]
            : lettered ? (letter === "." ? Boolean(sheet.text[n]) : options.includes(letter) && letter !== "" && !sheet.text[n])
              : Boolean(sheet.text[n]) && !letter;
          if (!fine) {
            sheetProblems51.push(`${level}: question ${n}`);
          }
        }
      }
      if (next - 1 !== (level === "7-9" ? 84 : sheet.items)) {
        sheetProblems51.push(`${level}: ends at ${next - 1}`);
      }
    }
    const counted51 = OFF_LEVELS.map((level) => offScore(level).total).join(" ");
    const items51 = OFF_LEVELS.map((level) => `${OFFICIAL_SHEETS[level].items}/${OFFICIAL_SHEETS[level].total}`).join(" ");
    const two51 = OFFICIAL_SHEETS["2"];
    check("Official sample papers: the answer sheets of the seven levels follow the cover pages (40, 60, 70, 70, 72, 82 and 91 questions; 40 to 200 minutes), their parts follow each other without a gap, every answer of the key is one of the choices of its part, and the HSK 6 key is the official one (80 letters, two writing tasks not counted). The HSK 2 writing answers sit at questions 51 to 60, where the paper has them",
      sheetProblems51.length === 0 && items51 === "40/40 60/60 70/83 70/85 72/110 82/125 91/200" && counted51 === "40 60 70 69 70 80 80"
      && OFFICIAL_SHEETS["6"].key === "DBABADCDADACACCCACBCCDDCABADDCCCBBDBAADBBCDBCBABCDBFECDFADBEABDDABCBBCACABDDCDAA"
      && two51.key.slice(50) === "BDCAF" && [56, 57, 58, 59, 60].map((n) => two51.text[n]).join("") === "的可好学洗",
      `${sheetProblems51.slice(0, 6).join("; ")} | ${items51} | ${counted51} | ${two51.key.slice(50)}`);

    // 2. Marking.
    const marks51 = [
      offMark("6", 1, "D"), offMark("6", 1, "A"), offMark("6", 1, ""), offMark("6", 81, "很长的作文"),
      offMark("3", 61, "方"), offMark("3", 61, "万"), offMark("3", 66, " 姐姐羽毛球打得很好 "), offMark("3", 67, "我饱了"), offMark("3", 67, "我饱了", { 67: 1 }),
      offMark("7-9", 1, "N"), offMark("7-9", 3, "N"), offMark("7-9", 14, "激光"), offMark("7-9", 67, "中原地区"), offMark("7-9", 67, "黄河"), offQuestion("7-9", 14).kind, offQuestion("7-9", 13).kind,
    ].join(" ");
    const mixed51 = offScore("3", { 1: "B", 2: "A", 61: "方", 66: "姐姐羽毛球打得很好。", 67: "我饱了" }, { 67: 1 });
    check("Official sample papers, marking: a choice is right when it is the letter of the key, a character when it is the character of the key, a sentence when it equals the reference without its punctuation; another sentence waits for the learner's own mark, and a short answer of HSK 7–9 is right with either of the key's wordings. Writing tasks are never counted and a blank is not right",
      marks51 === "right wrong blank open right wrong right self right right wrong right right self short choice"
      && mixed51.right === 4 && mixed51.total === 70 && mixed51.sections.listening.right === 1 && mixed51.sections.writing.right === 3,
      `${marks51} | ${mixed51.right}/${mixed51.total}`);

    // 3. The package: a small ZIP built like CTI's (names in GBK with the UTF-8 name in an extra field, stored and deflated files).
    const utf51 = (text) => new TextEncoder().encode(text);
    const gbkPaper51 = new Uint8Array([72, 83, 75, 47, 72, 83, 75, 163, 168, 193, 249, 188, 182, 163, 169, 209, 249, 190, 237, 46, 112, 100, 102]);
    const gbkAudio51 = new Uint8Array([72, 83, 75, 47, 210, 244, 198, 181, 47, 72, 83, 75, 163, 168, 193, 249, 188, 182, 163, 169, 209, 249, 190, 237, 46, 109, 112, 51]);
    const extraName51 = (name) => {
      const bytes = utf51(name);
      const extra = new Uint8Array(9 + bytes.length);
      new DataView(extra.buffer).setUint16(0, 0x7075, true);
      new DataView(extra.buffer).setUint16(2, 5 + bytes.length, true);
      extra[4] = 1;
      extra.set(bytes, 9);
      return extra;
    };
    const deflate51 = async (bytes) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer());
    const zip51 = async (entries) => {
      const chunks = [];
      const central = [];
      let offset = 0;
      for (const entry of entries) {
        const data = entry.deflate ? await deflate51(entry.data) : entry.data;
        const extra = entry.extra || new Uint8Array(0);
        const local = new Uint8Array(30 + entry.name.length + extra.length);
        const lv = new DataView(local.buffer);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(6, entry.flags || 0, true);
        lv.setUint16(8, entry.deflate ? 8 : 0, true);
        lv.setUint32(18, data.length, true);
        lv.setUint32(22, entry.data.length, true);
        lv.setUint16(26, entry.name.length, true);
        lv.setUint16(28, extra.length, true);
        local.set(entry.name, 30);
        local.set(extra, 30 + entry.name.length);
        const dir = new Uint8Array(46 + entry.name.length + extra.length);
        const dv = new DataView(dir.buffer);
        dv.setUint32(0, 0x02014b50, true);
        dv.setUint16(8, entry.flags || 0, true);
        dv.setUint16(10, entry.deflate ? 8 : 0, true);
        dv.setUint32(20, data.length, true);
        dv.setUint32(24, entry.data.length, true);
        dv.setUint16(28, entry.name.length, true);
        dv.setUint16(30, extra.length, true);
        dv.setUint32(42, offset, true);
        dir.set(entry.name, 46);
        dir.set(extra, 46 + entry.name.length);
        chunks.push(local, data);
        central.push(dir);
        offset += local.length + data.length;
      }
      const dirSize = central.reduce((sum, part) => sum + part.length, 0);
      const end = new Uint8Array(22);
      const ev = new DataView(end.buffer);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(8, entries.length, true);
      ev.setUint16(10, entries.length, true);
      ev.setUint32(12, dirSize, true);
      ev.setUint32(16, offset, true);
      return new File([...chunks, ...central, end], "HSK3.0.zip");
    };
    const paperText51 = `%PDF-1.4 ${"the sample paper of the test ".repeat(40)}`;
    const audioBytes51 = new Uint8Array(3000).map((unused, index) => (index * 7) % 251);
    const pack51 = await zip51([
      { name: utf51("HSK/"), data: new Uint8Array(0) },
      { name: gbkPaper51, extra: extraName51("HSK/HSK（六级）样卷.pdf"), data: utf51(paperText51), deflate: true },
      { name: gbkAudio51, data: audioBytes51 },
      { name: utf51("HSK/HSK（六级）样卷答案.pdf"), flags: 0x800, data: utf51("%PDF-1.4 key"), deflate: true },
      { name: utf51("HSK口语/HSK（六级）口语样卷.pdf"), flags: 0x800, data: utf51("%PDF-1.4 speaking") },
      { name: utf51("HSK口语/HSK（六级）口语样卷.mp3"), flags: 0x800, data: audioBytes51.slice(0, 500), deflate: true },
      { name: utf51("HSK/音频/HSK（七—九级）样卷口试.mp3"), flags: 0x800, data: audioBytes51.slice(0, 200) },
      { name: utf51("readme.txt"), flags: 0x800, data: utf51("not a paper") },
    ]);
    const names51 = (await offZipEntries(pack51)).map((entry) => entry.name).join(" | ");
    const steps51 = [];
    const saved51 = await offImport([pack51, new File([audioBytes51.slice(0, 100)], "HSK（二级）样卷.mp3")], (key, fill) => steps51.push(`${key}${fill.done || ""}`));
    await offLoadFiles();
    const ids51 = Object.keys(offFiles).sort().join(" ");
    const paperBack51 = await offFile("6", "paper").blob.text();
    const audioBack51 = new Uint8Array(await offFile("6", "audio").blob.arrayBuffer());
    const types51 = `${offFile("6", "paper").blob.type} ${offFile("6", "audio").blob.type} ${offFile("6", "paper").name}`;
    const kinds51 = ["HSK（一级）样卷.pdf", "x/HSK（七—九级）样卷听力.mp3", "HSK（七-九级）样卷答案.pdf", "HSK（三级）口语样卷.mp3", "HSK 6 answer key.pdf", "HSK3.0.zip", "notes.pdf", "HSK（六级）样卷.docx"]
      .map((name) => {
        const what = offClassify(name);
        return what ? `${what.level}/${what.kind}` : "-";
      }).join(" ");
    const refuse51 = async (files) => {
      try {
        await offImport(files);
        return "saved";
      } catch (error) {
        return error.message;
      }
    };
    const refused51 = `${await refuse51([new File(["this is not a zip file"], "HSK3.0.zip")])} ${await refuse51([new File(["text"], "notes.pdf")])}`;
    check("Official sample papers, the package: Nadaku reads the ZIP itself (the file list at its end, names stored in GBK or UTF-8, stored and deflated files), keeps each paper, key and audio on the device under its level, and gives the same bytes back; single PDF and MP3 files with the level in their name work too. A file that is not a ZIP, or holds no sample paper, is refused with a reason",
      saved51 === 7 && names51.includes("HSK/HSK（六级）样卷.pdf | HSK/音频/HSK（六级）样卷.mp3 | HSK/HSK（六级）样卷答案.pdf") && names51.includes("HSK/音频/HSK（七—九级）样卷口试.mp3")
      && ids51 === "2/audio 6/audio 6/key 6/paper 6/speakAudio 6/speakPaper 7-9/oralAudio" && paperBack51 === paperText51
      && audioBack51.length === 3000 && audioBack51.every((byte, index) => byte === audioBytes51[index]) && types51 === "application/pdf audio/mpeg HSK（六级）样卷.pdf"
      && kinds51 === "1/paper 7-9/audio 7-9/key 3/speakAudio 6/key - - -" && refused51 === "zip none" && steps51[0] === "reading" && steps51.includes("saving7"),
      `${saved51} | ${names51} | ${ids51} | ${paperBack51.length} ${audioBack51.length} | ${types51} | ${kinds51} | ${refused51} | ${steps51.join(",")}`);

    // 4. The list of levels and the paper with its sheet.
    const homeOk51 = await go51("exam/official", () => document.getElementById("off-list"));
    const home51 = `${text51("#off-status")} | ${[...view.querySelectorAll("[data-off-state]")].map((el) => el.dataset.offState[0]).join("")} | ${count51("[data-off-row]")} ${count51("[data-off-speak]")} ${count51("[data-off-key]")} | ${text51('[data-off-row="6"] [data-off-sit]')}`;
    const download51 = document.getElementById("off-download").href;
    const sitOk51 = await go51("exam/official/6", () => document.getElementById("off-sheet"));
    const player51 = document.getElementById("off-audio");
    const sit51 = `${count51("#off-sheet .off-q")} ${count51("#off-sheet .off-o")} ${count51("#off-sheet textarea")} ${count51("[data-off-clock]")} | ${text51("#off-count")} | ${text51("#off-clock span")}`;
    // "Load it again" puts a new frame with the same address in place of the old one.
    const frame51 = document.getElementById("off-frame");
    if (frame51) view.querySelector("[data-off-again]").click();
    const paper51 = frame51 ? /^blob:.+#zoom=page-width$/.test(frame51.getAttribute("src"))
        && document.getElementById("off-frame") !== frame51 && document.getElementById("off-frame").getAttribute("src") === frame51.getAttribute("src")
        && text51(".off-again") === "Paper still grey after a few seconds? Load it again"
      : count51('#off-outside a[href^="blob:"]') === 2 && view.querySelector("#off-outside a[download]").getAttribute("download") === "HSK（六级）样卷.pdf";
    const noFab51 = document.body.classList.contains("official-page");
    view.querySelector('.off-o[data-n="1"][data-v="D"]').click();
    view.querySelector('.off-o[data-n="2"][data-v="A"]').click();
    view.querySelector('.off-o[data-n="2"][data-v="A"]').click();
    view.querySelector('.off-o[data-n="3"][data-v="C"]').click();
    view.querySelector('.off-o[data-n="3"][data-v="A"]').click();
    const essay51 = document.getElementById("off-a-81");
    essay51.value = "我认为坚持最重要。";
    essay51.dispatchEvent(new Event("input", { bubbles: true }));
    const picked51 = `${JSON.stringify(state.officialDrafts["6"].answers)} | ${text51("#off-count")} | ${count51("#off-sheet .off-o.on")} ${view.querySelector('.off-o[data-n="3"][data-v="A"]').getAttribute("aria-pressed")} | ${text51('[data-off-chars="81"]')}`;
    view.querySelector('[data-off-clock="reading"]').click();
    const clock51 = `${document.getElementById("off-clock").dataset.offRunning} ${text51("#off-clock span")} ${document.getElementById("off-clock-stop").hidden}`;
    state.officialDrafts["6"].clock.started -= 41 * 60 * 1000;
    offClockDraw("6");
    const over51 = `${text51("#off-clock span")} ${document.getElementById("off-clock").classList.contains("over")}`;
    document.getElementById("off-clock-stop").click();
    const stopped51 = `${document.getElementById("off-clock").dataset.offRunning}|${state.officialDrafts["6"].times.reading} ${document.getElementById("off-clock-stop").hidden}`;
    check("Official sample papers, the list: with the package loaded HSK 6 is marked as on this device (a level with only part of its files says so, one with none says so too), HSK 3 to 6 offer the speaking sample, and the page links CTI's own download. The HSK 6 page shows the paper from the device (in the page, or as open and save links where the browser shows no PDF in a page), plays the audio from the device and draws the sheet of the cover page: 82 questions, 80 of them with four or six letters, two writing boxes, a clock per section",
      homeOk51 && home51 === "7 files on this device (0 MB). | mpmmmrp | 7 4 1 | Start the paper" && download51 === OFFICIAL_PAPERS.h3sample
      && sitOk51 && player51 && player51.src.startsWith("blob:") && paper51 && noFab51 && sit51 === "82 340 2 3 | 0 of 82 answered | The clock is not running. Start it at the section you begin.",
      `${home51} | ${download51} | ${player51 && player51.src.slice(0, 5)} ${paper51} ${noFab51} | ${sit51}`);
    check("Official sample papers, the sheet: a letter is chosen with one tap, changed with a tap on another and taken back with a second tap; the answers are kept as they are given, the writing box counts its characters, and the clock of a section counts down from the minutes of the cover page, says so when the time is over without locking the sheet, and keeps the time used when it is stopped",
      picked51 === '{"1":"D","3":"A","81":"我认为坚持最重要。"} | 3 of 82 answered | 2 true | 8 characters'
      && /^reading Reading: (40:00|39:5\d) left false$/.test(clock51) && /^Reading: time is up, 01:0\d over true$/.test(over51) && /^\|246\d true$/.test(stopped51),
      `${picked51} | ${clock51} | ${over51} | ${stopped51}`);

    // 5. Checking the sheet: the result, and the draft that becomes a run.
    const key51 = OFFICIAL_SHEETS["6"].key;
    const full51 = Object.fromEntries(key51.split("").map((letter, index) => [index + 1, letter]));
    full51[5] = full51[5] === "A" ? "B" : "A";
    full51[45] = full51[45] === "A" ? "B" : "A";
    delete full51[60];
    full51[81] = "我认为坚持最重要。";
    const started51 = state.officialDrafts["6"].at;
    state.officialDrafts["6"].answers = full51;
    document.getElementById("off-check").click();
    const ask51 = `${text51("#off-confirm-text")} ${document.getElementById("off-confirm").hidden} ${document.getElementById("off-finish-row").hidden}`;
    document.getElementById("off-no").click();
    const back51 = `${document.getElementById("off-confirm").hidden} ${Boolean(state.officialDrafts["6"])}`;
    document.getElementById("off-check").click();
    document.getElementById("off-yes").click();
    const hash51 = location.hash;
    // The app only listens to hashchange outside test mode, so the page the button went to is drawn here.
    const resultOk51 = hash51 === "#exam/official/6/result" && await go51("exam/official/6/result", () => document.getElementById("off-score"));
    const result51 = `${location.hash} | ${text51("#off-score")} | ${[...view.querySelectorAll("[data-off-section]")].map((el) => el.textContent.replace(/\s+/g, " ").trim()).join(", ")} | ${[...view.querySelectorAll("[data-off-wrong]")].map((el) => el.textContent.replace(/\s+/g, " ").trim()).join(", ")}`;
    const run51 = (state.officialRuns || [])[0] || {};
    const after51 = `${(state.officialRuns || []).length} ${run51.level} ${run51.started === started51} ${Boolean((state.officialDrafts || {})["6"])} ${view.querySelector(".off-essay-text") ? view.querySelector(".off-essay-text").textContent : ""} ${run51.times.reading > 2400}`;
    const tabs51 = document.getElementById("off-frame") ? count51("[data-off-tab]") === 2 : count51('#off-outside a[href^="blob:"]') === 4;
    await go51("exam/official", () => document.getElementById("off-list"));
    const last51 = text51('[data-off-row="6"] [data-off-last]');
    check("Official sample papers, the result: 'Finish and check' asks first and says how many questions have no answer; after 'Check now' the sheet is checked against the official key: the number right of the 80 counted questions, the score of each section, every wrong or empty question with the learner's answer and the key, the writing task shown without a mark, and the paper next to its answer key. The sheet is gone, the result is kept with the time used, and the list shows it",
      ask51 === "2 questions have no answer. Check now? You cannot change the answers afterwards. false true" && back51 === "true true" && resultOk51
      && result51 === `#exam/official/6/result | 77 of 80 right (96%) | Listening 39 / 40, Reading 38 / 40 | 5 you: ${full51[5]} key: ${key51[4]}, 45 you: ${full51[45]} key: ${key51[44]}, 60 you: no answer key: ${key51[59]}`
      && after51 === "1 6 true false 我认为坚持最重要。 true" && tabs51 && last51 === "Last result: 77 of 80 (96%)",
      `${ask51} | ${back51} | ${result51} | ${after51} | ${tabs51} | ${last51}`);

    // 6. A sentence the learner marks, in place.
    state.officialRuns.push({ level: "3", date: Date.now() + 1000, started: 5, answers: { 1: "B", 66: "姐姐打羽毛球打得很好", 67: "我已经饱了,不吃了" }, self: {}, times: {} });
    const selfOk51 = await go51("exam/official/3/result", () => document.getElementById("off-self"));
    const before51 = `${text51("#off-score")} ${count51("[data-off-self]")} ${text51('[data-off-self="66"]')}`;
    view.querySelector('[data-off-self="66"]').click();
    const marked51 = `${text51("#off-score")} ${view.querySelector('[data-off-self="66"]').getAttribute("aria-pressed")} ${text51('[data-off-self="66"]')} ${JSON.stringify(offRuns("3")[0].self)}`;
    view.querySelector('[data-off-self="66"]').click();
    const unmarked51 = `${text51("#off-score")} ${JSON.stringify(offRuns("3")[0].self)}`;
    check("Official sample papers, the learner's own mark: a written sentence that equals the reference is right by itself; one with other words is shown next to the reference answer with the button 'Count as right', which adds it to the score and takes it back with a second tap",
      selfOk51 && before51 === "2 of 70 right (3%) 1 Count as right" && marked51 === '3 of 70 right (4%) true Counted as right {"66":1}' && unmarked51 === "2 of 70 right (3%) {}",
      `${before51} | ${marked51} | ${unmarked51}`);

    // 7. The speaking sample, HSK 7-9, and leaving the pages.
    const speakOk51 = await go51("exam/official/6/speaking", () => document.getElementById("off-speak-parts"));
    const speak51 = `${text51("#off-speak-cover")} | ${[...view.querySelectorAll("#off-speak-parts li")].map((el) => el.textContent).join(" | ")} | ${(document.getElementById("off-speak-audio") || { src: "" }).src.slice(0, 5)} ${count51("#off-rec")} ${document.getElementById("off-rec-play").hidden}`;
    const three51 = OFFICIAL_SPEAKING["3"];
    const highOk51 = await go51("exam/official/7-9", () => document.getElementById("off-sheet"));
    const high51 = `${count51("#off-sheet .off-q")} ${count51('#off-sheet .off-o[data-n="1"]')} ${text51('#off-sheet .off-o[data-n="1"][data-v="O"]')} ${count51("#off-sheet input.off-in")} ${count51("#off-sheet textarea")} ${(document.getElementById("off-oral") || { src: "" }).src.slice(0, 5)} ${count51("#off-noaudio")} ${count51("#off-nopaper")}`;
    const urls51 = Object.keys(offFileUrls).sort().join(" ");
    const paperUrl51 = offUrl("6", "paper");
    await go51("exam", () => document.getElementById("jump-official"));
    // The address of a file is kept after the page is left: giving it back with a PDF viewer open blanks every later paper in Edge.
    const left51 = `${urls51} ${offUrl("6", "paper") === paperUrl51} ${offUrls.length} ${document.body.classList.contains("official-wide")} ${document.body.classList.contains("official-page")} ${offTick}`;
    const chip51 = `${document.getElementById("jump-official").getAttribute("href")} ${text51("#jump-official")} ${EXAM_TEXT.id.jumpOfficial}`;
    const inApp51 = [...officialPapersHtml(6, EXAM_H3).matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((href) => href.startsWith("#")).join(" ") + ` ${officialPapersHtml(6, "A").includes("papers-inapp")}`;
    check("Official sample papers, speaking: the HSK 6 speaking sample opens with its paper and its audio from the device, the tasks and times of its cover page (5 tasks, about 23 minutes, 10 of them to prepare) and a recorder; HSK 3 has 15 tasks in 15 minutes. HSK 7–9 has 84 questions on the sheet (true, false or not said for the first ten, six short answers among the choices, 14 short reading answers, four writing boxes) and the audio of its speaking part. Leaving the pages stops the clock and keeps one address per file (they are given back when the files are removed); the Exam page has the chip 'Official sample papers' and, in the 3.0 format, the papers card opens the level's paper inside the app",
      speakOk51 && speak51 === "5 tasks · about 23 minutes, 10 of them to prepare | Part 1: Listen and retell · 2 tasks · 1.5 minutes each | Part 2: Talk about the picture · 1 task · 3 minutes to prepare, 2 minutes to speak | Part 3: Answer the question · 2 tasks · 3.5 minutes to prepare, 2.5 minutes to speak | blob: 1 true"
      && three51.items === 15 && three51.total === 15 && three51.parts.map((part) => part[1]).join("+") === "8+5+2"
      && highOk51 && high51 === "84 3 〇 20 4 blob: 1 1" && left51 === "6/audio 6/key 6/paper 6/speakAudio 6/speakPaper 7-9/oralAudio true 0 false false null"
      && chip51 === "#exam/official Official sample papers Soal contoh resmi" && inApp51 === "#exam/official/6 false",
      `${speak51} | ${high51} | ${left51} | ${chip51} | ${inApp51}`);

    // 8. Without the files, in Indonesian, the offline list, and two devices.
    await offRemoveFiles();
    const forgotten51 = Object.keys(offFileUrls).length;
    state.lang = "id";
    const emptyOk51 = await go51("exam/official", () => document.getElementById("off-list"));
    const empty51 = `${text51("h1")} | ${text51("#off-status")} | ${[...view.querySelectorAll("[data-off-state]")].map((el) => el.dataset.offState[0]).join("")} ${count51("#off-remove")}`;
    state.lang = "en";
    const bareOk51 = await go51("exam/official/6", () => document.getElementById("off-sheet"));
    const bare51 = `${count51("#off-sheet .off-q")} ${text51("#off-nopaper b")} ${view.querySelector('#off-nopaper a[target="_blank"]').href === driveFile(H3_DRIVE[6].paper)} ${view.querySelector("#off-noaudio a").href === driveFile(H3_DRIVE[6].audio)} ${document.body.classList.contains("official-wide")}`;
    // "fileTitle" is "HSK {n} · {what}" in both languages.
    const missing51 = Object.keys(OFF_TEXT.en).filter((key) => key !== "fileTitle" && (!OFF_TEXT.id[key] || OFF_TEXT.id[key] === OFF_TEXT.en[key]));
    const worker51 = await (await fetch("sw.js")).text();
    const cached51 = (worker51.match(/const CORE_FILES = \[([\s\S]*?)\];/) || ["", ""])[1].includes('"exam_official.js"');
    const runA51 = { level: "6", date: 100, started: 50, answers: { 1: "D" }, self: {}, times: {} };
    const runB51 = { level: "3", date: 200, started: 60, answers: {}, self: { 66: 1 }, times: {}, saved: 300 };
    const merged51 = mergeStates(
      { touched: 2, officialRuns: [runA51, { ...runB51, self: {}, saved: 250 }], officialDrafts: { 4: { at: 70, saved: 500, answers: { 1: "A" } } } },
      { touched: 1, officialRuns: [runB51], officialDrafts: { 6: { at: 50, saved: 90, answers: { 1: "D" } }, 4: { at: 70, saved: 400, answers: {} }, 5: { at: 80, saved: 10, answers: { 2: "B" } } } });
    const sync51 = `${merged51.officialRuns.map((run) => `${run.level}:${run.date}:${JSON.stringify(run.self)}`).join(" ")} | ${Object.keys(merged51.officialDrafts).sort().join(",")} ${JSON.stringify(merged51.officialDrafts[4].answers)}`;
    const plain51 = mergeStates({ touched: 2 }, { touched: 1 });
    check("Official sample papers, without the files: the page says there are none and how to get them, in Indonesian too ('Soal contoh resmi', every sentence translated); the answer sheet still opens for a paper of the learner's own, with links to the paper and the audio of the level on Google Drive. The page's file is in the offline list. Results and sheets sync: both devices' results are kept, a sheet keeps the copy changed last, and a sheet finished on one device does not come back from the other",
      emptyOk51 && forgotten51 === 0 && empty51 === "Soal contoh resmi | Belum ada berkas di perangkat ini. | mmmmmmm 0" && bareOk51 && bare51 === "82 The paper is not on this device. true true false"
      && missing51.length === 0 && cached51 && sync51 === '6:100:{} 3:200:{"66":1} | 4,5 {"1":"A"}' && !("officialRuns" in plain51) && !("officialDrafts" in plain51),
      `${empty51} | ${bare51} | ${missing51.join(",")} | ${cached51} | ${sync51}`);

    (await offDb()).close();
    offDbOpen = null;
    offFiles = null;
    indexedDB.deleteDatabase("nadaku-official-test");
    offDbName = "nadaku-official";
    state = JSON.parse(keep51);
    saveState();
    location.hash = "exam";
    route();
    await wait51(() => view.querySelector(".hskk-card"));
  }

  // ---------- v52: grammar practice for HSK 6 (#exam/grammar) and dictation (#exam/dictation) ----------
  {
    const keep52 = JSON.stringify(state);
    const wait52 = async (ready, limit = 6000) => {
      for (let waited = 0; !ready() && waited < limit; waited += 50) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return Boolean(ready());
    };
    const go52 = async (hash, ready) => {
      const target = `#${hash}`;
      if (location.hash !== target) {
        await new Promise((resolve) => {
          const done = () => {
            window.removeEventListener("hashchange", done);
            resolve();
          };
          window.addEventListener("hashchange", done);
          setTimeout(done, 3000);
          location.hash = target;
        });
      }
      route();
      return wait52(ready);
    };
    const flat52 = (value) => String(value).replace(/\s+/g, " ").trim();
    const text52 = (selector) => flat52((view.querySelector(selector) || { textContent: "" }).textContent);
    const count52 = (selector) => view.querySelectorAll(selector).length;
    state.lang = "en";
    state.level = 6;
    delete state.gram6;
    delete state.dict;

    // 1. The lessons and questions against the syllabus list.
    const homeOk52 = await go52("exam/grammar", () => document.getElementById("gram-list"));
    const list52 = SYLLABUS_LISTS["6"].grammar;
    const problems52 = [];
    let questions52 = 0;
    GRAMMAR6.forEach((row, index) => {
      if (row.ex.length !== 2 || row.ex.some((example) => example.length !== 3 || example.some((part) => !part)) || row.why.length !== 2 || !row.why[0] || !row.why[1]) {
        problems52.push(`${index} lesson`);
      }
      row.qs.forEach(([sentence, answers, example], at) => {
        questions52 += 1;
        const parts = answers[0].split("…").length;
        const filled = answers[0].split("…").reduce((out, part) => out.replace(GRAM_BLANK, part), sentence);
        if (sentence.split(GRAM_BLANK).length - 1 !== parts || answers.length !== 4 || new Set(answers).size !== 4 || answers.some((answer) => answer.split("…").length !== parts)
          || (at === 0) !== (example === undefined) || (example !== undefined && filled !== row.ex[example][0]) || row.qs.filter((other) => other[0] === sentence).length !== 1) {
          problems52.push(`${index} question ${at}`);
        }
      });
    });
    const perPoint52 = GRAMMAR6.map((row) => row.qs.length);
    check("Grammar practice, the content: one lesson for each of the 50 grammar points of the HSK 6 syllabus list (two examples in Chinese, English and Indonesian, and a reason in both languages), and 148 questions: two or three per point, each with as many blanks as its answer has parts, four different answers of the same shape, and, for a question made from an example, that example again once the answer is put back",
      homeOk52 && GRAMMAR6.length === 50 && list52.length === 50 && gramReady() && problems52.length === 0 && questions52 === 148 && Math.min(...perPoint52) === 2 && Math.max(...perPoint52) === 3,
      `${GRAMMAR6.length} ${list52.length} ${questions52} ${Math.min(...perPoint52)}-${Math.max(...perPoint52)} ${problems52.slice(0, 5).join(", ")}`);

    // 2. The list page.
    const home52 = `${text52("h1")} | ${text52("#gram-progress")} | ${text52("#gram-counts")} | ${count52("[data-gram-row]")} ${count52("#gram-list h2")} ${count52('[data-gram-state="open"]')} | ${text52("#gram-start")} ${count52("#gram-wrong")} ${text52("#gram-all")} ${count52("#gram-resume")}`;
    const firstRow52 = view.querySelector('[data-gram-row="0"]');
    const own52 = text52("#gram-own").startsWith("The list of points is from the official syllabus. The explanations, example sentences and questions are Nadaku's own, written with AI and not checked by a teacher");
    state.gram6 = { 0: [GRAM_RIGHT, 1], 1: [GRAM_WRONG, 2], 49: [GRAM_RIGHT, 3] };
    renderGrammar();
    const marked52 = `${text52("#gram-progress")} | ${text52("#gram-counts")} | ${text52('[data-gram-row="0"] [data-gram-state]')} ${text52('[data-gram-row="1"] [data-gram-state]')} ${text52('[data-gram-row="2"] [data-gram-state]')} | ${text52("#gram-wrong")}`;
    check("Grammar practice, the list: 50 points under the 6 headings of the syllabus with Nadaku's short note, each a link to its lesson and marked right, wrong or not tried; the count of points right, a button for a round of 10, for all 50, and for the wrong ones when there are any; the page says the lessons and questions are Nadaku's own and not official",
      home52 === "Grammar practice · HSK 6 | 0 of 50 points right | Wrong 0 · Not tried 50 | 50 6 50 | Practise 10 0 All 50 0" && firstRow52.getAttribute("href") === "#exam/grammar/1"
      && firstRow52.textContent.includes("超—、多—、反—、无—、亚—、准—") && firstRow52.textContent.includes("quasi-prefixes") && own52
      && marked52 === "2 of 50 points right | Wrong 1 · Not tried 47 | right wrong not tried | Repeat the 1 wrong ones",
      `${home52} | ${own52} | ${marked52}`);

    // 3. A lesson.
    const lessonOk52 = await go52("exam/grammar/20", () => document.getElementById("gram-point"));
    const examples52 = [...view.querySelectorAll(".gram-ex")];
    const lesson52 = `${text52("#gram-where")} | ${text52("#gram-point")} | ${text52("#gram-note").includes("whether")} | ${examples52.length} ${examples52.every((el, at) => el.dataset.say === GRAMMAR6[19].ex[at][0] && el.textContent.includes(GRAMMAR6[19].ex[at][1]))} | ${text52("#gram-try")} | ${view.querySelector("#gram-prev").getAttribute("href")} ${view.querySelector("#gram-next-point").getAttribute("href")}`;
    await go52("exam/grammar/1", () => text52("#gram-where").startsWith("Point 1 of"));
    const ends52 = `${count52("#gram-prev")}${count52("#gram-next-point")}`;
    await go52("exam/grammar/50", () => text52("#gram-where").startsWith("Point 50 of"));
    const ends52b = `${count52("#gram-prev")}${count52("#gram-next-point")} ${text52("#gram-point")}`;
    check("Grammar practice, a lesson: the point with the headings above it in the syllabus, what it means, two example sentences that can be heard, each with its translation, a button to practise this point, and the way to the point before and after (none before the first, none after the last)",
      lessonOk52 && lesson52 === "Point 20 of 50 · 词类 › 助词 › 其他助词 | 也好 | true | 2 true | Practise this point | #exam/grammar/19 #exam/grammar/21"
      && ends52 === "01" && ends52b === "10 ……，以便……",
      `${lesson52} | ${ends52} | ${ends52b}`);

    // 4. A round of 10.
    delete state.gram6;
    gramStart(gramPick(GRAM_ROUND));
    const quizOk52 = await go52("exam/grammar/quiz", () => document.getElementById("gram-options"));
    const round52 = gramRun.items.map((item) => item.index);
    const first52 = gramRun.items[0];
    const ask52 = `${text52("#gram-pos")} | ${count52("[data-gram-opt]")} ${count52(".gram-gap") === first52.right.split("…").length} ${count52("#gram-fb")} ${first52.variant} ${[...first52.options].sort().join() === [...GRAMMAR6[first52.index].qs[0][1]].sort().join()}`;
    [...view.querySelectorAll("[data-gram-opt]")].find((el) => first52.options[Number(el.dataset.gramOpt)] === first52.right).click();
    const right52 = `${text52("#gram-fb b")} ${count52(".option.correct")}${count52(".option.wrong")} ${count52("[data-gram-opt]:disabled")} ${text52("#gram-sentence") === flat52(gramFilled(first52.text, first52.right))} ${JSON.stringify(state.gram6[first52.index])}`
      + ` ${view.querySelector(".gram-say").dataset.say === gramFilled(first52.text, first52.right)} ${text52("#gram-about") === GRAMMAR6[first52.index].why[0]} ${view.querySelector("#gram-lesson").getAttribute("href") === `#exam/grammar/${first52.index + 1}`}`;
    view.querySelector("#gram-next").click();
    const second52 = gramRun.items[1];
    [...view.querySelectorAll("[data-gram-opt]")].find((el) => second52.options[Number(el.dataset.gramOpt)] !== second52.right).click();
    const wrong52 = `${text52("#gram-pos")} | ${text52("#gram-fb b")} ${text52("#gram-fb").includes(`The answer is ${second52.right}.`)} ${count52(".option.correct")}${count52(".option.wrong")} ${JSON.stringify(state.gram6[second52.index])}`;
    gramAnswer(second52.right); // a second answer to the same question does not count
    const once52 = JSON.stringify(state.gram6[second52.index]);
    view.querySelector("#gram-next").click();
    for (let at = 2; at < gramRun.items.length; at += 1) {
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: String(gramRun.items[at].options.indexOf(gramRun.items[at].right) + 1), bubbles: true }));
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    }
    const result52 = `${text52("h1")} | ${text52("#gram-score")} | ${count52("#gram-missed li")} ${view.querySelector("#gram-missed a").getAttribute("href") === `#exam/grammar/${second52.index + 1}`} ${text52("#gram-missed").includes("you chose")} | ${text52("#gram-more")}`;
    const counts52 = gramCounts();
    check("Grammar practice, a round: 10 different points, one question each with four answers; a right answer turns green, fills the blank, can be heard, gives the reason and the way to the lesson, and marks the point right; a wrong one shows the answer and marks the point wrong, and answering again changes nothing; the keys 1 to 4 and Enter work; the end shows the score and the points to look at again",
      quizOk52 && new Set(round52).size === 10 && ask52 === "Question 1 of 10 | 4 true 0 0 true" && right52 === "Right. 10 4 true [1,1] true true true"
      && wrong52 === "Question 2 of 10 | Not quite. true 11 [2,1]" && once52 === "[2,1]" && result52 === "Round finished | 9 of 10 right | 1 true true | Practise 10 more"
      && counts52.right === 9 && counts52.wrong === 1 && counts52.open === 40,
      `${round52.join(",")} | ${ask52} | ${right52} | ${wrong52} | ${once52} | ${result52} | ${JSON.stringify(counts52)}`);

    // 5. What the next round asks.
    const next52 = gramPick(GRAM_ROUND);
    const again52 = gramPick(GRAMMAR6.length);
    const onlyWrong52 = gramPick(GRAMMAR6.length, true);
    gramStart([second52.index]);
    const variant52 = `${gramRun.items.length} ${gramRun.items[0].variant} ${gramRun.items[0].text !== second52.text}`;
    gramStart([19], true);
    const single52 = `${gramRun.items.length} ${new Set(gramRun.items.map((item) => item.text)).size} ${gramRun.items.map((item) => item.variant).join("")}`;
    state.gram6 = Object.fromEntries(GRAMMAR6.map((row, index) => [index, [GRAM_RIGHT, index === 7 ? 0 : 2]]));
    const least52 = gramPick(1)[0];
    gramRun = null;
    const bare52 = await go52("exam/grammar/quiz", () => document.getElementById("gram-options"));
    const bareRun52 = gramRun ? gramRun.items.length : 0;
    check("Grammar practice, what comes next: the point answered wrong comes first, then points not tried, and the points answered right come last (the one asked least first); a point is asked with another question than last time; 'Practise this point' asks all of its questions; 'the wrong ones' holds only those; the address of a round opened without a round starts one",
      next52[0] === second52.index && next52.slice(1).every((index) => !round52.includes(index)) && again52.length === 50 && again52.slice(-9).every((index) => round52.includes(index))
      && onlyWrong52.join() === String(second52.index) && variant52 === "1 1 true" && single52 === "3 3 012" && least52 === 7 && bare52 && bareRun52 === 10,
      `${next52.join(",")} | ${onlyWrong52.join(",")} | ${variant52} | ${single52} | ${least52} | ${bareRun52}`);

    // 6. Dictation: the comparison and the sentences.
    await loadScriptOnce("dictation.js", "renderDictation");
    const cmp52 = (sentence, typed) => {
      const result = dictCompare(sentence, typed);
      return `${result.right}/${result.total}=${result.pct} ${result.marks.map((mark) => (mark ? 1 : 0)).join("")}`;
    };
    const compare52 = [cmp52("我不会上当的。", "我不会上当的"), cmp52("我不会上当的。", " 我不会，上当的！"), cmp52("我不会上当的。", "我不上当"), cmp52("我不会上当的。", "我不会上档的"),
      cmp52("我不会上当的。", ""), cmp52("我不会。", "我不会上当的我不会"), cmp52("我不会上当的。", "wo bu hui")].join(" | ");
    const pool52 = dictPool(6);
    const poolBad52 = pool52.filter((row) => dictPlain(row[0]).length < DICT_MIN || dictPlain(row[0]).length > DICT_MAX || /[A-Za-z0-9]/.test(row[0]) || !row[1] || !dictMeaning(row)).length;
    const sizes52 = [1, 2, 3, 4, 5, 6].map((level) => dictPool(level).length);
    state.dict = { seen: pool52.slice(5).map((row) => row[4]) };
    dictStart(6);
    const fresh52 = dictRun.items.map((item) => item.row[4]).sort().join() === pool52.slice(0, 5).map((row) => row[4]).sort().join();
    check("Dictation, the checking: punctuation and spaces do not count; a missing or a wrong character is marked and lowers the score; typing more than the sentence lowers it too; nothing typed, or pinyin, scores 0; every level has at least 400 sentences of 5 to 22 characters without digits or Latin letters, each with pinyin and a translation; a round takes the sentences not heard yet first",
      compare52 === "6/6=100 111111 | 6/6=100 111111 | 4/6=66 110110 | 5/6=83 111101 | 0/6=0 000000 | 3/9=33 111 | 0/7=0 000000"
      && poolBad52 === 0 && sizes52.every((size) => size >= 400) && new Set(pool52.map((row) => row[0])).size === pool52.length && fresh52,
      `${compare52} | ${poolBad52} | ${sizes52.join(",")} | ${fresh52}`);

    // 7. Dictation: the page.
    delete state.dict;
    dictRun = null;
    const dictOk52 = await go52("exam/dictation", () => document.getElementById("dict-input"));
    const dictAsk52 = `${text52("h1")} | ${text52("#dict-pos")} | ${count52("[data-dict-level]")} ${text52(".chip.on")} ${text52("#dict-count") === `${sizes52[5]} sentences`} | ${text52("#dict-play")} ${text52("#dict-slow")} ${count52("#dict-answer")} ${view.textContent.includes(dictRun.items[0].row[0])}`;
    const sentence52 = dictRun.items[0].row;
    document.getElementById("dict-input").value = sentence52[0];
    view.querySelector("#dict-check").click();
    const dictRight52 = `${text52("#dict-answer") === flat52(sentence52[0])} ${count52("#dict-answer .dict-miss")} ${text52("#dict-result")} ${text52("#dict-fb").includes(flat52(sentence52[1]))} ${text52("#dict-fb").includes(flat52(dictMeaning(sentence52)))} ${state.dict.n} ${state.dict.right === state.dict.total} ${state.dict.seen.join() === String(sentence52[4])}`;
    view.querySelector("#dict-next").click();
    view.querySelector("#dict-giveup").click();
    const second52d = dictRun.items[1];
    const dictGiven52 = `${text52("#dict-pos")} | ${text52("#dict-answer") === flat52(second52d.row[0])} ${count52("#dict-answer .dict-ok")} ${second52d.result.pct} ${text52("#dict-fb").includes("You typed: nothing")} ${state.dict.n}`;
    for (let at = 1; at < dictRun.items.length; at += 1) {
      if (at > 1) {
        dictCheck(dictRun.items[at].row[0]);
      }
      view.querySelector("#dict-next").click();
    }
    const dictEnd52 = `${text52("#dict-score").replace(/\d+ of \d+ characters \(\d+%\)/, "N")} ${Number(view.querySelector("#dict-score").dataset.right) < Number(view.querySelector("#dict-score").dataset.total)} ${count52(".dict-list li")} ${text52("#dict-more")} ${state.dict.n} ${state.dict.seen.length}`;
    view.querySelector("#dict-more").click();
    const dictMore52 = `${text52("#dict-pos")} ${dictRun.items.every((item) => !state.dict.seen.includes(item.row[4]))}`;
    view.querySelector('[data-dict-level="2"]').click();
    const dictLevel52 = `${text52(".chip.on")} ${text52("#dict-count") === `${sizes52[1]} sentences`} ${state.dict.level} ${dictRun.level} ${dictRun.items.every((item) => dictPool(2).includes(item.row))}`;
    check("Dictation, the page: the sentence is not shown before it is checked; a sentence typed right says so, shows pinyin and translation and is counted; 'Show the answer' counts as nothing typed; five sentences make a round with its score and every sentence to hear again; the next round has other sentences; the level can be changed and is remembered",
      dictOk52 && dictAsk52 === "Dictation | Sentence 1 of 5 | 6 HSK 6 true | Play Slow 0 false" && dictRight52 === "true 0 Every character is right. true true 1 true true"
      && dictGiven52 === "Sentence 2 of 5 | true 0 0 true 2" && dictEnd52 === "N true 5 5 more sentences 5 5" && dictMore52 === "Sentence 1 of 5 true" && dictLevel52 === "HSK 2 true 2 2 true",
      `${dictAsk52} | ${dictRight52} | ${dictGiven52} | ${dictEnd52} | ${dictMore52} | ${dictLevel52}`);

    // 8. Indonesian, the ways in, offline, two devices.
    state.lang = "id";
    delete state.gram6;
    await go52("exam/grammar", () => document.getElementById("gram-list"));
    const id52 = `${text52("h1")} | ${text52("#gram-progress")} | ${text52("#gram-start")} | ${text52('[data-gram-row="0"] .small').slice(0, 11)}`;
    await go52("exam/grammar/3", () => text52("#gram-where").startsWith("Butir 3"));
    const idLesson52 = view.querySelector(".gram-ex").textContent.includes(GRAMMAR6[2].ex[0][2]);
    await go52("exam/dictation", () => document.getElementById("dict-pos"));
    const idDict52 = `${text52("h1")} | ${text52("#dict-pos")}`;
    const missing52 = [...Object.keys(GRAM_TEXT.en).filter((key) => !GRAM_TEXT.id[key] || GRAM_TEXT.id[key] === GRAM_TEXT.en[key]),
      ...Object.keys(DICT_TEXT.en).filter((key) => !DICT_TEXT.id[key] || DICT_TEXT.id[key] === DICT_TEXT.en[key])];
    state.lang = "en";
    await go52("exam", () => document.getElementById("jump-grammar"));
    const chips52 = `${document.getElementById("jump-grammar").getAttribute("href")} ${text52("#jump-grammar")} ${document.getElementById("jump-dictation").getAttribute("href")} ${text52("#jump-dictation")} ${EXAM_TEXT.id.jumpGrammar} ${EXAM_TEXT.id.jumpDictation}`;
    await go52("exam/syllabus/6/grammar", () => document.getElementById("syl-list"));
    const fromList52 = `${(view.querySelector("#syl-grammar-practise") || { getAttribute: () => "" }).getAttribute("href")} ${text52("#syl-grammar-practise")}`;
    await go52("exam/syllabus/5/grammar", () => document.getElementById("syl-list") && !view.querySelector("#syl-grammar-practise"));
    const otherLevel52 = count52("#syl-grammar-practise");
    const worker52 = await (await fetch("sw.js")).text();
    const files52 = (worker52.match(/const CORE_FILES = \[([\s\S]*?)\];/) || ["", ""])[1];
    const merged52 = mergeStates({ touched: 2, gram6: { 0: [1, 3], 4: [2, 1] } }, { touched: 1, gram6: { 0: [2, 1], 9: [1, 1] } });
    const plain52 = mergeStates({ touched: 2 }, { touched: 1 });
    check("Grammar practice and dictation, the rest: both pages in Indonesian ('Latihan tata bahasa', 'Dikte', every sentence translated, the lessons with their Indonesian translation); a way in from the Exam page and from the HSK 6 grammar list of the syllabus (not from another level); both files are kept for offline use; two devices keep each other's points, and for a point both answered, the answer given last",
      id52 === "Latihan tata bahasa · HSK 6 | 0 dari 50 butir benar | Latihan 10 soal | awalan semu" && idLesson52 && idDict52 === "Dikte | Kalimat 1 dari 5" && missing52.length === 0
      && chips52 === "#exam/grammar HSK 6 grammar #exam/dictation Dictation Tata bahasa HSK 6 Dikte" && fromList52 === "#exam/grammar Practise these 50 points: lessons, examples and questions" && otherLevel52 === 0
      && files52.includes('"exam_grammar.js"') && files52.includes('"dictation.js"') && JSON.stringify(merged52.gram6) === '{"0":[1,3],"4":[2,1],"9":[1,1]}' && !("gram6" in plain52),
      `${id52} | ${idLesson52} | ${idDict52} | ${missing52.join(",")} | ${chips52} | ${fromList52} | ${otherLevel52} | ${JSON.stringify(merged52.gram6)}`);

    gramRun = null;
    dictRun = null;
    state = JSON.parse(keep52);
    saveState();
    location.hash = "exam";
    route();
    await wait52(() => view.querySelector(".hskk-card"));
  }

  // v53: the exam desk keeps part selections and the short round keeps feedback through a redraw.
  {
    state = { ...defaultState(), onboarded: true, lang: "en", level: 6, examLevel: 6 };
    renderExamHome();
    const modes = [...view.querySelectorAll(".exam-modes button")];
    const choice = view.querySelector("[data-pick]");
    choice.click();
    const switches = modes.map(button => {
      button.click();
      return !view.querySelector(button.dataset.jump).closest(".exam-panel").hidden
        && view.querySelectorAll(".exam-panel:not([hidden])").length === 1;
    });
    check("exam desk: all four tasks open independently, preserving a part selection",
      switches.length === 4 && switches.every(Boolean) && !choice.checked);
    const due = wordsAtLevel(6).slice(0, 4);
    due.forEach((w, i) => { state.cards[w.hanzi] = { due: i }; });
    const snapshot = JSON.stringify(state.cards);
    renderSprint();
    const round = sprintRound();
    check("sprint: five different words with the first three overdue cards and four choices",
      new Set(round.words).size === 5 && due.slice(0, 3).every(w => round.words.includes(w.hanzi))
      && view.querySelectorAll("[data-index]").length === 4);
    const answer = right => {
      const w = BY_HANZI.get(round.queue[round.pos]);
      const reverse = (round.pos % 2 === 1) !== round.retry;
      const target = reverse ? w.hanzi : gloss(w);
      [...view.querySelectorAll("[data-index]")].find(el => (el.lastChild.textContent === target) === right).click();
    };
    for (let i = 0; i < 5; i++) {
      answer(i !== 0);
      if (i === 1) {
        renderSprint();
        check("sprint: a redraw keeps the submitted answer without awarding it again",
          state.xp === 2 && view.querySelector("#sp-next") && !view.querySelector("[data-index]"));
      }
      view.querySelector("#sp-next").click();
    }
    view.querySelector("#sp-more").click();
    check("sprint: retry only the missed word", round.retry && round.queue.length === 1 && round.queue[0] === round.words[0]);
    answer(true);
    view.querySelector("#sp-next").click();
    check("sprint: corrected words complete the round, no double XP and no changes to graded cards",
      round.misses.length === 0 && round.first === 4 && state.xp === 8 && snapshot === JSON.stringify(state.cards));
    const oldWords = round.words;
    view.querySelector("#sp-more").click();
    check("sprint: the next round avoids the previous five, and is available offline",
      sprintRound().words.every(h => !oldWords.includes(h)) && (await (await fetch("sw.js")).text()).includes('"sprint.js"'));
    keyHandler = null;
    state.level = state.examLevel = 6;
    const savedPaper = JSON.stringify(loadExamProgress());
    check("HSK 6: Listening, Reading, Writing and HSKK are together in all three hubs",
      [renderHome, renderPractice, renderExamHome].every(render => {
        render();
        return [...view.querySelectorAll('.six-links a')].map(link => link.hash).join() === '#skills/1,#skills/4,#skills/7,#skills/9';
      }));
    renderSix(1);
    view.querySelector('[data-six-answer="1"]').click();
    check("Listening: replay, transcript and feedback without starting a new mock",
      view.querySelector('#six-audio') && view.querySelector('details') && state.sixPractice[0]
      && view.querySelector('.option.correct') && JSON.stringify(loadExamProgress()) === savedPaper);
    renderSix(7);
    const draft = view.querySelector('#six-writing');
    draft.value = '王经理，您好！';
    draft.dispatchEvent(new Event('input'));
    renderSix(7);
    check("Writing: redraw keeps the draft", view.querySelector('#six-writing').value === draft.value);
    renderSix(10);
    view.querySelector('#six-compare').click();
    check("HSKK: four labelled pictures, a timer and a self-check, available offline",
      view.querySelectorAll('.six-pics svg[aria-label]').length === 4 && view.querySelector('#six-time')
      && view.querySelector('#six-done') && (await (await fetch('sw.js')).text()).includes('"skills.js"'));
  }

  state = JSON.parse(saved);

  const failed = results.filter((r) => !r.pass);
  document.title = failed.length ? `TESTS FAIL ${failed.length}/${results.length}` : `TESTS PASS ${results.length}/${results.length}`;
  view.innerHTML = `<pre id="test-results">${results.map((r) => esc(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.detail ? "  [" + r.detail + "]" : ""}`)).join("\n")}\n\n${document.title}</pre>`;
})();
