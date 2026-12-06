import { useCallback, useEffect, useRef, useState } from 'react'
import { Advantages } from './components/Advantages'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { MobileMenu } from './components/MobileMenu'
import { PrintProjects } from './components/PrintProjects'
import { ProjectDrawer } from './components/ProjectDrawer'
import { Projects } from './components/Projects'
import { SectionHeading } from './components/SectionHeading'
import { Skills } from './components/Skills'
import { StatusBar } from './components/StatusBar'
import { TopBar } from './components/TopBar'
import { advantages } from './content/advantages'
import { experiences } from './content/experiences'
import { SECTION_IDS } from './content/nav'
import { profile } from './content/profile'
import { projectById, projects } from './content/projects'
import { skillGroups } from './content/skills'
import { useActiveSection } from './hooks/useActiveSection'
import { useProjectRoute } from './hooks/useProjectRoute'
import { useReveal } from './hooks/useReveal'
import { useScrollProgress } from './hooks/useScrollProgress'
import { useTheme } from './hooks/useTheme'
import { durationLabel } from './lib/dates'

/** 总研发年限由最早一段经历推导，不写死年份 */
const EARLIEST_START = [...experiences].map((item) => item.start).sort()[0]

const TOAST_MS = 2200

export default function App() {
  const { activeId, openProject, closeProject } = useProjectRoute()
  const activeSection = useActiveSection(SECTION_IDS)
  const progress = useScrollProgress()
  const { theme, setTheme } = useTheme()

  const [paletteOpen, setPaletteOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const activeProject = activeId ? (projectById(activeId) ?? null) : null

  useReveal()

  const notify = useCallback((message: string) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), TOAST_MS)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  // 视口变宽后移动端菜单没有意义，自动收起
  useEffect(() => {
    const query = window.matchMedia('(min-width: 901px)')
    const handle = () => {
      if (query.matches) setMenuOpen(false)
    }
    query.addEventListener('change', handle)
    return () => query.removeEventListener('change', handle)
  }, [])

  // 打印 / 存 PDF 时给文件一个明确的默认名
  useEffect(() => {
    let previous = document.title
    const before = () => {
      previous = document.title
      document.title = `${profile.name}-${profile.role}-简历`
    }
    const after = () => {
      document.title = previous
    }

    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [])

  const goToSection = useCallback((id: string) => {
    window.history.pushState(null, '', `#${id}`)
    const element = document.getElementById(id)
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [])

  // 全局快捷键：⌘K / Ctrl+K 命令面板，/ 搜索，Esc 逐层关闭，1–5 直接开项目
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing =
        !!target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
        return
      }

      if (event.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false)
          return
        }
        if (paletteOpen) {
          setPaletteOpen(false)
          return
        }
        if (activeId) closeProject()
        return
      }

      if (typing || paletteOpen || menuOpen || activeId) return

      if (event.key === '/') {
        event.preventDefault()
        setPaletteOpen(true)
        return
      }

      if (/^[1-9]$/.test(event.key)) {
        const project = projects[Number(event.key) - 1]
        if (project) {
          event.preventDefault()
          openProject(project.id)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeId, closeProject, openProject, paletteOpen])

  return (
    <div className="site">
      <a className="skip-link" href="#advantages">
        跳到正文
      </a>

      <TopBar
        activeSection={activeSection}
        progress={progress}
        theme={theme}
        menuOpen={menuOpen}
        onThemeChange={setTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onToggleMenu={() => setMenuOpen((open) => !open)}
      />

      {menuOpen ? (
        <MobileMenu
          activeSection={activeSection}
          theme={theme}
          onThemeChange={setTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onClose={() => setMenuOpen(false)}
        />
      ) : null}

      <main>
        <Hero onOpenPalette={() => setPaletteOpen(true)} />

        <section className="section container" id="advantages" aria-labelledby="advantages-title">
          <SectionHeading
            id="advantages-title"
            index="01"
            en="STRENGTHS"
            title="个人优势"
            note={`${advantages.length} 项 · 简历原文`}
          />
          <Advantages />
        </section>

        <section className="section container" id="experience" aria-labelledby="experience-title">
          <SectionHeading
            id="experience-title"
            index="02"
            en="EXPERIENCE"
            title="工作经历"
            note={`${durationLabel(EARLIEST_START, null)} 研发经验 · ${experiences.length} 段`}
          />
          <Experience />
        </section>

        <section className="section container" id="projects" aria-labelledby="projects-title">
          <SectionHeading
            id="projects-title"
            index="03"
            en="PROJECTS"
            title="重点项目"
            note={`${projects.length} 个 · 点开看细节`}
          />
          <Projects onOpen={openProject} />
          <PrintProjects />
        </section>

        <section className="section container" id="skills" aria-labelledby="skills-title">
          <SectionHeading
            id="skills-title"
            index="04"
            en="SKILLS"
            title="技能栈"
            note={`按主题分组 · ${skillGroups.length} 组`}
          />
          <Skills />
        </section>

        <section className="section container" id="contact" aria-labelledby="contact-title">
          <SectionHeading
            id="contact-title"
            index="05"
            en="CONTACT"
            title="联系方式"
            note="在职 · 开放机会"
          />
          <Contact onNotify={notify} />
        </section>
      </main>

      <Footer />

      <StatusBar activeSection={activeSection} projectCount={projects.length} />

      <ProjectDrawer project={activeProject} onClose={closeProject} onOpenProject={openProject} />

      {paletteOpen ? (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onOpenProject={openProject}
          onGoToSection={goToSection}
          onNotify={notify}
        />
      ) : null}

      <div className="sr-only" role="status" aria-live="polite">
        {activeProject ? `已打开项目：${activeProject.name}` : ''}
      </div>

      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
