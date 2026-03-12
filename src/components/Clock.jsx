import { useState, useEffect } from 'react'
import { format } from 'date-fns'

const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  PHP: '#4F5D95',
  Dart: '#00B4AB',
  default: '#8b949e',
}

export function LanguageBar({ languages }) {
  if (!languages || languages.length === 0) return null
  const total = languages.reduce((s, l) => s + l.count, 0)

  return (
    <div className="mt-3">
      <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
        {languages.map(({ lang, count }) => (
          <div
            key={lang}
            style={{
              width: `${(count / total) * 100}%`,
              backgroundColor: LANG_COLORS[lang] || LANG_COLORS.default,
            }}
            title={`${lang}: ${Math.round((count / total) * 100)}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
        {languages.map(({ lang, count }) => (
          <span key={lang} className="flex items-center gap-1 text-xs text-text-secondary">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: LANG_COLORS[lang] || LANG_COLORS.default }}
            />
            <span>{lang}</span>
            <span className="text-text-muted">{Math.round((count / total) * 100)}%</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Clock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hours = now.getHours()
  const greeting =
    hours < 12 ? 'Good morning' : hours < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-teal" style={{ boxShadow: '0 0 6px rgba(57,211,83,0.6)' }} />
        Live Clock
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-2">
        <div
          className="font-mono text-5xl font-semibold tracking-tight text-gradient-cyan tabular-nums"
          style={{ letterSpacing: '-0.02em' }}
        >
          {format(now, 'HH:mm:ss')}
        </div>
        <div className="mt-2 text-text-secondary text-sm">
          {format(now, 'EEEE, MMMM d, yyyy')}
        </div>
        <div className="mt-3 text-xs text-text-muted">{greeting} 👋</div>
      </div>
    </div>
  )
}
