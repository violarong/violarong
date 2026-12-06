import { useCallback, useEffect, useState } from 'react'
import { projectById } from '../content/projects'

/**
 * 项目抽屉的深链：`#/p/<project-id>`。
 * 用 hash 而不是路径，GitHub Pages 上刷新不会 404；
 * 打开 / 关闭都走 pushState，这样浏览器后退能关掉抽屉，刷新能回到同一个项目。
 */
const HASH_PATTERN = /^#\/p\/([\w-]+)$/

function readProjectId(): string | null {
  const match = window.location.hash.match(HASH_PATTERN)
  if (!match) return null
  const id = match[1]
  return projectById(id) ? id : null
}

export function useProjectRoute() {
  const [activeId, setActiveId] = useState<string | null>(() => readProjectId())

  useEffect(() => {
    const sync = () => setActiveId(readProjectId())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const openProject = useCallback((id: string) => {
    if (!projectById(id)) return
    const nextHash = `#/p/${id}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
    setActiveId(id)
  }, [])

  const closeProject = useCallback(() => {
    // 关掉时去掉 hash，但保留 ?theme= 之类的查询参数
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`)
    setActiveId(null)
  }, [])

  return { activeId, openProject, closeProject }
}
