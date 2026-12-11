# -*- coding: utf-8 -*-
"""字母表：英语字母名（ARPAbet 音素） vs 西语字母名（带重音写法）。"""

# (字母, 英语字母名音素, 西语字母名写法)
LETTERS = [
    ("A", "[EY1]", "a"), ("B", "[B][IY1]", "bé"), ("C", "[S][IY1]", "cé"),
    ("D", "[D][IY1]", "dé"), ("E", "[IY1]", "é"), ("F", "[EH1][F]", "éfe"),
    ("G", "[JH][IY1]", "gé"), ("H", "[AE1][CH]", "háche"), ("I", "[AY1]", "í"),
    ("J", "[JH][EY1]", "jóta"), ("K", "[K][EY1]", "ka"), ("L", "[EH1][L]", "éle"),
    ("M", "[EH1][M]", "éme"), ("N", "[EH1][N]", "éne"), ("O", "[OW1]", "o"),
    ("P", "[P][IY1]", "pé"), ("Q", "[K][Y][UW1]", "cú"), ("R", "[AA1][R]", "érre"),
    ("S", "[EH1][S]", "ése"), ("T", "[T][IY1]", "té"), ("U", "[Y][UW1]", "ú"),
    ("V", "[V][IY1]", "úve"), ("W", "[D][AH1][B][AH0][L][Y][UW0]", "dóble úve"),
    ("X", "[EH1][K][S]", "équis"), ("Y", "[W][AY1]", "i griega"), ("Z", "[Z][IY1]", "zeta"),
]

EN = {k: e for k, e, s in LETTERS}
ES = {k: s for k, e, s in LETTERS}

# 缩写 / 字母串：英文读法 = 逐字母英语音素；西语读法 = 逐字母西语字母名
ACRONYMS = [
    ("SUV", ["S", "U", "V"], "车型级别，业务里明确要求按英文字母读"),
    ("HUD", ["H", "U", "D"], "抬头显示，配置名"),
    ("ABS", ["A", "B", "S"], "安全配置"),
    ("ESC", ["E", "S", "C"], "车身稳定，客户确认按英文字母"),
    ("LED", ["L", "E", "D"], "灯组"),
    ("GWM", ["G", "W", "M"], "品牌，客户反馈按英文字母"),
    ("JAC", ["J", "A", "C"], "品牌，最常被读成西语「hac」"),
    ("TM", ["T", "M"], "车型后缀，业务约定按西语读"),
]


def en_text(letters):
    return " ".join(EN[x] for x in letters)


def es_text(letters):
    return " ".join(ES[x] for x in letters)
