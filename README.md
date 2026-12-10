<div align="center">

# 恰物 HaoWu · 按状态与心愿直递 3 件好物

**告别杂乱刷屏群与货架噪音 —— 从「今日爽感 / 逆龄健康 / 圆梦好物」三种视角点选当下状态，每次只递 3 件经得起细查的好价商品**

[**🚀 在线体验 (中文)**](https://haowu.hicuc.com/) · [**🌍 Live Demo (EN)**](https://haowu.hicuc.com/?lang=en) · [**📦 GitHub Pages 镜像**](https://aicuc.github.io/haowu/)

[![Live Demo](https://img.shields.io/badge/Live_Web_%26_H5-haowu.hicuc.com-c85a17?style=for-the-badge)](https://haowu.hicuc.com/)
[![Zero Dependencies](https://img.shields.io/badge/Runtime_Deps-Zero_(Pure_HTML%2FCSS%2FJS_%2B_Node)-186a53?style=for-the-badge)](./package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-2f4894?style=for-the-badge)](./LICENSE)

<br />

<img src="./site/preview.png" alt="恰物 HaoWu — 今日爽感 / 逆龄健康 / 圆梦好物 直递选品界面预览" width="100%" />

</div>

---

## ✨ 为什么做「恰物」？

面对每天海量电商优惠链接在群里刷屏，用户真正缺的不是「更多链接」，而是**按当下真实需求去噪音的过滤器**。本项目在同一套极简 Web / H5 界面中内置了**三种直递推荐方案**：

1. **⚡ 方案一 · 今日爽感 (`?mode=joy`)**：围绕桌面解压、暖光包裹、隔绝降噪、舌尖脆爽，花小钱立刻获得感官回血（联动 [感官爽感馆 hicuc.com](https://hicuc.com/)）。
2. **🧬 方案二 · 逆龄健康 (`?mode=longevity`)**：围绕深睡节律、肩颈腰背松解、细胞抗氧精力与护眼微环境，递送有硬参数依据的日常养护好物（联动 [逆龄实验室 niling.hicuc.com](https://niling.hicuc.com/)）。
3. **🌠 方案三 · 圆梦好物 (`?mode=dream`)**：围绕山野观星、手作记录、东方静心书房与晨间体态自律，把搁置的心愿拆成今天就能买到的第一步器物（联动 [云禅古寺 simiao.hicuc.com](https://simiao.hicuc.com/)）。

### 四条选品与交互原则

- **零打字 2 步点选 + 可选 AI 一句话定制**：点选状态与预算（`¥50内` / `¥50–300` / `¥300+`）毫秒级出结果；亦支持输入任意自然语言心愿由服务端大模型实时匹配。
- **每次克制只递 3 件**：默认按「低门槛立竿见影 → 口碑甜点款 → 一步到位款」三阶输出，不搞瀑布流刷屏，支持一键「换一组」与「分享这组」。
- **硬指标 + 一句大实话劝退提醒**：每张卡片均写明可核验的技术参数（如 `Ra≥97`、`90% rTG`、`真 NDIR 红外光学`）及不适合场景提醒。
- **三平台一键比价直达**：同时提供 **京东**、**淘宝（含一键复制精准搜券词）** 与 **Amazon** 直达入口。

---

## 🚀 本地运行与测试

零第三方 npm 运行依赖，支持纯静态直接托管（如 GitHub Pages）或启动内置 Node 服务端开启 `/api/recommend`（实时 AI 定制）与 `/api/go/:id`（统一外链跳转配置）：

```bash
git clone https://github.com/aicuc/haowu.git
cd haowu

# 运行 72 款商品结构、推荐引擎与 API 自动化测试
npm test

# 启动本地 Web + API 服务 (默认 http://127.0.0.1:8916)
PORT=8916 npm start
```

### 可选环境变量与专属链接配置

```ini
PORT=8916
HOST=127.0.0.1

# 可选：接入任意 OpenAI 兼容大模型网关开启实时 AI 一句话选品（未配置时自动无感回退本地智能匹配）
AI_BASE=https://api.deepseek.com/v1
AI_KEY=your_api_key
AI_MODEL_FAST=deepseek-chat

# 可选：跨平台跳转参数（也可在 data/custom-links.json 中按商品 ID 配置单品直达短链）
AMAZON_TAG=hicuc-20
JD_UNION_PREFIX=
TB_UNION_PREFIX=
```

若需为特定商品配置精确活动短链，新建 `data/custom-links.json` 即可实时生效（无需重启）：

```json
{
  "asymmetric-screenbar": {
    "jd": "https://u.jd.com/xxxxxx",
    "tb": "https://s.click.taobao.com/xxxxxx",
    "amz": "https://www.amazon.com/dp/B0XXXXXXX?tag=hicuc-20"
  }
}
```

---

## 📂 目录结构

- `site/index.html` — 响应式 Web / H5 单页入口
- `site/css/style.css` — 暖纸墨韵杂志风主题样式（随三大方案动态切换主题色）
- `site/js/catalog.js` — 72 款过筛商品库（3 方案 × 4 状态 × 6 梯度商品）与本地评分推荐引擎
- `site/js/app.js` — 状态同步、暂存单、中英双语 (`?lang=en`) 与 AI 渐进增强前端逻辑
- `server/server.mjs` — 零依赖 Node 静态服务、`/api/recommend` 实时 AI 接口与 `/api/go/:id` 跳转路由
- `tests/haowu.test.mjs` — 目录完整性、推荐准确度与 HTTP API 端到端测试套件
