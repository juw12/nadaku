"""Builds syllabus/hsk<level>.js: every list of the HSK 3.0 syllabus, for the syllabus browser and the syllabus flashcards.

Source: the level syllabus PDFs of chinesemocktest.com (an independent site that compiles the syllabus of the new HSK),
the same files scripts/build_syllabus.py counts. Only the lists themselves go into Nadaku: the words and characters
with their pinyin, the names of the grammar points, the topics, and the task types with the number of tasks of each.
The example sentences and the task descriptions of the PDFs are not copied; the pages link to the PDFs.

Meanings: a word that is in Nadaku's decks (words.js) uses the deck's own meaning, unless the syllabus lists it at that
level under another reading or sense: those are in scripts/syllabus_readings.tsv. Every other word of HSK 1 to 6 takes
its English and Indonesian meaning from scripts/syllabus_glosses.tsv. Both files were written for Nadaku. Words of
HSK 7-9 that are not in the decks have no meaning.

A row of `words` is one of:
    [word, pinyin]                           in the decks under the same spelling
    [word, pinyin, "deck word"]              in the decks under another spelling
    [word, pinyin, en, id]                   not in the decks, meaning from syllabus_glosses.tsv
    [word, pinyin, en, id, "deck word"]      in the decks, meaning of this reading from syllabus_readings.tsv
    [word, pinyin, 0]                        not in the decks, no meaning (HSK 7-9)
A row of `chars` is [character, pinyin] for a character to recognise, or [character, pinyin, 1] when the character is
also on the handwriting list (see CHARS in scripts/build_syllabus.py for how the two lists are told apart).

Usage:
    python scripts/build_syllabus_lists.py            write the seven files
    python scripts/build_syllabus_lists.py --check    fail if a file differs from a fresh build

Needs PyMuPDF (pip install pymupdf).
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import build_syllabus as base

ROOT = base.ROOT
TARGET = ROOT / "syllabus"
GLOSSES = ROOT / "scripts" / "syllabus_glosses.tsv"
READINGS = ROOT / "scripts" / "syllabus_readings.tsv"
SECTIONS = ("Vocabulary", "Character", "Topic", "Task", "Grammar")

# Misprints of the PDFs are set right with base.PINYIN_FIX: (word, pinyin as printed) -> pinyin.
# A word printed without its first character: (word, pinyin as printed) -> word.
WORD_FIX = {("客气", "búkèqi"): "不客气"}
# Characters 354 to 363 of HSK 6 are printed without pinyin.
CHAR_PINYIN = {"恶": "è", "帆": "fān", "凡": "fán", "犯": "fàn", "妨": "fáng", "肺": "fèi", "氛": "fēn", "奉": "fèng", "辅": "fǔ", "肝": "gān"}


def cell_text(page, box):
    if box is None:
        return ""
    import fitz

    return re.sub(r"\s+", "", page.get_text("text", clip=fitz.Rect(box) + (1, 1, -1, -1)))


def tables(level):
    """The numbered rows of each of the five tables of a level, without the running number.

    Reading the tables of a PDF takes up to two minutes, so the rows are kept next to the PDF (.cache/syllabus).
    """
    import fitz

    base.pdf_text(level)  # downloads the PDF once
    source = base.CACHE / f"new-hsk{level}-syllabus.pdf"
    kept = base.CACHE / f"new-hsk{level}-tables.json"
    if kept.exists() and kept.stat().st_mtime >= source.stat().st_mtime:
        return json.loads(kept.read_text(encoding="utf-8"))
    found = {name: [] for name in SECTIONS}
    section = None
    with fitz.open(base.CACHE / f"new-hsk{level}-syllabus.pdf") as document:
        for page in document:
            head = [line.strip() for line in page.get_text().split("\n")[:3]]
            title = next((line for line in head if line.startswith("New HSK Level")), "")
            match = re.search(r"(Vocabulary|Character|Topic|Task|Grammar)$", title)
            if match:
                section = match.group(1)
            if section is None:
                continue
            for table in page.find_tables().tables:
                for row in table.rows:
                    cells = [cell_text(page, box) for box in row.cells]
                    if cells and cells[0].isdigit():
                        found[section].append(cells[1:3] if section in ("Vocabulary", "Character") else cells[1:])
    # Only what the build uses is kept: word and pinyin, and the names in the three other tables.
    found["Grammar"] = [row[:4] for row in found["Grammar"]]
    found["Topic"] = [row[:3] for row in found["Topic"]]
    found["Task"] = [row[:1] for row in found["Task"]]
    kept.write_text(json.dumps(found, ensure_ascii=False), encoding="utf-8")
    return found


def pinyin_of(raw):
    return raw.replace("\u0261", "g").replace("’", "'").strip()


def sort_key(pinyin, word):
    plain = unicodedata.normalize("NFD", pinyin.split(" / ")[0].lower())
    plain = "".join(ch for ch in plain if not unicodedata.combining(ch))
    return (re.sub(r"[^a-zü]", "", plain.replace("u\u0308", "ü")), pinyin, word)


def load_glosses():
    glosses = {}
    for number, line in enumerate(GLOSSES.read_text(encoding="utf-8").split("\n"), 1):
        if not line.strip() or line.startswith("#"):
            continue
        parts = line.split("\t")
        if len(parts) != 3 or not all(part.strip() for part in parts):
            raise SystemExit(f"syllabus_glosses.tsv line {number}: expected word, English, Indonesian")
        word, english, indonesian = (part.strip() for part in parts)
        if word in glosses:
            raise SystemExit(f"syllabus_glosses.tsv line {number}: {word} is listed twice")
        glosses[word] = (english, indonesian)
    return glosses


def load_readings():
    readings = {}
    for number, line in enumerate(READINGS.read_text(encoding="utf-8").split("\n"), 1):
        if not line.strip() or line.startswith("#"):
            continue
        parts = [part.strip() for part in line.split("\t")]
        if len(parts) != 4 or not all(parts) or parts[0] not in base.LEVELS or (parts[0], parts[1]) in readings:
            raise SystemExit(f"syllabus_readings.tsv line {number}: expected level, word, English, Indonesian, once per word and level")
        readings[(parts[0], parts[1])] = (parts[2], parts[3])
    return readings


def character_lists():
    """Per level: the characters to recognise as [character, pinyin], with 1 added for a character to write by hand.

    The character table of a PDF is the list to recognise followed by the handwriting list. A character that is
    there twice is on both lists. HSK 1 and 2 share one handwriting list, so the table of HSK 2 also holds
    characters of HSK 1: those are marked in the list of HSK 1 and are not characters of HSK 2.
    """
    rows = {}
    home = {}
    for level in base.LEVELS:
        seen = {}
        for char, pinyin in (row[:2] for row in tables(level)["Character"]):
            pinyin = pinyin_of(pinyin) or CHAR_PINYIN.get(char, "")
            if len(char) != 1 or not pinyin:
                raise SystemExit(f"HSK {level}: character row without pinyin: {char!r}")
            entry = seen.setdefault(char, {"readings": [], "times": 0})
            entry["times"] += 1
            if pinyin not in entry["readings"]:
                entry["readings"].append(pinyin)
        rows[level] = {}
        for char, entry in seen.items():
            if char in home:
                if entry["times"] != 1 or (home[char], level) != ("1", "2"):
                    raise SystemExit(f"HSK {level}: {char} of HSK {home[char]} is listed {entry['times']} times here")
                rows[home[char]][char]["write"] = True
                continue
            if entry["times"] > 2:
                raise SystemExit(f"HSK {level}: {char} is listed {entry['times']} times")
            home[char] = level
            pinyin = " / ".join(sorted(entry["readings"], key=lambda reading: sort_key(reading, "")))
            rows[level][char] = {"pinyin": pinyin, "write": entry["times"] == 2}
    lists = {}
    for level in base.LEVELS:
        chars = [[char, entry["pinyin"], 1] if entry["write"] else [char, entry["pinyin"]] for char, entry in rows[level].items()]
        chars.sort(key=lambda row: sort_key(row[1], row[0]))
        numbers = (len(chars), sum(1 for row in chars if len(row) == 3))
        if numbers != base.CHARS[level]:
            raise SystemExit(f"HSK {level}: {numbers} characters to recognise and to write, expected {base.CHARS[level]}")
        lists[level] = chars
    return lists


def build_level(level, nadaku, glosses, readings_of, used, chars):
    found = tables(level)
    counts = base.COUNTS[level]
    sizes = (len(found["Topic"]), len(found["Task"]), len(found["Grammar"]), len(found["Character"]))
    if sizes != counts:
        raise SystemExit(f"HSK {level}: tables have {sizes} rows, expected {counts}")

    unique = {}
    for word, pinyin in (row[:2] for row in found["Vocabulary"]):
        word = re.sub(r"\d+$", "", word)
        word = WORD_FIX.get((word, pinyin_of(pinyin)), word)
        pinyin = base.PINYIN_FIX.get((word, pinyin_of(pinyin)), pinyin_of(pinyin))
        if not word or not pinyin:
            raise SystemExit(f"HSK {level}: vocabulary row without word or pinyin: {word!r} {pinyin!r}")
        readings = unique.setdefault(word, [])
        if pinyin not in readings:
            readings.append(pinyin)
    words = []
    for word, readings in unique.items():
        pinyin = " / ".join(sorted(readings, key=lambda reading: sort_key(reading, "")))
        in_deck = sorted(base.forms(word) & nadaku, key=lambda form: (form != word, -len(form), form))
        if in_deck and (level, word) in readings_of:
            used.add((level, word))
            words.append([word, pinyin, *readings_of[(level, word)], in_deck[0]])
        elif in_deck:
            words.append([word, pinyin] if in_deck[0] == word else [word, pinyin, in_deck[0]])
        elif level == "7-9":
            # The words HSK 7-9 lists again have another reading or sense there: the meaning of the lower level is not used.
            words.append([word, pinyin, 0])
        elif word in glosses:
            used.add(word)
            words.append([word, pinyin, *glosses[word]])
        else:
            raise SystemExit(f"HSK {level}: {word} is not in the decks and has no meaning in syllabus_glosses.tsv")
    words.sort(key=lambda row: sort_key(row[1], row[0]))

    grammar = [row[:4] for row in found["Grammar"]]
    topics = [row[:3] for row in found["Topic"]]
    tasks = []
    for row in found["Task"]:
        if tasks and tasks[-1][0] == row[0]:
            tasks[-1][1] += 1
        else:
            tasks.append([row[0], 1])
    data = {"entries": len(found["Vocabulary"]), "words": words, "chars": chars, "grammar": grammar, "topics": topics, "tasks": tasks}
    return (
        "// Generated by scripts/build_syllabus_lists.py from the syllabus PDF of chinesemocktest.com. Do not edit by hand.\n"
        f"// HSK {level} of the HSK 3.0 syllabus: words (A to Z by pinyin), characters to recognise (a third value of 1: also to write by hand),\n"
        "// grammar points, topics, task types with the number of tasks of each.\n"
        f'SYLLABUS_LISTS["{level}"] = ' + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    )


def main():
    words_source = (ROOT / "words.js").read_text(encoding="utf-8")
    nadaku = {entry[0] for entry in json.loads(words_source[words_source.index("["):words_source.rindex("]") + 1])}
    glosses = load_glosses()
    readings_of = load_readings()
    used = set()
    chars_of = character_lists()
    check = "--check" in sys.argv
    TARGET.mkdir(exist_ok=True)
    stale = []
    for level in base.LEVELS:
        built = build_level(level, nadaku, glosses, readings_of, used, chars_of[level])
        target = TARGET / f"hsk{level}.js"
        if check:
            if not target.exists() or target.read_text(encoding="utf-8") != built:
                stale.append(target.name)
        else:
            target.write_text(built, encoding="utf-8", newline="\n")
        data = json.loads(built[built.index("] = ") + 4:built.rindex(";")])
        kinds = [sum(1 for row in data["words"] if len(row) == size) for size in (2, 3, 4, 5)]
        none = sum(1 for row in data["words"] if len(row) == 3 and row[2] == 0)
        print(f"HSK {level}: {data['entries']} entries, {len(data['words'])} words (deck {kinds[0] + kinds[1] - none + kinds[3]}, of them {kinds[3]} with the meaning of "
              f"another reading; own meaning {kinds[2]}; no meaning {none}), {len(data['chars'])} characters to recognise, {sum(1 for row in data['chars'] if len(row) == 3)} of them to write, "
              f"{len(data['grammar'])} grammar, {len(data['topics'])} topics, {len(data['tasks'])} task types, {len(built):,} characters", flush=True)
    unused = sorted(set(glosses) - used)
    if unused:
        raise SystemExit(f"syllabus_glosses.tsv has {len(unused)} words no level needs: {' '.join(unused[:20])}")
    unused = sorted(str(key) for key in set(readings_of) - used)
    if unused:
        raise SystemExit(f"syllabus_readings.tsv has {len(unused)} rows no level needs: {' '.join(unused[:20])}")
    if stale:
        raise SystemExit(f"out of date: {' '.join(stale)}: run python scripts/build_syllabus_lists.py")
    print("syllabus lists are up to date" if check else f"wrote {len(base.LEVELS)} files to {TARGET.name}/")


if __name__ == "__main__":
    main()
