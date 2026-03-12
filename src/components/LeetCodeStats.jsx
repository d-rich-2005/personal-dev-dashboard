import { ExternalLink, Trophy, Target, Zap } from 'lucide-react'
import { useLeetCode } from '../hooks/useLeetCode'

function DifficultyRow({ label, solved, total, color, bgColor }) {
  const pct = total > 0 ? (solved / total) * 100 : 0
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium" style={{ color }}>{label}</span>
        <span className="font-mono text-xs text-text-secondary">
          {solved}<span className="text-text-muted">/{total}</span>
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="flex gap-3 items-center">
        <div className="loading-skeleton w-14 h-14 rounded-full" />
        <div className="space-y-2 flex-1">
          <div className="loading-skeleton h-4 w-24" />
          <div className="loading-skeleton h-3 w-36" />
        </div>
      </div>
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => <div key={i} className="loading-skeleton h-8 rounded" />)}
      </div>
    </div>
  )
}

export default function LeetCodeStats({ username }) {
  const { data, loading, error } = useLeetCode(username)

  const totalPct = data
    ? Math.round((data.totalSolved / data.totalQuestions) * 100)
    : 0

  const CIRCUMFERENCE = 2 * Math.PI * 28

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <span style={{ fontSize: '14px' }}>🧩</span>
        LeetCode
        {username && data && (
          <a
            href={`https://leetcode.com/${username}`}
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
          <p className="text-text-muted text-sm text-center">Enter your LeetCode username in settings</p>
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
          {/* Ring + total */}
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <svg width="72" height="72" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="28" fill="none" stroke="#21262d" strokeWidth="5" />
                <circle
                  cx="32" cy="32" r="28"
                  fill="none"
                  stroke="#f0883e"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE * (1 - totalPct / 100)}
                  style={{
                    transform: 'rotate(-90deg)',
                    transformOrigin: '50% 50%',
                    transition: 'stroke-dashoffset 1s ease',
                    filter: 'drop-shadow(0 0 4px #f0883e66)',
                  }}
                />
                <text x="32" y="30" textAnchor="middle" dominantBaseline="middle" fill="#e6edf3" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  {data.totalSolved}
                </text>
                <text x="32" y="42" textAnchor="middle" dominantBaseline="middle" fill="#8b949e" fontSize="6" fontFamily="Inter, sans-serif">
                  solved
                </text>
              </svg>
            </div>

            <div className="flex-1 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Trophy size={12} style={{ color: '#e3b341' }} />
                <span className="text-xs text-text-secondary">Rank</span>
                <span className="font-mono text-xs text-text-primary ml-auto">
                  {data.ranking > 0 ? `#${data.ranking.toLocaleString()}` : '—'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Target size={12} style={{ color: '#39d353' }} />
                <span className="text-xs text-text-secondary">Acceptance</span>
                <span className="font-mono text-xs text-text-primary ml-auto">
                  {data.acceptanceRate ? `${data.acceptanceRate.toFixed(1)}%` : '—'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap size={12} style={{ color: '#bc8cff' }} />
                <span className="text-xs text-text-secondary">Completion</span>
                <span className="font-mono text-xs text-text-primary ml-auto">
                  {totalPct}%
                </span>
              </div>
            </div>
          </div>

          {/* Difficulty breakdown */}
          <div className="space-y-2.5">
            <DifficultyRow
              label="Easy"
              solved={data.easySolved}
              total={data.totalEasy}
              color="#39d353"
            />
            <DifficultyRow
              label="Medium"
              solved={data.mediumSolved}
              total={data.totalMedium}
              color="#f0883e"
            />
            <DifficultyRow
              label="Hard"
              solved={data.hardSolved}
              total={data.totalHard}
              color="#f85149"
            />
          </div>
        </div>
      )}
    </div>
  )
}
