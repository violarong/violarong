# Hi, I'm 张晓容 👋

资深全栈开发工程师，14 年以上软件研发经验。长期做企业级前端、低代码 IDE 与平台工程，
2026 年起参与 CodeWave SDD 智能开发平台，重点是 AI 编排与 Agent Harness（Agent 编排与执行环境）。

- 🔭 现在：基于 OpenCode 做 Agent 编排与运行时 —— 多会话隔离、工具与 Skill 集成、状态治理、发布与浏览器验证
- 🌱 也在做：可视化 IDE、代码生成、CloudUI / ui-libraries 组件体系
- 🧭 求职方向：软件开发工程师 / Agent 开发工程师
- 📄 简历站点：[violarong.github.io/violarong](https://violarong.github.io/violarong/)
- ✉️ 联系我：[xiaorong_hz@163.com](mailto:xiaorong_hz@163.com)

## 这个仓库是什么

个人简历站点的源码，也是我的 GitHub Pages 主页。

- React 19 + Vite + TypeScript，不引入额外框架
- 简历内容全部拆成 `src/content/` 下的结构化数据（profile / advantages / experiences / projects / skills），
  改文案只改这几个文件，视图层不重复维护事实
- 单页结构：首屏、个人优势、工作经历、重点项目（卡片 → 右侧抽屉）、技能栈、联系方式
- 固定顶栏 + 底部状态栏，滚动时顶栏高亮当前章节、顶部有阅读进度条
- 项目详情走 `#/p/<id>` 深链，可刷新、可后退关闭
- ⌘K 命令面板：跳章节、开项目、复制邮箱
- 四套配色主题，顶栏可切换，也可用 `?theme=` 参数指定
- 打印 / 导出 PDF 用独立的打印组件与样式，四套主题统一回落到黑白
- 推送到 `main` 后由 GitHub Actions 构建并部署到 Pages

## 本地运行

```bash
pnpm install
pnpm dev        # http://localhost:5173/
pnpm build      # 类型检查 + 构建
pnpm preview    # 预览构建产物
```

## 目录

```
src/
├─ content/     # 简历内容（结构化数据，单一事实来源）
├─ components/  # 页面区块与浮层（抽屉 / 命令面板 / 移动端菜单 / 打印版）
├─ hooks/       # 滚动高亮、入场动画、阅读进度、主题切换、深链路由、滚动锁
├─ lib/         # 时间区间与时长计算
├─ theme/       # 四套主题的注册表（id / 名称 / 切换器示意色）
└─ styles/
   ├─ themes.css   # 设计令牌：颜色、字体、间距刻度、圆角
   ├─ global.css   # 骨架、顶栏、状态栏、通用组件
   ├─ sections.css # 各章节排版
   ├─ overlay.css  # 抽屉 / 命令面板 / 移动端菜单
   └─ print.css    # A4 打印，含四套主题的单色回落
vite/           # 构建期注入 title / description / OG 的插件
```

## 交互

| 操作 | 结果 |
| --- | --- |
| 点项目卡片 | 右侧抽屉打开，地址变为 `#/p/<id>`；刷新仍在同一条目，浏览器后退即关闭 |
| `Esc` | 依次关闭命令面板 → 抽屉 → 移动端菜单 |
| `⌘K` / `Ctrl+K` / `/` | 打开命令面板，方向键选择、回车执行 |
| `1`–`5` | 直接打开第 N 个项目 |
| `?theme=` | 指定配色，优先级高于本地记忆 |

窄屏（≤900px）下导航收进右上角菜单，抽屉铺满整屏。

## 主题

四套视觉共用同一份结构与内容，只有令牌不同：

| id | 名称 | 说明 |
| --- | --- | --- |
| `ink` | 冷白 | 冷白底 + 深墨蓝强调，偏工程文档的严谨感（默认） |
| `navy` | 藏青 | 藏青深底 + 米白正文，低饱和暖色强调 |
| `paper` | 白纸 | 白纸黑字 + 单一黄铜色强调，偏纸质简历 |
| `graphite` | 石墨 | 石墨灰底 + 亮橘强调，区块靠色阶分层 |

- 切换：顶栏右侧四个按钮，或用链接指定 `?theme=paper`；选择会记在 `localStorage`，URL 参数优先级最高。
- 改配色只动 `src/styles/themes.css` 的令牌块，组件样式中不出现颜色字面值。
- 调整默认主题改 `src/theme/themes.ts` 的 `DEFAULT_THEME`。

## 部署说明

仓库名是 `violarong`，GitHub Pages 属于 **project site**，线上地址是
`https://violarong.github.io/violarong/`，因此构建时 `base` 固定为 `/violarong/`
（由 `GITHUB_ACTIONS` 环境变量判断，本地开发仍走根路径）。
根域名 `https://violarong.github.io` 用于博客，本仓库不涉及 CNAME 或根域配置。

站点对搜索引擎是屏蔽的：`index.html` 里有 `<meta name="robots" content="noindex, nofollow">`，
`public/robots.txt` 里 `Disallow: /`，两处都写是因为不同爬虫的取舍不一样。
注意 robots.txt 只对遵守协议的爬虫有效，页面本身仍然是公开可访问的。

---

<sub>内容整理自个人简历 Markdown 源文件 · React 19 + Vite</sub>
