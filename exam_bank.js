/* Nadaku question bank for the HSK 3.0 mock: "new questions every time".
   A mixed paper keeps the sections, parts, question counts and time of the 3.0 paper of its level, and fills each
   part from every question of that level that has the same shape:
     - the fixed 3.0 paper (set "H3"),
     - the two HSK 2.0 papers (sets "A" and "B"), where a part has the same question type,
     - the extra 3.0 texts (set "M", exam_h3_more.js),
     - questions made here from the sentence bank (tatoeba.js) and the pictures: a picture for a sentence,
       a sentence for a picture word. Those are marked "made".
   What the learner has answered is remembered per question (state.examSeen), and a draw is made from that:
   first the questions never answered, then the ones answered wrong, and only then the ones answered right,
   the longest ago first. A draw is { round, v, pick }: pick names the question or text of every slot, so a
   paused exam and its result page are rebuilt from it. A draw without pick is one from before the history
   existed ({ round, v }): it is rebuilt the old way, by walking each pool round after round.
   Loaded after exam_ui.js; runs only after the exam data is loaded. */
"use strict";

// Raised whenever the pools change (new texts, new rules): a draw of another version cannot be rebuilt.
const MIX_VERSION = 1;
const MIX_POOLED = new Set(["mc", "pic_choose", "char_write", "sentence_write"]);
// Pictures whose word is not a thing one can point at in a sentence (a verb, a time, a second meaning).
const MIX_VAGUE_PICTURES = new Set(["flower", "mail", "footprints", "briefcase", "sunrise", "presentation", "cloud", "earth", "headphones", "pen-line"]);

function mixHash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// A shuffle that depends only on the seed text: the same pool is walked in the same order on every device.
function mixShuffle(list, seedText) {
  let a = mixHash(seedText);
  const random = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// What a block must share with a slot to stand in for it. null: this block is never swapped.
function mixSignature(secId, block) {
  const items = block.items || [];
  const stim = (block.stim || block.mode || "").replace("read_passage", "read_short");
  const options = items[0] && Array.isArray(items[0].opts) ? items[0].opts.length : 0;
  switch (block.kind) {
    case "mc":
      return `${secId}|mc|${stim}|${options}`;
    case "pic_choose":
      return `${secId}|pic_choose|${items[0].pics.length}`;
    case "char_write":
    case "sentence_write":
      return `${secId}|${block.kind}`;
    case "pic_match":
      return `${secId}|pic_match|${stim}|${items.length}`;
    case "match_qa":
    case "fill_bank":
    case "cloze":
    case "sentence_insert":
      return `${secId}|${block.kind}|${items.length}`;
    case "mc_group":
      // The printed statements and typed answers of HSK 7-9 belong to their own recording or text.
      return block.printed || items.some((item) => item.accept) ? null : `${secId}|mc_group|${stim}|${options}`;
    case "compose":
      return `${secId}|compose|${block.min}|${block.pics ? "story" : block.chart ? "chart" : block.source_id ? "source" : "text"}`;
    default:
      return null;
  }
}

function mixSources(level) {
  return [
    [EXAM_H3, h3PaperData(level)],
    [EXAM_MORE, typeof EXAM_PAPERS_H3_MORE !== "undefined" ? EXAM_PAPERS_H3_MORE[level] : null],
    ["A", typeof EXAM_PAPERS !== "undefined" ? EXAM_PAPERS[level] : null],
    ["B", typeof EXAM_PAPERS_B !== "undefined" ? EXAM_PAPERS_B[level] : null],
  ].filter(([, paper]) => paper);
}

// The bank id of a made question: its own text, so it is the same question on every device and after an update.
function mixMadeId(kind, text) {
  return `G|${kind}|${text}`;
}

// ---------- questions made from the sentence bank ----------
function mixPictureWords(level) {
  if (typeof PICTURES === "undefined") {
    return [];
  }
  return Object.entries(PICTURES).filter(([, picture]) => picture.level <= level).map(([id, picture]) => ({ id, zh: picture.zh }));
}

// Sentences of the bank that name exactly one pictured thing: [{ pic, word, row }].
function mixPictureSentences(level) {
  if (typeof TATOEBA === "undefined" || typeof PICTURES === "undefined") {
    return [];
  }
  const everyWord = Object.values(PICTURES).map((picture) => picture.zh);
  const out = [];
  for (const { id, zh } of mixPictureWords(level)) {
    if (MIX_VAGUE_PICTURES.has(id)) {
      continue;
    }
    for (const row of TATOEBA[zh] || []) {
      const tokens = String(row[5] || "").split(" ");
      const others = everyWord.some((word) => word !== zh && !zh.includes(word) && row[0].includes(word));
      if (tokens.includes(zh) && !others && [...row[0]].length <= 16) {
        out.push({ pic: id, word: zh, row });
      }
    }
  }
  return out;
}

function mixMadeItems(level) {
  const made = { picChoose: [], picMatch: [], sentenceWrite: [] };
  if (typeof TATOEBA === "undefined" || typeof PICTURES === "undefined") {
    return made;
  }
  const sentences = mixPictureSentences(level);
  const ids = mixPictureWords(level).map((p) => p.id);
  // Five sentences to match with six pictures: one sentence per pictured word, one picture left over.
  const firstOfWord = [];
  const seen = new Set();
  for (const entry of mixShuffle(sentences, `match${level}`)) {
    if (!seen.has(entry.pic)) {
      seen.add(entry.pic);
      firstOfWord.push(entry);
    }
  }
  const inBlocks = new Set();
  for (let start = 0; start + 5 <= firstOfWord.length; start += 5) {
    const group = firstOfWord.slice(start, start + 5);
    const spare = ids.find((id) => !group.some((entry) => entry.pic === id) && !group.some((entry) => entry.row[0].includes(PICTURES[id].zh)));
    if (!spare) {
      continue;
    }
    const pics = mixShuffle([...group.map((entry) => entry.pic), spare], `pics${level}${start}`);
    group.forEach((entry) => inBlocks.add(entry.row[0]));
    made.picMatch.push({
      kind: "pic_match", mode: "read", pics,
      items: group.map((entry) => ({
        zh: entry.row[0], py: entry.row[1], ans: pics.indexOf(entry.pic), id: entry.row[2], en: entry.row[3] || entry.row[2],
        ex_id: `Kunci: 「${entry.word}」.`, ex_en: `Key: 「${entry.word}」.`, made: true,
      })),
    });
  }
  // A sentence is heard, three pictures are shown: the sentences the reading blocks did not take.
  sentences.filter((entry) => !inBlocks.has(entry.row[0])).forEach((entry, n) => {
    const others = mixShuffle(ids.filter((id) => id !== entry.pic && !entry.row[0].includes(PICTURES[id].zh)), `choose${level}${entry.row[0]}`).slice(0, 2);
    if (others.length < 2) {
      return;
    }
    const ans = n % 3;
    const pics = [...others];
    pics.splice(ans, 0, entry.pic);
    made.picChoose.push({
      zh: entry.row[0], pics, ans, id: entry.row[2], en: entry.row[3] || entry.row[2],
      ex_id: `Kunci: 「${entry.word}」.`, ex_en: `Key: 「${entry.word}」.`, made: true,
    });
  });
  // A picture and its word: write one sentence. The sentences of the bank are the sample answers.
  // A model answer has to be one the marking accepts in full: six characters or more, closed by 。！？.
  const fullSentence = (text) => (text.match(/[\u4e00-\u9fff]/g) || []).length >= 6 && [...text].length <= 20 && /[。！？]$/.test(text.trim());
  for (const { id, zh } of mixPictureWords(level)) {
    if (MIX_VAGUE_PICTURES.has(id)) {
      continue;
    }
    const rows = (TATOEBA[zh] || []).filter((row) => row[0].includes(zh) && fullSentence(row[0])).slice(0, 2);
    if (rows.length) {
      made.sentenceWrite.push({
        pic: id, word: zh, samples: rows.map((row) => row[0]),
        id: rows.map((row, i) => `${i + 1}) ${row[2]}`).join(" "), en: rows.map((row, i) => `${i + 1}) ${row[3] || row[2]}`).join(" "), made: true,
      });
    }
  }
  return made;
}

// ---------- the bank of one level ----------
const mixBanks = new Map();

// old: the bank as it was before the texts marked "wave" were added. The draws without pick were made from it,
// and walking its pools is the only way to rebuild them.
function mixBank(level, old = false) {
  const sources = mixSources(level);
  const stamp = sources.map(([set]) => set).join("");
  const cached = mixBanks.get(`${level}|${old}`);
  if (cached && cached.stamp === stamp) {
    return cached;
  }
  const base = h3PaperData(level);
  // byId: every question of a pool and every text, by its bank id. ids: every question the level can show.
  const bank = { stamp, pools: new Map(), blocks: new Map(), needs: new Map(), made: 0, byId: new Map(), ids: [] };
  // What the 3.0 paper asks for: per pool the questions of one paper, per block shape the slots of one paper.
  for (const section of base.sections) {
    for (const part of section.parts) {
      part.blocks.forEach((block, b) => {
        const signature = mixSignature(section.id, block);
        if (signature) {
          bank.needs.set(signature, (bank.needs.get(signature) || 0) + (MIX_POOLED.has(block.kind) ? block.items.length : 1));
        } else {
          // A block that is never swapped: its questions are those of the fixed paper.
          (block.items || [block]).forEach((_, i) => bank.ids.push(`${EXAM_H3}|${section.id}${part.part}-${b}-${i}`));
        }
      });
    }
  }
  const wanted = new Set(bank.needs.keys());
  for (const [set, paper] of sources) {
    for (const section of paper.sections) {
      for (const part of section.parts) {
        part.blocks.forEach((block, b) => {
          const signature = mixSignature(section.id, block);
          if (!signature || !wanted.has(signature) || (old && block.wave)) {
            return;
          }
          const key = `${section.id}${part.part}-${b}`;
          if (MIX_POOLED.has(block.kind)) {
            const pool = bank.pools.get(signature) || [];
            block.items.forEach((item, i) => pool.push({ item, origin: `${set}|${key}-${i}`, id: `${set}|${key}-${i}` }));
            bank.pools.set(signature, pool);
          } else {
            const list = bank.blocks.get(signature) || [];
            list.push({ block, set, key, ins: part.ins, id: `${set}|${key}` });
            bank.blocks.set(signature, list);
          }
        });
      }
    }
  }
  const made = mixMadeItems(level);
  const addMade = (signature, items, idOf) => {
    if (bank.pools.has(signature) && items.length) {
      bank.pools.get(signature).push(...items.map((item) => ({ item, origin: null, id: idOf(item) })));
      bank.made += items.length;
    }
  };
  addMade("L|pic_choose|3", made.picChoose, (item) => mixMadeId("pc", item.zh));
  addMade("W|sentence_write", made.sentenceWrite, (item) => mixMadeId("sw", item.pic));
  if (bank.blocks.has("R|pic_match|read|5")) {
    const size = bank.blocks.get("R|pic_match|read|5")[0].block.pics.length;
    const fitting = made.picMatch.filter((block) => block.pics.length === size);
    bank.blocks.get("R|pic_match|read|5").push(...fitting.map((block) => ({ block, set: null, key: null, ins: null, id: mixMadeId("pm", block.items[0].zh) })));
    bank.made += fitting.length * 5;
  }
  for (const [signature, pool] of bank.pools) {
    bank.pools.set(signature, mixShuffle(pool, `${level}${signature}`));
    for (const entry of pool) {
      bank.byId.set(entry.id, entry);
      bank.ids.push(entry.id);
    }
  }
  for (const [signature, list] of bank.blocks) {
    bank.blocks.set(signature, mixShuffle(list, `${level}${signature}`));
    for (const donor of list) {
      // The questions of a text: "A|R4-1-0", "A|R4-1-1", ...
      donor.ids = (donor.block.items || [donor.block]).map((_, i) => `${donor.id}-${i}`);
      bank.byId.set(donor.id, donor);
      bank.ids.push(...donor.ids);
    }
  }
  mixBanks.set(`${level}|${old}`, bank);
  return bank;
}

// How many questions the mixed paper of a level can draw from, and how many of them are made automatically.
function mixBankSize(level) {
  if (!h3PaperData(level)) {
    return null;
  }
  const bank = mixBank(level);
  return { total: bank.ids.length, made: bank.made };
}

// Levels 1-2 print pinyin over the question and the options; the listening questions of the 2.0 papers carry
// none, so it comes from the table built next to the extra texts (EXAM_PY).
function mixWithPinyin(item, level) {
  if (level > 2 || typeof EXAM_PY === "undefined" || !Array.isArray(item.opts) || item.opts_py) {
    return item;
  }
  const optsPy = item.opts.map((option) => EXAM_PY[option]);
  if (optsPy.some((py) => !py)) {
    return item;
  }
  return { ...item, opts_py: optsPy, ...(item.q && EXAM_PY[item.q] ? { q_py: EXAM_PY[item.q] } : {}) };
}

// ---------- what the learner has answered ----------
// state.examSeen[level][bank id] = [minute, 1 when the last answer was right, else 0]. The bank id of a question
// is the paper it comes from and its place there ("A|L2-1-3"), the same on every paper that borrows it. The time is
// kept to the minute, so that of two texts answered on one evening the earlier one comes back first.
const MIX_PASS_SHARE = 0.6;
const MIX_MINUTE = 60000;

function examSeenOf(level) {
  if (!state.examSeen || typeof state.examSeen !== "object") {
    state.examSeen = {};
  }
  if (!state.examSeen[level] || typeof state.examSeen[level] !== "object") {
    state.examSeen[level] = {};
  }
  return state.examSeen[level];
}

function examSeenId(set, q) {
  return q.bid || q.origin || `${set}|${q.key}`;
}

// A writing task counts as known from 60% of its marks; any other question when it is right.
function examSeenRight(q, response) {
  return scoreExamQuestion(q, response) >= (EXAM_SUBJECTIVE.has(q.kind) ? MIX_PASS_SHARE : 1) ? 1 : 0;
}

function noteExamSeen(level, set, q, response, now = Date.now()) {
  examSeenOf(level)[examSeenId(set, q)] = [Math.floor(now / MIX_MINUTE), examSeenRight(q, response)];
}

// Once: the history is filled from the attempts and the mistake notebook that were saved before it existed,
// so the first draw already leaves out what was answered right.
function examSeenBackfill() {
  if (state.examSeenFilled) {
    return;
  }
  state.examSeenFilled = 1;
  const put = (level, id, time, right) => {
    const seen = examSeenOf(level);
    const minute = Math.floor(time / MIX_MINUTE);
    if (!seen[id] || seen[id][0] <= minute) {
      seen[id] = [minute, right];
    }
  };
  for (const attempt of [...(state.examAttempts || [])].sort((a, b) => a.date - b.date)) {
    try {
      if (!attempt.responses || !Array.isArray(attempt.sections) || (attempt.mix && !mixUsable(attempt.level, attempt.mix))) {
        continue;
      }
      const whole = flattenPaper(attempt.level, attempt.set || "A", attempt.mix || null);
      for (const section of cutPaper(whole, attempt.parts || null).sections) {
        for (const q of attempt.sections.includes(section.id) ? section.questions : []) {
          const response = attempt.responses[q.key];
          const blank = response === undefined || response === null || response === "";
          // A blank under the clock was a lost mark; a blank in practice is a question that was not reached.
          if (!blank || attempt.mode !== "practice") {
            put(attempt.level, examSeenId(whole.set, q), attempt.date, examSeenRight(q, response));
          }
        }
      }
    } catch (error) {
      // An attempt that cannot be rebuilt says nothing.
    }
  }
  for (const [id, entry] of Object.entries(state.mistakes || {})) {
    const [level, set, key] = id.split("|");
    if (level && set && key && entry) {
      put(level, `${set}|${key}`, entry.at || 0, entry.ok > 0 ? 1 : 0);
    }
  }
}

// 0: never answered, 1: answered wrong at the last try, 2: answered right. when: the minute of the last answer.
function mixRank(seen, ids) {
  let when = 0;
  let wrong = false;
  let any = false;
  for (const id of ids) {
    const record = seen[id];
    if (record) {
      any = true;
      when = Math.max(when, record[0]);
      wrong = wrong || !record[1];
    }
  }
  return { group: !any ? 0 : wrong ? 1 : 2, when };
}

// How much of the bank of a level is still new: { total, fresh, wrong, right } in questions.
function mixSeenCounts(level) {
  examSeenBackfill();
  const seen = examSeenOf(level);
  const counts = { total: 0, fresh: 0, wrong: 0, right: 0 };
  for (const id of mixBank(level).ids) {
    counts.total += 1;
    counts[!seen[id] ? "fresh" : seen[id][1] ? "right" : "wrong"] += 1;
  }
  return counts;
}

// A draw can be rebuilt when it is of this version and the bank still holds every question it names.
function mixUsable(level, mix) {
  if (!mix || mix.v !== MIX_VERSION || !h3PaperData(level)) {
    return false;
  }
  if (!mix.pick) {
    return true;
  }
  const bank = mixBank(level);
  return typeof mix.pick === "object" && Object.values(mix.pick).every((ids) => (Array.isArray(ids) ? ids : [ids]).every((id) => bank.byId.has(id)));
}

function mixFits(slot, donor) {
  return slot.block.kind === "mc_group" ? donor.block.items.length >= slot.need : (donor.block.items || [donor.block]).length === slot.need;
}

// The slots of the 3.0 paper that take whole texts, per shape: [{ key, block, need }]. parts ({ L: [1, 3] }) keeps
// only the chosen parts.
function mixSlots(level, parts = null) {
  const pooled = [];
  const texts = new Map();
  for (const section of h3PaperData(level).sections) {
    for (const part of section.parts) {
      if (parts && !(parts[section.id] || []).includes(part.part)) {
        continue;
      }
      part.blocks.forEach((block, b) => {
        const signature = mixSignature(section.id, block);
        const slot = { key: `${section.id}${part.part}-${b}`, block, signature, need: (block.items || [block]).length };
        if (signature && MIX_POOLED.has(block.kind)) {
          pooled.push(slot);
        } else if (signature) {
          texts.set(signature, [...(texts.get(signature) || []), slot]);
        }
      });
    }
  }
  return { pooled, texts };
}

// A new draw: for every slot the questions the learner has not answered yet, then the ones answered wrong, then
// the ones answered right, the longest ago first. Equal ones are taken in the bank's own order, started one paper
// further at every draw, so a draw that was left unanswered does not come straight back.
function mixDraw(level, round, parts = null) {
  const bank = mixBank(level);
  const seen = examSeenOf(level);
  const orders = new Map();
  const orderOf = (signature, list, idsOf) => {
    if (!orders.has(signature)) {
      const start = (round * bank.needs.get(signature)) % list.length;
      const ranked = list.map((entry, index) => ({ entry, turn: (index - start + list.length) % list.length, ...mixRank(seen, idsOf(entry)) }));
      ranked.sort((a, b) => a.group - b.group || a.when - b.when || a.turn - b.turn);
      orders.set(signature, ranked);
    }
    return orders.get(signature);
  };
  const slots = mixSlots(level, parts);
  const pick = {};
  const taken = new Map();
  for (const slot of slots.pooled) {
    const order = orderOf(slot.signature, bank.pools.get(slot.signature), (entry) => [entry.id]);
    const from = taken.get(slot.signature) || 0;
    taken.set(slot.signature, from + slot.need);
    pick[slot.key] = slot.block.items.map((_, i) => order[(from + i) % order.length].entry.id);
  }
  const sizeOf = (donor) => (donor.block.items || [donor.block]).length;
  for (const [signature, list] of slots.texts) {
    const order = orderOf(signature, bank.blocks.get(signature), (donor) => donor.ids);
    const used = new Set();
    // The slot that needs the most questions chooses first, so a long text is not spent on a slot a shorter one could fill.
    for (const slot of [...list].sort((a, b) => b.need - a.need)) {
      const first = order.find((row) => !used.has(row.entry) && mixFits(slot, row.entry));
      if (first) {
        // Of the equally new texts, one with exactly the questions the slot asks: the longer texts stay for the longer slots.
        const exact = order.find((row) => !used.has(row.entry) && row.group === first.group && sizeOf(row.entry) === slot.need);
        const donor = (exact || first).entry;
        used.add(donor);
        pick[slot.key] = donor.id;
      }
    }
  }
  return pick;
}

// A draw from before the history: each pool and each shape is walked round after round, in the old bank.
function mixWalk(level, round) {
  const bank = mixBank(level, true);
  const pick = {};
  const slots = mixSlots(level);
  const taken = new Map();
  for (const slot of slots.pooled) {
    const pool = bank.pools.get(slot.signature);
    const start = round * bank.needs.get(slot.signature) + (taken.get(slot.signature) || 0);
    taken.set(slot.signature, (taken.get(slot.signature) || 0) + slot.need);
    pick[slot.key] = slot.block.items.map((_, i) => pool[(start + i) % pool.length].id);
  }
  for (const [signature, list] of slots.texts) {
    const used = new Set();
    [...list].sort((a, b) => b.need - a.need).forEach((slot, j) => {
      const fitting = bank.blocks.get(signature).filter((donor) => !used.has(donor) && mixFits(slot, donor));
      if (fitting.length) {
        const donor = fitting[(round * list.length + j) % fitting.length];
        used.add(donor);
        pick[slot.key] = donor.id;
      }
    });
  }
  return { bank, pick };
}

// The 3.0 paper of a level with each part drawn from the bank. A slot the draw does not name (a part that was
// not asked for, a question the bank no longer holds) keeps the block of the fixed paper.
function mixPaperData(level, mix) {
  const base = h3PaperData(level);
  if (!base) {
    return null;
  }
  const named = mix.pick && typeof mix.pick === "object";
  const { bank, pick } = named ? { bank: mixBank(level), pick: mix.pick } : mixWalk(level, Math.max(0, Number(mix.round) || 0));
  const sections = base.sections.map((section) => ({
    ...section,
    parts: section.parts.map((part) => ({
      ...part,
      blocks: part.blocks.map((block, b) => {
        const signature = mixSignature(section.id, block);
        const ownKey = `${section.id}${part.part}-${b}`;
        const ownIds = (block.items || [block]).map((_, i) => `${EXAM_H3}|${ownKey}-${i}`);
        const own = { ...block, origin: ownIds, bid: ownIds };
        const chosen = pick[ownKey];
        if (!signature || chosen === undefined) {
          return own;
        }
        const need = (block.items || [block]).length;
        if (MIX_POOLED.has(block.kind)) {
          const picked = Array.isArray(chosen) ? chosen.map((id) => bank.byId.get(id)) : [];
          if (picked.length !== need || picked.some((entry) => !entry || !entry.item)) {
            return own;
          }
          return { ...block, items: picked.map((entry) => mixWithPinyin(entry.item, level)), origin: picked.map((entry) => entry.origin), bid: picked.map((entry) => entry.id) };
        }
        const donor = bank.byId.get(chosen);
        if (!donor || !donor.block || !mixFits({ block, need }, donor)) {
          return own;
        }
        const items = donor.block.items ? donor.block.items.slice(0, need) : null;
        return {
          ...donor.block,
          ...(items ? { items } : {}),
          // A text of a 2.0 paper keeps the instruction of its own paper where the task differs (every sentence is used).
          ...(block.kind === "sentence_insert" && (donor.set === "A" || donor.set === "B") ? { ins: donor.ins } : {}),
          origin: (items || [donor.block]).map((_, i) => (donor.set ? `${donor.set}|${donor.key}-${i}` : null)),
          bid: donor.ids.slice(0, need),
        };
      }),
    })),
  }));
  return { ...base, sections };
}

// The next draw of a level. parts ({ L: [1, 3] }) draws only the parts that will be sat, so a drill of one part
// leaves the questions of the others alone. round counts the draws: it tells one draw from another.
function nextMix(level, parts = null) {
  examSeenBackfill();
  state.mixRound = state.mixRound && typeof state.mixRound === "object" ? state.mixRound : {};
  state.mixRound[level] = (state.mixRound[level] || 0) + 1;
  const mix = { round: state.mixRound[level], v: MIX_VERSION, pick: mixDraw(level, state.mixRound[level], parts) };
  saveState();
  return mix;
}

// Does a mock of this level draw from the bank? Yes, unless the learner asked for the fixed paper.
function mixWanted(level, fixedCount) {
  return state.examFixed !== true && Boolean(h3PaperData(level)) && mixBankSize(level).total > fixedCount;
}
