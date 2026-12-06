import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteMetaPlugin } from './vite/site-meta-plugin.ts'

/**
 * 仓库名是 violarong，GitHub Pages 类型是 **project site**，
 * 正式地址为 https://violarong.github.io/violarong/，因此构建时 base 必须是 /violarong/，
 * 否则部署后 /assets/*.js 会 404。
 *
 * 本地 dev / preview 用根路径，直接打开 http://localhost:5173/ 即可预览。
 * GitHub Actions 会自动注入 GITHUB_ACTIONS=true，所以不再依赖任何手工开关。
 */
const isPagesBuild = Boolean(process.env.GITHUB_ACTIONS)

export default defineConfig({
  base: isPagesBuild ? '/violarong/' : '/',
  plugins: [react(), siteMetaPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
})
