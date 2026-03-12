import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Settings from './components/Settings'
import Clock from './components/Clock'
import Pomodoro from './components/Pomodoro'
import GithubStats from './components/GithubStats'
import LeetCodeStats from './components/LeetCodeStats'
import Weather from './components/Weather'
import TodoList from './components/TodoList'
import DevQuote from './components/DevQuote'
import HackerNews from './components/HackerNews'
import Notes from './pages/Notes'
import Resources from './pages/Resources'
import Challenges from './pages/Challenges'
import Calendar from './pages/Calendar'

const DEFAULT_CONFIG = {
  name: '',
  title: 'Software Engineer',
  github: '',
  leetcode: '',
  city: '',
}

function loadConfig() {
  try {
    const stored = localStorage.getItem('dashboard_config')
    if (stored) return { ...DEFAULT_CONFIG, ...JSON.parse(stored) }
  } catch {}
  return DEFAULT_CONFIG
}

function HomePage({ config, onSave, onOpenSettings }) {
  const isFirstVisit = !config.name && !config.github

  return (
    <div className="space-y-4">
      {/* Welcome banner — only shown on mobile (desktop has its own header) */}
      <div className="flex items-center justify-between lg:hidden">
        <div>
          <h2 className="text-base font-semibold text-text-primary">
            {config.name ? `Hey, ${config.name.split(' ')[0]} 👋` : 'Dev Dashboard'}
          </h2>
          <p className="text-text-secondary text-xs mt-0.5">{config.title}</p>
        </div>
        <Settings config={config} onSave={onSave} />
      </div>

      {isFirstVisit && (
        <div
          onClick={onOpenSettings}
          className="p-4 rounded-xl border border-accent-cyan/30 bg-accent-cyan/5 text-sm text-text-secondary flex items-center gap-3 cursor-pointer hover:bg-accent-cyan/8 transition-colors animate-fade-in"
        >
          <span className="text-lg">👋</span>
          <span>
            Welcome! Click here or the <strong className="text-text-primary">⚙️ gear icon</strong> to set up your dashboard with your GitHub, LeetCode, and city.
          </span>
        </div>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Row 1: Clock | Pomodoro | GitHub (2 cols) */}
        <div className="card">
          <Clock />
        </div>
        <div className="card">
          <Pomodoro />
        </div>
        <div className="card sm:col-span-2">
          <GithubStats username={config.github} />
        </div>

        {/* Row 2: LeetCode (2 cols) | Weather (2 cols) */}
        <div className="card sm:col-span-2">
          <LeetCodeStats username={config.leetcode} />
        </div>
        <div className="card sm:col-span-2">
          <Weather city={config.city} />
        </div>

        {/* Row 3: Todos | Quote | HN (2 cols) */}
        <div className="card min-h-48">
          <TodoList />
        </div>
        <div className="card">
          <DevQuote />
        </div>
        <div className="card sm:col-span-2 min-h-64">
          <HackerNews compact />
        </div>

      </div>
    </div>
  )
}

export default function App() {
  const [config, setConfig] = useState(loadConfig)
  const [page, setPage] = useState('home')
  const [settingsOpen, setSettingsOpen] = useState(false)

  const saveConfig = (newConfig) => {
    setConfig(newConfig)
    localStorage.setItem('dashboard_config', JSON.stringify(newConfig))
  }

  return (
    <div className="flex min-h-screen bg-bg-primary">
      {/* Background dot grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #21262d 1px, transparent 0)',
          backgroundSize: '28px 28px',
          opacity: 0.6,
        }}
      />

      {/* Sidebar */}
      <div className="relative z-20">
        <Sidebar activePage={page} onNavigate={setPage} />
      </div>

      {/* Main content */}
      <main className="flex-1 relative z-10 min-w-0 lg:pt-0 pt-14">
        {/* Top header bar (desktop) */}
        <div className="hidden lg:flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full bg-accent-teal"
              style={{ boxShadow: '0 0 6px rgba(57,211,83,0.7)' }}
            />
            <span className="text-xs text-text-muted font-mono">online</span>
          </div>
          <Settings config={config} onSave={saveConfig} />
        </div>

        <div className={`p-4 sm:p-6 ${page === 'notes' ? 'p-0 sm:p-0' : ''}`}>
          {page === 'home' && (
            <HomePage
              config={config}
              onSave={saveConfig}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          )}
          {page === 'calendar' && <Calendar />}
          {page === 'notes' && <Notes />}
          {page === 'resources' && <Resources />}
          {page === 'challenges' && <Challenges />}
        </div>
      </main>

      {/* Hidden settings trigger for first-visit */}
      {settingsOpen && (
        <Settings
          config={config}
          onSave={saveConfig}
          autoOpen
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  )
}
