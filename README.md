# Spanglish S2S Demo — 西语·英语混说端到端语音对话展示页

面向**能力展示与技术面试**设计的轻量级 GitHub Pages Demo 页面，采用纯静态 `HTML / CSS / JS`，零依赖、零构建，开箱即用。

## 目录结构

```text
.
├── index.html          # 主展示页
├── style.css           # 页面样式（支持桌面端与移动端）
├── app.js              # 交互逻辑（分类筛选、西/英高亮、中译开关、音频互斥播放与倍速）
├── data/
│   └── samples.js      # 所有对话样例数据（音频路径、西英文本、中文译文、面试看点）
└── assets/
    └── audio/          # 放置真实音频文件（建议 .mp3 或 .wav）
```

## 快速替换为你的真实样例

1. **放入音频文件**：将你的真实对话音频（如 `case01_user.mp3`、`case01_model.mp3`）放入 `assets/audio/` 目录。
   > 建议：为了保证 GitHub Pages 加载流畅，音频优先使用 `.mp3` 或 `16kHz/24kHz` 单声道 `.wav`。
2. **编辑 `data/samples.js`**：按需修改 `DEMO_SAMPLES` 中的音频路径、西英分段文本（`segments`）、中文对照（`zh`）以及面试讲解要点（`insight`）。
3. **本地预览**：直接双击 `index.html` 在浏览器打开，或在当前目录运行：
   ```bash
   python3 -m http.server 8000
   ```
   然后访问 `http://localhost:8000`。

## 一键部署到 GitHub Pages

1. 在 GitHub 上新建一个仓库（例如 `spanglish-s2s-demo`）。
2. 将当前目录推送到仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "feat: add Spanglish S2S demo page"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开仓库的 **Settings → Pages → Build and deployment**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main` / `/ (root)`，点击 **Save**
4. 等待约 1 分钟，即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问（面试时可直接发链接或投屏演示）。
