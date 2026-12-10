"""Short helpers for writing the HSK 3.0 mock papers (scripts/h3/hsk*.py).

Every question carries a translation (id, en) and an explanation (ex_id, ex_en).
An explanation written as one string is a quote of the words that decide the answer;
a pair is (Indonesian, English).
"""

CHOOSE = ["Pilih jawaban yang benar.", "Choose the correct answer."]


def _ex(ex):
    if isinstance(ex, (tuple, list)):
        return {"ex_id": ex[0], "ex_en": ex[1]}
    return {"ex_id": f"Kunci: 「{ex}」.", "ex_en": f"Key: 「{ex}」."}


def _lines(value):
    return value if isinstance(value, list) else [value]


def pc(zh, pics, ans, id, en, ex):
    """Listening: one sentence, three pictures."""
    return {"zh": zh, "pics": pics, "ans": ans, "id": id, "en": en, **_ex(ex)}


def pm(zh, ans, id, en, ex):
    """One line (or a dialogue) to match with a picture of the block."""
    return {"zh": zh, "ans": ans, "id": id, "en": en, **_ex(ex)}


def hear(audio, q, opts, ans, id, en, ex):
    """Listening: a recording, a question (None when the recording is the question) and the options."""
    item = {"audio": _lines(audio), "opts": opts, "ans": ans, "id": id, "en": en, **_ex(ex)}
    if q:
        item["q"] = q
    return item


def read(passage, q, opts, ans, id, en, ex):
    """Reading: a short text, its question and the options."""
    return {"passage": passage, "q": q, "opts": opts, "ans": ans, "id": id, "en": en, **_ex(ex)}


def line(zh, ans, id, en, ex):
    """One sentence of a matching or word-bank block; ans is the index in the block's list."""
    return {"zh": zh, "ans": ans, "id": id, "en": en, **_ex(ex)}


def ask(q, opts, ans, ex):
    """One question of a group that shares a recording or a text."""
    return {"q": q, "opts": opts, "ans": ans, **_ex(ex)}


def blank(opts, ans, ex):
    """One blank of a text with its own options."""
    return {"opts": opts, "ans": ans, **_ex(ex)}


def gap(ans, ex):
    """One gap of a text: the index in the block's list of sentences or paragraphs."""
    return {"ans": ans, **_ex(ex)}


def char(zh, py, ans, id, en, ex):
    """Writing: the character for the pinyin shown in the blank."""
    return {"zh": zh, "py": py, "ans": ans, "id": id, "en": en, **_ex(ex)}


def sentence(pic, word, samples, id, en):
    """Writing: one sentence with the word, about the picture."""
    return {"pic": pic, "word": word, "samples": samples, "id": id, "en": en}


def block(kind, items=None, **extra):
    data = {"kind": kind, **extra}
    if items is not None:
        data["items"] = items
    return data


def part(number, kind, ins, *blocks):
    return {"part": number, "kind": kind, "ins": list(ins), "blocks": list(blocks)}


def section(id, minutes, *parts):
    return {"id": id, "minutes": minutes, "parts": list(parts)}


def paper(level, plays, *sections):
    # CTI has published no pass mark for HSK 3.0; 60% of the total is the working line of the app.
    total = 100 * len(sections)
    return {"level": level, "total": total, "pass": total * 6 // 10, "plays": plays, "sections": list(sections)}
