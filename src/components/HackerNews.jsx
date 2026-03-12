import { useState, useEffect } from 'react'
import { ExternalLink, TrendingUp, MessageSquare, RefreshCw } from 'lucide-react'

const CACHE_TTL = 15 * 60 * 1000

function getCached(key) {
  try {
    const item = localStorage.getItem(key)
    if (!item) return null
    const { data, ts } = JSON.parse(item)
    if (Date.now() - ts > CACHE_TTL) return null
    return data
  } catch { return null }
}

function setCache(key, data) {
  try { localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() })) } catch {}
}

async function fetchStories(count = 8) {
  const cached = getCached('hn_stories')
  if (cached) return cached

  const ids = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json').then(r => r.json())
  const top = ids.slice(0, count)
  const stories = await Promise.all(
    top.map(id =>
      fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(r => r.json())
    )
  )
  const result = stories.filter(Boolean).map(s => ({
    id: s.id,
    title: s.title,
    url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
    score: s.score,
    by: s.by,
    descendants: s.descendants || 0,
    hn_url: `https://news.ycombinator.com/item?id=${s.id}`,
  }))

  setCache('hn_stories', result)
  return result
}

function getDomain(url) {
  try { return new URL(url).hostname.replace('www.', '') } catch { return 'news.ycombinator.com' }
}

export default function HackerNews({ compact = false }) {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = () => {
    setLoading(true)
    setError(null)
    localStorage.removeItem('hn_stories')
    fetchStories(compact ? 5 : 10)
      .then(setStories)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [compact])

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <span style={{ color: '#f0883e', fontSize: '14px' }}>▲</span>
        Hacker News
        <a
          href="https://news.ycombinator.com"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-text-muted hover:text-accent-cyan transition-colors mr-1"
        >
          <ExternalLink size={11} />
        </a>
        <button
          onClick={load}
          className="text-text-muted hover:text-text-secondary transition-colors cursor-pointer border-0 bg-transparent p-0"
          title="Refresh"
        >
          <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {loading && (
        <div className="space-y-2">
          {[...Array(compact ? 5 : 8)].map((_, i) => (
            <div key={i} className="animate-pulse space-y-1">
              <div className="loading-skeleton h-3.5 w-full" />
              <div className="loading-skeleton h-2.5 w-1/3" />
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-accent-red text-sm">{error}</p>}

      {!loading && !error && (
        <div className="flex-1 overflow-y-auto space-y-0.5 -mx-1">
          {stories.map((story, i) => (
            <a
              key={story.id}
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 px-2 py-2 rounded-lg hover:bg-bg-hover transition-colors group"
            >
              <span className="font-mono text-xs text-text-muted w-4 flex-shrink-0 mt-0.5 text-right">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary group-hover:text-accent-cyan transition-colors leading-snug line-clamp-2">
                  {story.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-text-muted">{getDomain(story.url)}</span>
                  <span className="text-xs text-text-muted flex items-center gap-0.5">
                    <TrendingUp size={9} style={{ color: '#f0883e' }} />
                    {story.score}
                  </span>
                  <span className="text-xs text-text-muted flex items-center gap-0.5">
                    <MessageSquare size={9} />
                    {story.descendants}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
