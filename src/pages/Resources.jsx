import { useState, useEffect } from 'react'
import { Plus, X, ExternalLink, Search, Tag } from 'lucide-react'
import HackerNews from '../components/HackerNews'

const DEFAULT_BOOKMARKS = [
  { id: 1, title: 'MDN Web Docs',       url: 'https://developer.mozilla.org', category: 'Reference', color: '#58a6ff' },
  { id: 2, title: 'Can I Use',           url: 'https://caniuse.com',           category: 'Reference', color: '#58a6ff' },
  { id: 3, title: 'DevDocs',             url: 'https://devdocs.io',            category: 'Reference', color: '#58a6ff' },
  { id: 4, title: 'GitHub',              url: 'https://github.com',            category: 'Tools',     color: '#e6edf3' },
  { id: 5, title: 'LeetCode',            url: 'https://leetcode.com',          category: 'Practice',  color: '#f0883e' },
  { id: 6, title: 'Excalidraw',          url: 'https://excalidraw.com',        category: 'Tools',     color: '#bc8cff' },
  { id: 7, title: 'Ray.so',              url: 'https://ray.so',                category: 'Tools',     color: '#bc8cff' },
  { id: 8, title: 'Tailwind Docs',       url: 'https://tailwindcss.com/docs',  category: 'Reference', color: '#38bdf8' },
  { id: 9, title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/', category: 'Reference', color: '#3178c6' },
  { id: 10, title: 'React Docs',         url: 'https://react.dev',             category: 'Reference', color: '#61dafb' },
  { id: 11, title: 'Vercel',             url: 'https://vercel.com',            category: 'Deploy',    color: '#e6edf3' },
  { id: 12, title: 'Regex101',           url: 'https://regex101.com',          category: 'Tools',     color: '#39d353' },
  { id: 13, title: 'JSON Crack',         url: 'https://jsoncrack.com',         category: 'Tools',     color: '#39d353' },
  { id: 14, title: 'roadmap.sh',         url: 'https://roadmap.sh',            category: 'Learning',  color: '#e3b341' },
  { id: 15, title: 'freeCodeCamp',       url: 'https://freecodecamp.org',      category: 'Learning',  color: '#e3b341' },
  { id: 16, title: 'Big-O Cheatsheet',   url: 'https://www.bigocheatsheet.com', category: 'Practice', color: '#f0883e' },
]

function loadBookmarks() {
  try {
    const stored = localStorage.getItem('dashboard_bookmarks')
    return stored ? JSON.parse(stored) : DEFAULT_BOOKMARKS
  } catch { return DEFAULT_BOOKMARKS }
}

const CATEGORIES = ['All', 'Reference', 'Tools', 'Practice', 'Learning', 'Deploy']
const CATEGORY_COLORS = {
  Reference: '#58a6ff',
  Tools: '#bc8cff',
  Practice: '#f0883e',
  Learning: '#e3b341',
  Deploy: '#39d353',
}

function getFavicon(url) {
  try {
    const domain = new URL(url).origin
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`
  } catch { return null }
}

export default function Resources() {
  const [bookmarks, setBookmarks] = useState(loadBookmarks)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ title: '', url: '', category: 'Tools' })

  useEffect(() => {
    localStorage.setItem('dashboard_bookmarks', JSON.stringify(bookmarks))
  }, [bookmarks])

  const filtered = bookmarks.filter(b => {
    const matchCat = activeCategory === 'All' || b.category === activeCategory
    const matchSearch = !search ||
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.url.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const addBookmark = () => {
    if (!form.title.trim() || !form.url.trim()) return
    let url = form.url.trim()
    if (!url.startsWith('http')) url = 'https://' + url
    setBookmarks(b => [...b, { id: Date.now(), ...form, url, color: CATEGORY_COLORS[form.category] || '#8b949e' }])
    setForm({ title: '', url: '', category: 'Tools' })
    setShowAdd(false)
  }

  const remove = (id) => setBookmarks(b => b.filter(x => x.id !== id))

  const categories = CATEGORIES.filter(c => c === 'All' || bookmarks.some(b => b.category === c))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Resources</h2>
          <p className="text-text-secondary text-sm">Your dev links + Hacker News</p>
        </div>
        <button
          onClick={() => setShowAdd(s => !s)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={13} />
          Add Link
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="card animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Title"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
            />
            <input
              type="text"
              placeholder="URL (e.g. github.com)"
              value={form.url}
              onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && addBookmark()}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors font-mono"
            />
            <div className="flex gap-2">
              <select
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="flex-1 bg-bg-secondary border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent-cyan transition-colors cursor-pointer"
              >
                {CATEGORIES.filter(c => c !== 'All').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <button onClick={addBookmark} className="btn-primary px-4">Save</button>
              <button onClick={() => setShowAdd(false)} className="btn-ghost px-3">
                <X size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search links..."
            className="w-full bg-bg-card border border-border-subtle rounded-lg pl-8 pr-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border"
              style={{
                backgroundColor: activeCategory === cat ? (CATEGORY_COLORS[cat] || '#58a6ff') + '22' : 'transparent',
                color: activeCategory === cat ? (CATEGORY_COLORS[cat] || '#58a6ff') : '#8b949e',
                borderColor: activeCategory === cat ? (CATEGORY_COLORS[cat] || '#58a6ff') + '55' : '#30363d',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bookmarks */}
        <div className="lg:col-span-2">
          {filtered.length === 0 ? (
            <div className="card flex items-center justify-center py-12 text-text-muted text-sm">
              No links found
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filtered.map(b => (
                <div
                  key={b.id}
                  className="group flex items-center gap-3 bg-bg-card border border-border-subtle rounded-xl px-3 py-2.5 hover:border-accent-cyan/30 transition-all"
                >
                  <img
                    src={getFavicon(b.url)}
                    alt=""
                    className="w-5 h-5 rounded flex-shrink-0"
                    onError={e => e.target.style.display = 'none'}
                  />
                  <div className="flex-1 min-w-0">
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-text-primary hover:text-accent-cyan transition-colors truncate block"
                    >
                      {b.title}
                    </a>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full"
                      style={{ color: CATEGORY_COLORS[b.category] || '#8b949e', backgroundColor: (CATEGORY_COLORS[b.category] || '#8b949e') + '18' }}
                    >
                      {b.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-6 h-6 flex items-center justify-center text-text-muted hover:text-accent-cyan transition-colors"
                    >
                      <ExternalLink size={11} />
                    </a>
                    <button
                      onClick={() => remove(b.id)}
                      className="w-6 h-6 flex items-center justify-center text-text-muted hover:text-accent-red transition-colors cursor-pointer border-0 bg-transparent"
                    >
                      <X size={11} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* HN feed */}
        <div className="card">
          <HackerNews compact />
        </div>
      </div>
    </div>
  )
}
