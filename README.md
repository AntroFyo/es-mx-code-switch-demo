# 西英混说 · 墨西哥西语口播合成能力展示

es-MX（墨西哥西语）车型口播天然是 code-switching 的：西语句子里嵌着英语车名、缩写和字母数字代号。
这个页面把「怎么读对、读顺」这件事拆成三部分展示：线上归一化规则、可试听的样例、300 条样本的评测分布。

打开 `index.html` 即可（无构建步骤、无外部依赖、音频随仓库托管）。

## 结构

```
index.html          主页：归一化规则、业务样例试听、300 条评测分布
classics.html       经典混说样例页：10 句 + 双 ASR 判读
audio/              40 条业务样例音频，全部由线上接口实时合成
audio_classics/     20 条经典样例音频（10 句 × 男女声）
scripts/generate_demo.py   调接口复现任意一条音频
.nojekyll           关掉 GitHub Pages 的 Jekyll 处理
```

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

直接双击 `index.html` 也能看，`audio/` 用相对路径，file:// 下可正常播放。

## 重新合成音频

凭证只走环境变量，不写进仓库：

```bash
export TTS_TOKEN_KEY=<token>
export TTS_APP_ID=<app id>
export TTS_ACCOUNT_TOKEN=<account token>

python scripts/generate_demo.py \
    --text "Chécate la GEELY MONJARO 2026: trae HUD y 221 caballos." \
    --speaker mx_female_ref02 \
    --out audio/s1_v1_f.mp3
```

音色：`mx_female_ref02`（女）/ `mx_male_ref01`（男）。参数固定 `speed_factor=1.0`、`volume=0`、
`text_lang=en`（墨西哥链路的约定，西语文本由服务端 replace 处理）。

## 经典样例页的评测方法

同一段音频分别送 `spa-ES` 与 `eng-US` 两路 ASR，各输出一份互不参考的转写，再按成分与目标文本做字符级相似度比对：
`≥0.80 命中`、`0.60–0.80 写法差异`、`<0.60 走形`。英语片段看英语耳朵，已被西语吸收的借词（parkear、marqueta、
vacunar la carpeta 等）看西语耳朵。男女声都过才算通过。

素材出处：Poplack (1980)、Pfaff (1979)（转引自 Hennecke & Wiesinger 2025）、Myriam del Río Hernández 的 Spanglish 词表。

## 数据口径

- 300 条样本 = 50 条脚本 × 6 个音色（S1/S2/S3 各男女一版），来自墨西哥市场口播评测表 12.02 迭代区间（第 66–367 行）。
- P0–P3 是当地人逐词标注的四级分类：P0 车名/数字/货币、P1 其他普通词、P2 语调韵律、P3 语音质量。
- 页面上的数字是「该等级下有条目被点名」的样本数，不是逐词错误总数；四类全 `No issues` 的样本为 2 / 300。
- 归一化对照区的「原文 → 归一化」文本来自线上 replace 接口的真实返回。

## 说明

车型名与文案均为业务真实素材，本页仅用于内部能力评审，不对外分发。
