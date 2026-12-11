# 汽车营销场景 es-MX ⇄ EN 混说 TTS Demo

面向**拉美汽车营销**的墨西哥西语（es-MX）与英语混说语音合成展示页，用来验证一件事：当车型全称、配置代号和营销话术必须按英文原词嵌进西语句子里时，TTS 能不能读得像当地销售在说话。

🔊 **在线试听**：https://antrofyo.github.io/es-mx-code-switch-demo/

---

## 这个 Demo 解决什么

汽车营销的语音内容有两类刚需：**车型口播**（卖点讲解、配置对比）和**线索承接**（直播话术、试驾邀约、金融促销）。在拉美市场，这两类内容都要按当地真实说话方式产出——西语搭骨架，车系名和配置词原样蹦英文。

覆盖的典型场景：

| 场景 | 内容形态 |
|---|---|
| 车型卖点口播 | SUV / 轿车 / 混动的动力、空间、座舱配置讲解 |
| 直播与短视频话术 | 数字人开播、促销逼单、评论区即时回应 |
| 试驾与到店邀约 | 门店地址、预约时间、试驾路线话术 |
| 金融与置换方案 | 月供、首付、返现、置换补贴讲解 |
| 内容素材批产 | 同一文案多版本、多音色、多平台适配 |

这些场景的共同要求是：**术语不能读错、语气要像本地销售、多条音频音色要统一**。

## 为什么专门做一个 es-MX ⇄ EN 混说 Demo

墨西哥是拉美核心市场，当地消费者说话天然是 Spanglish：西语搭骨架，车系名和配置词原样蹦英文。一条 30 秒的车型口播里，会出现 `SUV`、`2026 Changan CS55 Plus Premium`、`CVT`、`AWD`、`2WD`、`Apple CarPlay`、`cashback`、`test drive` 这类词——**读成西语发音就是营销事故**（`SUV` 读成「埃苏乌韦」、`Premium` 读成「普雷米乌姆」，听众立刻觉得这不是本地人在卖车）。

所以这个 Demo 只考核三件事：

1. **术语发音准确**：英文车型 / 配置词保持英文读法，不被西语化拼读；
2. **语码切换自然**：单句内多次切换不卡顿、不吞词、不换气断层；
3. **音色一致**：同一说话人跨语种输出，音色与韵律不漂移。

## 页面内容

共 **14 条真实合成音频**，分两个板块：

**01 车型车系与车载营销混说播报（6 条，男女声交替）**

覆盖 SUV 卖点、智能座舱、动力与变速箱、豪华配置、金融促销、试驾邀约六类典型营销脚本，术语密度按真实投放话术配置。

**02 多场景西英混说合成展示（8 条）**

日常改约、工程研发沟通、墨西哥城旅行咨询、跨句自由切换等场景，用于对比「术语密集」与「生活化」两种语境下的自然度差异。

**交互能力**

- 西语（橙）/ 英语（蓝）语码切换点高亮开关
- 中文对照一键显示 / 隐藏（方便不懂西语的评审快速理解）
- 播放倍速 0.85x / 1.0x / 1.2x
- 音频互斥播放，移动端自动转卡片布局

## 语言覆盖

页面当前可试听的是 **es-MX ⇄ EN**。汽车营销另外几个主力市场的语种只做覆盖说明，暂不附音频：

| 语种 | 代码 | 市场 | 本地化要点 |
|---|---|---|---|
| 澳洲英语 | en-AU | 澳大利亚 | 皮卡/中型 SUV 为主（Hilux、Ranger、Prado），`ute`、`rego`、`arvo` 等本地词决定「像不像本地店」 |
| 巴西葡语 | pt-BR | 巴西 | `de / di / ti` 读 /dʒ/、鼻化元音重；`Onix`、`HB20`、`Flex`、`financiamento`、`IPVA` 按巴西读法 |
| 马来语 | ms-MY | 马来西亚 | `kereta`、`ansuran`、`insurans`、`harga`；`test drive`、`SUV` 直接借英文 |
| 马来英语 | en-MY | 马来西亚 | 节奏偏平、句尾带 `lah / leh / can`；Proton、Perodua 等品牌名保持英文，不音译 |
| 马来中文 | zh-MY | 马来西亚 | 华语夹马来语与英文品牌名，说「月供 / 头期 / 试驾」而非「按揭 / 首付」 |
| 新加坡英语 | en-SG | 新加坡 | `COE`（拥车证）、`OMV`、`PARF` 必须自然嵌入，不能逐字母念 |

### 一句本地话术示例

- **en-AU**：*“G’day! This ute’s got the lot — tow bar, bull bar, rego sorted. Fancy a test drive this arvo?”*
- **pt-BR**：*“Essa SUV tem câmbio CVT e IPVA pago no primeiro ano. Quer simular o financiamento?”*
- **ms-MY**：*“Kereta ini ansuran serendah RM899 sebulan, insurans pun kami uruskan. Nak test drive hari ini?”*
- **en-MY**：*“This SUV damn worth it lah — low downpayment somemore. Want test drive? Can one.”*
- **zh-MY**：*“这台 SUV 月供 RM899，头期我们帮你压到最低，保险也包。要不要安排试驾？”*
- **en-SG**：*“This one COE included, OMV quite low — about $1.2k a month. Come down for a test drive?”*

### 线上 replace：只有墨西哥西语用音素

下表是线上替换表（`correct_text.jsonl`）里真实生效的写法。**只有 es-MX 走音素，其余语种全部用纯文本**，正好形成对比。

| 市场 / 语种 | SUV 线上写法 | 说明 |
|---|---|---|
| 墨西哥 · es-MX | `[EH1][S] [Y][UW1] [V][IY1]` | **唯一使用音素**；西语模型会把 S-U-V 连读成一个词，只有音素能逼出 es-ju-vi |
| 澳洲 · en-AU | `S,U,V` | 文本 · 逗号强制逐字母 |
| 新加坡 · en-SG | `S,U,V` | 文本 · 与澳洲同一套 |
| 马来西亚 · ms-MY | `S U V` | 文本 · 空格分隔 |
| 马来西亚 · en-MY | 不替换 | 文本 · 原词读法已稳定 |
| 马来西亚 · zh-MY | `SUV`（保留原词） | 文本 · 中文 TTS 直接读字母 |
| 巴西 · pt-BR | 不替换 | 文本 · 葡语原词读法稳定 |

### 墨西哥线：文本优先，音素只兜底

| 原文 | 线上 replace 写法 | 处理方式 |
|---|---|---|
| HUD | `háche-ú-dé` | 文本 · 西语字母名 |
| CVT | `cé-úve-té` | 文本 · 西语字母名 |
| 2WD | `dos-dóble-ú-dé` | 文本 · 数字转西语 + 字母名 |
| AWD | `all wheel drive` | 文本 · 换成英文全称 |
| PREMIUM | `Premium` | 文本 · 只调大小写 |
| SUV | `[EH1][S] [Y][UW1] [V][IY1]` | **音素** · 文本怎么写都会被连读 |
| Geely | `[JH][IY1] [L][IY1]` | **音素** · 品牌词 |
| MONJARO | `[M][AA1][N][JH][AA1][R][OW0]` | **音素** · 车系名 |
| STARRAY | `[S][T][AA1] [R][EY1]` | **音素** · 车系名 |
| EM-i | `[IY1] [EH1][M] [AY1]` | **音素** · 动力代号 |
| UNI-K | `[Y][UW1] [N][IY1] [K][EY1]` | **音素** · 车系名 |

### 原文 vs 送进 TTS 的文本（es-MX 实例）

| 原文 | 过完替换表后送进 TTS 的文本 |
|---|---|
| ¿Buscas una **SUV** con estilo? Conoce la nueva **2026 Changan CS55 Plus Premium**… | ¿Buscas una `[EH1][S] [Y][UW1] [V][IY1]` con estilo? Conoce la nueva `dos mil veintiséis` `changan cé-ése cincuenta y cinco plass` Premium… |
| Esta **SUV** combina espacio y potencia: la **2026 Geely Coolray Lite** viene con transmisión **CVT**… | Esta `[EH1][S] [Y][UW1] [V][IY1]` combina espacio y potencia: la `dos mil veintiséis` `[JH][IY1] [L][IY1]` Coolray `light` viene con transmisión `cé-úve-té`… |
| Llévate tu nueva **GWM H6 Premium 2026** … bono especial de **cashback** | Llévate tu nueva `[JH][IY1] [D][AH1][B][AH0][L][Y][UW0] [EH1][M] háche-seis` Premium `dos mil veintiséis` … bono especial de cashback |
| … la respuesta del **Changan UNI-K Premium 2WD** … | … la respuesta del `changan [Y][UW1] [N][IY1] [K][EY1] Premium dos-dóble-ú-dé` … |

选择顺序：英文原样 → 西语化拼写 / 西语字母名 → 音素。整句示例：`Toyota RAV4 SUV` → `Toyota Rav cuatro [EH1][S] [Y][UW1] [V][IY1]`。

## 音频与音色

- 合成引擎：内部 TTS 服务，es-MX 男声 / 女声各一，同一说话人在所有样例中保持一致。
- 质量把关：每条音频经多轮重合成与盲听抽检优选，保留术语读音准确、切换自然的版本。
- 格式：MP3，单条 6–15 秒，整包约 3 MB。

## 目录结构

```text
.
├── index.html          # 主展示页
├── style.css           # 样式（含移动端卡片布局）
├── app.js              # 交互逻辑（高亮 / 中译 / 倍速 / 互斥播放）
├── data/
│   └── samples.js      # 样例数据：音频路径、西英分段文本、中译、标签
└── assets/audio/       # 14 条 MP3（6 条车型 + 8 条通用）
```

## 本地预览

```bash
# 方式一：直接双击 index.html（用 samples.js 而非 fetch，无需起服务）
open index.html

# 方式二：起本地静态服务
python3 -m http.server 8000
# 访问 http://127.0.0.1:8000
```

## 新增一条样例

1. 把音频放进 `assets/audio/`，命名如 `auto04_female.mp3`；
2. 在 `data/samples.js` 追加一条：`id / title / gender / speakerLabel / tags / audio / duration / segments / zh`；
3. `segments` 按 `{ lang: "es" | "en", text: "..." }` 切分，页面自动渲染高亮；`zh` 为中文对照。

## 部署

已启用 GitHub Pages（`main` 分支根目录，`Deploy from a branch`）。推送到 `main` 后约 1 分钟自动构建，访问：

https://antrofyo.github.io/es-mx-code-switch-demo/

## Roadmap

- [ ] 补一套 pt-BR（巴西葡语）混说样例，覆盖巴西市场
- [ ] 增加 A/B 对比模式，同一文案多音色并排试听
- [ ] 支持一键批量重合成：给文案直接出片

---

本页用于能力展示与内部评审，样例文案为虚构营销脚本，不涉及真实车型报价与商业承诺。
