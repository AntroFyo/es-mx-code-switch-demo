# -*- coding: utf-8 -*-
"""按字母覆盖度给两种读法打分（token 级匹配）。"""
import json, re, sys, unicodedata
sys.path.insert(0, ".")
from letters_set import ACRONYMS

asr = json.load(open("asr_letters.json", encoding="utf-8"))

EN_ALIAS = {"a": ["a", "ey"], "b": ["b", "bee", "be"], "c": ["c", "see", "ce"],
            "d": ["d", "dee"], "e": ["e"], "g": ["g", "gee"], "h": ["h", "aitch"],
            "j": ["j", "jay"], "l": ["l", "el"], "m": ["m", "em"], "s": ["s", "es"],
            "t": ["t", "tee"], "u": ["u", "you"], "v": ["v", "vee"], "w": ["w", "double u"],
            "x": ["x", "ex"], "y": ["y", "why"], "z": ["z", "zee"]}
ES_ALIAS = {"a": ["a"], "b": ["be", "b"], "c": ["ce", "c"], "d": ["de", "d"], "e": ["e"],
            "g": ["ge", "g"], "h": ["hache", "h"], "j": ["jota", "j"], "l": ["ele", "l"],
            "m": ["eme", "m"], "s": ["ese", "s"], "t": ["te", "t"], "u": ["u"],
            "v": ["uve", "v"], "w": ["doble u", "doble v", "doble uve", "w"],
            "x": ["equis", "x"], "y": ["i griega", "y"], "z": ["zeta", "z"]}


def norm(s):
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").lower()
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]+", " ", s)).strip()


def cover(text, letters, alias):
    toks = norm(text).split()
    pos, hit_letters = 0, []
    for L in letters:
        found = None
        for a in alias.get(L.lower(), [L.lower()]):
            parts = a.split()
            for i in range(pos, len(toks) - len(parts) + 1):
                if toks[i:i + len(parts)] == parts:
                    found = i + len(parts)
                    break
            if found is not None:
                break
        if found is not None:
            hit_letters.append(L)
            pos = found
        else:
            hit_letters.append("·")
    return hit_letters


rows = []
for name, letters, note in ACRONYMS:
    row = {"name": name, "letters": letters, "note": note}
    for mode, lang, alias in (("en", "eng-US", EN_ALIAS), ("es", "spa-ES", ES_ALIAS)):
        for tag in ("f", "m"):
            tr = asr.get(f"A_{name}_{mode}_{tag}.mp3|{lang}", "")
            other = asr.get(f"A_{name}_{mode}_{tag}.mp3|{'spa-ES' if lang == 'eng-US' else 'eng-US'}", "")
            hl = cover(tr, letters, alias)
            row[f"{mode}_{tag}"] = {
                "tr": tr, "other": other, "hit": hl,
                "n": sum(1 for x in hl if x != "·"), "of": len(letters),
            }
    rows.append(row)

s = {"en_ok": 0, "es_ok": 0, "total": len(rows)}
for r in rows:
    if r["en_f"]["n"] == r["en_f"]["of"] and r["en_m"]["n"] == r["en_m"]["of"]:
        s["en_ok"] += 1
    if r["es_f"]["n"] == r["es_f"]["of"] and r["es_m"]["n"] == r["es_m"]["of"]:
        s["es_ok"] += 1

json.dump({"rows": rows, "summary": s}, open("letters_scores.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print(json.dumps(s, ensure_ascii=False))
for r in rows:
    print(r["name"].ljust(4),
          "EN", r["en_f"]["n"], r["en_m"]["n"], "|", r["en_f"]["tr"][:30].ljust(30),
          "ES", r["es_f"]["n"], r["es_m"]["n"], "|", r["es_f"]["tr"][:30])
