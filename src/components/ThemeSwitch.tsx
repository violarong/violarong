import { THEMES, type ThemeId } from '../theme/themes'

interface ThemeSwitchProps {
  theme: ThemeId
  onChange: (theme: ThemeId) => void
}

/** 顶栏配色切换：四个按钮，颜色示意取自 themes.ts 的注册表，不在这里写死。 */
export function ThemeSwitch({ theme, onChange }: ThemeSwitchProps) {
  return (
    <div className="themeswitch" role="group" aria-label="配色主题（也可用 ?theme= 参数指定）">
      {THEMES.map((item) => {
        const active = item.id === theme
        return (
          <button
            key={item.id}
            type="button"
            className={`themeswitch__btn${active ? ' is-active' : ''}`}
            aria-pressed={active}
            title={`${item.label}：${item.hint}`}
            onClick={() => onChange(item.id)}
          >
            <span
              className="themeswitch__swatch"
              aria-hidden="true"
              style={{ background: item.swatch.bg, borderColor: item.swatch.accent }}
            >
              <span style={{ background: item.swatch.accent }} />
            </span>
            <span className="themeswitch__label">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
