import type { HtmlTagDescriptor, Plugin } from 'vite'
import { profile } from '../src/content/profile.ts'
import { buildSiteMeta } from '../src/content/site.ts'

/** 无 JavaScript 时的兜底：至少能看到身份与联系方式，样式跟站点同一套纸感底色。 */
function renderNoscript() {
  return `
        <div style="max-width:720px;margin:72px auto;padding:0 24px;color:#0f1317;font-family:-apple-system,'PingFang SC','Noto Sans SC',sans-serif;line-height:1.85">
          <h1 style="font-size:30px;margin:0 0 6px;font-weight:650">${profile.name}</h1>
          <p style="color:#6a727b;margin:0 0 20px">${profile.role} · ${profile.openTo}</p>
          <p style="margin:0 0 10px">本页依赖 JavaScript 展示完整简历，请启用 JavaScript，或直接联系：</p>
          <p style="margin:0 0 6px">邮箱：<a style="color:#1e3a5f" href="mailto:${profile.email}">${profile.email}</a></p>
          <p style="margin:0">GitHub：<a style="color:#1e3a5f" href="${profile.github}">${profile.github.replace(/^https?:\/\//, '')}</a></p>
        </div>`
}

/**
 * 把站点元数据注入 index.html。
 * index.html 只保留 charset / viewport / favicon 这类静态骨架，
 * title、description、keywords、OG 全部由 src/content/site.ts 提供，避免两处维护。
 */
export function siteMetaPlugin(): Plugin {
  return {
    name: 'violarong-site-meta',
    transformIndexHtml(html) {
      const meta = buildSiteMeta()

      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: meta.title, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'description', content: meta.description }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'keywords', content: meta.keywords.join(',') }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'author', content: meta.author }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'theme-color', content: meta.themeColor }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'color-scheme', content: meta.colorScheme }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:type', content: meta.ogType }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:title', content: meta.title }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:description', content: meta.description }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'zh_CN' }, injectTo: 'head' },
        { tag: 'noscript', children: renderNoscript(), injectTo: 'body-prepend' },
      ]

      return {
        html: html.replace(/<html lang="[^"]*">/, `<html lang="${meta.lang}">`),
        tags,
      }
    },
  }
}
