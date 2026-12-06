import { useEffect } from 'react'
import { Advantages } from './components/Advantages'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SectionHeading } from './components/SectionHeading'
import { Skills } from './components/Skills'
import { TopBar } from './components/TopBar'
import { SECTION_IDS } from './content/nav'
import { advantages } from './content/advantages'
import { experiences } from './content/experiences'
import { profile } from './content/profile'
import { projects } from './content/projects'
import { skillGroups } from './content/skills'
import { durationLabel } from './lib/dates'
import { useActiveSection } from './hooks/useActiveSection'
import { useReveal } from './hooks/useReveal'
import { useScrollProgress } from './hooks/useScrollProgress'
import { useTheme } from './hooks/useTheme'

/** 总研发年限由最早一段经历推导，不写死年份 */
const EARLIEST_START = [...experiences].map((item) => item.start).sort()[0]

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  const progress = useScrollProgress()
  const { theme, setTheme } = useTheme()

  useReveal()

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

  return (
    <div className="site">
      <a className="skip-link" href="#advantages">
        跳到正文
      </a>

      <TopBar activeSection={activeSection} progress={progress} theme={theme} onThemeChange={setTheme} />

      <main>
        <Hero />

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
            note={`${projects.length} 个`}
          />
          <Projects />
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
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  )
}
