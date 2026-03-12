import { LayoutDashboard, FileText, BookMarked, FlaskConical, CalendarDays, Menu, X } from 'lucide-react'
import { useState } from 'react'

const NAV = [
  { id: 'home',       label: 'Dashboard',  icon: LayoutDashboard },
  { id: 'calendar',   label: 'Calendar',   icon: CalendarDays },
  { id: 'notes',      label: 'Notes',      icon: FileText },
  { id: 'resources',  label: 'Resources',  icon: BookMarked },
  { id: 'challenges', label: 'Challenges', icon: FlaskConical },
]

export default function Sidebar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const NavItem = ({ item }) => {
    const active = activePage === item.id
    const Icon = item.icon
    return (
      <button
        onClick={() => { onNavigate(item.id); setMobileOpen(false) }}
        className={`
          w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
          transition-all duration-150 cursor-pointer border-0 text-left
          ${active
            ? 'bg-accent-cyan/10 text-accent-cyan'
            : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
          }
        `}
      >
        <Icon size={16} className="flex-shrink-0" />
        <span>{item.label}</span>
        {active && (
          <div className="ml-auto w-1 h-4 rounded-full bg-accent-cyan" />
        )}
      </button>
    )
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-52 flex-shrink-0 border-r border-border-subtle bg-bg-secondary/50 min-h-screen sticky top-0 p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 px-1">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #58a6ff, #39d353)', color: '#0d1117' }}
          >
            D
          </div>
          <span className="font-semibold text-text-primary text-sm">Dev Dashboard</span>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map(item => <NavItem key={item.id} item={item} />)}
        </nav>

        <div className="mt-auto pt-4 border-t border-border-subtle">
          <p className="text-xs text-text-muted text-center">v2.0</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-bg-primary/90 backdrop-blur border-b border-border-subtle flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #58a6ff, #39d353)', color: '#0d1117' }}
          >
            D
          </div>
          <span className="font-semibold text-text-primary text-sm">Dev Dashboard</span>
        </div>
        <button
          onClick={() => setMobileOpen(o => !o)}
          className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-text-primary border-0 bg-transparent cursor-pointer"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 pt-14">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-14 left-0 right-0 bg-bg-card border-b border-border-subtle p-4">
            <nav className="flex flex-col gap-1">
              {NAV.map(item => <NavItem key={item.id} item={item} />)}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
