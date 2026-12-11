# 汽车营销场景 es-MX ⇄ EN 混说 TTS Demo

面向**拉美汽车营销**的墨西哥西语（es-MX）与英语混说语音合成展示页，用来验证一件事：当车型全称、配置代号和营销话术必须按英文原词嵌进西语句子里时，TTS 能不能读得像当地销售在说话。

🔊 **在线试听**：https://antrofyo.github.io/es-mx-code-switch-demo/

## 业务背景

这个 Demo 的业务侧背景是 **Aimotion**：一家总部位于硅谷的 AI 公司，面向汽车这类高价值、长决策周期行业，提出「长周期任务模型」（long horizon task model），把内容生产、线索获取、潜客培育、试驾邀约到成交转化的整条购车旅程做成可配置的 AI 能力。业务覆盖美洲、欧洲与亚太市场，客户从大型车企集团到区域经销商。

产品侧是 Octo 套件：

| 产品 | 作用 |
|---|---|
| Octo Cut | 内容生产与剪辑 |
| Octo Live | 数字人直播 |
| Octo Agent | 直播互动承接 |
| Octo Dashboard | 跨平台数据看板 |
| Octo GEO | AI 推荐优化 |

本页的 es-MX ⇄ EN 混说样例，对应的是这套能力在墨西哥市场最基础的一环：做车型口播、直播话术和试驾邀约时，先把配置缩写与车系名读对。

> 公司定位与产品信息整理自 Aimotion 官网（2026 年），仅作业务背景说明。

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

共 **20 条真实合成音频**，分三个板块：

**01 车型车系与车载营销混说播报（6 条，男女声交替）**

覆盖 SUV 卖点、智能座舱、动力与变速箱、豪华配置、金融促销、试驾邀约六类典型营销脚本，术语密度按真实投放话术配置。

**每条音频下方只列出特殊处理的词**（橙色块，形如 `原词 → 写法`）：音素词给音素，像 AWD 这类缩写给英文全称，其余替换不展示。

| 原词 | 音素 |
|---|---|
| SUV | `[EH1][S] [Y][UW1] [V][IY1]` |
| AWD | `all wheel drive` |
| km | `kilómetros` |
| L/100 km | `litros por cada cien kilómetros` |
| Luxury | `[L][AH1][K][SH][ER0][IY0]` |
| GWM | `[JH][IY1] [D][AH1][B][AH0][L][Y][UW0] [EH1][M]` |
| Geely | `[JH][IY1] [L][IY1]` |
| UNI-K | `[Y][UW1] [N][IY1] [K][EY1]` |

**02 马来语汽车营销播报（6 条，男女声交替）**

同一批营销脚本换成马来语版本，车系名按 ms-MY 规则改写读法（纯文本，不用音素），与 Section 01 的 es-MX 形成对照。

**03 多场景西英混说合成展示（8 条）**

日常改约、工程研发沟通、墨西哥城旅行咨询、跨句自由切换等场景，用于对比「术语密集」与「生活化」两种语境下的自然度差异。

**交互能力**

- 西语（橙）/ 英语（蓝）语码切换点高亮开关
- 中文对照一键显示 / 隐藏（方便不懂西语的评审快速理解）
- 播放倍速 0.85x / 1.0x / 1.2x
- 音频互斥播放，移动端自动转卡片布局

## RSI：把发音规则修复做成闭环

术语读错是这类内容最常见的质量问题，人工逐条试听、改规则、再试听很容易反复。页面 Section 05 把这条链路做成了五步闭环：

| 步骤 | 做什么 |
|---|---|
| 01 INGEST | 收案与分诊：badcase 进来先归类到具体规则或语种 |
| 02 COMPILE | 单源双目标：一份规则源同时编译出「合成端正音规则」和「裁判端零负例判定规则」 |
| 03 REGRESS | 双层回归：文本回归（正反例双仓）+ 音频前后对照（R0/R1 分层采样） |
| 04 ARBITRATE | 盲听仲裁：两个模型按绑定规则打分，机器初筛、人耳终裁 |
| 05 PROBE | 部署后复验：push 不等于 release，上线后再探针确认 |

核心是「一份规则、两处生效」：规则和验收标准共用同一个事实源，避免改了规则却按旧口径验收。

## 语言覆盖

页面当前可试听的是 **es-MX ⇄ EN** 与 **ms-MY**（Section 02）。其余几个主力市场的语种只做覆盖说明，暂不附音频：

| 语种 | 代码 | 市场 | 本地化要点 |
|---|---|---|---|
| 澳洲英语 | en-AU | 澳大利亚 | 皮卡/中型 SUV 为主（Hilux、Ranger、Prado），`ute`、`rego`、`arvo` 等本地词决定「像不像本地店」 |
| 巴西葡语 | pt-BR | 巴西 | `de / di / ti` 读 /dʒ/、鼻化元音重；`Onix`、`HB20`、`Flex`、`financiamento`、`IPVA` 按巴西读法 |
| 马来语 | ms-MY | 马来西亚 | `kereta`、`ansuran`、`insurans`、`harga`；`test drive`、`SUV` 直接借英文 |
| 马来英语 | en-MY | 马来西亚 | 节奏偏平、句尾带 `lah / leh / can`；Proton、Perodua 等品牌名保持英文，不音译 |
| 马来中文 | zh-MY | 马来西亚 | 华语夹马来语与英文品牌名，说「月供 / 头期 / 试驾」而非「按揭 / 首付」 |
| 新加坡英语 | en-SG | 新加坡 | `COE`（拥车证）、`OMV`、`PARF` 必须自然嵌入，不能逐字母念 |

### 一句本地话术示例

- **es-MX**：*“¿Buscas una SUV con estilo? Conoce la nueva 2026 Changan CS55 Plus Premium, con Apple CarPlay inalámbrico.”*
- **en-AU**：*“G’day! This ute’s got the lot — tow bar, bull bar, rego sorted. Fancy a test drive this arvo?”*
- **pt-BR**：*“Essa SUV tem câmbio CVT e IPVA pago no primeiro ano. Quer simular o financiamento?”*
- **ms-MY**：*“Kereta ini ansuran serendah RM899 sebulan, insurans pun kami uruskan. Nak test drive hari ini?”*
- **en-MY**：*“This SUV damn worth it lah — low downpayment somemore. Want test drive? Can one.”*
- **zh-MY**：*“这台 SUV 月供 RM899，头期我们帮你压到最低，保险也包。要不要安排试驾？”*
- **en-SG**：*“This one COE included, OMV quite low — about $1.2k a month. Come down for a test drive?”*

## 马来语样例（Section 02）

同一套汽车营销话术的马来语版本，男女声各 3 条，车系名按马来语 replace 规则改写读法（不用音素）。每条都可在线试听：

| 场景 | 音色 | 车系名写法 | 试听 |
|---|---|---|---|
| 促销政策口播 | Female · ms-MY | X70 → `X seventy` | [mp3](https://antrofyo.github.io/es-mx-code-switch-demo/assets/audio/ms01_female.mp3) |
| 热门车型卖点口播 | Male · ms-MY | Myvi → `My—vi` | [mp3](https://antrofyo.github.io/es-mx-code-switch-demo/assets/audio/ms01_male.mp3) |
| 配置与安全播报 | Female · ms-MY | SUV → `S U V` | [mp3](https://antrofyo.github.io/es-mx-code-switch-demo/assets/audio/ms02_female.mp3) |
| 月供与用车成本口播 | Male · ms-MY | Ativa → `Ati va` | [mp3](https://antrofyo.github.io/es-mx-code-switch-demo/assets/audio/ms02_male.mp3) |
| 售后与质保口播 | Female · ms-MY | Vios → `Veos` | [mp3](https://antrofyo.github.io/es-mx-code-switch-demo/assets/audio/ms03_female.mp3) |
| 试驾邀约口播 | Male · ms-MY | HR-V → `H R V` | [mp3](https://antrofyo.github.io/es-mx-code-switch-demo/assets/audio/ms03_male.mp3) |

## 音频与音色

- 合成引擎：内部 TTS 服务。es-MX 与 ms-MY 各有男声 / 女声各一，同一说话人在该语种的所有样例中保持一致。
- 质量把关：每条音频经多轮重合成与盲听抽检优选，保留术语读音准确、切换自然的版本。
- 格式：MP3，单条 6–15 秒，整包约 3 MB。

## 目录结构

```text
.
├── index.html          # 主展示页
├── style.css           # 样式（含移动端卡片布局）
├── app.js              # 交互逻辑（高亮 / 中译 / 倍速 / 互斥播放）
├── data/
│   └── samples.js      # 样例数据：音频路径、分段文本（es/en/ms）、中译、标签
└── assets/audio/       # 20 条 MP3（6 条 es-MX 车型 + 6 条 ms-MY 马来语 + 8 条通用）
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
