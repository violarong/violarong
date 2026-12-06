import { useState } from 'react'
import { profile } from '../content/profile'

type CopyState = 'idle' | 'done' | 'failed'

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('done')
    } catch {
      setCopyState('failed')
    }
    window.setTimeout(() => setCopyState('idle'), 2000)
  }

  return (
    <div className="contact">
      <div className="contact__card" data-reveal>
        <p className="contact__label">邮箱</p>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <div className="contact__actions">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            写封邮件
            <span aria-hidden="true">↗</span>
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer noopener">
            GitHub
            <span aria-hidden="true">↗</span>
          </a>
          <button type="button" className="btn btn--plain" onClick={copyEmail}>
            {copyState === 'done' ? '已复制' : copyState === 'failed' ? '复制失败' : '复制邮箱'}
          </button>
        </div>

        <dl className="contact__facts">
          <div>
            <dt>所在地</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>求职方向</dt>
            <dd>{profile.openTo}</dd>
          </div>
          <div>
            <dt>状态</dt>
            <dd>在职 · 开放机会</dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href={profile.github} target="_blank" rel="noreferrer noopener">
                {profile.github.replace(/^https?:\/\//, '')}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <aside className="contact__aside" data-reveal>
        <h3 className="contact__aside-title">其他</h3>
        <ul className="bullets">
          {profile.others.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>

      <p className="sr-only" role="status" aria-live="polite">
        {copyState === 'done' ? '邮箱已复制到剪贴板' : copyState === 'failed' ? '复制失败，请手动选择邮箱' : ''}
      </p>
    </div>
  )
}
