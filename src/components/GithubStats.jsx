import { ExternalLink, Star, GitFork, Users, BookOpen } from 'lucide-react'
import { useGithub } from '../hooks/useGithub'
import { LanguageBar } from './Clock'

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

function StatBox({ icon, value, label, color = '#58a6ff' }) {
  return (
    <div className="flex flex-col items-center justify-center bg-bg-secondary rounded-lg p-3 gap-0.5">
      <div style={{ color }}>{icon}</div>
      <div className="stat-value text-lg">{value?.toLocaleString() ?? '—'}</div>
      <div className="stat-label text-center">{label}</div>
    </div>
  )
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="flex gap-3 items-center">
        <div className="loading-skeleton w-12 h-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <div className="loading-skeleton h-4 w-32" />
          <div className="loading-skeleton h-3 w-48" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="loading-skeleton h-16 rounded-lg" />
        ))}
      </div>
    </div>
  )
}

export default function GithubStats({ username }) {
  const { data, loading, error } = useGithub(username)

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" style={{ color: '#8b949e' }}>
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
        GitHub
        {data && (
          <a
            href={data.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto text-text-muted hover:text-accent-cyan transition-colors"
          >
            <ExternalLink size={12} />
          </a>
        )}
      </div>

      {!username && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-text-muted text-sm text-center">Enter your GitHub username in settings</p>
        </div>
      )}

      {username && loading && <Skeleton />}

      {username && error && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-accent-red text-sm">{error}</p>
        </div>
      )}

      {data && (
        <div className="flex flex-col gap-4 animate-fade-in">
          {/* Profile */}
          <div className="flex gap-3 items-center">
            <img
              src={data.avatar_url}
              alt={data.login}
              className="w-12 h-12 rounded-full border border-border-subtle"
            />
            <div className="min-w-0">
              <div className="font-semibold text-text-primary text-sm truncate">
                {data.name || data.login}
              </div>
              <div className="text-text-secondary text-xs">@{data.login}</div>
              {data.bio && (
                <div className="text-text-muted text-xs mt-0.5 truncate" title={data.bio}>
                  {data.bio}
                </div>
              )}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-2">
            <StatBox
              icon={<BookOpen size={14} />}
              value={data.public_repos}
              label="Repos"
              color="#58a6ff"
            />
            <StatBox
              icon={<Star size={14} />}
              value={data.total_stars}
              label="Stars"
              color="#e3b341"
            />
            <StatBox
              icon={<Users size={14} />}
              value={data.followers}
              label="Followers"
              color="#bc8cff"
            />
            <StatBox
              icon={<GitFork size={14} />}
              value={data.following}
              label="Following"
              color="#39d353"
            />
          </div>

          {/* Language bar */}
          {data.top_languages?.length > 0 && (
            <div>
              <div className="text-xs text-text-secondary mb-2 font-medium">Top Languages</div>
              <LanguageBar languages={data.top_languages} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
