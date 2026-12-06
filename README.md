# Hi, I'm 张晓容 👋

资深全栈开发工程师，14 年以上软件研发经验。长期做企业级前端、低代码 IDE 与平台工程，
2026 年起参与 CodeWave SDD 智能开发平台，重点是 AI 编排与 Agent Harness（Agent 编排与执行环境）。

- 🔭 现在：基于 OpenCode 做 Agent 编排与运行时 —— 多会话隔离、工具与 Skill 集成、状态治理、发布与浏览器验证
- 🌱 也在做：可视化 IDE、代码生成、CloudUI / ui-libraries 组件体系
- 🧭 求职方向：软件开发工程师 / Agent 开发工程师
- 📄 简历站点：[violarong.github.io/violarong](https://violarong.github.io/violarong/)
- ✉️ 联系我：[zxrxiaorong@gmail.com](mailto:zxrxiaorong@gmail.com)

## 这个仓库是什么

个人简历站点的源码，也是我的 GitHub Pages 主页。

- React 19 + Vite + TypeScript，不引入额外框架
- 简历内容全部拆成 `src/content/` 下的结构化数据（profile / advantages / experiences / projects / skills），
  改文案只改这几个文件，视图层不重复维护事实
- 单页结构：首屏、个人优势、工作经历、重点项目（可展开细节）、技能栈、联系方式
- 打印 / 导出 PDF 有独立的 A4 样式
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
├─ components/  # 页面区块
├─ hooks/       # 滚动高亮、入场动画、阅读进度
├─ lib/         # 时间区间与时长计算
└─ styles/      # 设计变量、区块样式、打印样式
vite/           # 构建期注入 title / description / OG 的插件
```

## 部署说明

仓库名是 `violarong`，GitHub Pages 属于 **project site**，线上地址是
`https://violarong.github.io/violarong/`，因此构建时 `base` 固定为 `/violarong/`
（由 `GITHUB_ACTIONS` 环境变量判断，本地开发仍走根路径）。
根域名 `https://violarong.github.io` 用于博客，本仓库不涉及 CNAME 或根域配置。

---

<sub>内容整理自个人简历 Markdown 源文件 · React 19 + Vite</sub>
