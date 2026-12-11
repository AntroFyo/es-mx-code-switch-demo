/**
 * es-MX ⇄ EN Code-Switching TTS Demo — Sample Data
 * Pure public-facing TTS showcase dataset.
 */

window.AUTOMOTIVE_SAMPLES = [
  {
    id: "auto-01",
    replace: [{"from": "SUV", "to": "[EH1][S] [Y][UW1] [V][IY1]"}],
    title: "SUV 车型与智能座舱播报",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["SUV", "Changan CS55 Plus", "Apple CarPlay"],
    audio: "./assets/audio/auto01_female.mp3",
    duration: "14.5s",
    segments: [
      { lang: "es", text: "¿Buscas una " },
      { lang: "en", text: "SUV" },
      { lang: "es", text: " con estilo? Conoce la nueva 2026 " },
      { lang: "en", text: "Changan CS55 Plus Premium" },
      { lang: "es", text: ", con techo panorámico, " },
      { lang: "en", text: "Apple CarPlay" },
      { lang: "es", text: " inalámbrico y motor " },
      { lang: "en", text: "turbo" },
      { lang: "es", text: " que te va a encantar." }
    ],
    zh: "正在寻找一台有型的 SUV 吗？来认识全新 2026 款长安 CS55 Plus Premium，配备全景天窗、无线 Apple CarPlay 以及让你爱不释手的涡轮增压发动机。"
  },
  {
    id: "auto-02",
    replace: [{"from": "SUV", "to": "[EH1][S] [Y][UW1] [V][IY1]"}, {"from": "Geely", "to": "[JH][IY1] [L][IY1]"}, {"from": "km", "to": "kilómetros"}, {"from": "L/100 km", "to": "litros por cada cien kilómetros"}],
    title: "SUV 动力与配置缩写播报",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["SUV", "Geely Coolray", "CVT"],
    audio: "./assets/audio/auto01_male.mp3",
    duration: "18.0s",
    segments: [
      { lang: "es", text: "Esta " },
      { lang: "en", text: "SUV" },
      { lang: "es", text: " combina espacio y potencia: la 2026 " },
      { lang: "en", text: "Geely Coolray Lite" },
      { lang: "es", text: " viene con transmisión " },
      { lang: "en", text: "CVT" },
      { lang: "es", text: ", autonomía de 600 km, consumo de 6.5 L/100 km y cámara 360 grados." }
    ],
    zh: "这台 SUV 兼具空间与动力：2026 款吉利缤越 Coolray Lite 配备 CVT 变速箱、600 km 续航、6.5 L/100 km 油耗与 360 度全景影像。"
  },
  {
    id: "auto-03",
    replace: [{"from": "Luxury", "to": "[L][AH1][K][SH][ER0][IY0]"}],
    title: "豪华版车型卖点口播",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["Omoda 5 Luxury", "HD"],
    audio: "./assets/audio/auto02_female.mp3",
    duration: "11.7s",
    segments: [
      { lang: "es", text: "La nueva " },
      { lang: "en", text: "Omoda 5 Luxury" },
      { lang: "es", text: " lleva tu manejo al siguiente nivel con pantalla dual " },
      { lang: "en", text: "HD" },
      { lang: "es", text: ", carga inalámbrica y asistencias inteligentes de última generación." }
    ],
    zh: "全新欧萌达 Omoda 5 Luxury 以双高清联屏、无线充电与新一代智能驾驶辅助，将你的驾驶体验带入全新境界。"
  },
  {
    id: "auto-04",
    replace: [{"from": "AWD", "to": "all wheel drive"}],
    title: "混动四驱车系播报",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["Chirey Tiggo 7 Pro", "Sport / AWD"],
    audio: "./assets/audio/auto02_male.mp3",
    duration: "12.0s",
    segments: [
      { lang: "es", text: "Si buscas eficiencia sin perder fuerza, la " },
      { lang: "en", text: "Chirey Tiggo 7 Pro" },
      { lang: "es", text: " híbrida ofrece modo " },
      { lang: "en", text: "Sport" },
      { lang: "es", text: ", tracción " },
      { lang: "en", text: "AWD" },
      { lang: "es", text: " y un interior " },
      { lang: "en", text: "Premium" },
      { lang: "es", text: " pensado para toda la familia." }
    ],
    zh: "如果你追求高效又不失动力，奇瑞瑞虎 7 Pro 混动版提供 Sport 运动模式、AWD 全轮驱动以及为全家打造的 Premium 质感内饰。"
  },
  {
    id: "auto-05",
    replace: [{"from": "GWM", "to": "[JH][IY1] [D][AH1][B][AH0][L][Y][UW0] [EH1][M]"}],
    title: "金融政策与促销口播",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["GWM H6 Premium", "Cashback"],
    audio: "./assets/audio/auto03_female.mp3",
    duration: "13.0s",
    segments: [
      { lang: "es", text: "¡Aprovecha este mes! Llévate tu nueva " },
      { lang: "en", text: "GWM H6 Premium" },
      { lang: "es", text: " 2026 con cero por ciento de comisión, bono especial de " },
      { lang: "en", text: "cashback" },
      { lang: "es", text: " y garantía extendida." }
    ],
    zh: "抓住本月优惠！开走全新 2026 款长城哈弗 H6 Premium，享零手续费、专属返现补贴与延保服务。"
  },
  {
    id: "auto-06",
    replace: [{"from": "UNI-K", "to": "[Y][UW1] [N][IY1] [K][EY1]"}],
    title: "展厅试驾邀约播报",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["Changan UNI-K 2WD", "Test Drive"],
    audio: "./assets/audio/auto03_male.mp3",
    duration: "13.2s",
    segments: [
      { lang: "es", text: "Agenda hoy tu " },
      { lang: "en", text: "test drive" },
      { lang: "es", text: " en nuestra agencia y siente la respuesta del " },
      { lang: "en", text: "Changan UNI-K Premium 2WD" },
      { lang: "es", text: ": diseño deportivo y tecnología " },
      { lang: "en", text: "smart" },
      { lang: "es", text: " desde el primer kilómetro." }
    ],
    zh: "今天就来我们门店预约试驾，亲身感受长安 UNI-K Premium 2WD 的驾控响应：从第一公里起尽享运动设计与智能科技。"
  }
];

window.GENERAL_CATEGORIES = [
  { id: "all", label: "全部样例" },
  { id: "daily", label: "日常高频混说" },
  { id: "tech", label: "科技 / 职场术语" },
  { id: "travel", label: "旅行与生活" },
  { id: "switch", label: "跨句自由切换" }
];

window.GENERAL_SAMPLES = [
  {
    id: "gen-01",
    category: "daily",
    title: "日常日程改约（句内多次切换）",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["Intra-sentential", "ES 主导"],
    audio: "./assets/audio/case01_user.mp3",
    duration: "6.4s",
    segments: [
      { lang: "es", text: "Oye, hoy estoy súper ocupado porque tengo " },
      { lang: "en", text: "a really tight deadline" },
      { lang: "es", text: ", ¿me ayudas a " },
      { lang: "en", text: "move our dinner to Friday" },
      { lang: "es", text: "?" }
    ],
    zh: "喂，我今天超级忙因为有个特别紧的截止日期，你能帮我把晚饭改到周五吗？"
  },
  {
    id: "gen-02",
    category: "daily",
    title: "日常口语回复（自然韵律衔接）",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["Intra-sentential", "ES 主导"],
    audio: "./assets/audio/case01_model.mp3",
    duration: "10.5s",
    segments: [
      { lang: "es", text: "¡Claro que sí, no te preocupes! " },
      { lang: "en", text: "Let's move the dinner reservation " },
      { lang: "es", text: "para el viernes a las ocho. Tú enfócate en terminar tu trabajo y luego celebramos." }
    ],
    zh: "当然可以，别担心！我们把晚饭预订改到周五晚上八点。你专心把工作做完，到时候我们再庆祝。"
  },
  {
    id: "gen-03",
    category: "tech",
    title: "工程研发沟通（术语嵌入西语）",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["Pull Request", "Deploy", "Latency"],
    audio: "./assets/audio/case02_user.mp3",
    duration: "6.3s",
    segments: [
      { lang: "es", text: "¿Ya pudiste revisar el " },
      { lang: "en", text: "pull request" },
      { lang: "es", text: " antes de hacer el " },
      { lang: "en", text: "deploy to staging" },
      { lang: "es", text: "? Es que el " },
      { lang: "en", text: "latency" },
      { lang: "es", text: " subió un poco." }
    ],
    zh: "在部署到预发布环境之前，你已经看完那个 Pull Request 了吗？因为延迟稍微上升了一点。"
  },
  {
    id: "gen-04",
    category: "tech",
    title: "线上问题排查播报",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["Server Timeout", "Release"],
    audio: "./assets/audio/case02_model.mp3",
    duration: "11.6s",
    segments: [
      { lang: "es", text: "Sí, acabo de revisar los cambios. " },
      { lang: "en", text: "The server timeout " },
      { lang: "es", text: "está causando ese pico de " },
      { lang: "en", text: "latency" },
      { lang: "es", text: ". Te dejé un comentario en el " },
      { lang: "en", text: "pull request" },
      { lang: "es", text: " para que lo arreglemos antes del " },
      { lang: "en", text: "release" },
      { lang: "es", text: "." }
    ],
    zh: "是的，我刚看完改动。服务端超时导致了那个延迟峰值。我在 Pull Request 里给你留了评论，我们在正式发布前一起修一下。"
  },
  {
    id: "gen-05",
    category: "travel",
    title: "墨西哥城旅行咨询（EN 主导 + ES 地名）",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["EN 主导", "专有名词"],
    audio: "./assets/audio/case03_t1_user.mp3",
    duration: "6.0s",
    segments: [
      { lang: "en", text: "Hey, I'm planning a weekend trip to " },
      { lang: "es", text: "Ciudad de México" },
      { lang: "en", text: ", any recommendations for " },
      { lang: "es", text: "comida callejera" },
      { lang: "en", text: "?" }
    ],
    zh: "嗨，我计划周末去墨西哥城玩，有什么街头美食推荐吗？"
  },
  {
    id: "gen-06",
    category: "travel",
    title: "美食推荐播报（EN 主导 + 地道西语菜名）",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["EN 主导", "地道菜名"],
    audio: "./assets/audio/case03_t1_model.mp3",
    duration: "9.5s",
    segments: [
      { lang: "en", text: "You definitely have to try " },
      { lang: "es", text: "tacos al pastor" },
      { lang: "en", text: " and fresh " },
      { lang: "es", text: "churros con chocolate" },
      { lang: "en", text: " in Roma Norte. The street food scene there is amazing!" }
    ],
    zh: "你一定要在 Roma Norte 尝尝牧羊人烤肉塔可和现做的巧克力吉事果，那里的街头美食氛围超棒！"
  },
  {
    id: "gen-07",
    category: "switch",
    title: "跨句自由切换（EN 提问 → ES 补充）",
    gender: "male",
    speakerLabel: "Male · es-MX",
    tags: ["Inter-sentential"],
    audio: "./assets/audio/case04_user.mp3",
    duration: "7.2s",
    segments: [
      { lang: "en", text: "How do I say 'I'm running five minutes late' " },
      { lang: "es", text: "de forma natural en español, y explícame la diferencia en inglés?" }
    ],
    zh: "用西班牙语怎么自然地表达“我晚到五分钟”，并用英语给我解释一下区别？"
  },
  {
    id: "gen-08",
    category: "switch",
    title: "双语例句穿插讲解",
    gender: "female",
    speakerLabel: "Female · es-MX",
    tags: ["Inter-sentential", "例句穿插"],
    audio: "./assets/audio/case04_model.mp3",
    duration: "13.2s",
    segments: [
      { lang: "en", text: "The most natural way is " },
      { lang: "es", text: "'Llego en cinco minutos'" },
      { lang: "en", text: " or " },
      { lang: "es", text: "'Voy cinco minutos tarde'" },
      { lang: "en", text: ". The first one sounds warmer and focuses on when you'll arrive, while the second directly mentions being late." }
    ],
    zh: "最自然的说法是 'Llego en cinco minutos' 或 'Voy cinco minutos tarde'。第一种听起来更柔和，强调到达时间；第二种则直接说自己迟到了。"
  }
];

/* ===== 马来语（ms-MY）汽车营销播报：同一套话术的马来语版本 ===== */
window.MALAY_SAMPLES = [
  {
    id: "ms-01",
    replace: [{"from": "X70", "to": "X seventy"}],
    title: "促销政策口播",
    gender: "female",
    speakerLabel: "Female · ms-MY",
    tags: ["Proton X70", "Ansuran"],
    audio: "./assets/audio/ms01_female.mp3",
    duration: "8.6s",
    segments: [
      { lang: "ms", text: "Promosi raya ini, Proton " },
      { lang: "en", text: "X70" },
      { lang: "ms", text: " boleh dibawa pulang dengan deposit rendah dan ansuran bulanan yang mampu milik." }
    ],
    zh: "开斋节促销期间，Proton X70 可以低首付、低月供开回家。"
  },
  {
    id: "ms-02",
    replace: [{"from": "Myvi", "to": "My—vi"}],
    title: "热门车型卖点口播",
    gender: "male",
    speakerLabel: "Male · ms-MY",
    tags: ["Perodua Myvi", "Harga"],
    audio: "./assets/audio/ms01_male.mp3",
    duration: "9.4s",
    segments: [
      { lang: "ms", text: "Perodua " },
      { lang: "en", text: "Myvi" },
      { lang: "ms", text: " paling laris di Malaysia — jimat minyak, senang parkir, dan harga permulaan di bawah RM45 ribu." }
    ],
    zh: "Perodua Myvi 是马来西亚最畅销的车——省油、好停车，起售价低于 4.5 万令吉。"
  },
  {
    id: "ms-03",
    replace: [{"from": "SUV", "to": "S U V"}],
    title: "配置与安全播报",
    gender: "female",
    speakerLabel: "Female · ms-MY",
    tags: ["SUV", "Turbo"],
    audio: "./assets/audio/ms02_female.mp3",
    duration: "10.1s",
    segments: [
      { lang: "en", text: "SUV" },
      { lang: "ms", text: " baharu ini datang dengan enjin turbo, skrin 12 inci dan enam udara bag untuk keselamatan seisi keluarga." }
    ],
    zh: "这款新 SUV 配涡轮增压发动机、12 英寸屏幕和六个安全气囊，保障全家出行。"
  },
  {
    id: "ms-04",
    replace: [{"from": "Ativa", "to": "Ati va"}],
    title: "月供与用车成本口播",
    gender: "male",
    speakerLabel: "Male · ms-MY",
    tags: ["Ativa", "RM600"],
    audio: "./assets/audio/ms02_male.mp3",
    duration: "7.0s",
    segments: [
      { lang: "ms", text: "Jimat dengan " },
      { lang: "en", text: "Ativa" },
      { lang: "ms", text: ": ansuran serendah RM600 sebulan, insurans dan road tax kami uruskan." }
    ],
    zh: "选 Ativa 更省：月供低至 600 令吉，保险和路税我们代办。"
  },
  {
    id: "ms-05",
    replace: [{"from": "Vios", "to": "Veos"}],
    title: "售后与质保口播",
    gender: "female",
    speakerLabel: "Female · ms-MY",
    tags: ["Vios", "Servis"],
    audio: "./assets/audio/ms03_female.mp3",
    duration: "7.4s",
    segments: [
      { lang: "ms", text: "Dapatkan " },
      { lang: "en", text: "Vios" },
      { lang: "ms", text: " dengan ansuran rendah, servis percuma tiga tahun dan jaminan bateri sehingga lapan tahun." }
    ],
    zh: "Vios 月供低，赠送三年免费保养，电池质保长达八年。"
  },
  {
    id: "ms-06",
    replace: [{"from": "HR-V", "to": "H R V"}],
    title: "试驾邀约口播",
    gender: "male",
    speakerLabel: "Male · ms-MY",
    tags: ["HR-V", "Test Drive"],
    audio: "./assets/audio/ms03_male.mp3",
    duration: "7.5s",
    segments: [
      { lang: "ms", text: "Tempah test drive hari ini dan rasakan sendiri " },
      { lang: "en", text: "HR-V" },
      { lang: "ms", text: " yang sporty serta selesa untuk perjalanan jauh." }
    ],
    zh: "今天就预约试驾，亲自感受 HR-V 的运动感与长途舒适性。"
  }
];
