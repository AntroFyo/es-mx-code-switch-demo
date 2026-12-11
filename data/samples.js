/**
 * 西语 + 英语混说（Spanglish）端到端语音对话 Demo 数据配置
 *
 * 所有音频均已通过 Vesta es-MX TTS 真实合成，并经过双 AI（gemini-4-argon + gemini-3.1-pro-preview）盲听质检。
 */

window.DEMO_CONFIG = {
  stats: [
    { value: "ES ⇄ EN", label: "双向无缝语码转换" },
    { value: "10 条实测", label: "Vesta es-MX 真实合成" },
    { value: "9/10 双 AI 通过", label: "平均听感 4.45 / 5.0" }
  ],
  categories: [
    { id: "all", label: "全部样例" },
    { id: "intra", label: "句内高频混说" },
    { id: "work", label: "职场 / 技术词混说" },
    { id: "multi", label: "多轮上下文跟随" },
    { id: "switch", label: "跨句 / 指令切换" }
  ]
};

window.DEMO_SAMPLES = [
  {
    id: "Case 01",
    category: "intra",
    title: "日常安排：句内多次西英无缝切换",
    tags: ["句内混说 (Intra-sentential)", "自然口语", "双 AI 4.5/5"],
    insight:
      "考察模型在单句内连续出现西英切换时的语义理解与自然播报能力，回复保持统一说话人音色与地道西英韵律衔接。",
    turns: [
      {
        role: "user",
        label: "User（用户输入语音）",
        meta: "for_Efrain · 6.44s · ES 主导 + EN 短语穿插",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case01_user.mp3",
        segments: [
          { lang: "es", text: "Oye, hoy estoy súper ocupado porque tengo " },
          { lang: "en", text: "a really tight deadline" },
          { lang: "es", text: ", ¿me ayudas a " },
          { lang: "en", text: "move our dinner to Friday" },
          { lang: "es", text: "?" }
        ],
        zh: "喂，我今天超级忙因为有个特别紧的截止日期，你能帮我把晚饭改到周五吗？",
        note: "包含两个高频英语短语嵌入西语主干句，切语流畅无误读。"
      },
      {
        role: "model",
        label: "Model（端到端语音回复）",
        meta: "mx_female_ref02 · 10.49s · 自然混说回复",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case01_model.mp3",
        segments: [
          { lang: "es", text: "¡Claro que sí, no te preocupes! " },
          { lang: "en", text: "Let's move the dinner reservation " },
          { lang: "es", text: "para el viernes a las ocho. Tú enfócate en terminar tu trabajo y luego celebramos." }
        ],
        zh: "当然可以，别担心！我们把晚饭预订改到周五晚上八点。你专心把工作做完，到时候我们再庆祝。",
        note: "双 AI 评价：发音准确、音质清晰，在 'preocupes! Let's move...' 与 'reservation para el viernes' 处切换自然流畅。"
      }
    ]
  },
  {
    id: "Case 02",
    category: "work",
    title: "技术与职场沟通：英语专业术语嵌入西语语法",
    tags: ["科技/职场", "工程术语混说", "双 AI 4.5/5"],
    insight:
      "展示模型对西语区职场高频英语工程术语（pull request、deploy to staging、server timeout、latency、release）的精准发音与自然衔接。",
    turns: [
      {
        role: "user",
        label: "User（用户输入语音）",
        meta: "mx_male_ref02 · 6.25s · 西语技术讨论 + 英语术语",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case02_user.mp3",
        segments: [
          { lang: "es", text: "¿Ya pudiste revisar el " },
          { lang: "en", text: "pull request" },
          { lang: "es", text: " antes de hacer el " },
          { lang: "en", text: "deploy to staging" },
          { lang: "es", text: "? Es que el " },
          { lang: "en", text: "latency" },
          { lang: "es", text: " subió un poco." }
        ],
        zh: "在部署到预发布环境之前，你已经看完那个 Pull Request 了吗？因为延迟稍微上升了一点。",
        note: "西语动词短语 'hacer el deploy' 与英语术语自然融合。"
      },
      {
        role: "model",
        label: "Model（端到端语音回复）",
        meta: "mx_female_ref02 · 11.60s · 工程上下文回复",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case02_model.mp3",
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
        zh: "是的，我刚看完改动。服务端超时导致了那个延迟峰值。我在 Pull Request 里给你留了评论，我们在正式发布前一起修一下。",
        note: "双 AI 评价：四个英语技术词无缝嵌入西语语流，清晰准确、节奏自然。"
      }
    ]
  },
  {
    id: "Case 03",
    category: "multi",
    title: "多轮对话：语种偏好动态跟随",
    tags: ["多轮对话", "上下文记忆", "语种自适应"],
    insight:
      "验证在连续多轮交互中，当用户的西英混说比例发生变化时，模型既能记住前文地点细节（Roma Norte），又能动态匹配用户的沟通语言习惯。",
    turns: [
      {
        role: "user",
        label: "User · 第 1 轮",
        meta: "for_Efrain · 5.99s · EN 主导 + ES 穿插",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case03_t1_user.mp3",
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
        role: "model",
        label: "Model · 第 1 轮",
        meta: "anaymiel · 9.48s · 跟随 EN 主导并保留地道西语菜名",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case03_t1_model.mp3",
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
        role: "user",
        label: "User · 第 2 轮",
        meta: "for_Efrain · 4.83s · 西语感叹 + 英语追问",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case03_t2_user.mp3",
        segments: [
          { lang: "es", text: "¡Qué rico! " },
          { lang: "en", text: "And is it easy to get around by taxi or public transit?" }
        ],
        zh: "听起来太好吃了！那在那边坐出租车或者公共交通出行方便吗？"
      },
      {
        role: "model",
        label: "Model · 第 2 轮",
        meta: "anaymiel · 7.97s · ES 主导回复 + EN 补充建议",
        qa: "Dual-AI 4.0/5",
        qaTitle: "gemini-4-argon: 3/5 (音质干净切语流畅，英语略带自然西语口音) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case03_t2_model.mp3",
        segments: [
          { lang: "es", text: "¡Súper fácil! En Roma Norte puedes caminar casi a todos lados, " },
          { lang: "en", text: "and for longer trips, a taxi is super cheap and easy." }
        ],
        zh: "非常方便！在 Roma Norte 几乎去哪儿都能步行，如果距离远的话打车也超级便宜省事。",
        note: "看点：第 1 轮跟随英语主导，第 2 轮自然切回西语主导并承接 'Roma Norte' 上下文。"
      }
    ]
  },
  {
    id: "Case 04",
    category: "switch",
    title: "跨句切换与指令遵循：混说输入 → 指定双语结构输出",
    tags: ["跨句切换", "指令遵循", "双 AI 4.5/5"],
    insight:
      "展示模型不仅能被动混说，还能准确听懂双语混合指令，按用户要求用英语讲解地道西语表达差异。",
    turns: [
      {
        role: "user",
        label: "User（用户输入语音）",
        meta: "mx_male_ref02 · 7.18s · 西英混说提问 + 指定回复语种",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case04_user.mp3",
        segments: [
          { lang: "en", text: "How do I say 'I'm running five minutes late' " },
          { lang: "es", text: "de forma natural en español, y explícame la diferencia en inglés?" }
        ],
        zh: "用西班牙语怎么自然地表达“我晚到五分钟”，并用英语给我解释一下区别？"
      },
      {
        role: "model",
        label: "Model（端到端语音回复）",
        meta: "mx_female_ref02 · 13.19s · 严格遵循双语结构指令",
        qa: "✓ Dual-AI 4.5/5",
        qaTitle: "gemini-4-argon: 4/5 (PASS) | gemini-3.1-pro-preview: 5/5 (PASS)",
        audio: "./assets/audio/case04_model.mp3",
        segments: [
          { lang: "en", text: "The most natural way is " },
          { lang: "es", text: "'Llego en cinco minutos'" },
          { lang: "en", text: " or " },
          { lang: "es", text: "'Voy cinco minutos tarde'" },
          { lang: "en", text: ". The first one sounds warmer and focuses on when you'll arrive, while the second directly mentions being late." }
        ],
        zh: "最自然的说法是 'Llego en cinco minutos' 或 'Voy cinco minutos tarde'。第一种听起来更柔和，强调到达时间；第二种则直接说自己迟到了。",
        note: "双 AI 评价：英语解释清晰自然，嵌入的两句西语例句发音地道，指令遵循精准。"
      }
    ]
  }
];
