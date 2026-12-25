# Clinical QA 英语学习站（药物临床试验 GCP 专属）

专为**药物临床试验 QA（非生产 GMP QA）**设计的轻量化英语学习资料包与静态学习网站，针对不定时加班优化：工作日 20–30 分钟纯碎片、加班日 5 分钟保底、周末 1 小时精读文书。

---

## 一、立刻使用（本地打开）
直接双击文件夹中的 **`index.html`**，即可在电脑浏览器中打开完整学习站（无需安装任何环境，打卡进度自动保存在浏览器本地）。

---

## 二、一键免费部署到线上（让朋友手机随时打开！）

因为本项目是**纯静态网页（零后端依赖）**，以下任意一种方式都可在 1–2 分钟内免费上线：

### 方式 1：Netlify Drop（最简单，不需要代码或 Git）
1. 打开 https://app.netlify.com/drop （登录免费账号）。
2. 直接把整个 `Clinical-QA-English-Hub` 文件夹拖进网页的上传框。
3. 几秒后即生成一个 `https://xxx.netlify.app` 网址，直接发给朋友，手机浏览器打开并「添加到主屏幕」即可像 App 一样使用！

### 方式 2：Cloudflare Pages / Vercel
1. 登录 [Cloudflare Pages](https://pages.cloudflare.com/) 或 [Vercel](https://vercel.com/)。
2. 选择直接上传静态文件夹（Direct Upload）或关联 GitHub 仓库，无需构建命令（Build command 留空，Output directory 选根目录 `.`）。

### 方式 3：GitHub Pages
1. 在 GitHub 新建一个仓库，上传本文件夹内所有文件。
2. 在仓库 `Settings` → `Pages` → `Branch` 选择 `main` / `/ (root)` 保存，等待 1 分钟即可获得专属链接。

---

## 三、如何导入 Anki / 背词软件
- 词库文件位于：`data/clinical_qa_anki.csv`（也可在网站的「GCP词卡」页直接点「导出 Anki CSV」）。
- **Anki 导入**：打开 Anki → `文件` → `导入` → 选择 `clinical_qa_anki.csv` → 字段分隔符选逗号（Comma）→ 勾选「允许字段中使用 HTML」即可。

---

## 四、项目目录结构
```text
Clinical-QA-English-Hub/
├── index.html                                  # 静态网站入口（手机/电脑自适应）
├── styles.css                                  # 网站样式
├── data.js                                     # 网站数据（60词库、8微文本、8邮件模板、4 AI Prompt、周末资源）
├── app.js                                      # 交互逻辑（弹性打卡、发音朗读、筛选、一键复制、CSV导出）
├── README.md                                   # 本说明与免费部署指南
├── data/
│   └── clinical_qa_anki.csv                    # 可直接导入 Anki 的 60 个临床 QA 核心词表
└── docs/
    ├── 01_学习总计划与阶段路线图.md              # 三阶段路线 + 轻量化加班弹性机制
    ├── 03_高频邮件与检查计划沟通模板.md          # 8 套实战邮件模板（含各类检查计划沟通）
    ├── 04_5分钟口语微文本与AI陪练Prompt库.md     # 5 分钟微文本 + 豆包/ChatGPT 语音陪练 Prompt
    ├── 05_周末精读文书与磨耳朵资源清单.md        # ICH/FDA/EMA/MHRA 精读单 + 播客磨耳朵清单
    └── 06_加班弹性打卡与阶段自测表.md            # 离线打卡表与阶段晋级自测
```
