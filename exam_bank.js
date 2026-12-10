/* Nadaku question bank for the HSK 3.0 mock: "new questions every time".
   A mixed paper keeps the sections, parts, question counts and time of the 3.0 paper of its level, and fills each
   part from every question of that level that has the same shape:
     - the fixed 3.0 paper (set "H3"),
     - the two HSK 2.0 papers (sets "A" and "B"), where a part has the same question type,
     - the extra 3.0 texts (set "M", exam_h3_more.js),
     - questions made here from the sentence bank (tatoeba.js) and the pictures: a picture for a sentence,
       a sentence for a picture word. Those are marked "made".
   A draw is { round, v }: the same round gives the same paper, so a paused exam and its result page can be
   rebuilt. Round after round each part walks through its pool before a question comes back.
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

function mixBank(level) {
  const sources = mixSources(level);
  const stamp = sources.map(([set]) => set).join("");
  const cached = mixBanks.get(level);
  if (cached && cached.stamp === stamp) {
    return cached;
  }
  const base = h3PaperData(level);
  const bank = { stamp, pools: new Map(), blocks: new Map(), needs: new Map(), made: 0 };
  // What the 3.0 paper asks for: per pool the questions of one paper, per block shape the slots of one paper.
  for (const section of base.sections) {
    for (const part of section.parts) {
      for (const block of part.blocks) {
        const signature = mixSignature(section.id, block);
        if (signature) {
          bank.needs.set(signature, (bank.needs.get(signature) || 0) + (MIX_POOLED.has(block.kind) ? block.items.length : 1));
        }
      }
    }
  }
  const wanted = new Set(bank.needs.keys());
  for (const [set, paper] of sources) {
    for (const section of paper.sections) {
      for (const part of section.parts) {
        part.blocks.forEach((block, b) => {
          const signature = mixSignature(section.id, block);
          if (!signature || !wanted.has(signature)) {
            return;
          }
          const key = `${section.id}${part.part}-${b}`;
          if (MIX_POOLED.has(block.kind)) {
            const pool = bank.pools.get(signature) || [];
            block.items.forEach((item, i) => pool.push({ item, origin: `${set}|${key}-${i}` }));
            bank.pools.set(signature, pool);
          } else {
            const list = bank.blocks.get(signature) || [];
            list.push({ block, set, key, ins: part.ins });
            bank.blocks.set(signature, list);
          }
        });
      }
    }
  }
  const made = mixMadeItems(level);
  const addMade = (signature, items) => {
    if (bank.pools.has(signature) && items.length) {
      bank.pools.get(signature).push(...items.map((item) => ({ item, origin: null })));
      bank.made += items.length;
    }
  };
  addMade("L|pic_choose|3", made.picChoose);
  addMade("W|sentence_write", made.sentenceWrite);
  if (bank.blocks.has("R|pic_match|read|5")) {
    const size = bank.blocks.get("R|pic_match|read|5")[0].block.pics.length;
    const fitting = made.picMatch.filter((block) => block.pics.length === size);
    bank.blocks.get("R|pic_match|read|5").push(...fitting.map((block) => ({ block, set: null, key: null, ins: null })));
    bank.made += fitting.length * 5;
  }
  for (const [signature, pool] of bank.pools) {
    bank.pools.set(signature, mixShuffle(pool, `${level}${signature}`));
  }
  for (const [signature, list] of bank.blocks) {
    bank.blocks.set(signature, mixShuffle(list, `${level}${signature}`));
  }
  mixBanks.set(level, bank);
  return bank;
}

// How many questions the mixed paper of a level can draw from, and how many of them are made automatically.
function mixBankSize(level) {
  if (!h3PaperData(level)) {
    return null;
  }
  const bank = mixBank(level);
  let total = 0;
  for (const section of h3PaperData(level).sections) {
    for (const part of section.parts) {
      for (const block of part.blocks) {
        if (!mixSignature(section.id, block)) {
          total += (block.items || [block]).length;
        }
      }
    }
  }
  for (const pool of bank.pools.values()) {
    total += pool.length;
  }
  for (const list of bank.blocks.values()) {
    total += list.reduce((sum, donor) => sum + (donor.block.items || [donor.block]).length, 0);
  }
  return { total, made: bank.made };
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

// The 3.0 paper of a level with each part drawn from the bank.
function mixPaperData(level, mix) {
  const base = h3PaperData(level);
  if (!base) {
    return null;
  }
  const bank = mixBank(level);
  const round = Math.max(0, Number(mix.round) || 0);
  const taken = new Map();
  // Whole blocks (a text with its questions) are handed out before the paper is built. Within one shape the slot
  // that needs the most questions chooses first, so a long text is not spent on a slot a shorter one could fill.
  const donors = new Map();
  const slots = new Map();
  for (const section of base.sections) {
    for (const part of section.parts) {
      for (const block of part.blocks) {
        const signature = mixSignature(section.id, block);
        if (signature && !MIX_POOLED.has(block.kind)) {
          slots.set(signature, [...(slots.get(signature) || []), { block, need: (block.items || [block]).length }]);
        }
      }
    }
  }
  for (const [signature, list] of slots) {
    const usedBlocks = new Set();
    [...list].sort((a, b) => b.need - a.need).forEach((slot, j) => {
      const fitting = bank.blocks.get(signature).filter((donor) => !usedBlocks.has(donor.block) && (slot.block.kind === "mc_group"
        ? donor.block.items.length >= slot.need : (donor.block.items || [donor.block]).length === slot.need));
      if (fitting.length) {
        const donor = fitting[(round * list.length + j) % fitting.length];
        usedBlocks.add(donor.block);
        donors.set(slot.block, donor);
      }
    });
  }
  const sections = base.sections.map((section) => ({
    ...section,
    parts: section.parts.map((part) => ({
      ...part,
      blocks: part.blocks.map((block, b) => {
        const signature = mixSignature(section.id, block);
        const ownKey = `${section.id}${part.part}-${b}`;
        const own = { ...block, origin: (block.items || [block]).map((_, i) => `${EXAM_H3}|${ownKey}-${i}`) };
        if (!signature) {
          return own;
        }
        if (MIX_POOLED.has(block.kind)) {
          const pool = bank.pools.get(signature);
          const need = block.items.length;
          const start = round * bank.needs.get(signature) + (taken.get(signature) || 0);
          taken.set(signature, (taken.get(signature) || 0) + need);
          const picked = block.items.map((_, i) => pool[(start + i) % pool.length]);
          return { ...block, items: picked.map((entry) => mixWithPinyin(entry.item, level)), origin: picked.map((entry) => entry.origin) };
        }
        const need = (block.items || [block]).length;
        const donor = donors.get(block);
        if (!donor) {
          return own;
        }
        const items = donor.block.items ? donor.block.items.slice(0, need) : null;
        return {
          ...donor.block,
          ...(items ? { items } : {}),
          // A text of a 2.0 paper keeps the instruction of its own paper where the task differs (every sentence is used).
          ...(block.kind === "sentence_insert" && (donor.set === "A" || donor.set === "B") ? { ins: donor.ins } : {}),
          origin: (items || [donor.block]).map((_, i) => (donor.set ? `${donor.set}|${donor.key}-${i}` : null)),
        };
      }),
    })),
  }));
  return { ...base, sections };
}

// The next draw of a level: one round further each time a mixed paper is started.
function nextMix(level) {
  state.mixRound = state.mixRound && typeof state.mixRound === "object" ? state.mixRound : {};
  state.mixRound[level] = (state.mixRound[level] || 0) + 1;
  saveState();
  return { round: state.mixRound[level], v: MIX_VERSION };
}
