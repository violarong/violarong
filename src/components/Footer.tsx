import { profile } from '../content/profile'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          © {YEAR} {profile.name}
        </p>
        <p className="footer__meta">
          <a href={profile.github} target="_blank" rel="noreferrer noopener">
            github.com/{profile.handle}
          </a>
          <span>React 19 + Vite</span>
          <span>托管于 GitHub Pages</span>
        </p>
      </div>
    </footer>
  )
}
