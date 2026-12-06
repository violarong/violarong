import { useEffect } from 'react'

/**
 * 弹层（抽屉 / 命令面板 / 移动端菜单）打开时锁住页面滚动。
 * 用一个模块级计数，避免两个弹层先后打开时后开的那个提前解锁。
 */
let openCount = 0
let savedOverflow = ''
let savedPaddingRight = ''

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    if (openCount === 0) {
      const { body } = document
      savedOverflow = body.style.overflow
      savedPaddingRight = body.style.paddingRight

      // 隐藏滚动条会让页面横向跳动，用等宽内边距补回来
      const scrollbar = window.innerWidth - document.documentElement.clientWidth
      body.style.overflow = 'hidden'
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    }

    openCount += 1

    return () => {
      openCount -= 1
      if (openCount > 0) return
      document.body.style.overflow = savedOverflow
      document.body.style.paddingRight = savedPaddingRight
    }
  }, [locked])
}
